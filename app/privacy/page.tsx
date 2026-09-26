'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, Lock, Eye, FileText } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8 text-[#F5F7FA]">
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
          Trust & Compliance
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F7FA] mt-1">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#8E9895] mt-1">Last updated: September 2026</p>
      </div>

      <div className="text-xs sm:text-sm text-[#BAC2CC] leading-relaxed space-y-6 max-w-none">
        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-white/[0.08]">
          <h2 className="text-base font-bold text-[#F5F7FA]">1. Scope of This Policy</h2>
          <p>
            At AssureOne (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), we believe that your personal purchases, invoice
            receipts, serial numbers, and warranty documents are strictly confidential. This Privacy
            Policy governs how we handle, process, and protect your information.
          </p>
        </section>

        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-white/[0.08]">
          <h2 className="text-base font-bold text-[#F5F7FA]">2. Information We Process</h2>
          <p>When using AssureOne, you may upload or record:</p>
          <ul className="list-disc list-inside space-y-1 pl-2 text-[#8E9895]">
            <li>Purchase bills, invoices, receipts, and order confirmation documents.</li>
            <li>Product details including commercial names, brands, models, and serial numbers.</li>
            <li>Purchase dates, stores or platforms, and monetary amounts paid.</li>
            <li>Equipment malfunction descriptions and supporting evidence photos.</li>
          </ul>
        </section>

        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-white/[0.08]">
          <h2 className="text-base font-bold text-[#F5F7FA]">3. How AI Document Extraction Operates</h2>
          <p>
            When you submit a receipt for automated bill extraction, the document image or text is
            processed securely via server-side Gemini API calls.
          </p>
          <ul className="list-disc list-inside space-y-1 pl-2 text-[#8E9895]">
            <li>The API key is strictly maintained server-side and never exposed to the client.</li>
            <li>We do NOT use your private invoices to train general public consumer AI models.</li>
            <li>Extracted fields are presented for your review before persistent storage.</li>
          </ul>
        </section>

        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-white/[0.08]">
          <h2 className="text-base font-bold text-[#F5F7FA]">4. Zero Data Selling</h2>
          <p>
            We do NOT sell, rent, monetize, or broker your purchase history, receipts, or product
            inventories to marketing firms, insurers, or commercial retailers.
          </p>
        </section>

        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-white/[0.08]">
          <h2 className="text-base font-bold text-[#F5F7FA]">5. Data Portability & Deletion</h2>
          <p>
            You maintain complete ownership over your vault. You may export a complete offline JSON
            archive or permanently delete individual products and documents at any time.
          </p>
        </section>

        <section className="space-y-2 p-6 rounded-2xl bg-[#111513] border border-white/[0.08]">
          <h2 className="text-base font-bold text-[#F5F7FA]">6. Contacting the Data Protection Officer</h2>
          <p>
            If you have questions regarding data retention or document handling, please reach out via
            our <Link href="/contact" className="text-[#D4F82A] hover:underline font-semibold">Contact Form</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
