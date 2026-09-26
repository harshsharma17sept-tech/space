'use client';

import React from 'react';
import Link from 'next/link';
import {
  Shield,
  Upload,
  Sparkles,
  Clock,
  AlertTriangle,
  FileText,
  Search,
  Lock,
  Smartphone,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import CinematicButton from '@/components/CinematicButton';

export default function FeaturesPage() {
  const featureList = [
    {
      icon: <Upload className="w-5 h-5 text-[#D4F82A]" />,
      title: 'Multimodal Bill & Invoice Ingestion',
      description:
        'Upload invoices, cash receipts, and order confirmation documents in PDF, PNG, JPG, or WEBP formats. Supports direct camera captures from mobile devices.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#D4F82A]" />,
      title: 'Precision Gemini Document Extraction',
      description:
        'Structured extraction of commercial product names, brands, models, serial numbers, purchase dates, prices, sellers, and warranty clauses with high factual fidelity.',
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-[#D4F82A]" />,
      title: 'Human-in-the-Loop Verification',
      description:
        'Every extracted data field is presented in an editable review interface before becoming part of your permanent vault records. No silent hallucinations.',
    },
    {
      icon: <Clock className="w-5 h-5 text-[#D4F82A]" />,
      title: 'Live Days-Remaining Countdown',
      description:
        'Dynamic warranty calculations that account for leap years, month boundaries, and timezones. Automatically categorized into Active, Expiring Soon, and Expired.',
    },
    {
      icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
      title: '"Something Broke" Claim Assistant',
      description:
        'Describe equipment failures in natural language. Gemini structures the claim summary, cross-references uploaded invoices, and drafts formal service letters.',
    },
    {
      icon: <FileText className="w-5 h-5 text-[#D4F82A]" />,
      title: 'Centralized Document Vault',
      description:
        'Store and categorize invoices, warranty cards, manuals, and service receipts with instant preview, offline export, and one-click download.',
    },
    {
      icon: <Search className="w-5 h-5 text-[#D4F82A]" />,
      title: 'Universal Instant Search',
      description:
        'Keyboard-accessible (Cmd+K) global search across product names, brands, serial numbers, retail platforms, order IDs, and claim descriptions.',
    },
    {
      icon: <Lock className="w-5 h-5 text-[#D4F82A]" />,
      title: 'Zero-Leakage Privacy Architecture',
      description:
        'Server-side Gemini proxy routes protect API keys. Your receipts, serial numbers, and personal identity remain isolated and confidential.',
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
          Platform Architecture
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
          Built for hardware you care about.
        </h1>
        <p className="text-sm sm:text-base text-[#8E9895] leading-relaxed">
          AssureOne replaces loose drawers of paper receipts and lost warranty dates with an
          intelligent, proactive vault. Here is what makes the system tick.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featureList.map((f, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-colors space-y-3 flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-base font-bold text-[#F5F7FA]">{f.title}</h3>
              <p className="mt-2 text-xs text-[#8E9895] leading-relaxed">{f.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Action */}
      <div className="text-center p-8 sm:p-12 rounded-3xl bg-[#111513] border border-white/[0.08] space-y-4 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-[#F5F7FA]">Ready to organize your tech?</h2>
        <p className="text-xs sm:text-sm text-[#8E9895] max-w-md mx-auto">
          Add your first product in 30 seconds by simply dropping a receipt or invoice.
        </p>
        <div className="pt-2 flex justify-center">
          <CinematicButton
            href="/products/add"
            variant="primary"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Get Started Free
          </CinematicButton>
        </div>
      </div>
    </div>
  );
}
