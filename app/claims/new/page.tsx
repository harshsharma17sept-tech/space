'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertTriangle,
  Sparkles,
  CheckCircle,
  Copy,
  Check,
  Download,
  FileText,
  Upload,
  ArrowRight,
  ArrowLeft,
  Shield,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import { formatDateShort } from '@/lib/date-utils';

function NewClaimForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialProductId = searchParams.get('productId') || '';

  const { products, createClaim, user } = useAssureStore();

  const [selectedProductId, setSelectedProductId] = useState(initialProductId);
  const [issueDescription, setIssueDescription] = useState('');
  const [evidenceNotes, setEvidenceNotes] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedClaim, setGeneratedClaim] = useState<any | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const effectiveProductId = selectedProductId || (products.length > 0 ? products[0].id : '');
  const selectedProduct = products.find((p) => p.id === effectiveProductId);

  // Invoke Gemini Claim Assistant
  const handleGenerateAssistant = async () => {
    if (!selectedProduct) {
      setErrorMsg('Please select a product first.');
      return;
    }
    if (!issueDescription.trim()) {
      setErrorMsg('Please describe what went wrong with the product.');
      return;
    }

    setErrorMsg('');
    setIsGenerating(true);

    try {
      const res = await fetch('/api/gemini/claim-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: selectedProduct,
          issueDescription,
          evidenceSummary: evidenceNotes,
          userName: user.name,
          userEmail: user.email,
        }),
      });

      const data = await res.json();
      if (data.claimData) {
        setGeneratedClaim(data.claimData);
      } else {
        setErrorMsg('Could not generate claim message. Please try again.');
      }
    } catch {
      setErrorMsg('Could not connect to Claim Assistant. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyMessage = () => {
    if (!generatedClaim?.claimMessage) return;
    navigator.clipboard.writeText(
      `Subject: ${generatedClaim.claimSubject}\n\n${generatedClaim.claimMessage}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMessage = () => {
    if (!generatedClaim?.claimMessage) return;
    const content = `ASSUREONE WARRANTY CLAIM REQUEST\n\nSubject: ${generatedClaim.claimSubject}\n\n${generatedClaim.claimMessage}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Warranty_Claim_${selectedProduct?.brand}_${selectedProduct?.model}.txt`;
    a.click();
  };

  const handleSaveClaim = (statusToSet: 'Draft' | 'Submitted') => {
    if (!selectedProduct || !issueDescription) return;

    const newClaim = createClaim({
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      brand: selectedProduct.brand,
      model: selectedProduct.model,
      issueDescription: issueDescription.trim(),
      status: statusToSet,
      claimSubject:
        generatedClaim?.claimSubject ||
        `Warranty Service Request — ${selectedProduct.brand} ${selectedProduct.name}`,
      claimMessage:
        generatedClaim?.claimMessage ||
        `Hello ${selectedProduct.brand} Support,\n\nI purchased a ${selectedProduct.name} on ${selectedProduct.purchaseDate}. The product has developed the following fault: ${issueDescription}.`,
      checklist: generatedClaim?.checklist
        ? generatedClaim.checklist.map((item: any, i: number) => ({
            id: `c_${i}`,
            label: item.label,
            fulfilled: item.recommended,
          }))
        : [
            { id: 'c1', label: 'Purchase invoice attached', fulfilled: true },
            { id: 'c2', label: 'Serial number verified', fulfilled: true },
            { id: 'c3', label: 'Problem description documented', fulfilled: true },
          ],
      evidenceUrls: [],
      notes: [
        `Claim created in AssureOne with status "${statusToSet}".`,
        `Product warranty active until ${selectedProduct.warrantyExpiryDate}.`,
      ],
      timeline: [
        {
          id: `tl_${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          title: 'Problem Reported',
          description: issueDescription.trim(),
        },
      ],
    });

    router.push(`/claims/${newClaim.id}`);
  };

  if (products.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto" />
        <h2 className="text-xl font-bold text-[#F5F7FA]">No Registered Products</h2>
        <p className="text-xs text-[#8E9895]">
          You need at least one registered product in your vault before filing a claim.
        </p>
        <Link
          href="/products/add"
          className="inline-block px-5 py-2.5 bg-[#D4F82A] text-[#080A09] font-extrabold text-xs rounded-xl hover:bg-[#CCFF00]"
        >
          + Add Product First
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 text-[#F5F7FA]">
      {/* Top Header */}
      <div>
        <Link
          href="/claims"
          className="inline-flex items-center space-x-1.5 text-xs text-[#8E9895] hover:text-[#F5F7FA] mb-3 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Claims</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FA] flex items-center gap-2">
          <span>Something Broke</span>
          <span className="text-[#D4F82A] text-xs font-mono font-bold px-2.5 py-0.5 bg-[#D4F82A]/10 rounded-full border border-[#D4F82A]/30">
            Claim Assistant
          </span>
        </h1>
        <p className="text-xs sm:text-sm text-[#8E9895] mt-1">
          Describe the problem. Gemini organizes your purchase records, checks warranty eligibility,
          and drafts a formal service request.
        </p>
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-950/50 border border-rose-800 text-rose-300 text-xs">
          {errorMsg}
        </div>
      )}

      {/* Step 1: Select Affected Product */}
      <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#BAC2CC]">
          1. Select the affected product
        </label>
        <select
          value={effectiveProductId}
          onChange={(e) => setSelectedProductId(e.target.value)}
          className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-[#D4F82A]"
        >
          {products.map((p) => (
            <option key={p.id} value={p.id} className="bg-[#121614] text-[#F5F7FA]">
              {p.brand} {p.name} (Purchased: {formatDateShort(p.purchaseDate)} via {p.platform})
            </option>
          ))}
        </select>

        {selectedProduct && (
          <div className="p-3.5 rounded-xl bg-[#18201C] border border-white/10 flex flex-wrap items-center justify-between text-xs text-[#8E9895] gap-2">
            <div>
              Serial: <span className="text-[#F5F7FA] font-mono">{selectedProduct.serialNumber || 'N/A'}</span>
            </div>
            <div>
              Warranty Expiration: <span className="text-[#F5F7FA] font-mono">{selectedProduct.warrantyExpiryDate}</span>
            </div>
            <div>
              Documents on file: <span className="text-[#D4F82A] font-mono">{selectedProduct.documents.length}</span>
            </div>
          </div>
        )}
      </div>

      {/* Step 2: What went wrong? */}
      <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-4">
        <div>
          <label className="block text-sm font-bold text-[#F5F7FA] mb-1">
            2. What went wrong?
          </label>
          <p className="text-xs text-[#8E9895] mb-2">
            Describe the symptoms, error messages, or failure behavior in your own words.
          </p>
        </div>

        <textarea
          rows={4}
          required
          value={issueDescription}
          onChange={(e) => setIssueDescription(e.target.value)}
          placeholder="e.g. My laptop suddenly shuts down abruptly when I open 3D games or render video. The keyboard backlight flashes red before losing power completely."
          className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg p-3 text-xs sm:text-sm focus:outline-none focus:border-[#D4F82A] leading-relaxed placeholder-[#545E5B]"
        />

        {/* Quick Symptoms Examples */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] text-[#545E5B]">Quick templates:</span>
          {[
            'Device fails to power on or charge',
            'Display panel has dead pixels / flickering',
            'Abrupt thermal shutdown under load',
            'Audio distortion or speaker crackling',
          ].map((snippet) => (
            <button
              key={snippet}
              type="button"
              onClick={() => setIssueDescription((prev) => (prev ? `${prev} ${snippet}.` : `${snippet}.`))}
              className="text-[11px] bg-[#18201C] hover:bg-[#222E26] text-[#8E9895] hover:text-[#F5F7FA] px-2.5 py-1 rounded-md border border-white/10 transition-colors"
            >
              + {snippet}
            </button>
          ))}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#BAC2CC] mb-1">
            Optional Evidence / Error Codes
          </label>
          <input
            type="text"
            value={evidenceNotes}
            onChange={(e) => setEvidenceNotes(e.target.value)}
            placeholder="e.g. BlueScreen code: VIDEO_TDR_FAILURE, crash log export saved"
            className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A] placeholder-[#545E5B]"
          />
        </div>

        <div className="pt-2">
          <button
            type="button"
            disabled={isGenerating || !issueDescription.trim()}
            onClick={handleGenerateAssistant}
            className="px-5 py-2.5 bg-[#D4F82A] hover:bg-[#CCFF00] disabled:opacity-40 text-[#080A09] font-extrabold text-xs rounded-xl transition-all flex items-center space-x-2 shadow-[0_4px_20px_0_rgba(212,248,42,0.25)]"
          >
            <Sparkles className="w-4 h-4 stroke-[2.5]" />
            <span>{isGenerating ? 'Structuring Claim with Gemini...' : 'Analyze & Draft Claim Letter'}</span>
          </button>
        </div>
      </div>

      {/* Step 3: AI Assistant Generated Claim */}
      {generatedClaim && (
        <div className="p-6 rounded-2xl bg-[#111513] border border-[#D4F82A]/30 space-y-6 shadow-xl animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <div className="flex items-center space-x-2 text-[#D4F82A] font-bold text-sm">
              <Sparkles className="w-4 h-4 text-[#D4F82A]" />
              <span>Claim Assistant Output</span>
            </div>
            <span className="text-[11px] font-mono text-[#545E5B]">Ready for support portal</span>
          </div>

          {/* Claim Summary */}
          <div className="p-4 rounded-xl bg-[#18201C] border border-white/10 space-y-1.5">
            <div className="text-xs font-semibold text-[#BAC2CC]">Executive Claim Summary</div>
            <p className="text-xs text-[#8E9895] leading-relaxed">
              {generatedClaim.claimSummary}
            </p>
          </div>

          {/* Checklist */}
          {generatedClaim.checklist && (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#BAC2CC] uppercase tracking-wider">
                Required Information Checklist
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {generatedClaim.checklist.map((item: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-[#18201C] border border-white/10 flex items-start space-x-2 text-xs"
                  >
                    <CheckCircle className="w-4 h-4 text-[#D4F82A] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#F5F7FA]">{item.label}</div>
                      <div className="text-[11px] text-[#545E5B]">{item.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Generated Claim Letter */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#BAC2CC] uppercase tracking-wider">
                Formal Claim Letter (Editable)
              </span>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="px-2.5 py-1 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] text-xs rounded border border-white/10 flex items-center space-x-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#D4F82A]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadMessage}
                  className="px-2.5 py-1 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] text-xs rounded border border-white/10 flex items-center space-x-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .txt</span>
                </button>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#18201C] border border-white/10 text-xs font-mono text-[#D4F82A]">
              Subject: {generatedClaim.claimSubject}
            </div>

            <textarea
              rows={9}
              value={generatedClaim.claimMessage}
              onChange={(e) =>
                setGeneratedClaim({ ...generatedClaim, claimMessage: e.target.value })
              }
              className="w-full bg-[#18201C] border border-white/10 rounded-lg p-3 text-xs font-mono text-[#F5F7FA] focus:outline-none focus:border-[#D4F82A] leading-relaxed"
            />
          </div>

          {/* Final Action: Save to Vault */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
            <div className="text-[11px] text-[#545E5B] font-mono">
              Save this claim to begin official timeline tracking
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => handleSaveClaim('Draft')}
                className="px-4 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#8E9895] hover:text-[#F5F7FA] font-medium text-xs rounded-lg transition-colors border border-white/10"
              >
                Save as Draft
              </button>

              <button
                type="button"
                onClick={() => handleSaveClaim('Submitted')}
                className="px-5 py-2 bg-[#D4F82A] hover:bg-[#CCFF00] text-[#080A09] font-extrabold text-xs rounded-lg transition-colors shadow-[0_4px_20px_0_rgba(212,248,42,0.25)] flex items-center space-x-1.5"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Save & Mark Submitted</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function NewClaimPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-[#8E9895]">Loading claim assistant...</div>}>
      <NewClaimForm />
    </Suspense>
  );
}
