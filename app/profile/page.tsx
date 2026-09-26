'use client';

import React from 'react';
import Link from 'next/link';
import { User, Mail, Shield, Calendar, DollarSign, ArrowRight, Settings } from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import { formatCurrency } from '@/lib/date-utils';

export default function ProfilePage() {
  const { user, products, claims, metrics } = useAssureStore();

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 text-[#F5F7FA]">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F7FA]">
          Account Profile
        </h1>
        <p className="text-xs sm:text-sm text-[#8E9895] mt-1">
          Personal details, membership overview, and protection vault statistics.
        </p>
      </div>

      {/* Profile Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-[#D4F82A]/10 border border-[#D4F82A]/30 flex items-center justify-center text-2xl font-extrabold text-[#D4F82A]">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#F5F7FA]">{user.name}</h2>
              <div className="flex items-center space-x-1.5 text-xs text-[#8E9895] mt-0.5">
                <Mail className="w-3.5 h-3.5 text-[#545E5B]" />
                <span>{user.email}</span>
              </div>
              <div className="text-[11px] font-mono text-[#D4F82A] mt-1">
                Vault ID: {user.id} · Member since 2026
              </div>
            </div>
          </div>

          <Link
            href="/settings"
            className="px-4 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg transition-colors flex items-center space-x-1.5 self-start sm:self-center border border-white/10"
          >
            <Settings className="w-3.5 h-3.5 text-[#D4F82A]" />
            <span>Edit Settings</span>
          </Link>
        </div>

        {/* Vault Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-[#18201C] border border-white/10">
            <div className="text-xs text-[#8E9895] uppercase font-mono">Protected Devices</div>
            <div className="text-2xl font-bold text-[#F5F7FA] font-mono mt-1">
              {metrics.totalProducts}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#18201C] border border-white/10">
            <div className="text-xs text-[#8E9895] uppercase font-mono">Active Warranties</div>
            <div className="text-2xl font-bold text-[#D4F82A] font-mono mt-1">
              {metrics.activeWarranties}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#18201C] border border-white/10">
            <div className="text-xs text-[#8E9895] uppercase font-mono">Expiring Soon</div>
            <div className="text-2xl font-bold text-amber-400 font-mono mt-1">
              {metrics.expiringSoonWarranties}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#18201C] border border-white/10">
            <div className="text-xs text-[#8E9895] uppercase font-mono">Total Vault Value</div>
            <div className="text-2xl font-bold text-[#F5F7FA] font-mono mt-1">
              {formatCurrency(metrics.totalVaultValue, user.currency)}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
          <Link
            href="/dashboard"
            className="text-[#D4F82A] hover:underline flex items-center gap-1 font-semibold"
          >
            <span>Open Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <span className="text-[#545E5B]">·</span>
          <Link
            href="/products"
            className="text-[#D4F82A] hover:underline flex items-center gap-1 font-semibold"
          >
            <span>Browse Products</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <span className="text-[#545E5B]">·</span>
          <Link
            href="/claims"
            className="text-[#D4F82A] hover:underline flex items-center gap-1 font-semibold"
          >
            <span>Check Claims</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
