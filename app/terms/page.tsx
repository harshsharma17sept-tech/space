'use client';

import React from 'react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8 text-[#F5F7FA]">
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
          Legal Agreement
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F7FA] mt-1">
          Terms of Service
        </h1>
        <p className="text-xs text-[#8E9895] mt-1">Effective Date: September 2026</p>
      </div>

      <div className="text-xs sm:text-sm text-[#BAC2CC] leading-relaxed space-y-6 max-w-none">
        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-white/[0.08]">
          <h2 className="text-base font-bold text-[#F5F7FA]">1. Nature of the Service</h2>
          <p>
            AssureOne is a personal productivity and organizational web application designed to help
            users store purchase invoices, track warranty expiration dates, and draft warranty
            claims.
          </p>
        </section>

        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-amber-500/30">
          <h2 className="text-base font-bold text-amber-400">
            2. Warranty Decision Disclaimer (Critical Notice)
          </h2>
          <p className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/50 text-amber-200/90 leading-relaxed">
            AssureOne is NOT a manufacturer, authorized repair facility, insurer, or judicial entity.
            AssureOne does NOT decide, approve, guarantee, or enforce warranty claims. All warranty
            coverage decisions belong exclusively to the respective manufacturer, seller, or authorized
            service provider.
          </p>
          <p className="text-[#8E9895]">
            Whenever the AssureOne AI assistant or system interprets warranty clauses or terms, it does
            so strictly on an informational basis based on uploaded documentation. It does not
            constitute legal advice or a binding contractual guarantee.
          </p>
        </section>

        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-white/[0.08]">
          <h2 className="text-base font-bold text-[#F5F7FA]">3. User Responsibility for Accuracy</h2>
          <p>
            Users are solely responsible for ensuring that documents uploaded into AssureOne are
            authentic and uncorrupted. Users must review and verify all AI-extracted information before
            relying upon it.
          </p>
        </section>

        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-white/[0.08]">
          <h2 className="text-base font-bold text-[#F5F7FA]">4. Account Security</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account credentials and
            for all activities that occur within your vault.
          </p>
        </section>

        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-white/[0.08]">
          <h2 className="text-base font-bold text-[#F5F7FA]">5. Termination</h2>
          <p>
            You may stop using AssureOne at any time. You can export your data and wipe your vault
            using the controls located in Settings.
          </p>
        </section>
      </div>
    </div>
  );
}
