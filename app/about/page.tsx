'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, CheckCircle, ArrowRight, Lock, Eye, HeartHandshake } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 text-[#F5F7FA]">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
          Our Purpose
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
          About AssureOne
        </h1>
        <p className="text-sm sm:text-base text-[#8E9895] leading-relaxed">
          We built AssureOne because modern consumer electronics are expensive, warranty terms are
          opaque, and paper invoices fade into nothing.
        </p>
      </div>

      {/* Origin Story */}
      <div className="p-8 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-4 text-xs sm:text-sm text-[#BAC2CC] leading-relaxed">
        <h2 className="text-lg font-bold text-[#F5F7FA]">The Problem with Modern Warranties</h2>
        <p>
          Every person has experienced this exact frustration: You invest $1,500 in a premium laptop,
          $400 in headphones, or $800 in a television. Exactly 9 months later, a component
          spontaneously fails. You remember you bought it with a 1-year warranty, but where is the
          receipt? Was it purchased on Amazon, Best Buy, or directly from the manufacturer? Which
          credit card did you use, and where is the serial barcode?
        </p>
        <p>
          Most consumers search in vain for 20 minutes, discover an unreadable faded thermal slip, and
          give up—either paying exorbitant out-of-pocket repair costs or buying a replacement.
        </p>
      </div>

      {/* Core Principles */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-[#F5F7FA] text-center">Our Core Principles</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A]">
              <Shield className="w-5 h-5 text-[#D4F82A]" />
            </div>
            <h3 className="text-base font-bold text-[#F5F7FA]">No False Legal Guarantees</h3>
            <p className="text-xs text-[#8E9895] leading-relaxed">
              We never pretend an AI can force a manufacturer to approve a claim. We structure your
              data, verify evidence, and draft the best possible claim letter.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A]">
              <Eye className="w-5 h-5 text-[#D4F82A]" />
            </div>
            <h3 className="text-base font-bold text-[#F5F7FA]">Human Verification First</h3>
            <p className="text-xs text-[#8E9895] leading-relaxed">
              AI invoice extraction should never silently invent numbers or save assumptions. We always
              show you the extracted data fields for confirmation.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A]">
              <Lock className="w-5 h-5 text-[#D4F82A]" />
            </div>
            <h3 className="text-base font-bold text-[#F5F7FA]">Zero Surveillance</h3>
            <p className="text-xs text-[#8E9895] leading-relaxed">
              Your purchase history is deeply personal. Your invoices, serial numbers, and warranty
              vault are strictly private and never sold to third-party ad networks.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-8 border-t border-white/[0.08]">
        <Link
          href="/products/add"
          className="px-6 py-3 bg-[#D4F82A] hover:bg-[#CCFF00] text-[#080A09] font-extrabold text-xs rounded-xl transition-colors inline-flex items-center space-x-2 shadow-[0_4px_20px_0_rgba(212,248,42,0.25)]"
        >
          <span>Start Your Free Vault</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </Link>
      </div>
    </div>
  );
}
