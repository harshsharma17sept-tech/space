'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  Plus,
  ArrowRight,
  Clock,
  CheckCircle,
  FileText,
  Search,
  ChevronRight,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import { formatDateShort } from '@/lib/date-utils';
import { ClaimStatus } from '@/lib/types';

export default function ClaimsPage() {
  const { claims, products } = useAssureStore();
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const statuses: (ClaimStatus | 'All')[] = [
    'All',
    'Draft',
    'Submitted',
    'Under Review',
    'Additional Information Required',
    'Service Scheduled',
    'Resolved',
    'Rejected',
  ];

  const filteredClaims = claims.filter((c) => {
    if (selectedStatus !== 'All' && c.status !== selectedStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchProduct = c.productName.toLowerCase().includes(q);
      const matchBrand = c.brand.toLowerCase().includes(q);
      const matchIssue = c.issueDescription.toLowerCase().includes(q);
      if (!matchProduct && !matchBrand && !matchIssue) return false;
    }
    return true;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 text-[#F5F7FA]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F7FA]">
            Warranty Claims
          </h1>
          <p className="text-xs sm:text-sm text-[#8E9895] mt-1">
            Track customer support requests, inspection appointments, and resolution timelines
          </p>
        </div>

        <Link
          href="/claims/new"
          className="flex items-center space-x-1.5 text-xs sm:text-sm font-extrabold bg-[#D4F82A] hover:bg-[#CCFF00] text-[#080A09] px-4 py-2.5 rounded-xl shadow-[0_4px_20px_0_rgba(212,248,42,0.25)] transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Something Broke? Start Claim</span>
        </Link>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#8E9895] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search claims by product name or issue description..."
            className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] placeholder-[#545E5B] text-xs rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-[#D4F82A] transition-colors"
          />
        </div>

        {/* Status Pills */}
        <div className="flex items-center overflow-x-auto p-1 bg-[#18201C] border border-white/10 rounded-lg max-w-full">
          {statuses.slice(0, 5).map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                selectedStatus === st
                  ? 'bg-[#111513] text-[#D4F82A] shadow-sm border border-[#D4F82A]/30'
                  : 'text-[#8E9895] hover:text-[#F5F7FA]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Claims List */}
      {filteredClaims.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#111513] border border-dashed border-white/10 space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] mx-auto">
            <CheckCircle className="w-6 h-6 text-[#D4F82A]" />
          </div>
          <h3 className="text-base font-bold text-[#F5F7FA]">No claims found</h3>
          <p className="text-xs text-[#8E9895] max-w-md mx-auto">
            {claims.length === 0
              ? 'You have not filed any warranty claims yet. If a product experiences a defect, use the claim assistant to draft a formal request.'
              : 'No claims match your selected filter criteria.'}
          </p>
          <div className="pt-2">
            <Link
              href="/claims/new"
              className="px-4 py-2 bg-[#D4F82A] hover:bg-[#CCFF00] text-[#080A09] font-extrabold text-xs rounded-lg transition-colors inline-flex items-center space-x-1.5 shadow-[0_4px_20px_0_rgba(212,248,42,0.25)]"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>File a Claim</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredClaims.map((claim) => (
            <Link
              key={claim.id}
              href={`/claims/${claim.id}`}
              className="group block p-5 rounded-2xl bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-all space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] shrink-0">
                    <AlertTriangle className="w-4 h-4 text-[#D4F82A]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#F5F7FA] group-hover:text-[#D4F82A] transition-colors">
                      {claim.productName}
                    </h3>
                    <div className="text-xs text-[#8E9895] font-mono">
                      {claim.brand} · Model: {claim.model}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 self-start sm:self-center">
                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                      claim.status === 'Resolved'
                        ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
                        : claim.status === 'Rejected'
                        ? 'bg-rose-950/60 text-rose-400 border border-rose-800/40'
                        : 'bg-amber-950/60 text-amber-400 border border-amber-800/40'
                    }`}
                  >
                    {claim.status}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#545E5B] group-hover:text-[#F5F7FA] transition-colors" />
                </div>
              </div>

              {/* Problem Description */}
              <p className="text-xs text-[#BAC2CC] line-clamp-2 leading-relaxed pl-12">
                {claim.issueDescription}
              </p>

              {/* Timeline indicator & metadata */}
              <div className="flex items-center justify-between text-[11px] text-[#545E5B] font-mono pt-2 border-t border-white/[0.08] pl-12">
                <span>Created {formatDateShort(claim.createdAt.split('T')[0])}</span>
                <span>{claim.timeline.length} timeline events recorded</span>
                <span className="text-[#D4F82A] group-hover:underline">Open Claim Workspace →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
