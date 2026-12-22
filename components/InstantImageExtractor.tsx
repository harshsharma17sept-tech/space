'use client';

import React, { useState, useRef, DragEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  Upload,
  FileText,
  Sparkles,
  Copy,
  Check,
  AlertCircle,
  ArrowRight,
  Shield,
  RotateCw,
  Trash2,
  Download,
  Camera,
  Layers,
  CheckCircle2,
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
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'structured' | 'raw' | 'json'>('structured');
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Extracted output state
  const [extractedData, setExtractedData] = useState<any | null>(null);
  const [generatedText, setGeneratedText] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const formatTextOutput = (data: any) => {
    const divider = '=========================================================';
    return [
      divider,
      '       ASSUREONE AI INVOICE & BILL EXTRACTION REPORT     ',
      '           Everything You Own. Assured.                  ',
      divider,
      `Product Name   : ${data.productName || 'N/A'}`,
      `Brand          : ${data.brand || 'N/A'}`,
      `Model Number   : ${data.model || 'N/A'}`,
      `Category       : ${data.category || 'Hardware / Electronics'}`,
      `Serial Number  : ${data.serialNumber || 'N/A'}`,
      `Invoice Number : ${data.invoiceNumber || 'N/A'}`,
      `Order / Ref ID : ${data.orderId || 'N/A'}`,
      `Purchase Date  : ${data.purchaseDate || 'N/A'}`,
      `Purchase Price : ${data.currency || 'USD'} ${data.purchasePrice ?? '0.00'}`,
      `Merchant/Seller: ${data.seller || data.platform || 'Authorized Retailer'}`,
      `Sales Platform : ${data.platform || 'Online'}`,
      divider,
      'WARRANTY ASSESSMENT & COVERAGE:',
      `Coverage Term  : ${data.warrantyDuration || 'Standard Manufacturer Warranty'}`,
      `Effective Start: ${data.warrantyStartDate || data.purchaseDate || 'Purchase Date'}`,
      `Expiration Date: ${data.warrantyEndDate || 'N/A'}`,
      `Status         : Verified Document Optical Record`,
      divider,
      data.itemsSummary ? `Line Items     : ${data.itemsSummary}` : null,
      divider,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const processFile = (file: File) => {
    if (!file) return;

    setErrorMsg(null);
    setFileName(file.name);
    setMimeType(file.type || 'image/jpeg');
    setRotationAngle(0);

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setImagePreview(base64);
      setFileBase64(base64);
      runExtraction(base64, file.type || 'image/jpeg');
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  // Drag and drop event handlers
  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      processFile(file);
      e.dataTransfer.clearData();
    }
  };

  const rotateImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRotationAngle((prev) => (prev + 90) % 360);
  };

  const clearUploadedFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImagePreview(null);
    setFileName('');
    setFileBase64('');
    setExtractedData(null);
    setGeneratedText('');
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const runExtraction = async (base64Data: string | null, mime: string) => {
    setIsExtracting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/gemini/extract-bill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64Data,
          mimeType: mime,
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
    const textToCopy =
      activeTab === 'raw'
        ? extractedData?.rawTranscript || generatedText
        : activeTab === 'json'
        ? JSON.stringify(extractedData, null, 2)
        : generatedText;

    if (!textToCopy) return;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const textToDownload =
      activeTab === 'raw'
        ? extractedData?.rawTranscript || generatedText
        : activeTab === 'json'
        ? JSON.stringify(extractedData, null, 2)
        : generatedText;

    if (!textToDownload) return;
    const blob = new Blob([textToDownload], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `AssureOne_${fileName ? fileName.replace(/\.[^/.]+$/, '') : 'Invoice'}_Text.txt`;
    link.click();
    URL.revokeObjectURL(url);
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
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
            Drop Any Uneven Bill. Get Text.
          </h2>
          <p className="text-sm sm:text-base text-[#8E9895]">
            Drag and drop crumpled receipts, skewed invoices, or tilted camera photos.
            Gemini AI normalizes perspective skews and extracts structured, copyable text in seconds.
          </p>
        </div>

        {/* Master Two-Column Glassmorphic Workspace */}
        <div className="rounded-[36px] sm:rounded-[44px] bg-[#111513]/90 backdrop-blur-2xl border border-white/[0.1] shadow-[0_30px_90px_rgba(0,0,0,0.6)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Column 1: Upgraded Interactive Drag and Drop Upload System */}
          <div className="space-y-5">
            <div className="min-h-[34px] flex items-center text-xs font-mono uppercase text-[#F5F7FA] font-bold">
              <span>1. Drag & Drop Uneven Invoice</span>
            </div>

            {/* Drag & Drop Dropzone Box */}
            <div
              onDragEnter={handleDragEnter}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative rounded-3xl border-2 border-dashed p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[300px] group overflow-hidden ${
                isDragging
                  ? 'border-[#2563EB] bg-[#2563EB]/15 scale-[1.01] shadow-[0_0_35px_rgba(37,99,235,0.35)]'
                  : 'border-white/20 hover:border-[#2563EB]/70 bg-[#080A09]/70 hover:bg-white/[0.02]'
              }`}
            >
              {/* Hidden Native File Inputs */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileInputChange}
                className="hidden"
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileInputChange}
                className="hidden"
              />

              {imagePreview ? (
                <div className="relative w-full h-64 rounded-2xl overflow-hidden border border-white/10 bg-black/60 flex items-center justify-center group/preview">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imagePreview}
                    alt="Uploaded Invoice"
                    style={{ transform: `rotate(${rotationAngle}deg)` }}
                    className="max-w-full max-h-full object-contain transition-transform duration-300"
                  />

                  {/* Overlay Controls */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/preview:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 text-white p-4">
                    <span className="text-xs font-bold text-center">
                      Click anywhere to replace file or drop a new bill
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={rotateImage}
                        className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono flex items-center gap-1.5 transition-colors border border-white/20"
                        title="Rotate 90 degrees"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>Rotate</span>
                      </button>

                      <button
                        type="button"
                        onClick={clearUploadedFile}
                        className="px-3 py-1.5 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 text-xs font-mono flex items-center gap-1.5 transition-colors border border-rose-800/40"
                        title="Remove file"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Clear</span>
                      </button>
                    </div>
                  </div>

                  {/* Corner indicator badge */}
                  <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#BAC2CC] truncate max-w-[200px]">
                    {fileName || 'Invoice_Uploaded.png'}
                  </div>
                </div>
              ) : (
                <div className="space-y-4 pointer-events-none">
                  {/* Icon with Reframed Palette */}
                  <div
                    className={`w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto transition-transform ${
                      isDragging
                        ? 'scale-125 bg-[#2563EB]/25 border-[#2563EB] text-[#60A5FA]'
                        : 'bg-[#18201C] group-hover:scale-110 border-white/15 text-[#2563EB]'
                    }`}
                  >
                    <Upload className="w-7 h-7" />
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-base font-bold text-[#F5F7FA]">
                      {isDragging
                        ? 'Release to upload uneven invoice'
                        : 'Drag & Drop your invoice here'}
                    </div>
                    <p className="text-xs text-[#8E9895] max-w-sm mx-auto leading-relaxed">
                      Handles uneven angles, tilted photos, wrinkled thermal receipts, and skewed PDFs.
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-center gap-2">
                    <span className="text-[11px] font-mono text-[#545E5B] px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08]">
                      PNG · JPG · WEBP · PDF
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Mobile Camera / Direct File Browse Helper */}
            <div className="p-4 rounded-2xl bg-[#080A09]/60 border border-white/[0.08] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#2563EB]/10 border border-[#2563EB]/25 flex items-center justify-center text-[#2563EB] shrink-0">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F5F7FA]">Mobile or Webcam Photo?</div>
                  <div className="text-[11px] text-[#8E9895]">Snap an uneven paper receipt directly</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="px-3.5 py-1.5 rounded-xl bg-[#18201C] hover:bg-[#2563EB] text-[#F5F7FA] text-xs font-bold font-sans border border-white/10 hover:border-[#2563EB] transition-colors cursor-pointer shrink-0"
              >
                Take Photo
              </button>
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Column 2: Extracted Text Format Output */}
          <div className="space-y-5 flex flex-col h-full">
            <div className="min-h-[34px] flex items-center justify-end text-xs font-mono uppercase text-[#8E9895]">
              {/* View Format Tabs */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#080A09] border border-white/10 text-[10px] font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTab('structured')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    activeTab === 'structured'
                      ? 'bg-[#2563EB] text-white font-bold'
                      : 'text-[#8E9895] hover:text-[#F5F7FA]'
                  }`}
                >
                  Report Format
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('raw')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    activeTab === 'raw'
                      ? 'bg-[#2563EB] text-white font-bold'
                      : 'text-[#8E9895] hover:text-[#F5F7FA]'
                  }`}
                >
                  Raw Text
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('json')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    activeTab === 'json'
                      ? 'bg-[#2563EB] text-white font-bold'
                      : 'text-[#8E9895] hover:text-[#F5F7FA]'
                  }`}
                >
                  JSON
                </button>
              </div>
            </div>

            {/* Generated Output Box */}
            <div className="flex-1 min-h-[340px] rounded-3xl bg-[#080A09] border border-white/10 p-5 flex flex-col justify-between font-mono text-xs shadow-inner relative">
              {isExtracting ? (
                <div className="flex-1 flex flex-col items-center justify-center space-y-4 text-center p-8">
                  <div className="w-12 h-12 rounded-full border-3 border-[#2563EB] border-t-transparent animate-spin" />
                  <div className="space-y-1.5">
                    <div className="text-sm font-bold text-[#F5F7FA] flex items-center justify-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#F59E0B] animate-pulse" />
                      <span>Gemini AI Reading Uneven Invoice...</span>
                    </div>
                    <p className="text-xs text-[#8E9895] max-w-xs mx-auto">
                      Correcting angle skew, reading wrinkled typography, line items, and warranty statements
                    </p>
                  </div>
                </div>
              ) : generatedText ? (
                <div className="space-y-4">
                  {/* Tab 1: Formatted Structured Text */}
                  {activeTab === 'structured' && (
                    <textarea
                      rows={14}
                      readOnly
                      value={generatedText}
                      className="w-full bg-transparent text-[#F5F7FA] font-mono text-xs leading-relaxed focus:outline-none resize-none selection:bg-[#2563EB]/40 selection:text-white"
                    />
                  )}

                  {/* Tab 2: Optical Raw Transcript Text */}
                  {activeTab === 'raw' && (
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono text-[#F59E0B] uppercase">
                        Optical Line-by-Line Transcript:
                      </div>
                      <textarea
                        rows={13}
                        readOnly
                        value={
                          extractedData?.rawTranscript ||
                          'Raw transcript extracted verbatim from the uploaded document.'
                        }
                        className="w-full bg-transparent text-[#BAC2CC] font-mono text-xs leading-relaxed focus:outline-none resize-none selection:bg-[#2563EB]/40 selection:text-white"
                      />
                    </div>
                  )}

                  {/* Tab 3: JSON Format */}
                  {activeTab === 'json' && (
                    <textarea
                      rows={14}
                      readOnly
                      value={JSON.stringify(extractedData, null, 2)}
                      className="w-full bg-transparent text-emerald-400 font-mono text-xs leading-relaxed focus:outline-none resize-none selection:bg-[#2563EB]/40 selection:text-white"
                    />
                  )}

                  {/* Extracted Metadata Summary Bar */}
                  {extractedData && (
                    <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-[11px] text-[#8E9895]">
                      <div>
                        Product: <span className="text-[#F5F7FA] font-bold">{extractedData.brand} {extractedData.productName}</span>
                      </div>
                      <div>
                        Serial: <span className="text-[#F59E0B] font-bold">{extractedData.serialNumber || 'Recorded'}</span>
                      </div>
                      <div>
                        Purchase: <span className="text-[#BAC2CC]">{extractedData.purchaseDate || 'Found'}</span>
                      </div>
                      <div>
                        Warranty: <span className="text-emerald-400 font-bold">{extractedData.warrantyDuration || 'Standard'}</span>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center space-y-3 text-center p-8 text-[#8E9895]">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#545E5B]">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-[#F5F7FA]">No Invoice Processed Yet</div>
                    <p className="text-xs text-[#8E9895] max-w-xs mx-auto">
                      Drag and drop any purchase receipt, camera snapshot, or uneven invoice on the left to extract text format.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions for Extracted Text */}
            {generatedText && extractedData && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyText}
                    className="px-3.5 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] font-bold text-xs rounded-xl border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Text'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadTxt}
                    className="px-3.5 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] font-bold text-xs rounded-xl border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .TXT</span>
                  </button>
                </div>

                <CinematicButton
                  onClick={handleSaveToVault}
                  variant="primary"
                  size="sm"
                  icon={<ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />}
                >
                  Save to Vault
                </CinematicButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
