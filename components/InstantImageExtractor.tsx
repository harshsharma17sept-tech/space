'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Upload,
  FileText,
  Sparkles,
  Copy,
  Check,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Shield,
  RefreshCw,
  HardDrive,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import CinematicButton from './CinematicButton';

export default function InstantImageExtractor() {
  const router = useRouter();
  const { addProduct } = useAssureStore();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [fileBase64, setFileBase64] = useState<string>('');
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Extracted output state
  const [extractedData, setExtractedData] = useState<any | null>(null);
  const [generatedText, setGeneratedText] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const formatTextOutput = (data: any) => {
    return [
      `=============================================`,
      `ASSUREONE AI INVOICE & BILL EXTRACTION REPORT`,
      `=============================================`,
      `Product Name  : ${data.productName || 'N/A'}`,
      `Brand         : ${data.brand || 'N/A'}`,
      `Model Number  : ${data.model || 'N/A'}`,
      `Category      : ${data.category || 'Electronics'}`,
      `Serial Number : ${data.serialNumber || 'N/A'}`,
      `Invoice Number: ${data.invoiceNumber || 'N/A'}`,
      `Purchase Date : ${data.purchaseDate || 'N/A'}`,
      `Purchase Price: ${data.currency || '$'}${data.purchasePrice || '0.00'}`,
      `Seller/Store  : ${data.seller || data.platform || 'Authorized Retailer'}`,
      `Platform      : ${data.platform || 'Online'}`,
      `Warranty Term : ${data.warrantyDuration || '1 Year Standard Warranty'}`,
      `Warranty End  : ${data.warrantyEndDate || 'N/A'}`,
      `Status        : Verified Document Record`,
      `=============================================`,
    ].join('\n');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setFileName(file.name);
    setMimeType(file.type || 'image/jpeg');

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setImagePreview(base64);
      setFileBase64(base64);
      runExtraction(base64, file.type || 'image/jpeg');
    };
    reader.readAsDataURL(file);
  };

  const loadSampleBill = (type: 'sony' | 'macbook' | 'lg') => {
    setErrorMsg(null);
    if (type === 'sony') {
      setFileName('Sony_Audio_Receipt_BestBuy.png');
      setImagePreview('https://picsum.photos/seed/sony-receipt/600/400');
      runExtraction(null, 'image/png', 'sony_headphones');
    } else if (type === 'macbook') {
      setFileName('Apple_Invoice_MacBook_Pro.png');
      setImagePreview('https://picsum.photos/seed/macbook-receipt/600/400');
      runExtraction(null, 'image/png', 'macbook_pro');
    } else {
      setFileName('LG_OLED_Monitor_Amazon_Invoice.png');
      setImagePreview('https://picsum.photos/seed/lg-receipt/600/400');
      runExtraction(null, 'image/png', 'lg_monitor');
    }
  };

  const runExtraction = async (base64Data: string | null, mime: string, sampleKey?: string) => {
    setIsExtracting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/gemini/extract-bill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64Data,
          mimeType: mime,
          sampleType: sampleKey,
        }),
      });

      const data = await res.json();
      if (data.extracted) {
        setExtractedData(data.extracted);
        const textForm = formatTextOutput(data.extracted);
        setGeneratedText(textForm);
      } else {
        throw new Error(data.error || 'Failed to extract text from document');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Unable to process document. Please try again.');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleCopyText = () => {
    if (!generatedText) return;
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToVault = () => {
    if (!extractedData) return;

    const prodId = `prod_${Date.now()}`;
    const purchaseDate = extractedData.purchaseDate || new Date().toISOString().split('T')[0];
    const newProd = addProduct({
      name: extractedData.productName || 'Extracted Hardware Item',
      brand: extractedData.brand || 'Electronics',
      model: extractedData.model || 'Unknown Model',
      category: extractedData.category || 'Other',
      serialNumber: extractedData.serialNumber || undefined,
      purchaseDate,
      price: extractedData.purchasePrice || 0,
      currency: extractedData.currency || 'USD',
      platform: extractedData.platform || extractedData.seller || 'Retailer',
      warrantyDurationMonths: 12,
      warrantyStartDate: purchaseDate,
      warrantyExpiryDate:
        extractedData.warrantyEndDate ||
        new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      warrantyType: 'Manufacturer',
      documents: fileName
        ? [
            {
              id: `doc_${Date.now()}`,
              productId: prodId,
              name: fileName,
              type: 'invoice',
              uploadDate: new Date().toISOString(),
              size: 245000,
            },
          ]
        : [],
    });

    router.push(`/products/${newProd.id}`);
  };

  return (
    <section className="py-16 sm:py-24 border-t border-b border-white/[0.08] relative overflow-hidden bg-dot-matrix">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 text-[11px] font-mono tracking-widest text-[#D4F82A] uppercase font-bold px-3 py-1 rounded-full bg-[#D4F82A]/10 border border-[#D4F82A]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#D4F82A]" />
            <span>AI IMAGE-TO-TEXT EXTRACTION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
            Upload Any Bill. Get Structured Text.
          </h2>
          <p className="text-sm sm:text-base text-[#8E9895]">
            Upload an invoice photo or receipt image. Gemini AI analyzes the typography, serial numbers, and warranty clauses into clear formatted text.
          </p>
        </div>

        {/* Master Two-Column Glassmorphic Workspace */}
        <div className="rounded-[36px] sm:rounded-[44px] bg-[#111513]/90 backdrop-blur-2xl border border-white/[0.1] shadow-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Column 1: Image Upload / Dropzone */}
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs font-mono uppercase text-[#8E9895]">
              <span>1. Upload Purchase Bill / Invoice</span>
              <span className="text-[#D4F82A] font-bold">JPG · PNG · WEBP</span>
            </div>

            {/* Clickable Dropzone */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="relative rounded-3xl border-2 border-dashed border-white/15 hover:border-[#D4F82A]/60 bg-[#080A09]/60 hover:bg-white/[0.02] p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[260px] group overflow-hidden"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileUpload}
                className="hidden"
              />

              {imagePreview ? (
                <div className="relative w-full h-56 rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imagePreview}
                    alt="Invoice Preview"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs font-bold text-white">
                    Click to replace bill image
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#18201C] group-hover:bg-[#D4F82A]/20 border border-white/10 group-hover:border-[#D4F82A]/40 flex items-center justify-center text-[#D4F82A] mx-auto transition-colors">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#F5F7FA]">
                      Click to choose bill photo or drag and drop
                    </div>
                    <p className="text-xs text-[#8E9895] mt-1">
                      Invoices from Amazon, Best Buy, Apple, Flipkart, or physical stores
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Preloaded One-Click Test Samples */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono text-[#8E9895] uppercase">
                Or test with verified sample bills:
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => loadSampleBill('macbook')}
                  className="px-3 py-1.5 rounded-xl bg-[#18201C] hover:bg-[#222E26] text-xs font-mono text-[#BAC2CC] hover:text-[#D4F82A] border border-white/10 transition-colors"
                >
                  📄 Apple MacBook Pro Invoice
                </button>
                <button
                  type="button"
                  onClick={() => loadSampleBill('sony')}
                  className="px-3 py-1.5 rounded-xl bg-[#18201C] hover:bg-[#222E26] text-xs font-mono text-[#BAC2CC] hover:text-[#D4F82A] border border-white/10 transition-colors"
                >
                  📄 Sony WH-1000XM5 Receipt
                </button>
                <button
                  type="button"
                  onClick={() => loadSampleBill('lg')}
                  className="px-3 py-1.5 rounded-xl bg-[#18201C] hover:bg-[#222E26] text-xs font-mono text-[#BAC2CC] hover:text-[#D4F82A] border border-white/10 transition-colors"
                >
                  📄 LG UltraFine Display Bill
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Column 2: AI Generated Text Output */}
          <div className="space-y-5 flex flex-col h-full">
            <div className="flex items-center justify-between text-xs font-mono uppercase text-[#8E9895]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D4F82A]" />
                <span>2. AI Generated Text Form</span>
              </span>
              {generatedText && (
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="text-[#D4F82A] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Text'}</span>
                </button>
              )}
            </div>

            {/* Generated Output Box */}
            <div className="flex-1 min-h-[300px] rounded-3xl bg-[#080A09] border border-white/10 p-5 flex flex-col justify-between font-mono text-xs shadow-inner">
              {isExtracting ? (
                <div className="flex-1 flex flex-col items-center justify-center space-y-4 text-center p-8">
                  <div className="w-12 h-12 rounded-full border-2 border-[#D4F82A] border-t-transparent animate-spin" />
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-[#F5F7FA]">Gemini AI Reading Bill...</div>
                    <p className="text-xs text-[#8E9895]">
                      Analyzing optical text, serial barcode, and warranty coverage clauses
                    </p>
                  </div>
                </div>
              ) : generatedText ? (
                <div className="space-y-4">
                  <textarea
                    rows={12}
                    readOnly
                    value={generatedText}
                    className="w-full bg-transparent text-[#F5F7FA] font-mono text-xs leading-relaxed focus:outline-none resize-none selection:bg-[#D4F82A]/30 selection:text-[#D4F82A]"
                  />

                  {extractedData && (
                    <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-[11px] text-[#8E9895]">
                      <div>
                        Product: <span className="text-[#F5F7FA] font-bold">{extractedData.brand} {extractedData.productName}</span>
                      </div>
                      <div>
                        Serial: <span className="text-[#D4F82A] font-bold">{extractedData.serialNumber || 'Recorded'}</span>
                      </div>
                      <div>
                        Purchase: <span className="text-[#BAC2CC]">{extractedData.purchaseDate}</span>
                      </div>
                      <div>
                        Warranty: <span className="text-emerald-400 font-bold">{extractedData.warrantyDuration || 'Active'}</span>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center space-y-3 text-center p-8 text-[#8E9895]">
                  <FileText className="w-10 h-10 text-[#545E5B]" />
                  <div className="text-xs">
                    No bill extracted yet. Upload an invoice or click one of the verified sample buttons above to generate structured text.
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {generatedText && extractedData && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs text-[#8E9895] font-mono">
                  Ready to link to your warranty tracking vault
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyText}
                    className="px-4 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] font-bold text-xs rounded-xl border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#D4F82A]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Text'}</span>
                  </button>

                  <CinematicButton
                    onClick={handleSaveToVault}
                    variant="primary"
                    size="sm"
                    icon={<ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />}
                  >
                    Save Directly to Vault
                  </CinematicButton>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
