'use client';

import React from 'react';
import Link from 'next/link';
import {
  Upload,
  Sparkles,
  Clock,
  AlertTriangle,
  ArrowRight,
  Shield,
  FileCheck,
  CheckCircle2,
} from 'lucide-react';
import CinematicButton from '@/components/CinematicButton';

export default function HowItWorksPage() {
  const steps = [
    {
      num: '01',
      title: 'Upload Purchase Bill or Invoice',
      subtitle: 'Paper, digital, or camera capture',
      description:
        'Whenever you purchase a laptop, smartphone, appliance, audio gear, or monitor, take a quick photo of the receipt or upload the PDF from your email. AssureOne accepts PDF, JPG, PNG, and WEBP formats.',
      details: [
        'Drag and drop on desktop or snap directly with phone camera',
        'Multi-currency support: USD, INR, EUR, GBP, CAD, AUD',
        'Works with Amazon, Best Buy, Apple, Flipkart, Croma, or local stores',
      ],
      icon: <Upload className="w-6 h-6 text-[#D4F82A]" />,
    },
    {
      num: '02',
      title: 'Gemini AI Extraction & Human Review',
      subtitle: 'Zero hallucinations, complete user control',
      description:
        'Our server-side Gemini integration analyzes the invoice layout to locate the exact product name, brand, model number, serial number, purchase date, price, and warranty clauses. You are presented with an editable review form to verify and confirm before saving.',
      details: [
        'Structured extraction without guessing missing details',
        'Instant human review interface to fix or augment data',
        'Attaches original invoice file directly to the created record',
      ],
      icon: <Sparkles className="w-6 h-6 text-[#D4F82A]" />,
    },
    {
      num: '03',
      title: 'Automated Warranty Tracking & Reminders',
      subtitle: 'Live countdowns that handle leap years and dates',
      description:
        'AssureOne calculates the exact expiration date and counts down the remaining days in real time. Products transition visually between Active, Expiring Soon (≤30 days), and Expired, prompting you to inspect your devices before coverage lapses.',
      details: [
        'Dynamic days-remaining calculation grounded in current date',
        'Configurable reminders at 90, 60, 30, 14, 7, and 1 day milestones',
        'Document vault stores user manuals and warranty cards in one place',
      ],
      icon: <Clock className="w-6 h-6 text-[#D4F82A]" />,
    },
    {
      num: '04',
      title: 'Something Broke? AI Claim Assistant',
      subtitle: 'Generate structured support requests in seconds',
      description:
        'If hardware malfunctions, simply click "Something Broke". Describe the failure in plain language. Gemini structures the claim summary, cross-references your stored invoice and serial number, and generates a polite, formal service request letter ready to copy and send.',
      details: [
        'Prepares required documentation checklist (invoice, serial barcode, photos)',
        'Drafts formal letter compliant with manufacturer warranty standards',
        'Interactive timeline logs updates, repair tickets, and final resolution',
      ],
      icon: <AlertTriangle className="w-6 h-6 text-amber-400" />,
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
          The AssureOne Lifecycle
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
          How AssureOne Works
        </h1>
        <p className="text-sm sm:text-base text-[#8E9895] leading-relaxed">
          From the day you buy a product to the moment you need authorized warranty service,
          AssureOne keeps your records organized and actionable.
        </p>
      </div>

      {/* Steps List */}
      <div className="space-y-8">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="p-8 rounded-2xl bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-all flex flex-col md:flex-row items-start gap-8 group"
          >
            <div className="flex md:flex-col items-center md:items-start space-x-4 md:space-x-0 md:space-y-3 shrink-0">
              <span className="text-4xl font-extrabold font-mono text-[#D4F82A]">
                {step.num}
              </span>
              <div className="w-12 h-12 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                {step.icon}
              </div>
            </div>

            <div className="space-y-4 flex-1">
              <div>
                <span className="text-xs font-mono uppercase text-[#8E9895] tracking-wider">
                  {step.subtitle}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#F5F7FA] mt-1">{step.title}</h2>
              </div>

              <p className="text-xs sm:text-sm text-[#8E9895] leading-relaxed">
                {step.description}
              </p>

              <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                {step.details.map((detail, di) => (
                  <div key={di} className="flex items-start space-x-2 text-xs text-[#BAC2CC]">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F82A] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center p-8 sm:p-12 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-4">
        <h2 className="text-2xl font-bold text-[#F5F7FA]">Experience the workflow yourself</h2>
        <p className="text-xs sm:text-sm text-[#8E9895] max-w-md mx-auto">
          Start with sample invoices or upload your recent electronics bill.
        </p>
        <div className="pt-2 flex justify-center">
          <CinematicButton
            href="/products/add"
            variant="primary"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Upload Purchase Bill
          </CinematicButton>
        </div>
      </div>
    </div>
  );
}
