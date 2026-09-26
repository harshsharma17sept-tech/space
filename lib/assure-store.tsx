'use client';

import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import {
  Product,
  WarrantyClaim,
  AppNotification,
  UserProfile,
  ProductDocument,
  ClaimStatus,
} from './types';
import { DEMO_PRODUCTS, DEMO_CLAIMS, DEMO_NOTIFICATIONS, INITIAL_USER } from './demo-data';
import { getWarrantyStatus, calculateDaysRemaining } from './date-utils';

interface AssureStoreContextType {
  products: Product[];
  claims: WarrantyClaim[];
  notifications: AppNotification[];
  user: UserProfile;
  isDemoMode: boolean;
  isLoading: boolean;

  // Product Operations
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'userId'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProduct: (id: string) => Product | undefined;

  // Document Operations
  addDocument: (productId: string, doc: Omit<ProductDocument, 'id' | 'productId' | 'uploadDate'>) => ProductDocument;
  deleteDocument: (documentId: string) => void;
  renameDocument: (documentId: string, newName: string) => void;
  getAllDocuments: () => (ProductDocument & { productBrand?: string; productName?: string })[];

  // Claim Operations
  createClaim: (claim: Omit<WarrantyClaim, 'id' | 'createdAt' | 'updatedAt' | 'userId'>) => WarrantyClaim;
  updateClaimStatus: (claimId: string, status: ClaimStatus, note?: string) => void;
  addClaimNote: (claimId: string, note: string) => void;
  deleteClaim: (claimId: string) => void;
  getClaim: (id: string) => WarrantyClaim | undefined;
  getClaimsForProduct: (productId: string) => WarrantyClaim[];

  // Notification Operations
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;
  unreadNotificationsCount: number;

  // User Profile
  updateUserProfile: (updates: Partial<UserProfile>) => void;

  // Vault Management & Demo Mode
  setDemoMode: (val: boolean) => void;
  reloadDemoData: () => void;
  resetToEmptyVault: () => void;
  exportVaultJSON: () => string;
  importVaultJSON: (jsonString: string) => boolean;

  // Computed Metrics
  metrics: {
    totalProducts: number;
    activeWarranties: number;
    expiringSoonWarranties: number;
    expiredWarranties: number;
    activeClaims: number;
    totalVaultValue: number;
  };
}

const STORAGE_KEY = 'assureone_vault_state_v2';

function getInitialVaultState() {
  if (typeof window === 'undefined') {
    return {
      products: DEMO_PRODUCTS,
      claims: DEMO_CLAIMS,
      notifications: DEMO_NOTIFICATIONS,
      user: INITIAL_USER,
      isDemoMode: true,
    };
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        products: (parsed.products as Product[]) || [],
        claims: (parsed.claims as WarrantyClaim[]) || [],
        notifications: (parsed.notifications as AppNotification[]) || [],
        user: (parsed.user as UserProfile) || INITIAL_USER,
        isDemoMode: parsed.isDemoMode !== undefined ? parsed.isDemoMode : false,
      };
    }
  } catch {}
  return {
    products: DEMO_PRODUCTS,
    claims: DEMO_CLAIMS,
    notifications: DEMO_NOTIFICATIONS,
    user: INITIAL_USER,
    isDemoMode: true,
  };
}

const AssureStoreContext = createContext<AssureStoreContextType | null>(null);

export function AssureStoreProvider({ children }: { children: React.ReactNode }) {
  const [initial] = useState(getInitialVaultState);
  const [products, setProducts] = useState<Product[]>(initial.products);
  const [claims, setClaims] = useState<WarrantyClaim[]>(initial.claims);
  const [notifications, setNotifications] = useState<AppNotification[]>(initial.notifications);
  const [user, setUser] = useState<UserProfile>(initial.user);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(initial.isDemoMode);
  const [isLoading] = useState<boolean>(false);

  // Save to LocalStorage on state changes
  useEffect(() => {
    try {
      const dataToSave = {
        products,
        claims,
        notifications,
        user,
        isDemoMode,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (e) {
      console.error('Failed to sync AssureOne store to localStorage:', e);
    }
  }, [products, claims, notifications, user, isDemoMode]);

  // Product Operations
  const addProduct = useCallback(
    (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'userId'>): Product => {
      const now = new Date().toISOString();
      const newProduct: Product = {
        ...productData,
        id: `prod_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        userId: user.id,
        createdAt: now,
        updatedAt: now,
      };

      setProducts((prev) => [newProduct, ...prev]);

      // Add a system notification for the newly protected product
      const newNotification: AppNotification = {
        id: `notif_${Date.now()}`,
        userId: user.id,
        type: 'system',
        title: `${newProduct.brand} ${newProduct.name} protected`,
        message: `Warranty active until ${newProduct.warrantyExpiryDate}. All documents safely stored in your vault.`,
        read: false,
        createdAt: now,
        productId: newProduct.id,
        link: `/products/${newProduct.id}`,
      };
      setNotifications((prev) => [newNotification, ...prev]);

      return newProduct;
    },
    [user.id]
  );

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p))
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    // Also clean up linked claims
    setClaims((prev) => prev.filter((c) => c.productId !== id));
  }, []);

  const getProduct = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products]
  );

  // Document Operations
  const addDocument = useCallback(
    (productId: string, doc: Omit<ProductDocument, 'id' | 'productId' | 'uploadDate'>): ProductDocument => {
      const newDoc: ProductDocument = {
        ...doc,
        id: `doc_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        productId,
        uploadDate: new Date().toISOString(),
      };

      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId
            ? { ...p, documents: [newDoc, ...(p.documents || [])], updatedAt: new Date().toISOString() }
            : p
        )
      );

      return newDoc;
    },
    []
  );

  const deleteDocument = useCallback((documentId: string) => {
    setProducts((prev) =>
      prev.map((p) => ({
        ...p,
        documents: (p.documents || []).filter((d) => d.id !== documentId),
      }))
    );
  }, []);

  const renameDocument = useCallback((documentId: string, newName: string) => {
    setProducts((prev) =>
      prev.map((p) => ({
        ...p,
        documents: (p.documents || []).map((d) => (d.id === documentId ? { ...d, name: newName } : d)),
      }))
    );
  }, []);

  const getAllDocuments = useCallback(() => {
    const allDocs: (ProductDocument & { productBrand?: string; productName?: string })[] = [];
    products.forEach((p) => {
      if (p.documents && p.documents.length > 0) {
        p.documents.forEach((d) => {
          allDocs.push({
            ...d,
            productBrand: p.brand,
            productName: p.name,
          });
        });
      }
    });
    return allDocs;
  }, [products]);

  // Claim Operations
  const createClaim = useCallback(
    (claimData: Omit<WarrantyClaim, 'id' | 'createdAt' | 'updatedAt' | 'userId'>): WarrantyClaim => {
      const now = new Date().toISOString();
      const today = now.split('T')[0];
      const newClaim: WarrantyClaim = {
        ...claimData,
        id: `claim_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        userId: user.id,
        createdAt: now,
        updatedAt: now,
        timeline: [
          {
            id: `tl_${Date.now()}_0`,
            date: today,
            title: 'Claim Created in AssureOne',
            description: `Claim draft initiated for ${claimData.productName}.`,
            status: claimData.status,
          },
          ...(claimData.timeline || []),
        ],
      };

      setClaims((prev) => [newClaim, ...prev]);

      // Add notification
      const newNotification: AppNotification = {
        id: `notif_${Date.now()}`,
        userId: user.id,
        type: 'claim_update',
        title: `Claim created for ${newClaim.productName}`,
        message: `Status: ${newClaim.status}. Support message generated and ready to send.`,
        read: false,
        createdAt: now,
        claimId: newClaim.id,
        link: `/claims/${newClaim.id}`,
      };
      setNotifications((prev) => [newNotification, ...prev]);

      return newClaim;
    },
    [user.id]
  );

  const updateClaimStatus = useCallback((claimId: string, status: ClaimStatus, note?: string) => {
    const now = new Date().toISOString();
    const today = now.split('T')[0];

    setClaims((prev) =>
      prev.map((c) => {
        if (c.id !== claimId) return c;
        const newTimeline = [
          ...c.timeline,
          {
            id: `tl_${Date.now()}`,
            date: today,
            title: `Status changed to ${status}`,
            description: note || `Claim status updated to ${status}.`,
            status,
          },
        ];
        return {
          ...c,
          status,
          updatedAt: now,
          timeline: newTimeline,
          notes: note ? [...c.notes, note] : c.notes,
        };
      })
    );

    // Also trigger notification
    const claim = claims.find((c) => c.id === claimId);
    if (claim) {
      const newNotif: AppNotification = {
        id: `notif_${Date.now()}`,
        userId: user.id,
        type: 'claim_update',
        title: `Claim updated: ${claim.productName}`,
        message: `Claim status changed to "${status}".`,
        read: false,
        createdAt: now,
        claimId: claim.id,
        link: `/claims/${claim.id}`,
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }
  }, [claims, user.id]);

  const addClaimNote = useCallback((claimId: string, note: string) => {
    setClaims((prev) =>
      prev.map((c) => (c.id === claimId ? { ...c, notes: [...c.notes, note], updatedAt: new Date().toISOString() } : c))
    );
  }, []);

  const deleteClaim = useCallback((claimId: string) => {
    setClaims((prev) => prev.filter((c) => c.id !== claimId));
  }, []);

  const getClaim = useCallback(
    (id: string) => claims.find((c) => c.id === id),
    [claims]
  );

  const getClaimsForProduct = useCallback(
    (productId: string) => claims.filter((c) => c.productId === productId),
    [claims]
  );

  // Notification Operations
  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const deleteNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  // User Profile
  const updateUserProfile = useCallback((updates: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updates }));
  }, []);

  // Vault Management & Demo Mode
  const setDemoMode = useCallback((val: boolean) => {
    setIsDemoMode(val);
  }, []);

  const reloadDemoData = useCallback(() => {
    setProducts(DEMO_PRODUCTS);
    setClaims(DEMO_CLAIMS);
    setNotifications(DEMO_NOTIFICATIONS);
    setUser(INITIAL_USER);
    setIsDemoMode(true);
  }, []);

  const resetToEmptyVault = useCallback(() => {
    setProducts([]);
    setClaims([]);
    setNotifications([]);
    setIsDemoMode(false);
  }, []);

  const exportVaultJSON = useCallback(() => {
    const payload = {
      app: 'AssureOne',
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      user,
      products,
      claims,
    };
    return JSON.stringify(payload, null, 2);
  }, [user, products, claims]);

  const importVaultJSON = useCallback((jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (Array.isArray(parsed.products)) {
        setProducts(parsed.products);
        if (Array.isArray(parsed.claims)) setClaims(parsed.claims);
        if (parsed.user) setUser(parsed.user);
        setIsDemoMode(false);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  // Computed Metrics
  const metrics = useMemo(() => {
    let activeWarranties = 0;
    let expiringSoonWarranties = 0;
    let expiredWarranties = 0;
    let totalVaultValue = 0;

    products.forEach((p) => {
      const status = getWarrantyStatus(p.warrantyExpiryDate);
      if (status === 'Active') activeWarranties++;
      else if (status === 'Expiring Soon') expiringSoonWarranties++;
      else if (status === 'Expired') expiredWarranties++;

      if (p.price && !isNaN(p.price)) {
        totalVaultValue += p.price;
      }
    });

    const activeClaims = claims.filter(
      (c) => c.status !== 'Resolved' && c.status !== 'Rejected'
    ).length;

    return {
      totalProducts: products.length,
      activeWarranties,
      expiringSoonWarranties,
      expiredWarranties,
      activeClaims,
      totalVaultValue,
    };
  }, [products, claims]);

  const value = {
    products,
    claims,
    notifications,
    user,
    isDemoMode,
    isLoading,
    addProduct,
    updateProduct,
    deleteProduct,
    getProduct,
    addDocument,
    deleteDocument,
    renameDocument,
    getAllDocuments,
    createClaim,
    updateClaimStatus,
    addClaimNote,
    deleteClaim,
    getClaim,
    getClaimsForProduct,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    unreadNotificationsCount,
    updateUserProfile,
    setDemoMode,
    reloadDemoData,
    resetToEmptyVault,
    exportVaultJSON,
    importVaultJSON,
    metrics,
  };

  return <AssureStoreContext.Provider value={value}>{children}</AssureStoreContext.Provider>;
}

export function useAssureStore() {
  const context = useContext(AssureStoreContext);
  if (!context) {
    throw new Error('useAssureStore must be used within an AssureStoreProvider');
  }
  return context;
}
