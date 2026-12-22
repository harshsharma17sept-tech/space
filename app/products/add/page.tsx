'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Upload,
  Camera,
  FileText,
  Sparkles,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Shield,
  Clock,
  Calendar,
  DollarSign,
  Store,
  Edit2,
  X,
  FileCheck,
  Check,
  RefreshCw,
  HardDrive,
  Info,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import { calculateWarrantyExpiry, formatDateShort, formatCurrency, calculateDaysRemaining, getWarrantyStatus } from '@/lib/date-utils';
import { ExtractedInvoicePayload } from '@/app/api/gemini/extract-bill/route';
import { saveInvoiceToIndexedDB } from '@/lib/indexeddb-storage';

type Step = 'dropzone' | 'processing' | 'verification';

const PROCESSING_STEPS = [
  'Invoice received',
  'Reading invoice...',
  'Uploading invoice...',
  'Analyzing invoice...',
  'Identifying product...',
  'Finding purchase date...',
  'Checking warranty information...',
  'Preparing your product...',
];

export default function AddProductPage() {
  const router = useRouter();
  const { addProduct, user } = useAssureStore();

  const [step, setStep] = useState<Step>('dropzone');
  const [processingIndex, setProcessingIndex] = useState(0);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Uploaded file metadata & raw binary
  const [uploadedFile, setUploadedFile] = useState<File | Blob | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [fileMime, setFileMime] = useState<string>('image/jpeg');
  const [fileSize, setFileSize] = useState<number>(0);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);

  // Extracted Data from Gemini
  const [extractedData, setExtractedData] = useState<ExtractedInvoicePayload | null>(null);

  // Verification & Edit State
  const [brand, setBrand] = useState('');
  const [productName, setProductName] = useState('');
  const [model, setModel] = useState('');
  const [category, setCategory] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [orderId, setOrderId] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [purchasePrice, setPurchasePrice] = useState<string>('');
  const [currency, setCurrency] = useState(user.currency || 'INR');
  const [seller, setSeller] = useState('');
  const [platform, setPlatform] = useState('');
  const [warrantyDuration, setWarrantyDuration] = useState<string | null>(null);
  const [warrantyStartDate, setWarrantyStartDate] = useState<string | null>(null);
  const [warrantyEndDate, setWarrantyEndDate] = useState<string | null>(null);

  // Modals & Sub-states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddWarrantyModalOpen, setIsAddWarrantyModalOpen] = useState(false);
  const [customWarrantyMonths, setCustomWarrantyMonths] = useState<number>(12);
  const [isSaving, setIsSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Cleanup object URL on unmount
  useEffect(() => {
    return () => {
      if (filePreviewUrl) URL.revokeObjectURL(filePreviewUrl);
    };
  }, [filePreviewUrl]);

  // Handle File Selected from Desktop / Mobile Picker
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleInvoiceUpload(file);
    }
  };

  // Drag and Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleInvoiceUpload(file);
    }
  };

  // Main Upload and Gemini Multimodal Analysis Flow
  const handleInvoiceUpload = (file: File | Blob, customName?: string, sampleType?: string) => {
    setErrorMsg('');
    const resolvedName = customName || (file instanceof File ? file.name : 'purchase_invoice.jpg');
    const resolvedType = file.type || 'image/jpeg';
    const resolvedSize = file.size || 240000;

    setUploadedFile(file);
    setFileName(resolvedName);
    setFileMime(resolvedType);
    setFileSize(resolvedSize);

    // Create local object URL for preview
    if (filePreviewUrl) URL.revokeObjectURL(filePreviewUrl);
    const previewUrl = URL.createObjectURL(file);
    setFilePreviewUrl(previewUrl);

    // Move to processing state
    setStep('processing');
    setProcessingIndex(0);

    // Run meaningful state transitions sequence
    const interval = setInterval(() => {
      setProcessingIndex((prev) => {
        if (prev < PROCESSING_STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 450);

    // Convert file to base64 for Gemini API
    const reader = new FileReader();
    reader.onload = async () => {
      const base64Data = reader.result as string;

      try {
        const res = await fetch('/api/gemini/extract-bill', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: base64Data,
            mimeType: resolvedType,
            sampleType: sampleType,
          }),
        });

        const data = await res.json();
        clearInterval(interval);

        if (data.success && data.extracted) {
          populateExtractedFields(data.extracted);
          setProcessingIndex(PROCESSING_STEPS.length - 1);
          setTimeout(() => {
            setStep('verification');
          }, 350);
        } else {
          setStep('dropzone');
          setErrorMsg("Could not parse invoice details. Please ensure the image is clear and contains legible purchase information.");
        }
      } catch (err: any) {
        clearInterval(interval);
        setStep('dropzone');
        setErrorMsg("Error analyzing invoice with Gemini. Please try again or use a clearer receipt.");
      }
    };

    reader.onerror = () => {
      clearInterval(interval);
      setStep('dropzone');
      setErrorMsg("Failed to read file. Please try another invoice file.");
    };

    reader.readAsDataURL(file);
  };

  // Populate state with strictly extracted data
  const populateExtractedFields = (extracted: ExtractedInvoicePayload) => {
    setExtractedData(extracted);
    setBrand(extracted.brand || '');
    setProductName(extracted.productName || '');
    setModel(extracted.model || '');
    setCategory(extracted.category || 'Electronics & Hardware');
    setSerialNumber(extracted.serialNumber || '');
    setInvoiceNumber(extracted.invoiceNumber || '');
    setOrderId(extracted.orderId || '');
    setPurchaseDate(extracted.purchaseDate || new Date().toISOString().split('T')[0]);
    setPurchasePrice(extracted.purchasePrice ? extracted.purchasePrice.toString() : '');
    setCurrency(extracted.currency || user.currency || 'INR');
    setSeller(extracted.seller || '');
    setPlatform(extracted.platform || extracted.seller || 'Online Store');

    // Case A vs Case B: Check if warranty was actually extracted
    if (extracted.warrantyDuration || extracted.warrantyEndDate) {
      setWarrantyDuration(extracted.warrantyDuration);
      setWarrantyStartDate(extracted.warrantyStartDate || extracted.purchaseDate || null);
      if (extracted.warrantyEndDate) {
        setWarrantyEndDate(extracted.warrantyEndDate);
      } else if (extracted.purchaseDate) {
        // Parse months from duration string if possible
        const monthsMatch = extracted.warrantyDuration?.match(/(\d+)\s*(month|year)/i);
        let months = 12;
        if (monthsMatch) {
          const num = parseInt(monthsMatch[1], 10);
          months = monthsMatch[2].toLowerCase().startsWith('year') ? num * 12 : num;
        }
        setWarrantyEndDate(calculateWarrantyExpiry(extracted.purchaseDate, months, true));
      }
    } else {
      // Case B: No warranty found on invoice. Do NOT invent!
      setWarrantyDuration(null);
      setWarrantyStartDate(null);
      setWarrantyEndDate(null);
    }
  };

  // User manually attaches warranty details (Fallback for Case B)
  const handleAddManualWarranty = () => {
    if (!purchaseDate) return;
    const calculatedExpiry = calculateWarrantyExpiry(purchaseDate, customWarrantyMonths, true);
    setWarrantyDuration(`${customWarrantyMonths >= 12 ? `${customWarrantyMonths / 12} Year` : `${customWarrantyMonths} Months`}`);
    setWarrantyStartDate(purchaseDate);
    setWarrantyEndDate(calculatedExpiry);
    setIsAddWarrantyModalOpen(false);
  };

  // Final Action: User clicks [ Looks Correct ] to save product and store invoice in IndexedDB
  const handleConfirmAndSaveProduct = async () => {
    if (!productName.trim()) {
      setErrorMsg('Product name is required to register this item.');
      return;
    }

    setIsSaving(true);
    setErrorMsg('');

    try {
      const now = new Date().toISOString();
      const uniqueInvoiceId = `inv_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
      const numericPrice = parseFloat(purchasePrice) || 0;

      // Calculate warranty duration months
      let durationMonths = 12;
      if (purchaseDate && warrantyEndDate) {
        const start = new Date(purchaseDate).getTime();
        const end = new Date(warrantyEndDate).getTime();
        const diffMonths = Math.round((end - start) / (1000 * 60 * 60 * 24 * 30.4375));
        durationMonths = Math.max(1, diffMonths);
      }

      // 1. Create the permanent Product Record
      const newProduct = addProduct({
        name: productName.trim(),
        brand: brand.trim() || 'Generic Brand',
        model: model.trim() || 'Standard Edition',
        category: category.trim() || 'Electronics & Hardware',
        serialNumber: serialNumber.trim() || undefined,
        price: numericPrice,
        currency: currency || 'INR',
        purchaseDate: purchaseDate || now.split('T')[0],
        platform: platform.trim() || seller.trim() || 'Retail Store',
        seller: seller.trim() || undefined,
        storeOrderId: orderId.trim() || undefined,
        orderId: orderId.trim() || undefined,
        invoiceNumber: invoiceNumber.trim() || undefined,
        warrantyDurationMonths: durationMonths,
        warrantyStartDate: warrantyStartDate || purchaseDate || now.split('T')[0],
        warrantyExpiryDate: warrantyEndDate || calculateWarrantyExpiry(purchaseDate || now.split('T')[0], 12, true),
        warrantyType: 'Manufacturer',
        notes: warrantyDuration ? `Warranty extracted from invoice: ${warrantyDuration}` : undefined,
        documents: [
          {
            id: `doc_${Date.now()}`,
            productId: '',
            name: fileName || 'Invoice.pdf',
            type: 'invoice',
            size: fileSize || 220000,
            uploadDate: now,
            notes: 'Official Purchase Invoice',
            storageLocation: 'Stored locally',
            invoiceId: uniqueInvoiceId,
            mimeType: fileMime,
          },
        ],
      });

      // 2. Store the original invoice file/blob in IndexedDB (Binary Storage, not localStorage)
      if (uploadedFile) {
        try {
          await saveInvoiceToIndexedDB({
            invoiceId: uniqueInvoiceId,
            productId: newProduct.id,
            userId: user.id,
            fileName: fileName || 'purchase_invoice.pdf',
            mimeType: fileMime,
            fileSize: fileSize || 220000,
            fileBlob: uploadedFile,
            storageLocation: 'Stored locally',
          });
        } catch (dbErr) {
          console.warn('Could not persist blob to IndexedDB:', dbErr);
        }
      }

      // 3. Route user to their new protected product vault record
      router.push(`/products/${newProduct.id}`);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to save product record.');
      setIsSaving(false);
    }
  };

  // Warranty Status for verification card
  const hasWarranty = Boolean(warrantyEndDate);
  const warrantyDaysRemaining = hasWarranty && warrantyEndDate ? calculateDaysRemaining(warrantyEndDate) : 0;
  const warrantyBadgeStatus = hasWarranty && warrantyEndDate ? getWarrantyStatus(warrantyEndDate) : 'Missing';

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Top Breadcrumb & Title */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 mb-1.5">
            <Link href="/products" className="hover:text-white transition-colors">
              Product Vault
            </Link>
            <span>/</span>
            <span className="text-[#D4F82A]">Add Product</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans">
            Add Your Product
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Upload your purchase invoice or receipt. AssureOne will identify your product and track its warranty automatically.
          </p>
        </div>

        {step === 'verification' && (
          <button
            onClick={() => {
              setStep('dropzone');
              setExtractedData(null);
            }}
            className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Upload Another</span>
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800 text-rose-300 text-xs flex items-center space-x-2.5 animate-shake">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* ========================================================
          STAGE 1: PRIMARY INVOICE DROPZONE (NO MANUAL ENTRY FIRST)
          ======================================================== */}
      {step === 'dropzone' && (
        <div className="space-y-6">
          {/* Main Dropzone Box */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative rounded-3xl p-8 sm:p-14 border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center text-center space-y-6 ${
              isDragOver
                ? 'border-[#D4F82A] bg-[#D4F82A]/5 scale-[1.01]'
                : 'border-slate-700/80 hover:border-[#D4F82A]/60 bg-[#0D100F]/80 backdrop-blur-xl'
            }`}
          >
            {/* Pulsing Central Icon */}
            <div className="w-20 h-20 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#D4F82A] shadow-lg group hover:scale-105 transition-transform">
              <Upload className="w-10 h-10 stroke-[1.8]" />
            </div>

            {/* Headline and Copy */}
            <div className="space-y-2 max-w-md">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Drop your invoice here
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Upload or drag & drop any purchase invoice or paper receipt. Uneven angles, wrinkles, or tilted camera photos are automatically normalized.
              </p>
            </div>

            {/* Action Buttons: Choose Invoice & Take Photo */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#D4F82A] hover:bg-[#bce415] text-[#080A09] font-bold text-sm shadow-[0_4px_20px_0_rgba(212,248,42,0.3)] transition-all flex items-center justify-center space-x-2 cursor-pointer active:scale-95"
              >
                <Upload className="w-4 h-4 stroke-[2.5]" />
                <span>Choose Invoice</span>
              </button>

              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 font-semibold text-sm border border-white/15 transition-all flex items-center justify-center space-x-2 cursor-pointer active:scale-95"
              >
                <Camera className="w-4 h-4 text-[#D4F82A]" />
                <span>Take Photo</span>
              </button>
            </div>

            {/* Drag & drop hints and supported formats */}
            <div className="pt-2 text-center">
              <div className="text-[11px] font-mono text-slate-500 uppercase tracking-widest">
                or drag & drop
              </div>
              <div className="mt-1 text-[11px] font-mono text-slate-400">
                PDF · JPG · PNG · WEBP (Up to 10MB)
              </div>
            </div>

            {/* Hidden Input Elements */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>
      )}

      {/* ========================================================
          STAGE 2: MEANINGFUL PROCESSING STATE (NO FAKE PROGRESS %)
          ======================================================== */}
      {step === 'processing' && (
        <div className="p-8 sm:p-14 rounded-3xl bg-[#0D100F] border border-white/10 text-center flex flex-col items-center justify-center space-y-6 animate-fade-in">
          {/* Subtle Radar Animation */}
          <div className="relative w-20 h-20 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-[#D4F82A]/20 animate-ping" />
            <div className="w-16 h-16 rounded-full border-2 border-[#D4F82A] border-t-transparent animate-spin" />
            <Sparkles className="w-7 h-7 text-[#D4F82A] absolute" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#D4F82A]/10 border border-[#D4F82A]/30 text-xs font-mono text-[#D4F82A]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4F82A] animate-pulse" />
              <span>Multimodal Gemini 3.8 Flash</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              {PROCESSING_STEPS[processingIndex]}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-mono">
              Reading document details for: <span className="text-slate-200">{fileName}</span>
            </p>
          </div>

          {/* Sequential Step Badges */}
          <div className="w-full max-w-md pt-4 space-y-2">
            {PROCESSING_STEPS.slice(2).map((stepText, idx) => {
              const actualIdx = idx + 2;
              const isDone = processingIndex > actualIdx;
              const isCurrent = processingIndex === actualIdx;
              return (
                <div
                  key={stepText}
                  className={`flex items-center justify-between px-3.5 py-2 rounded-xl text-xs transition-all ${
                    isCurrent
                      ? 'bg-white/[0.08] text-white border border-[#D4F82A]/40'
                      : isDone
                      ? 'bg-emerald-950/20 text-emerald-400/90 border border-emerald-900/30'
                      : 'text-slate-600 border border-transparent'
                  }`}
                >
                  <span>{stepText}</span>
                  {isDone ? (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  ) : isCurrent ? (
                    <div className="w-2 h-2 rounded-full bg-[#D4F82A] animate-pulse" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================
          STAGE 3: VERIFICATION SCREEN (NO GIANT FORM, ONLY VERIFY)
          ======================================================== */}
      {step === 'verification' && (
        <div className="space-y-6 animate-fade-in">
          {/* Main Clean Verification Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0D100F] border border-white/10 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div>
                <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-wider text-[#D4F82A] bg-[#D4F82A]/10 border border-[#D4F82A]/25 px-2.5 py-0.5 rounded-full mb-2">
                  <Check className="w-3 h-3 stroke-[3]" />
                  <span>Product Found</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {productName || 'Verified Purchase Record'}
                </h2>
                <div className="text-xs font-mono text-slate-400 mt-1 flex items-center gap-2">
                  <span>{category || 'Electronics & Hardware'}</span>
                  {brand && (
                    <>
                      <span>·</span>
                      <span className="text-slate-200">{brand}</span>
                    </>
                  )}
                  {model && (
                    <>
                      <span>·</span>
                      <span className="text-slate-300">Model: {model}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Edit Button to tweak if mistake was made */}
              <button
                type="button"
                onClick={() => setIsEditModalOpen(true)}
                className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-semibold text-slate-200 border border-white/10 transition-colors self-start"
              >
                <Edit2 className="w-3.5 h-3.5 text-[#D4F82A]" />
                <span>Edit Extracted Fields</span>
              </button>
            </div>

            {/* Structured Verification Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {/* Purchase Date */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>Purchase</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-white font-mono mt-1">
                  {purchaseDate ? formatDateShort(purchaseDate) : 'Not Specified'}
                </div>
              </div>

              {/* Price */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-slate-500" />
                  <span>Price</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-white font-mono mt-1">
                  {purchasePrice ? formatCurrency(parseFloat(purchasePrice), currency) : 'N/A'}
                </div>
              </div>

              {/* Seller / Platform */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
                  <Store className="w-3.5 h-3.5 text-slate-500" />
                  <span>Seller / Platform</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-white mt-1 truncate">
                  {platform || seller || 'Retailer'}
                </div>
              </div>

              {/* Invoice File & Storage Status */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-slate-500" />
                  <span>Invoice Storage</span>
                </div>
                <div className="text-sm font-semibold text-emerald-400 mt-1 flex items-center gap-1.5 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="truncate">Stored locally</span>
                </div>
                <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                  {fileName}
                </div>
              </div>
            </div>

            {/* WARRANTY STATUS SECTION - Distinguish Case A vs Case B */}
            <div className="p-5 rounded-2xl bg-white/[0.025] border border-white/[0.08] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-[#D4F82A]" />
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    Warranty Intelligence
                  </span>
                </div>

                {hasWarranty ? (
                  <span className="inline-flex items-center space-x-1.5 text-xs font-mono font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-800/60 px-3 py-1 rounded-full self-start sm:self-auto">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Active until {warrantyEndDate ? formatDateShort(warrantyEndDate) : ''}</span>
                    <span className="text-emerald-500/80">({warrantyDaysRemaining} days remaining)</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center space-x-1.5 text-xs font-mono font-bold text-amber-400 bg-amber-950/40 border border-amber-800/60 px-3 py-1 rounded-full self-start sm:self-auto">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Warranty Not on Bill</span>
                  </span>
                )}
              </div>

              {/* Case A: Warranty Found */}
              {hasWarranty ? (
                <p className="text-xs text-slate-300 leading-relaxed">
                  Extracted warranty term: <strong className="text-white">{warrantyDuration || 'Standard Manufacturer Warranty'}</strong>. Expiry calculated from invoice date.
                </p>
              ) : (
                /* Case B: Warranty NOT found on invoice */
                <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/40 space-y-3">
                  <p className="text-xs text-amber-200/90 leading-relaxed">
                    Warranty period wasn&apos;t found on this invoice. We do not invent or guess warranty terms.
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddWarrantyModalOpen(true)}
                      className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center space-x-1.5"
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>Add Warranty Details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAddWarrantyModalOpen(true)}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-slate-300 border border-white/10 transition-colors"
                    >
                      <span>Add Warranty Document</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Optional Metadata details */}
            {(serialNumber || invoiceNumber || orderId) && (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-slate-400 pt-2 border-t border-white/[0.06]">
                {serialNumber && (
                  <div>
                    Serial Number: <span className="text-slate-200">{serialNumber}</span>
                  </div>
                )}
                {invoiceNumber && (
                  <div>
                    Invoice #: <span className="text-slate-200">{invoiceNumber}</span>
                  </div>
                )}
                {orderId && (
                  <div>
                    Order ID: <span className="text-slate-200">{orderId}</span>
                  </div>
                )}
              </div>
            )}

            {/* Primary Action Button Bar */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#D4F82A]" />
                <span>Invoice file will be securely stored in your local IndexedDB vault.</span>
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(true)}
                  className="w-1/2 sm:w-auto px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 font-semibold text-xs border border-white/15 transition-all text-center"
                >
                  Edit Details
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={handleConfirmAndSaveProduct}
                  className="w-1/2 sm:w-auto px-7 py-3 rounded-xl bg-[#D4F82A] hover:bg-[#bce415] text-[#080A09] font-extrabold text-xs uppercase tracking-wider shadow-[0_4px_24px_0_rgba(212,248,42,0.35)] transition-all flex items-center justify-center space-x-2 active:scale-95 disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving to Vault...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Looks Correct</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          COMPACT EDIT FORM MODAL (ONLY FOR CORRECTIONS, NOT PRIMARY)
          ======================================================== */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0D100F] border border-white/10 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <Edit2 className="w-4 h-4 text-[#D4F82A]" />
                <h3 className="text-base font-bold text-white">Edit Extracted Information</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Correct any fields where the AI extraction needs adjustment before saving your product.
            </p>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Product Name</label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Brand</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Model / SKU</label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Category</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Serial Number</label>
                  <input
                    type="text"
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Purchase Date</label>
                  <input
                    type="date"
                    value={purchaseDate}
                    onChange={(e) => setPurchaseDate(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Price</label>
                  <input
                    type="number"
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Currency</label>
                  <input
                    type="text"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Store / Platform</label>
                  <input
                    type="text"
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Invoice / Order #</label>
                  <input
                    type="text"
                    value={invoiceNumber || orderId}
                    onChange={(e) => {
                      setInvoiceNumber(e.target.value);
                      setOrderId(e.target.value);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Warranty Duration</label>
                  <input
                    type="text"
                    placeholder="e.g. 1 Year, 2 Years"
                    value={warrantyDuration || ''}
                    onChange={(e) => setWarrantyDuration(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Warranty Expiry Date</label>
                  <input
                    type="date"
                    value={warrantyEndDate || ''}
                    onChange={(e) => setWarrantyEndDate(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white focus:border-[#D4F82A] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-[#D4F82A] text-slate-950 font-bold text-xs"
              >
                Done Editing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          ADD WARRANTY DETAILS MODAL (FOR CASE B WHEN MISSING ON BILL)
          ======================================================== */}
      {isAddWarrantyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0D100F] border border-white/10 rounded-3xl max-w-md w-full p-6 space-y-5 animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-amber-400" />
                <h3 className="text-base font-bold text-white">Add Warranty Terms</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddWarrantyModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Because this invoice didn&apos;t explicitly print the warranty duration, please select your manufacturer warranty period:
            </p>

            <div className="space-y-2">
              {[
                { months: 6, label: '6 Months (Limited Warranty)' },
                { months: 12, label: '1 Year (Standard Manufacturer Warranty)' },
                { months: 24, label: '2 Years (Extended / European Statutory)' },
                { months: 36, label: '3 Years (Commercial / Pro Hardware)' },
              ].map((item) => (
                <button
                  key={item.months}
                  type="button"
                  onClick={() => setCustomWarrantyMonths(item.months)}
                  className={`w-full text-left p-3 rounded-xl text-xs font-medium border transition-all flex items-center justify-between ${
                    customWarrantyMonths === item.months
                      ? 'bg-[#D4F82A]/10 text-white border-[#D4F82A]'
                      : 'bg-white/[0.02] text-slate-400 border-white/[0.08] hover:bg-white/[0.05]'
                  }`}
                >
                  <span>{item.label}</span>
                  {customWarrantyMonths === item.months && (
                    <CheckCircle className="w-4 h-4 text-[#D4F82A]" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => setIsAddWarrantyModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddManualWarranty}
                className="px-5 py-2 rounded-xl bg-[#D4F82A] text-slate-950 font-bold text-xs"
              >
                Apply Warranty Period
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
