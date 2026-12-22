'use client';

import React from 'react';
import Link from 'next/link';
import {
  Shield,
  Clock,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Sparkles,
  ChevronRight,
  Plus,
  Layers,
  CheckCircle,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import { formatCurrency, formatDateShort, getDaysRemainingText, calculateDaysRemaining } from '@/lib/date-utils';
import CinematicButton from './CinematicButton';
import AssureOneLogo from './AssureOneLogo';

export default function RoundGlassDashboardSection() {
  const { products, metrics, user } = useAssureStore();

  const previewProducts = products.slice(0, 4);

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center space-x-2 text-[11px] font-mono tracking-widest text-[#2563EB] uppercase font-bold px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/30 shadow-[0_0_15px_rgba(37,99,235,0.12)]">
            <AssureOneLogo variant="icon" size="sm" />
            <span className="text-[#F5F7FA]">LIVE INTERACTIVE VAULT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
            Your Protection Hub
          </h2>
          <p className="text-sm sm:text-base text-[#8E9895]">
            Glassmorphic telemetry, real-time warranty countdowns, and automated device coverage.
          </p>
        </div>

        {/* Round Glassmorphic Master Dashboard Container */}
        <div className="relative rounded-[36px] sm:rounded-[48px] bg-white/[0.03] backdrop-blur-2xl border border-white/[0.12] shadow-[0_30px_90px_rgba(0,0,0,0.7)] p-6 sm:p-10 lg:p-12 overflow-hidden transition-all">
          {/* Top specular glow border */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/40 to-transparent pointer-events-none" />
          
          {/* Ambient inner radial glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#2563EB]/10 blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#F59E0B]/5 blur-[100px] pointer-events-none" />

          {/* Top Row: Metric Stat Capsules with Glass Pill Style */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
            {/* Metric 1: Total Vault Value */}
            <div className="p-5 sm:p-6 rounded-[24px] bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.08] backdrop-blur-xl transition-all group">
              <div className="text-xs text-[#8E9895] font-mono mb-2">
                <span>TOTAL VAULT VALUE</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FA] font-mono tracking-tight group-hover:text-[#60A5FA] transition-colors">
                {formatCurrency(metrics.totalVaultValue, user.currency)}
              </div>
              <div className="text-[11px] text-[#545E5B] font-mono mt-1">
                Protected hardware assets
              </div>
            </div>

            {/* Metric 2: Active Warranties */}
            <div className="p-5 sm:p-6 rounded-[24px] bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.08] backdrop-blur-xl transition-all group">
              <div className="text-xs text-[#8E9895] font-mono mb-2">
                <span>ACTIVE COVERAGE</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#60A5FA] font-mono tracking-tight">
                {metrics.activeWarranties}
              </div>
              <div className="text-[11px] text-[#8E9895] font-mono mt-1">
                Full manufacturer backing
              </div>
            </div>

            {/* Metric 3: Expiring Soon */}
            <div className="p-5 sm:p-6 rounded-[24px] bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.08] backdrop-blur-xl transition-all group">
              <div className="text-xs text-[#8E9895] font-mono mb-2">
                <span>EXPIRING SOON</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#F59E0B] font-mono tracking-tight">
                {metrics.expiringSoonWarranties}
              </div>
              <div className="text-[11px] text-[#8E9895] font-mono mt-1">
                Within next 30 days
              </div>
            </div>

            {/* Metric 4: Devices Protected */}
            <div className="p-5 sm:p-6 rounded-[24px] bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.08] backdrop-blur-xl transition-all group">
              <div className="text-xs text-[#8E9895] font-mono mb-2">
                <span>REGISTERED DEVICES</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FA] font-mono tracking-tight">
                {metrics.totalProducts}
              </div>
              <div className="text-[11px] text-[#8E9895] font-mono mt-1">
                Laptops, audio, screens
              </div>
            </div>
          </div>

          {/* Middle: Live Product Cards Preview */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono uppercase text-[#8E9895] px-1">
              <span>Live Protected Products ({products.length})</span>
              <Link href="/products" className="text-[#60A5FA] hover:underline flex items-center gap-1 font-bold">
                <span>Open Full Inventory</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {previewProducts.map((p) => {
                const daysLeft = calculateDaysRemaining(p.warrantyExpiryDate);
                const isExpiringSoon = daysLeft >= 0 && daysLeft <= 30;
                const isExpired = daysLeft < 0;

                return (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    className="p-5 rounded-[24px] bg-[#121614]/80 hover:bg-[#18201C] border border-white/[0.08] hover:border-[#2563EB]/50 transition-all flex flex-col justify-between space-y-4 group shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center space-x-3.5">
                        {/* Selected Icon Container styled with Reframed Emblem */}
                        <div className="w-10 h-10 rounded-2xl bg-[#18201C] group-hover:bg-[#2563EB]/20 border border-white/10 group-hover:border-[#2563EB]/40 flex items-center justify-center shrink-0 transition-colors">
                          <AssureOneLogo variant="icon" size="sm" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#F5F7FA] group-hover:text-[#60A5FA] transition-colors leading-tight">
                            {p.brand} {p.name}
                          </h4>
                          <div className="text-xs text-[#8E9895] font-mono mt-0.5">
                            Purchased {formatDateShort(p.purchaseDate)} · {p.platform}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded-full font-bold border shrink-0 ${
                          isExpired
                            ? 'bg-rose-950/60 text-rose-400 border-rose-800/40'
                            : isExpiringSoon
                            ? 'bg-amber-950/60 text-amber-400 border-amber-800/40'
                            : 'bg-[#2563EB]/15 text-[#60A5FA] border-[#2563EB]/30'
                        }`}
                      >
                        {getDaysRemainingText(p.warrantyExpiryDate)}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#8E9895]">
                      <span>SN: <span className="text-[#BAC2CC]">{p.serialNumber || 'Recorded'}</span></span>
                      <span>Value: <span className="text-[#F5F7FA] font-bold">{formatCurrency(p.price, user.currency)}</span></span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Bottom Footer Action */}
          <div className="mt-6 pt-6 border-t border-white/[0.08] flex items-center justify-end text-xs text-[#8E9895] font-mono">
            <Link href="/products" className="text-[#60A5FA] hover:text-white transition-colors flex items-center gap-1 font-bold">
              <span>View All Assets</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
