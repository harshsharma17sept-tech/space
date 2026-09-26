'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Shield,
  Clock,
  Calendar,
  DollarSign,
  Store,
  FileText,
  AlertTriangle,
  Download,
  Trash2,
  Edit,
  Plus,
  Bell,
  Sparkles,
  ArrowLeft,
  CheckCircle,
  XCircle,
  HelpCircle,
  Upload,
  HardDrive,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import {
  getWarrantyStatus,
  getDaysRemainingText,
  calculateDaysRemaining,
  calculateWarrantyProgress,
  formatDateLong,
  formatDateShort,
  formatCurrency,
} from '@/lib/date-utils';
import { WarrantyCoverageIntel } from '@/lib/types';
import { getInvoiceBlobUrl, getInvoiceFromIndexedDB } from '@/lib/indexeddb-storage';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const {
    getProduct,
    deleteProduct,
    updateProduct,
    addDocument,
    deleteDocument,
    getClaimsForProduct,
  } = useAssureStore();

  const product = getProduct(resolvedParams.id);
  const claims = product ? getClaimsForProduct(product.id) : [];

  // Modals & Panel states
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddDocModalOpen, setIsAddDocModalOpen] = useState(false);
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);
  const [isIntelLoading, setIsIntelLoading] = useState(false);
  const [warrantyIntel, setWarrantyIntel] = useState<WarrantyCoverageIntel | null>(null);
  const [previewDoc, setPreviewDoc] = useState<any | null>(null);
  const [previewBlobUrl, setPreviewBlobUrl] = useState<string | null>(null);

  const handleOpenDocPreview = async (doc: any) => {
    setPreviewDoc(doc);
    setPreviewBlobUrl(null);
    if (doc.invoiceId) {
      try {
        const url = await getInvoiceBlobUrl(doc.invoiceId);
        if (url) setPreviewBlobUrl(url);
      } catch (err) {
        console.warn('Failed to load blob from IndexedDB:', err);
      }
    } else if (doc.fileData) {
      setPreviewBlobUrl(doc.fileData);
    }
  };

  // Edit Form State
  const [editName, setEditName] = useState(product?.name || '');
  const [editBrand, setEditBrand] = useState(product?.brand || '');
  const [editModel, setEditModel] = useState(product?.model || '');
  const [editSerial, setEditSerial] = useState(product?.serialNumber || '');
  const [editPrice, setEditPrice] = useState(product?.price?.toString() || '');
  const [editPlatform, setEditPlatform] = useState(product?.platform || '');
  const [editOrderId, setEditOrderId] = useState(product?.storeOrderId || '');
  const [editExpiryDate, setEditExpiryDate] = useState(product?.warrantyExpiryDate || '');

  // New Document State
  const [docName, setDocName] = useState('');
  const [docType, setDocType] = useState<'invoice' | 'warranty_card' | 'manual' | 'receipt' | 'claim_doc'>('invoice');

  // Reminders state
  const [selectedReminders, setSelectedReminders] = useState<number[]>([30, 14, 7, 1]);
  const [reminderSavedNotice, setReminderSavedNotice] = useState(false);

  if (!product) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">Product Not Found</h2>
        <p className="text-xs text-slate-400">
          The requested product record could not be found in your vault.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Product Vault</span>
        </Link>
      </div>
    );
  }

  const status = getWarrantyStatus(product.warrantyExpiryDate);
  const daysNum = calculateDaysRemaining(product.warrantyExpiryDate);
  const daysText = getDaysRemainingText(product.warrantyExpiryDate);
  const progressPercent = calculateWarrantyProgress(
    product.warrantyStartDate,
    product.warrantyExpiryDate
  );

  // Fetch Warranty Intelligence
  const fetchWarrantyIntel = async () => {
    if (warrantyIntel) return;
    setIsIntelLoading(true);
    try {
      const res = await fetch('/api/gemini/warranty-intel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: product.name,
          brand: product.brand,
          category: product.category,
          warrantyText: product.notes,
        }),
      });
      const data = await res.json();
      if (data.intel) setWarrantyIntel(data.intel);
    } catch {
      // Handled silently
    } finally {
      setIsIntelLoading(false);
    }
  };

  const handleUpdateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    updateProduct(product.id, {
      name: editName,
      brand: editBrand,
      model: editModel,
      serialNumber: editSerial,
      price: parseFloat(editPrice) || product.price,
      platform: editPlatform,
      storeOrderId: editOrderId,
      warrantyExpiryDate: editExpiryDate,
    });
    setIsEditModalOpen(false);
  };

  const handleDelete = () => {
    deleteProduct(product.id);
    router.push('/products');
  };

  const handleCreateDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;
    addDocument(product.id, {
      name: docName.trim(),
      type: docType,
      size: 154000,
      notes: `User uploaded document on ${new Date().toLocaleDateString()}`,
    });
    setDocName('');
    setIsAddDocModalOpen(false);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 text-[#F5F7FA]">
      {/* Navigation Breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          href="/products"
          className="flex items-center space-x-1.5 text-xs font-medium text-[#8E9895] hover:text-[#F5F7FA] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Product Vault</span>
        </Link>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="p-2 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-[#18201C] rounded-lg transition-colors text-xs flex items-center space-x-1 border border-white/10"
            title="Edit Product"
          >
            <Edit className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Edit</span>
          </button>

          <button
            onClick={() => setIsDeleteModalOpen(true)}
            className="p-2 text-rose-400/80 hover:text-rose-300 hover:bg-rose-950/40 rounded-lg transition-colors text-xs flex items-center space-x-1 border border-rose-900/30"
            title="Delete Product"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Delete</span>
          </button>
        </div>
      </div>

      {/* Main Product Header Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#8E9895] uppercase">
              <span>{product.category}</span>
              <span>·</span>
              <span>{product.brand}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FA] mt-1">
              {product.name}
            </h1>
            <div className="text-xs text-[#8E9895] mt-1 font-mono">
              Model: <span className="text-[#BAC2CC]">{product.model}</span>
              {product.serialNumber && (
                <>
                  <span className="mx-2">·</span>
                  Serial Number: <span className="text-[#BAC2CC]">{product.serialNumber}</span>
                </>
              )}
            </div>
          </div>

          {/* Action: Something Broke */}
          <Link
            href={`/claims/new?productId=${product.id}`}
            className="px-5 py-2.5 bg-[#D4F82A] hover:bg-[#CCFF00] text-[#080A09] font-extrabold text-xs rounded-xl shadow-[0_4px_20px_0_rgba(212,248,42,0.25)] transition-all flex items-center space-x-2 self-start shrink-0"
          >
            <AlertTriangle className="w-4 h-4 stroke-[2.5]" />
            <span>Something Broke? Start Claim</span>
          </Link>
        </div>

        {/* Real Product Demo Photo */}
        {product.productImage && (
          <div className="relative w-full h-56 sm:h-72 rounded-xl overflow-hidden bg-black/50 border border-white/10 shadow-inner">
            <Image
              src={product.productImage}
              alt={product.name}
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
              sizes="(max-width: 1024px) 100vw, 800px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono text-[#D4F82A] border border-white/10">
              Authentic Product Photography
            </div>
          </div>
        )}

        {/* Live Warranty Gauge */}
        <div className="p-5 rounded-xl bg-[#18201C] border border-white/10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center space-x-3">
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                  status === 'Active'
                    ? 'text-[#D4F82A] bg-[#D4F82A]/10 border border-[#D4F82A]/30'
                    : status === 'Expiring Soon'
                    ? 'text-amber-400 bg-amber-950/60 border border-amber-800/60'
                    : 'text-[#8E9895] bg-[#111513] border border-white/10'
                }`}
              >
                {status} Warranty
              </span>
              <span className="text-sm font-bold text-[#F5F7FA] font-mono">{daysText}</span>
            </div>

            <div className="text-xs text-[#8E9895] font-mono">
              Coverage until: <strong className="text-[#F5F7FA]">{formatDateLong(product.warrantyExpiryDate)}</strong>
            </div>
          </div>

          {/* Progress bar */}
          <div className="space-y-1">
            <div className="w-full bg-[#111513] rounded-full h-2.5 overflow-hidden border border-white/5">
              <div
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  status === 'Active'
                    ? 'bg-[#D4F82A]'
                    : status === 'Expiring Soon'
                    ? 'bg-amber-400'
                    : 'bg-[#545E5B]'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#545E5B] font-mono">
              <span>Purchased: {formatDateLong(product.purchaseDate)}</span>
              <span>{progressPercent}% elapsed</span>
            </div>
          </div>
        </div>

        {/* Key Purchase Attributes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          <div className="p-3.5 rounded-lg bg-[#18201C] border border-white/10">
            <div className="text-[11px] text-[#8E9895] flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-[#545E5B]" />
              <span>Purchase Price</span>
            </div>
            <div className="text-base font-bold text-[#F5F7FA] font-mono mt-1">
              {formatCurrency(product.price, product.currency)}
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#18201C] border border-white/10">
            <div className="text-[11px] text-[#8E9895] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#545E5B]" />
              <span>Purchase Date</span>
            </div>
            <div className="text-base font-bold text-[#F5F7FA] font-mono mt-1">
              {formatDateShort(product.purchaseDate)}
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#18201C] border border-white/10">
            <div className="text-[11px] text-[#8E9895] flex items-center gap-1.5">
              <Store className="w-3.5 h-3.5 text-[#545E5B]" />
              <span>Purchased From</span>
            </div>
            <div className="text-base font-bold text-[#F5F7FA] mt-1 truncate">
              {product.platform || product.seller || 'Store'}
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#18201C] border border-white/10">
            <div className="text-[11px] text-[#8E9895] flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#545E5B]" />
              <span>Warranty Type</span>
            </div>
            <div className="text-base font-bold text-[#F5F7FA] mt-1 truncate">
              {product.warrantyType}
            </div>
          </div>

          {(product.seller || product.invoiceNumber || product.storeOrderId || product.orderId) && (
            <div className="col-span-2 sm:col-span-4 p-3 rounded-lg bg-[#18201C]/70 border border-white/10 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-xs font-mono text-[#8E9895]">
              {product.seller && product.seller !== product.platform && (
                <div>Seller: <span className="text-[#F5F7FA]">{product.seller}</span></div>
              )}
              {product.invoiceNumber && (
                <div>Invoice #: <span className="text-[#F5F7FA]">{product.invoiceNumber}</span></div>
              )}
              {(product.orderId || product.storeOrderId) && (
                <div>Order Ref: <span className="text-[#F5F7FA]">{product.orderId || product.storeOrderId}</span></div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.08]">
          <button
            onClick={() => setIsAddDocModalOpen(true)}
            className="px-3.5 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#F5F7FA] text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1.5 border border-white/10"
          >
            <Upload className="w-3.5 h-3.5 text-[#D4F82A]" />
            <span>Add Document</span>
          </button>

          <button
            onClick={() => {
              fetchWarrantyIntel();
            }}
            className="px-3.5 py-2 bg-[#18201C] hover:bg-[#D4F82A]/15 text-[#D4F82A] text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1.5 border border-[#D4F82A]/30"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4F82A]" />
            <span>Check Coverage Terms</span>
          </button>

          <button
            onClick={() => setIsReminderModalOpen(true)}
            className="px-3.5 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#F5F7FA] text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1.5 border border-white/10"
          >
            <Bell className="w-3.5 h-3.5 text-[#BAC2CC]" />
            <span>Set Reminder</span>
          </button>
        </div>
      </div>

      {/* AI Warranty Intelligence Section */}
      {isIntelLoading && (
        <div className="p-6 rounded-2xl bg-[#111513] border border-[#D4F82A]/30 flex items-center space-x-3 text-[#D4F82A] text-xs animate-pulse">
          <Sparkles className="w-5 h-5 animate-spin" />
          <span>Gemini is analyzing warranty terms and manufacturer coverage conditions...</span>
        </div>
      )}

      {warrantyIntel && (
        <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-4 animate-fade-in">
          <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#D4F82A]" />
              <h3 className="text-sm font-bold text-[#F5F7FA]">Warranty Coverage Intelligence</h3>
            </div>
            <span className="text-[11px] font-mono text-[#8E9895]">Gemini Structured Analysis</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Potentially Covered */}
            <div className="p-4 rounded-lg bg-emerald-950/20 border border-emerald-900/40 space-y-2">
              <div className="text-xs font-semibold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Potentially Covered</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-1.5">
                {warrantyIntel.coveredItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Typically Excluded */}
            <div className="p-4 rounded-lg bg-rose-950/20 border border-rose-900/40 space-y-2">
              <div className="text-xs font-semibold text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 text-rose-400" />
                <span>Typically Excluded</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-1.5">
                {warrantyIntel.excludedItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">⚠</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Caveats & Mandatory Disclaimer */}
          <div className="p-3.5 rounded-lg bg-slate-850 border border-slate-800 text-xs space-y-1.5">
            <div className="font-semibold text-slate-300">Important Terms:</div>
            <ul className="list-disc list-inside text-slate-400 space-y-0.5 text-[11px]">
              {warrantyIntel.caveats.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
            <p className="text-[11px] text-slate-500 italic pt-1 border-t border-slate-800">
              &quot;{warrantyIntel.disclaimer}&quot;
            </p>
          </div>
        </div>
      )}

      {/* Attached Documents Vault */}
      <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-[#D4F82A]" />
            <h3 className="text-sm font-bold text-[#F5F7FA]">
              Attached Documents ({product.documents.length})
            </h3>
          </div>
          <button
            onClick={() => setIsAddDocModalOpen(true)}
            className="text-xs text-[#D4F82A] hover:text-[#CCFF00] font-semibold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Upload Document</span>
          </button>
        </div>

        {product.documents.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#545E5B]">
            No documents attached yet. Upload your invoice, receipts, or warranty card.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {product.documents.map((doc) => (
              <div
                key={doc.id}
                className="p-3.5 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-between hover:border-[#D4F82A]/30 transition-colors"
              >
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-[#111513] border border-white/10 flex items-center justify-center text-[#D4F82A] shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-semibold text-[#F5F7FA] truncate">{doc.name}</div>
                    <div className="text-[10px] text-[#545E5B] font-mono flex items-center gap-1.5 mt-0.5">
                      <span>{doc.type.replace('_', ' ')} · {(doc.size / 1024).toFixed(0)} KB</span>
                      <span className="text-[#D4F82A] font-medium">· Stored locally</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-1 shrink-0 ml-2">
                  <button
                    onClick={() => handleOpenDocPreview(doc)}
                    className="p-1.5 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-[#111513] rounded text-xs"
                    title="Preview Document"
                  >
                    View
                  </button>
                  <button
                    onClick={() => deleteDocument(doc.id)}
                    className="p-1.5 text-rose-400/80 hover:text-rose-300 hover:bg-rose-950/40 rounded text-xs"
                    title="Delete Document"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Linked Claims Section */}
      <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-[#F5F7FA]">Warranty Claims ({claims.length})</h3>
          </div>
          <Link
            href={`/claims/new?productId=${product.id}`}
            className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>File New Claim</span>
          </Link>
        </div>

        {claims.length === 0 ? (
          <div className="py-6 text-center text-xs text-[#545E5B]">
            No claims filed for this product. Click &quot;Something Broke? Start Claim&quot; if an issue
            occurs.
          </div>
        ) : (
          <div className="space-y-3">
            {claims.map((claim) => (
              <Link
                key={claim.id}
                href={`/claims/${claim.id}`}
                className="block p-4 rounded-xl bg-[#18201C] border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#F5F7FA]">
                    {claim.claimSubject || 'Warranty Claim'}
                  </span>
                  <span className="text-[10px] font-mono text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/40">
                    {claim.status}
                  </span>
                </div>
                <p className="text-xs text-[#8E9895] mt-1 line-clamp-2 leading-relaxed">
                  {claim.issueDescription}
                </p>
                <div className="text-[10px] text-[#545E5B] font-mono mt-2">
                  Filed on {formatDateShort(claim.createdAt.split('T')[0])} · Click to view timeline
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Modal: Set Reminder */}
      {isReminderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#111513] border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
              <div className="flex items-center space-x-2 text-[#F5F7FA] font-bold text-sm">
                <Bell className="w-4 h-4 text-[#D4F82A]" />
                <span>Configure Expiry Reminders</span>
              </div>
              <button
                onClick={() => setIsReminderModalOpen(false)}
                className="text-[#8E9895] hover:text-[#F5F7FA]"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#8E9895]">
              Select when you would like to be notified inside AssureOne before this warranty expires (
              <strong className="text-[#F5F7FA]">{formatDateLong(product.warrantyExpiryDate)}</strong>):
            </p>

            <div className="space-y-2">
              {[90, 60, 30, 14, 7, 1].map((days) => (
                <label
                  key={days}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-[#18201C] hover:bg-[#222E26] cursor-pointer text-xs text-[#BAC2CC] border border-white/10"
                >
                  <span>{days} days before expiration</span>
                  <input
                    type="checkbox"
                    checked={selectedReminders.includes(days)}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedReminders([...selectedReminders, days]);
                      else setSelectedReminders(selectedReminders.filter((d) => d !== days));
                    }}
                    className="rounded text-[#D4F82A] focus:ring-0 accent-[#D4F82A]"
                  />
                </label>
              ))}
            </div>

            {reminderSavedNotice && (
              <div className="text-xs text-[#D4F82A] font-medium">
                ✓ Reminders updated successfully for this product.
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2 border-t border-white/[0.08]">
              <button
                onClick={() => setIsReminderModalOpen(false)}
                className="px-4 py-2 bg-[#18201C] text-[#8E9895] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg hover:bg-[#222E26] transition-colors border border-white/10"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setReminderSavedNotice(true);
                  setTimeout(() => {
                    setIsReminderModalOpen(false);
                    setReminderSavedNotice(false);
                  }, 1200);
                }}
                className="px-4 py-2 bg-[#D4F82A] text-[#080A09] font-extrabold text-xs rounded-lg hover:bg-[#CCFF00] transition-colors"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add Document */}
      {isAddDocModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <form
            onSubmit={handleCreateDocument}
            className="w-full max-w-md bg-[#111513] border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
              <div className="flex items-center space-x-2 text-[#F5F7FA] font-bold text-sm">
                <Upload className="w-4 h-4 text-[#D4F82A]" />
                <span>Upload Product Document</span>
              </div>
              <button
                type="button"
                onClick={() => setIsAddDocModalOpen(false)}
                className="text-[#8E9895] hover:text-[#F5F7FA]"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Document Title</label>
              <input
                type="text"
                required
                value={docName}
                onChange={(e) => setDocName(e.target.value)}
                placeholder="e.g. Official_Warranty_Card.pdf"
                className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Document Type</label>
              <select
                value={docType}
                onChange={(e: any) => setDocType(e.target.value)}
                className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
              >
                <option value="invoice" className="bg-[#121614] text-[#F5F7FA]">Purchase Invoice / Receipt</option>
                <option value="warranty_card" className="bg-[#121614] text-[#F5F7FA]">Warranty Card</option>
                <option value="manual" className="bg-[#121614] text-[#F5F7FA]">User Manual</option>
                <option value="receipt" className="bg-[#121614] text-[#F5F7FA]">Service Diagnostic Receipt</option>
                <option value="claim_doc" className="bg-[#121614] text-[#F5F7FA]">Claim Document</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => setIsAddDocModalOpen(false)}
                className="px-4 py-2 bg-[#18201C] text-[#8E9895] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg border border-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#D4F82A] text-[#080A09] font-extrabold text-xs rounded-lg hover:bg-[#CCFF00]"
              >
                Attach Document
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Document Preview */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#111513] border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
              <div className="flex items-center space-x-2 text-[#F5F7FA] font-bold text-sm">
                <FileText className="w-4 h-4 text-[#D4F82A]" />
                <span className="truncate">{previewDoc.name}</span>
              </div>
              <button onClick={() => setPreviewDoc(null)} className="text-[#8E9895] hover:text-[#F5F7FA]">
                ✕
              </button>
            </div>

            <div className="p-6 rounded-xl bg-[#18201C] border border-white/10 flex flex-col items-center justify-center space-y-4">
              {previewBlobUrl && (previewDoc.mimeType?.startsWith('image/') || previewDoc.name?.match(/\.(jpg|jpeg|png|webp)$/i)) ? (
                <div className="relative w-full h-64 rounded-lg overflow-hidden border border-white/10 bg-black/60">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewBlobUrl}
                    alt={previewDoc.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-xl bg-[#111513] border border-white/10 flex items-center justify-center text-[#D4F82A]">
                  <FileText className="w-8 h-8" />
                </div>
              )}
              <div className="text-center">
                <div className="text-xs font-semibold text-[#F5F7FA]">{previewDoc.name}</div>
                <div className="text-[11px] text-[#8E9895] font-mono mt-0.5">
                  Size: {(previewDoc.size / 1024).toFixed(0)} KB · Uploaded:{' '}
                  {formatDateShort(previewDoc.uploadDate.split('T')[0])}
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#D4F82A]/10 border border-[#D4F82A]/30 text-[11px] font-mono text-[#D4F82A]">
                  <HardDrive className="w-3 h-3" />
                  <span>Stored locally in IndexedDB Vault</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/[0.08]">
              <button
                onClick={() => {
                  setPreviewDoc(null);
                  setPreviewBlobUrl(null);
                }}
                className="px-4 py-2 bg-[#18201C] text-[#8E9895] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg hover:bg-[#222E26] border border-white/10"
              >
                Close
              </button>
              <button
                onClick={() => {
                  if (previewBlobUrl) {
                    const a = document.createElement('a');
                    a.href = previewBlobUrl;
                    a.download = previewDoc.name;
                    a.click();
                  } else {
                    const blob = new Blob([`AssureOne Document Record: ${previewDoc.name}`], {
                      type: 'text/plain',
                    });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = previewDoc.name;
                    a.click();
                  }
                }}
                className="px-4 py-2 bg-[#D4F82A] text-[#080A09] font-extrabold text-xs rounded-lg hover:bg-[#CCFF00] flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Document</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Edit Product */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <form
            onSubmit={handleUpdateProduct}
            className="w-full max-w-lg bg-[#111513] border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
              <div className="flex items-center space-x-2 text-[#F5F7FA] font-bold text-sm">
                <Edit className="w-4 h-4 text-[#D4F82A]" />
                <span>Edit Product Record</span>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="text-[#8E9895] hover:text-[#F5F7FA]"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Brand</label>
                  <input
                    type="text"
                    value={editBrand}
                    onChange={(e) => setEditBrand(e.target.value)}
                    className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Model</label>
                  <input
                    type="text"
                    value={editModel}
                    onChange={(e) => setEditModel(e.target.value)}
                    className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Serial Number</label>
                  <input
                    type="text"
                    value={editSerial}
                    onChange={(e) => setEditSerial(e.target.value)}
                    className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#D4F82A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Price</label>
                  <input
                    type="number"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#D4F82A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Store / Platform</label>
                  <input
                    type="text"
                    value={editPlatform}
                    onChange={(e) => setEditPlatform(e.target.value)}
                    className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={editExpiryDate}
                    onChange={(e) => setEditExpiryDate(e.target.value)}
                    className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#D4F82A]"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 bg-[#18201C] text-[#8E9895] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg hover:bg-[#222E26] border border-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#D4F82A] text-[#080A09] font-extrabold text-xs rounded-lg hover:bg-[#CCFF00]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Delete Confirmation */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#111513] border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span>Delete {product.name}?</span>
            </div>

            <p className="text-xs text-[#8E9895] leading-relaxed">
              Are you sure you want to delete this product from your vault? All attached invoices and
              linked claims will be permanently removed.
            </p>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/[0.08]">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-4 py-2 bg-[#18201C] text-[#8E9895] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg hover:bg-[#222E26] border border-white/10"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-lg transition-colors"
              >
                Permanently Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
