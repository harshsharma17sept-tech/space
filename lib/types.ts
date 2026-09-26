export interface ProductDocument {
  id: string;
  productId: string;
  name: string;
  type: 'invoice' | 'warranty_card' | 'manual' | 'receipt' | 'claim_doc' | 'other';
  size: number; // bytes
  uploadDate: string; // ISO date
  fileData?: string; // base64 or object URL
  notes?: string;
  storageLocation?: 'Stored locally' | 'Synced to AssureOne';
  invoiceId?: string;
  mimeType?: string;
}

export type WarrantyStatus = 'Active' | 'Expiring Soon' | 'Expired';

export interface Product {
  id: string;
  userId: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  serialNumber?: string;
  price: number;
  currency: string;
  purchaseDate: string; // YYYY-MM-DD
  purchaseTime?: string; // HH:mm
  platform: string; // e.g. "Amazon", "Flipkart", "Croma", "Apple Store", "Local Retailer"
  seller?: string;
  storeOrderId?: string;
  orderId?: string;
  invoiceNumber?: string;
  warrantyDurationMonths: number;
  warrantyStartDate: string; // YYYY-MM-DD
  warrantyExpiryDate: string; // YYYY-MM-DD
  warrantyType: 'Manufacturer' | 'Extended' | 'Retailer' | 'Lifetime';
  productImage?: string;
  notes?: string;
  documents: ProductDocument[];
  createdAt: string;
  updatedAt: string;
}

export type ClaimStatus =
  | 'Draft'
  | 'Submitted'
  | 'Under Review'
  | 'Additional Information Required'
  | 'Service Scheduled'
  | 'Resolved'
  | 'Rejected';

export interface ClaimTimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
  status?: ClaimStatus;
}

export interface WarrantyClaim {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  brand: string;
  model: string;
  issueDescription: string;
  status: ClaimStatus;
  claimSubject: string;
  claimMessage: string;
  checklist: {
    id: string;
    label: string;
    fulfilled: boolean;
  }[];
  evidenceUrls: string[];
  notes: string[];
  timeline: ClaimTimelineItem[];
  createdAt: string;
  updatedAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  type: 'warranty_reminder' | 'claim_update' | 'missing_document' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
  productId?: string;
  claimId?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  currency: string;
  dateFormat: string;
  reminderDays: number[]; // e.g. [30, 14, 7, 1]
  emailAlerts: boolean;
}

export interface ExtractedInvoiceData {
  brand: string | null;
  productName: string | null;
  model: string | null;
  category: string | null;
  serialNumber: string | null;
  invoiceNumber: string | null;
  orderId: string | null;
  purchaseDate: string | null;
  purchasePrice: number | null;
  currency: string | null;
  seller: string | null;
  platform: string | null;
  warrantyDuration: string | null;
  warrantyStartDate: string | null;
  warrantyEndDate: string | null;
}

export interface ExtractedBillData {
  productName: string | null;
  brand: string | null;
  model: string | null;
  category: string | null;
  serialNumber: string | null;
  purchaseDate: string | null;
  purchaseTime: string | null;
  price: number | null;
  currency: string | null;
  seller: string | null;
  invoiceNumber: string | null;
  warrantyDurationMonths: number | null;
  warrantyText: string | null;
  confidence: {
    overall: 'high' | 'medium' | 'low';
    fields: Record<string, 'high' | 'medium' | 'low'>;
  };
}

export interface WarrantyCoverageIntel {
  coveredItems: string[];
  excludedItems: string[];
  caveats: string[];
  disclaimer: string;
  recommendations: string[];
}

export interface SpacyMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedPrompts?: string[];
  actions?: {
    label: string;
    action: string;
    href?: string;
  }[];
}
