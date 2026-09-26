'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Shield,
  Clock,
  AlertTriangle,
  FileText,
  Plus,
  ArrowRight,
  Sparkles,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Inbox,
  CheckCircle,
  Layers,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import {
  calculateDaysRemaining,
  getWarrantyStatus,
  getDaysRemainingText,
  formatDateShort,
  formatCurrency,
} from '@/lib/date-utils';
import CinematicButton from '@/components/CinematicButton';

export default function DashboardPage() {
  const { products, claims, metrics, user, isDemoMode, reloadDemoData } = useAssureStore();

  const expiringProducts = products.filter((p) => {
    const status = getWarrantyStatus(p.warrantyExpiryDate);
    return status === 'Expiring Soon';
  });

  const recentProducts = products.slice(0, 4);
  const activeClaims = claims.filter((c) => c.status !== 'Resolved' && c.status !== 'Rejected');

  // Greeting based on time of day
  const hour = new Date().getHours();
  const greetingTime = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="relative min-h-screen w-full bg-[#080A09] text-[#F5F7FA] overflow-hidden">
      {/* ========================================================
          DASHBOARD-ONLY GLASSMORPHISM AMBIENT LIGHT BLOOMS
          These soft colored light fields refract through the frosted glass
          ======================================================== */}
      <div className="absolute top-10 right-1/4 w-[550px] h-[550px] rounded-full blur-[160px] bg-gradient-to-br from-[#D4F82A]/12 via-[#B8E600]/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full blur-[150px] bg-gradient-to-tr from-[#222E26]/40 via-[#142018]/30 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-[180px] bg-white/[0.015] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* 1. Header with personalized greeting & glass banner */}
        <div className="relative overflow-hidden rounded-2xl p-6 sm:p-7 backdrop-blur-2xl bg-white/[0.03] border border-white/[0.1] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <div className="flex items-center space-x-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4F82A] animate-pulse" />
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F7FA] font-sans">
                {greetingTime}, {user.name.split(' ')[0]}
              </h1>
              {isDemoMode && (
                <span className="text-[11px] font-mono bg-[#D4F82A]/10 text-[#D4F82A] border border-[#D4F82A]/30 px-2.5 py-0.5 rounded-full backdrop-blur-md">
                  4 Demo Products Active
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#8E9895] mt-1.5 font-mono">
              Your purchases, warranties and claims organized in one glass vault.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <CinematicButton
              href="/products/add"
              variant="primary"
              size="md"
              icon={<Plus className="w-4 h-4 stroke-[3]" />}
            >
              Add Product
            </CinematicButton>
          </div>
        </div>

        {/* 2. Frosted Glass Key Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Metric 1: Total Products */}
          <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 backdrop-blur-2xl bg-white/[0.035] hover:bg-white/[0.055] border border-white/[0.09] hover:border-[#D4F82A]/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] transition-all duration-300 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent flex flex-col justify-between">
            <div className="flex items-center justify-between text-[#8E9895]">
              <span className="text-xs font-mono font-bold uppercase tracking-wider">Total Products</span>
              <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#D4F82A]">
                <Shield className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FA] font-mono tracking-tight">
                {metrics.totalProducts}
              </div>
              <div className="text-[11px] text-[#8E9895] mt-1 font-mono">
                {metrics.totalProducts === 1 ? '1 registered device' : `${metrics.totalProducts} registered devices`}
              </div>
            </div>
          </div>

          {/* Metric 2: Active Warranties */}
          <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 backdrop-blur-2xl bg-white/[0.035] hover:bg-white/[0.055] border border-white/[0.09] hover:border-emerald-400/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] transition-all duration-300 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent flex flex-col justify-between">
            <div className="flex items-center justify-between text-[#8E9895]">
              <span className="text-xs font-mono font-bold uppercase tracking-wider">Active Warranties</span>
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <CheckCircle className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono tracking-tight">
                {metrics.activeWarranties}
              </div>
              <div className="text-[11px] text-[#8E9895] mt-1 font-mono">&gt; 30 days remaining</div>
            </div>
          </div>

          {/* Metric 3: Expiring Soon */}
          <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 backdrop-blur-2xl bg-white/[0.035] hover:bg-white/[0.055] border border-white/[0.09] hover:border-amber-400/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] transition-all duration-300 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent flex flex-col justify-between">
            <div className="flex items-center justify-between text-[#8E9895]">
              <span className="text-xs font-mono font-bold uppercase tracking-wider">Expiring Soon</span>
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-mono tracking-tight">
                {metrics.expiringSoonWarranties}
              </div>
              <div className="text-[11px] text-[#8E9895] mt-1 font-mono">≤ 30 days remaining</div>
            </div>
          </div>

          {/* Metric 4: Active Claims */}
          <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 backdrop-blur-2xl bg-white/[0.035] hover:bg-white/[0.055] border border-white/[0.09] hover:border-[#D4F82A]/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] transition-all duration-300 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent flex flex-col justify-between">
            <div className="flex items-center justify-between text-[#8E9895]">
              <span className="text-xs font-mono font-bold uppercase tracking-wider">Active Claims</span>
              <div className="w-8 h-8 rounded-xl bg-[#D4F82A]/10 border border-[#D4F82A]/20 flex items-center justify-center text-[#D4F82A]">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#D4F82A] font-mono tracking-tight">
                {metrics.activeClaims}
              </div>
              <div className="text-[11px] text-[#8E9895] mt-1 font-mono">In review or pending service</div>
            </div>
          </div>
        </div>

        {/* 3. Empty State Check */}
        {products.length === 0 ? (
          <div className="relative overflow-hidden rounded-2xl p-12 text-center backdrop-blur-2xl bg-white/[0.03] border border-dashed border-white/15 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#D4F82A] mx-auto">
              <Inbox className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-white">Your warranty vault is empty</h3>
            <p className="text-xs sm:text-sm text-[#8E9895] max-w-md mx-auto">
              Add your first product to start tracking its warranty, storing invoices, and unlocking
              automated expiration reminders.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <CinematicButton href="/products/add" variant="primary" size="md">
                + Add Product
              </CinematicButton>
              <button
                onClick={reloadDemoData}
                className="px-4 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-[#F5F7FA] transition-colors"
              >
                Load Demo Dataset
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* 4. Frosted Expiring Soon Alert Banner */}
            {expiringProducts.length > 0 && (
              <div className="relative overflow-hidden rounded-2xl p-4 sm:p-5 backdrop-blur-2xl bg-amber-950/20 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-amber-400/30 before:to-transparent">
                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-amber-200">
                      {expiringProducts.length} warranty expiring soon
                    </div>
                    <div className="text-xs text-amber-300/80 mt-0.5">
                      {expiringProducts.map((p) => `${p.brand} ${p.name} (${getDaysRemainingText(p.warrantyExpiryDate)})`).join(', ')}.
                      Check your equipment for any defects before coverage lapses.
                    </div>
                  </div>
                </div>

                <Link
                  href={`/products/${expiringProducts[0].id}`}
                  className="text-xs font-semibold text-amber-200 hover:text-white bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 px-3.5 py-2 rounded-full transition-colors self-start sm:self-center shrink-0 backdrop-blur-md"
                >
                  Inspect Device →
                </Link>
              </div>
            )}

            {/* 5. Main Content: Products Grid & Active Claims */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Products Column */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-[#F5F7FA]">Your Products</h2>
                    <p className="text-xs text-[#8E9895]">Registered equipment with authentic documentation</p>
                  </div>
                  <Link
                    href="/products"
                    className="text-xs font-medium text-[#D4F82A] hover:text-[#CCFF00] flex items-center gap-1 font-mono"
                  >
                    <span>View All ({products.length})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Frosted Glass Product Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recentProducts.map((p) => {
                    const status = getWarrantyStatus(p.warrantyExpiryDate);
                    const countdown = getDaysRemainingText(p.warrantyExpiryDate);
                    return (
                      <Link
                        key={p.id}
                        href={`/products/${p.id}`}
                        className="group relative overflow-hidden rounded-2xl p-5 backdrop-blur-2xl bg-white/[0.035] hover:bg-white/[0.065] border border-white/[0.09] hover:border-[#D4F82A]/40 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] transition-all duration-300 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent flex flex-col justify-between space-y-4"
                      >
                        <div>
                          {/* Product Real Photo Preview */}
                          {p.productImage && (
                            <div className="relative w-full h-36 rounded-xl overflow-hidden mb-3.5 bg-black/40 border border-white/10 group-hover:scale-[1.02] transition-transform duration-300">
                              <Image
                                src={p.productImage}
                                alt={p.name}
                                fill
                                className="object-cover"
                                referrerPolicy="no-referrer"
                                sizes="(max-width: 768px) 100vw, 300px"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                              <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[9px] font-mono font-semibold text-[#D4F82A]">
                                {p.category}
                              </div>
                            </div>
                          )}

                          <div className="flex items-start justify-between gap-2">
                            {!p.productImage && (
                              <span className="text-[11px] font-mono text-[#8E9895] uppercase">
                                {p.category}
                              </span>
                            )}
                            <span
                              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full backdrop-blur-md ml-auto ${
                                status === 'Active'
                                  ? 'text-emerald-400 bg-emerald-950/50 border border-emerald-500/30'
                                  : status === 'Expiring Soon'
                                  ? 'text-amber-400 bg-amber-950/50 border border-amber-500/30'
                                  : 'text-[#8E9895] bg-white/5 border border-white/10'
                              }`}
                            >
                              {status}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-[#F5F7FA] group-hover:text-[#D4F82A] transition-colors mt-2">
                            {p.name}
                          </h3>
                          <div className="text-xs text-[#8E9895] font-mono mt-0.5">
                            SN: {p.serialNumber || 'Recorded in invoice'}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
                          <div>
                            <div className="font-mono font-semibold text-[#E4E8ED]">{countdown}</div>
                            <div className="text-[10px] text-[#8E9895] font-mono">
                              Expires {formatDateShort(p.warrantyExpiryDate)}
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="font-mono font-bold text-[#D4F82A]">
                              {formatCurrency(p.price, p.currency)}
                            </div>
                            <div className="text-[10px] text-[#8E9895] font-mono">{p.platform}</div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Sidebar Column: Claims & Actions */}
              <div className="lg:col-span-4 space-y-6">
                {/* Frosted Active Claims Card */}
                <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 backdrop-blur-2xl bg-white/[0.035] border border-white/[0.09] shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-[#D4F82A]" />
                      <h3 className="text-sm font-bold text-[#F5F7FA]">Active Claims</h3>
                    </div>
                    <Link
                      href="/claims"
                      className="text-[11px] text-[#D4F82A] hover:text-[#CCFF00] font-mono font-medium"
                    >
                      View All →
                    </Link>
                  </div>

                  {activeClaims.length === 0 ? (
                    <div className="py-6 text-center text-xs text-[#8E9895] font-mono">
                      No active warranty claims. All devices operational.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {activeClaims.slice(0, 3).map((claim) => (
                        <Link
                          key={claim.id}
                          href={`/claims/${claim.id}`}
                          className="block p-3.5 rounded-xl bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.06] hover:border-[#D4F82A]/30 transition-all backdrop-blur-md"
                        >
                          <div className="flex items-start justify-between">
                            <span className="text-xs font-semibold text-[#F5F7FA]">
                              {claim.productName}
                            </span>
                            <span className="text-[10px] font-mono text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded-full border border-amber-400/30">
                              {claim.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#8E9895] mt-1.5 line-clamp-2 leading-relaxed">
                            {claim.issueDescription}
                          </p>
                          <div className="text-[10px] font-mono text-[#545E5B] mt-2.5 flex items-center justify-between">
                            <span>Updated {formatDateShort(claim.updatedAt.split('T')[0])}</span>
                            <span className="text-[#D4F82A]">View timeline →</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}

                  <Link
                    href="/claims/new"
                    className="w-full py-2.5 bg-[#D4F82A]/10 hover:bg-[#D4F82A]/20 text-[#D4F82A] border border-[#D4F82A]/30 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors backdrop-blur-md"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Something Broke? Start Claim</span>
                  </Link>
                </div>

                {/* Frosted Document Vault Card */}
                <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 backdrop-blur-2xl bg-white/[0.035] border border-white/[0.09] shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-[#D4F82A]" />
                      <h3 className="text-sm font-bold text-[#F5F7FA]">Document Vault</h3>
                    </div>
                    <Link
                      href="/documents"
                      className="text-[11px] text-[#D4F82A] hover:text-[#CCFF00] font-mono font-medium"
                    >
                      Manage →
                    </Link>
                  </div>
                  <p className="text-xs text-[#8E9895] leading-relaxed font-mono">
                    Invoices, warranty certificates, and proof of purchases securely linked to each product.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/documents"
                      className="w-full py-2.5 bg-white/[0.04] hover:bg-white/[0.08] text-[#E4E8ED] border border-white/10 rounded-xl text-xs font-medium flex items-center justify-center space-x-1.5 transition-colors backdrop-blur-md"
                    >
                      <span>Browse All Documents</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
