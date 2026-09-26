'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Shield,
  Search,
  Filter,
  Plus,
  ArrowUpDown,
  LayoutGrid,
  List,
  AlertTriangle,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  ExternalLink,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import {
  getWarrantyStatus,
  getDaysRemainingText,
  formatDateShort,
  formatCurrency,
  calculateDaysRemaining,
} from '@/lib/date-utils';

export default function ProductsPage() {
  const { products } = useAssureStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Expiring Soon' | 'Expired'>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [platformFilter, setPlatformFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'expiry' | 'recent' | 'purchaseDate' | 'price'>('expiry');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Collect unique categories & platforms
  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [products]);

  const platforms = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.platform) set.add(p.platform);
    });
    return Array.from(set);
  }, [products]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchBrand = p.brand.toLowerCase().includes(q);
          const matchModel = p.model.toLowerCase().includes(q);
          const matchPlatform = p.platform.toLowerCase().includes(q);
          const matchSerial = p.serialNumber?.toLowerCase().includes(q);
          if (!matchName && !matchBrand && !matchModel && !matchPlatform && !matchSerial) {
            return false;
          }
        }

        // Status filter
        const status = getWarrantyStatus(p.warrantyExpiryDate);
        if (statusFilter !== 'All' && status !== statusFilter) {
          return false;
        }

        // Category filter
        if (categoryFilter !== 'All' && p.category !== categoryFilter) {
          return false;
        }

        // Platform filter
        if (platformFilter !== 'All' && p.platform !== platformFilter) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'expiry') {
          return calculateDaysRemaining(a.warrantyExpiryDate) - calculateDaysRemaining(b.warrantyExpiryDate);
        }
        if (sortBy === 'recent') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (sortBy === 'purchaseDate') {
          return new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime();
        }
        if (sortBy === 'price') {
          return (b.price || 0) - (a.price || 0);
        }
        return 0;
      });
  }, [products, searchQuery, statusFilter, categoryFilter, platformFilter, sortBy]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 text-[#F5F7FA]">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F7FA]">
            Product Vault
          </h1>
          <p className="text-xs sm:text-sm text-[#8E9895] mt-1">
            Tracking {products.length} registered products and warranty records
          </p>
        </div>

        <Link
          href="/products/add"
          className="flex items-center space-x-1.5 text-xs sm:text-sm font-extrabold bg-[#D4F82A] hover:bg-[#CCFF00] text-[#080A09] px-4 py-2.5 rounded-xl shadow-[0_4px_20px_0_rgba(212,248,42,0.25)] transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add Product</span>
        </Link>
      </div>

      {/* Control Bar: Search & View Toggle */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#8E9895] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, brand, model, serial, or store..."
            className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] placeholder-[#545E5B] text-xs rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-[#D4F82A] transition-colors"
          />
        </div>

        {/* View & Sort Controls */}
        <div className="flex items-center space-x-2">
          {/* Sort Selector */}
          <div className="flex items-center space-x-1.5 bg-[#18201C] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-[#BAC2CC]">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#8E9895]" />
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-transparent text-[#F5F7FA] focus:outline-none cursor-pointer text-xs"
            >
              <option value="expiry" className="bg-[#121614] text-[#F5F7FA]">
                Sort: Expiry (Soonest first)
              </option>
              <option value="recent" className="bg-[#121614] text-[#F5F7FA]">
                Sort: Recently Added
              </option>
              <option value="purchaseDate" className="bg-[#121614] text-[#F5F7FA]">
                Sort: Purchase Date
              </option>
              <option value="price" className="bg-[#121614] text-[#F5F7FA]">
                Sort: Price (High to Low)
              </option>
            </select>
          </div>

          {/* Grid / Table Toggle */}
          <div className="flex items-center p-0.5 bg-[#18201C] border border-white/10 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded text-xs transition-colors ${
                viewMode === 'grid' ? 'bg-[#111513] text-[#D4F82A] shadow-sm' : 'text-[#8E9895] hover:text-[#F5F7FA]'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded text-xs transition-colors ${
                viewMode === 'table' ? 'bg-[#111513] text-[#D4F82A] shadow-sm' : 'text-[#8E9895] hover:text-[#F5F7FA]'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Dropdowns */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {/* Status segmented buttons */}
        <div className="flex items-center p-1 bg-[#18201C] border border-white/10 rounded-lg">
          {(['All', 'Active', 'Expiring Soon', 'Expired'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                statusFilter === tab
                  ? 'bg-[#111513] text-[#D4F82A] shadow-sm'
                  : 'text-[#8E9895] hover:text-[#F5F7FA]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Category Dropdown */}
        {categories.length > 0 && (
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-[#18201C] border border-white/10 text-[#F5F7FA] text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#D4F82A]"
          >
            <option value="All" className="bg-[#121614] text-[#F5F7FA]">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c} className="bg-[#121614] text-[#F5F7FA]">
                {c}
              </option>
            ))}
          </select>
        )}

        {/* Platform Dropdown */}
        {platforms.length > 0 && (
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="bg-[#18201C] border border-white/10 text-[#F5F7FA] text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#D4F82A]"
          >
            <option value="All" className="bg-[#121614] text-[#F5F7FA]">All Stores</option>
            {platforms.map((pl) => (
              <option key={pl} value={pl} className="bg-[#121614] text-[#F5F7FA]">
                {pl}
              </option>
            ))}
          </select>
        )}

        {(searchQuery || statusFilter !== 'All' || categoryFilter !== 'All' || platformFilter !== 'All') && (
          <button
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('All');
              setCategoryFilter('All');
              setPlatformFilter('All');
            }}
            className="text-xs text-[#D4F82A] hover:underline px-2 py-1"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Product Content: Grid or Table */}
      {filteredProducts.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#111513] border border-dashed border-white/10 space-y-3">
          <p className="text-sm text-[#8E9895]">No products match your selected filters.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('All');
              setCategoryFilter('All');
              setPlatformFilter('All');
            }}
            className="text-xs text-[#D4F82A] hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((p) => {
            const status = getWarrantyStatus(p.warrantyExpiryDate);
            const countdown = getDaysRemainingText(p.warrantyExpiryDate);
            const daysNum = calculateDaysRemaining(p.warrantyExpiryDate);

            return (
              <div
                key={p.id}
                className="group p-5 rounded-2xl bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  {p.productImage && (
                    <div className="relative w-full h-36 rounded-xl overflow-hidden mb-3 bg-black/40 border border-white/10 group-hover:scale-[1.02] transition-transform duration-300">
                      <Image
                        src={p.productImage}
                        alt={p.name}
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                        sizes="(max-width: 768px) 100vw, 300px"
                      />
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-mono text-[#8E9895] uppercase">
                      {p.category}
                    </span>
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                        status === 'Active'
                          ? 'text-[#D4F82A] bg-[#D4F82A]/10 border border-[#D4F82A]/30'
                          : status === 'Expiring Soon'
                          ? 'text-amber-400 bg-amber-950/40 border border-amber-800/40'
                          : 'text-[#8E9895] bg-[#18201C] border border-white/10'
                      }`}
                    >
                      {status}
                    </span>
                  </div>

                  <Link href={`/products/${p.id}`} className="block mt-2">
                    <h3 className="text-base font-bold text-[#F5F7FA] group-hover:text-[#D4F82A] transition-colors">
                      {p.brand} {p.name}
                    </h3>
                  </Link>

                  <div className="text-xs text-[#8E9895] mt-1 font-mono">
                    Model: {p.model}
                  </div>
                  <div className="text-xs text-[#545E5B] font-mono mt-0.5">
                    SN: {p.serialNumber || 'Recorded in invoice'}
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-white/[0.08]">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <div
                        className={`font-mono font-medium ${
                          daysNum < 0
                            ? 'text-[#545E5B]'
                            : daysNum <= 30
                            ? 'text-amber-400'
                            : 'text-[#D4F82A]'
                        }`}
                      >
                        {countdown}
                      </div>
                      <div className="text-[10px] text-[#545E5B]">
                        Expires {formatDateShort(p.warrantyExpiryDate)}
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-mono font-semibold text-[#F5F7FA]">
                        {formatCurrency(p.price, p.currency)}
                      </div>
                      <div className="text-[10px] text-[#545E5B]">{p.platform}</div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between pt-1 gap-2">
                    <Link
                      href={`/products/${p.id}`}
                      className="flex-1 py-1.5 text-center text-xs font-semibold text-[#F5F7FA] bg-[#18201C] hover:bg-[#222E26] hover:text-[#D4F82A] border border-white/10 rounded-lg transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/claims/new?productId=${p.id}`}
                      className="px-3 py-1.5 text-xs font-semibold text-[#D4F82A] bg-[#18201C] hover:bg-[#D4F82A]/15 border border-[#D4F82A]/30 rounded-lg transition-colors"
                    >
                      Something Broke
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#111513]">
          <table className="w-full text-left text-xs text-[#BAC2CC]">
            <thead className="bg-[#18201C] text-[11px] font-mono text-[#8E9895] uppercase border-b border-white/[0.08]">
              <tr>
                <th className="p-3.5">Product & Model</th>
                <th className="p-3.5">Serial Number</th>
                <th className="p-3.5">Purchased</th>
                <th className="p-3.5">Store</th>
                <th className="p-3.5">Price</th>
                <th className="p-3.5">Warranty Expiry</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filteredProducts.map((p) => {
                const status = getWarrantyStatus(p.warrantyExpiryDate);
                const countdown = getDaysRemainingText(p.warrantyExpiryDate);
                return (
                  <tr key={p.id} className="hover:bg-[#18201C]/50 transition-colors">
                    <td className="p-3.5">
                      <Link
                        href={`/products/${p.id}`}
                        className="font-semibold text-[#F5F7FA] hover:text-[#D4F82A]"
                      >
                        {p.brand} {p.name}
                      </Link>
                      <div className="text-[11px] text-[#545E5B] font-mono">{p.model}</div>
                    </td>
                    <td className="p-3.5 font-mono text-[#8E9895]">
                      {p.serialNumber || '—'}
                    </td>
                    <td className="p-3.5 text-[#8E9895]">{formatDateShort(p.purchaseDate)}</td>
                    <td className="p-3.5 text-[#8E9895]">{p.platform}</td>
                    <td className="p-3.5 font-mono text-[#F5F7FA]">{formatCurrency(p.price, p.currency)}</td>
                    <td className="p-3.5">
                      <div className="font-mono text-[#F5F7FA]">
                        {formatDateShort(p.warrantyExpiryDate)}
                      </div>
                      <div className="text-[10px] text-[#545E5B]">{countdown}</div>
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                          status === 'Active'
                            ? 'text-[#D4F82A] bg-[#D4F82A]/10 border border-[#D4F82A]/30'
                            : status === 'Expiring Soon'
                            ? 'text-amber-400 bg-amber-950/40 border border-amber-800/40'
                            : 'text-[#8E9895] bg-[#18201C] border border-white/10'
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-2">
                      <Link
                        href={`/products/${p.id}`}
                        className="text-[#D4F82A] hover:underline font-semibold"
                      >
                        Details
                      </Link>
                      <Link
                        href={`/claims/new?productId=${p.id}`}
                        className="text-amber-400 hover:underline"
                      >
                        Claim
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
