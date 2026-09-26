'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  Clock,
  CheckCircle,
  Copy,
  Check,
  Download,
  FileText,
  Plus,
  ArrowLeft,
  Trash2,
  Share2,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import { formatDateShort } from '@/lib/date-utils';
import { ClaimStatus } from '@/lib/types';

export default function ClaimDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { getClaim, updateClaimStatus, addClaimNote, deleteClaim, getProduct } =
    useAssureStore();

  const claim = getClaim(resolvedParams.id);
  const product = claim ? getProduct(claim.productId) : null;

  const [newNote, setNewNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const statuses: ClaimStatus[] = [
    'Draft',
    'Submitted',
    'Under Review',
    'Additional Information Required',
    'Service Scheduled',
    'Resolved',
    'Rejected',
  ];

  if (!claim) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-[#F5F7FA]">Claim Not Found</h2>
        <p className="text-xs text-[#8E9895]">
          The requested warranty claim could not be located in your records.
        </p>
        <Link
          href="/claims"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-[#D4F82A] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Claims</span>
        </Link>
      </div>
    );
  }

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(`Subject: ${claim.claimSubject}\n\n${claim.claimMessage}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadLetter = () => {
    const content = `ASSUREONE WARRANTY CLAIM\n\nSubject: ${claim.claimSubject}\n\n${claim.claimMessage}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Warranty_Claim_${claim.brand}_${claim.model}.txt`;
    a.click();
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    addClaimNote(claim.id, newNote.trim());
    setNewNote('');
  };

  const handleDelete = () => {
    deleteClaim(claim.id);
    router.push('/claims');
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 text-[#F5F7FA]">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/claims"
          className="flex items-center space-x-1.5 text-xs text-[#8E9895] hover:text-[#F5F7FA] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Claims</span>
        </Link>

        <button
          onClick={() => setIsDeleteModalOpen(true)}
          className="text-xs text-rose-400/80 hover:text-rose-300 p-2 hover:bg-rose-950/40 rounded-lg flex items-center space-x-1 transition-colors border border-rose-900/30"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete Claim</span>
        </button>
      </div>

      {/* Main Claim Header */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#8E9895] uppercase">
              <span>{claim.brand}</span>
              <span>·</span>
              <span>Warranty Service File</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FA] mt-1">
              {claim.productName}
            </h1>
            <div className="text-xs text-[#8E9895] mt-1 font-mono">
              Model: <span className="text-[#BAC2CC]">{claim.model}</span>
              {product && (
                <>
                  <span className="mx-2">·</span>
                  <Link
                    href={`/products/${product.id}`}
                    className="text-[#D4F82A] hover:underline"
                  >
                    View Product Details →
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Status Dropdown */}
          <div className="flex flex-col items-start sm:items-end gap-1.5">
            <span className="text-[11px] font-mono text-[#8E9895] uppercase">Claim Status</span>
            <select
              value={claim.status}
              onChange={(e: any) => updateClaimStatus(claim.id, e.target.value)}
              className="bg-[#18201C] border border-white/10 text-[#D4F82A] text-xs font-bold rounded-lg px-3 py-2 focus:outline-none focus:border-[#D4F82A] cursor-pointer"
            >
              {statuses.map((st) => (
                <option key={st} value={st} className="bg-[#121614] text-[#F5F7FA]">
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Reported Issue Summary */}
        <div className="p-4 rounded-xl bg-[#18201C] border border-white/10 space-y-1.5">
          <div className="text-xs font-semibold text-[#BAC2CC]">Reported Problem Description</div>
          <p className="text-xs sm:text-sm text-[#F5F7FA] leading-relaxed">
            {claim.issueDescription}
          </p>
        </div>

        {/* Checklist */}
        {claim.checklist && claim.checklist.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#8E9895] uppercase tracking-wider">
              Document & Evidence Status
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {claim.checklist.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-lg bg-[#18201C] border border-white/10 flex items-center space-x-2 text-xs"
                >
                  <CheckCircle
                    className={`w-4 h-4 shrink-0 ${
                      item.fulfilled ? 'text-[#D4F82A]' : 'text-[#545E5B]'
                    }`}
                  />
                  <span className={item.fulfilled ? 'text-[#F5F7FA]' : 'text-[#8E9895]'}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Claim Message & Communication Box */}
      <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/[0.08]">
          <div>
            <h3 className="text-sm font-bold text-[#F5F7FA]">Generated Service Request Letter</h3>
            <p className="text-xs text-[#8E9895]">
              Formatted for manufacturer portals, retailer customer service, or email dispatch.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyMessage}
              className="px-3 py-1.5 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1 border border-white/10"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#D4F82A]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Message'}</span>
            </button>
            <button
              onClick={handleDownloadLetter}
              className="px-3 py-1.5 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1 border border-white/10"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#18201C] border border-white/10 text-xs font-mono text-[#D4F82A]">
          Subject: {claim.claimSubject}
        </div>

        <div className="p-4 rounded-xl bg-[#18201C] border border-white/10 text-xs font-mono text-[#F5F7FA] whitespace-pre-wrap leading-relaxed">
          {claim.claimMessage}
        </div>
      </div>

      {/* Interactive Claim Timeline */}
      <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-6">
        <div className="pb-2 border-b border-white/[0.08]">
          <h3 className="text-sm font-bold text-[#F5F7FA]">Claim Resolution Timeline</h3>
          <p className="text-xs text-[#8E9895]">
            Log all communications, technician visits, and resolution milestones.
          </p>
        </div>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
          {claim.timeline.map((item) => (
            <div key={item.id} className="relative group">
              <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-[#D4F82A] ring-4 ring-[#111513]" />
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-[#F5F7FA]">{item.title}</span>
                  <span className="text-[10px] font-mono text-[#545E5B]">
                    {formatDateShort(item.date)}
                  </span>
                  {item.status && (
                    <span className="text-[10px] font-mono px-1.5 py-0.2 bg-amber-950/60 text-amber-400 rounded border border-amber-800/40">
                      {item.status}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#8E9895] mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Add Note / Event Form */}
        <form onSubmit={handleAddNote} className="pt-4 border-t border-white/[0.08] flex gap-2">
          <input
            type="text"
            required
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Add update note (e.g. Technician called, repair scheduled for Friday)..."
            className="flex-1 bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A] placeholder-[#545E5B]"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-[#D4F82A] hover:bg-[#CCFF00] text-[#080A09] font-extrabold text-xs rounded-lg transition-colors flex items-center space-x-1 shadow-[0_4px_20px_0_rgba(212,248,42,0.25)]"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Add Event</span>
          </button>
        </form>
      </div>

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#111513] border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span>Delete this claim?</span>
            </div>
            <p className="text-xs text-[#8E9895] leading-relaxed">
              Are you sure you want to delete this claim file? All associated notes and timeline
              entries will be removed permanently.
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
                Delete Claim
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
