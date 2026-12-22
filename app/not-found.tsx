'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Home, ShieldAlert } from 'lucide-react';
import AssureOneLogo from '@/components/AssureOneLogo';
import CinematicButton from '@/components/CinematicButton';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center py-20 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#2563EB]/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-md mx-auto space-y-6">
        <div className="p-2.5 px-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.1] shadow-lg inline-block mx-auto mb-2">
          <AssureOneLogo size="md" variant="full" />
        </div>

        <div className="w-16 h-16 rounded-3xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#F59E0B] mx-auto shadow-xl">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#2563EB] font-bold">
            404 — PAGE NOT FOUND
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
            Lost in the Vault?
          </h1>
          <p className="text-xs sm:text-sm text-[#8E9895] leading-relaxed">
            The page, product record, or document you are looking for does not exist or has been moved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <CinematicButton href="/" variant="primary" size="md" icon={<Home className="w-4 h-4" />}>
            Back to Home
          </CinematicButton>
          <CinematicButton href="/products" variant="glass" size="md" icon={<ArrowLeft className="w-4 h-4" />}>
            Product Vault
          </CinematicButton>
        </div>
      </div>
    </div>
  );
}
