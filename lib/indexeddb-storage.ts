// IndexedDB local-first storage for purchase invoices and documents
// AssureOne stores original invoice binaries safely in IndexedDB (not localStorage)
// and tracks explicit storage location: "Stored locally"

export interface StoredInvoiceRecord {
  invoiceId: string;
  productId: string;
  userId: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  createdAt: string;
  storageLocation: 'Stored locally' | 'Synced to AssureOne';
  blob: Blob;
}

export interface StoredInvoiceMetadata {
  invoiceId: string;
  productId: string;
  userId: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  createdAt: string;
  storageLocation: 'Stored locally' | 'Synced to AssureOne';
}

const DB_NAME = 'AssureOne_Vault_DB';
const DB_VERSION = 1;
const STORE_NAME = 'invoice_documents';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is not available in this environment'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'invoiceId' });
        store.createIndex('productId', 'productId', { unique: false });
        store.createIndex('userId', 'userId', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
}

/**
 * Stores the invoice Blob/File in IndexedDB.
 */
export async function saveInvoiceToIndexedDB(params: {
  invoiceId: string;
  productId: string;
  userId: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  fileBlob: Blob | File;
  storageLocation?: 'Stored locally' | 'Synced to AssureOne';
}): Promise<StoredInvoiceMetadata> {
  const db = await openDatabase();

  const record: StoredInvoiceRecord = {
    invoiceId: params.invoiceId,
    productId: params.productId,
    userId: params.userId,
    fileName: params.fileName,
    mimeType: params.mimeType,
    fileSize: params.fileSize,
    createdAt: new Date().toISOString(),
    storageLocation: params.storageLocation || 'Stored locally',
    blob: params.fileBlob,
  };

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(record);

    request.onsuccess = () => {
      resolve({
        invoiceId: record.invoiceId,
        productId: record.productId,
        userId: record.userId,
        fileName: record.fileName,
        mimeType: record.mimeType,
        fileSize: record.fileSize,
        createdAt: record.createdAt,
        storageLocation: record.storageLocation,
      });
    };

    request.onerror = () => reject(request.error);
  });
}

/**
 * Retrieves invoice record including binary blob from IndexedDB.
 */
export async function getInvoiceFromIndexedDB(invoiceId: string): Promise<StoredInvoiceRecord | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(invoiceId);

      request.onsuccess = () => {
        resolve(request.result || null);
      };

      request.onerror = () => reject(request.error);
    });
  } catch (e) {
    console.error('Error fetching invoice from IndexedDB:', e);
    return null;
  }
}

/**
 * Generates an object URL from the stored Blob for instant preview and download.
 */
export async function getInvoiceBlobUrl(invoiceId: string): Promise<string | null> {
  const record = await getInvoiceFromIndexedDB(invoiceId);
  if (!record || !record.blob) return null;
  return URL.createObjectURL(record.blob);
}

/**
 * Deletes an invoice file from IndexedDB.
 */
export async function deleteInvoiceFromIndexedDB(invoiceId: string): Promise<boolean> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(invoiceId);

      request.onsuccess = () => resolve(true);
      request.onerror = () => reject(request.error);
    });
  } catch {
    return false;
  }
}

/**
 * Retrieves all stored invoice metadata for a specific product.
 */
export async function getInvoicesForProduct(productId: string): Promise<StoredInvoiceMetadata[]> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const index = store.index('productId');
      const request = index.getAll(productId);

      request.onsuccess = () => {
        const records: StoredInvoiceRecord[] = request.result || [];
        resolve(
          records.map((r) => ({
            invoiceId: r.invoiceId,
            productId: r.productId,
            userId: r.userId,
            fileName: r.fileName,
            mimeType: r.mimeType,
            fileSize: r.fileSize,
            createdAt: r.createdAt,
            storageLocation: r.storageLocation,
          }))
        );
      };

      request.onerror = () => reject(request.error);
    });
  } catch {
    return [];
  }
}
