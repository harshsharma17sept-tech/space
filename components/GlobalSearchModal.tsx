'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, Shield, FileText, AlertTriangle, ArrowRight } from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import { formatDateShort, getWarrantyStatus } from '@/lib/date-utils';

export default function GlobalSearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const { products, claims, getAllDocuments } = useAssureStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const filteredProducts = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q) ||
          p.platform.toLowerCase().includes(q) ||
          (p.serialNumber && p.serialNumber.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q)
      )
    : products.slice(0, 3);

  const filteredClaims = q
    ? claims.filter(
        (c) =>
          c.productName.toLowerCase().includes(q) ||
          c.brand.toLowerCase().includes(q) ||
          c.issueDescription.toLowerCase().includes(q) ||
          c.status.toLowerCase().includes(q)
      )
    : claims.slice(0, 2);

  const allDocs = getAllDocuments();
  const filteredDocs = q
    ? allDocs.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.type.toLowerCase().includes(q) ||
          (d.productBrand && d.productBrand.toLowerCase().includes(q)) ||
          (d.productName && d.productName.toLowerCase().includes(q))
      )
    : allDocs.slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div
        className="w-full max-w-2xl bg-[#0D100F] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10">
          <Search className="w-5 h-5 text-[#8E9895] mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands, serial numbers, claims, or invoices..."
            className="w-full bg-transparent text-[#F5F7FA] placeholder-[#545E5B] text-sm focus:outline-none font-sans"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[#8E9895] hover:text-[#F5F7FA] p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="ml-2 text-xs font-mono text-[#545E5B] hover:text-[#F5F7FA] border border-white/10 rounded px-1.5 py-0.5"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-4 space-y-6">
          {/* Products */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#8E9895] mb-2 flex items-center justify-between font-mono">
              <span>Products ({filteredProducts.length})</span>
              <span className="text-[11px] font-normal lowercase text-[#545E5B]">
                hardware vault
              </span>
            </div>
            {filteredProducts.length === 0 ? (
              <p className="text-xs text-[#545E5B] py-1">No matching products found.</p>
            ) : (
              <div className="space-y-1.5">
                {filteredProducts.map((p) => {
                  const status = getWarrantyStatus(p.warrantyExpiryDate);
                  return (
                    <Link
                      key={p.id}
                      href={`/products/${p.id}`}
                      onClick={onClose}
                      className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors border border-transparent hover:border-white/10"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-[#18201C] flex items-center justify-center text-[#D4F82A] group-hover:bg-[#D4F82A]/20 transition-colors border border-[#D4F82A]/30">
                          <Shield className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#F5F7FA] group-hover:text-[#D4F82A] transition-colors">
                            {p.brand} {p.name}
                          </div>
                          <div className="text-xs text-[#8E9895] flex items-center gap-2">
                            <span>{p.platform}</span>
                            <span>·</span>
                            <span>SN: {p.serialNumber || 'N/A'}</span>
                            <span>·</span>
                            <span>Expires {formatDateShort(p.warrantyExpiryDate)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                            status === 'Active'
                              ? 'text-[#0A0D0C] bg-[#D4F82A] font-bold'
                              : status === 'Expiring Soon'
                              ? 'text-amber-400 bg-amber-950/40 border border-amber-800/40'
                              : 'text-[#8E9895] bg-[#18201C]'
                          }`}
                        >
                          {status}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#545E5B] group-hover:text-[#F5F7FA]" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Claims */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#8E9895] mb-2 flex items-center justify-between font-mono">
              <span>Claims ({filteredClaims.length})</span>
              <span className="text-[11px] font-normal lowercase text-[#545E5B]">
                service requests
              </span>
            </div>
            {filteredClaims.length === 0 ? (
              <p className="text-xs text-[#545E5B] py-1">No claims matching &quot;{query}&quot;.</p>
            ) : (
              <div className="space-y-1.5">
                {filteredClaims.map((c) => (
                  <Link
                    key={c.id}
                    href={`/claims/${c.id}`}
                    onClick={onClose}
                    className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors border border-transparent hover:border-white/10"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-[#18201C] flex items-center justify-center text-[#D4F82A] group-hover:bg-[#D4F82A]/20 transition-colors border border-[#D4F82A]/30">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#F5F7FA] group-hover:text-[#D4F82A] transition-colors">
                          {c.productName}
                        </div>
                        <div className="text-xs text-[#8E9895] line-clamp-1 max-w-md">
                          {c.issueDescription}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-[#D4F82A] font-mono bg-[#D4F82A]/10 px-2 py-0.5 rounded border border-[#D4F82A]/30">
                        {c.status}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#545E5B] group-hover:text-[#F5F7FA]" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Documents */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#8E9895] mb-2 flex items-center justify-between font-mono">
              <span>Documents ({filteredDocs.length})</span>
              <span className="text-[11px] font-normal lowercase text-[#545E5B]">
                invoices & cards
              </span>
            </div>
            {filteredDocs.length === 0 ? (
              <p className="text-xs text-[#545E5B] py-1">No documents found.</p>
            ) : (
              <div className="space-y-1.5">
                {filteredDocs.map((d) => (
                  <Link
                    key={d.id}
                    href={`/products/${d.productId}`}
                    onClick={onClose}
                    className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors border border-transparent hover:border-white/10"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-[#18201C] flex items-center justify-center text-[#BAC2CC] group-hover:text-[#D4F82A] transition-colors">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#F5F7FA] group-hover:text-[#D4F82A] transition-colors">
                          {d.name}
                        </div>
                        <div className="text-xs text-[#8E9895]">
                          {d.productBrand} {d.productName} · {d.type.replace('_', ' ')}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#545E5B] group-hover:text-[#F5F7FA]" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-[#080A09] border-t border-white/10 flex items-center justify-between text-xs text-[#545E5B] font-mono">
          <span>Tip: Press ESC to exit</span>
          <span className="text-[#D4F82A]">AssureOne Fast Search</span>
        </div>
      </div>
    </div>
  );
}
