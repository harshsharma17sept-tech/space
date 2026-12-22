'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Shield,
  Upload,
  Clock,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Sparkles,
  FileText,
  Bell,
  ChevronDown,
  Layers,
  Lock,
} from 'lucide-react';
import CinematicButton from '@/components/CinematicButton';
import RoundGlassDashboardSection from '@/components/RoundGlassDashboardSection';
import InstantImageExtractor from '@/components/InstantImageExtractor';
import AssureOneLogo from '@/components/AssureOneLogo';
import { useAssureStore } from '@/lib/assure-store';
import { formatCurrency, formatDateShort } from '@/lib/date-utils';

export default function HomePage() {
  const { products } = useAssureStore();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [pricingCycle, setPricingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const faqs = [
    {
      q: 'Does AssureOne make warranty claim decisions?',
      a: 'No. AssureOne organizes your purchase invoices, tracks expiration dates, and prepares structured claim requests with supporting documentation. The final warranty determination is always made by the product manufacturer, seller, or authorized service center.',
    },
    {
      q: 'How does the Gemini bill extraction work?',
      a: 'When you upload an invoice image or document, Gemini analyzes the visual structure to extract the product name, brand, model, purchase date, price, and warranty terms. You are always shown the extracted fields to review and edit before anything is saved to your permanent vault.',
    },
    {
      q: 'Can I track products from any store or country?',
      a: 'Yes. AssureOne supports any retailer (Amazon, Apple, Best Buy, Flipkart, Croma, Reliance Digital, or local stores) and multiple currencies (INR ₹, USD $, EUR €, GBP £).',
    },
    {
      q: 'Where are my invoices and serial numbers stored?',
      a: 'Your records and documents are stored securely in your private vault with client-side isolation and server-side encrypted processing. You can export or delete your data at any time.',
    },
    {
      q: 'What happens when a product breaks?',
      a: 'Click "Something Broke" on the product detail page. Describe the issue, attach photos if available, and our Claim Assistant instantly drafts a professional service request letter with all required invoice details attached, ready to send to manufacturer support.',
    },
  ];

  return (
    <div className="flex flex-col w-full bg-transparent text-[#F5F7FA] overflow-hidden">
      {/* 1. HERO SECTION (Clean, High-Impact Centered Presentation without 3D elements) */}
      <section className="relative pt-16 sm:pt-24 pb-20 sm:pb-28 border-b border-white/[0.08] bg-dot-matrix">
        {/* Soft background ambient gradients */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[450px] rounded-full blur-[150px] bg-gradient-to-tr from-[#D4F82A]/15 via-[#B8E600]/5 to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center space-y-6">
          {/* Reframed Brand Emblem & Motto from Reference Image */}
          <div className="p-2 sm:p-2.5 px-4 sm:px-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.1] shadow-lg mb-2">
            <AssureOneLogo size="lg" variant="full" showTagline />
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F5F7FA] leading-[1.08] font-sans">
            Everything you own.<br />
            <span className="text-[#3B82F6]">Assured.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg text-[#8E9895] max-w-2xl leading-relaxed">
            Keep your purchase bills, warranties and claims in one place. Never miss a warranty expiration again.
          </p>

          {/* CTAs with Cinematic smooth click transitions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <CinematicButton
              href="/products/add"
              variant="primary"
              size="lg"
              icon={<ArrowRight className="w-4 h-4 stroke-[2.5]" />}
            >
              Get Started
            </CinematicButton>
          </div>
        </div>
      </section>

      {/* 2. WORKS WITH YOUR FAVOURITE PLATFORMS */}
      <section className="py-10 border-b border-white/[0.08] bg-[#0A0E0D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-[#8E9895]">
            {/* Amazon */}
            <span className="text-base sm:text-lg font-black tracking-tight font-sans text-[#BAC2CC] hover:text-[#F5F7FA] transition-colors cursor-default">
              amazon<span className="text-[#D4F82A]">.in</span>
            </span>

            {/* Flipkart */}
            <span className="text-base sm:text-lg font-bold tracking-tight font-sans text-[#BAC2CC] hover:text-[#F5F7FA] transition-colors cursor-default">
              Flipkart
            </span>

            {/* Croma */}
            <span className="text-base sm:text-lg font-extrabold tracking-widest font-sans uppercase text-[#BAC2CC] hover:text-[#F5F7FA] transition-colors cursor-default">
              cromā
            </span>

            {/* Reliance Digital */}
            <span className="text-sm sm:text-base font-bold tracking-tight font-sans text-[#BAC2CC] hover:text-[#F5F7FA] transition-colors cursor-default">
              Reliance <span className="text-[#D4F82A]">Digital</span>
            </span>

            {/* Apple */}
            <span className="text-base sm:text-lg font-semibold tracking-tight font-sans text-[#BAC2CC] hover:text-[#F5F7FA] transition-colors cursor-default">
              Apple Store
            </span>
          </div>
        </div>
      </section>

      {/* 3. ROUND GLASS DASHBOARD SECTION */}
      <RoundGlassDashboardSection />

      {/* 4. AI IMAGE-TO-TEXT EXTRACTION WORKSPACE */}
      <InstantImageExtractor />

      {/* 5. HOW IT WORKS */}
      <section className="py-20 sm:py-24 border-b border-white/[0.08] bg-dot-matrix">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F7FA]">
              From purchase to claim,<br />in a few simple steps.
            </h2>
            <p className="text-sm text-[#8E9895]">
              Let AI handle the paperwork while you stay in control.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="p-6 rounded-[22px] bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/50 transition-all flex flex-col justify-between space-y-4 group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-[#545E5B]">01</div>
                <h3 className="text-base font-bold text-[#F5F7FA] mt-1">Upload your bill</h3>
                <p className="text-xs text-[#8E9895] mt-2 leading-relaxed">
                  Upload a photo or PDF of your purchase bill.
                </p>
              </div>
              <div className="text-[10px] font-mono text-[#545E5B] pt-3 border-t border-white/5">
                PNG · JPG · PDF
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-[22px] bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/50 transition-all flex flex-col justify-between space-y-4 group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-[#545E5B]">02</div>
                <h3 className="text-base font-bold text-[#F5F7FA] mt-1">AI extracts details</h3>
                <p className="text-xs text-[#8E9895] mt-2 leading-relaxed">
                  We read and extract product, date, price, seller and warranty info.
                </p>
              </div>
              <div className="text-[10px] font-mono text-[#D4F82A] pt-3 border-t border-white/5">
                Human Review Step
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-[22px] bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/50 transition-all flex flex-col justify-between space-y-4 group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] mb-4 group-hover:scale-110 transition-transform">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-[#545E5B]">03</div>
                <h3 className="text-base font-bold text-[#F5F7FA] mt-1">Track your warranty</h3>
                <p className="text-xs text-[#8E9895] mt-2 leading-relaxed">
                  Get a clear view of your warranty period and set timely reminders.
                </p>
              </div>
              <div className="text-[10px] font-mono text-[#545E5B] pt-3 border-t border-white/5">
                Dynamic Countdown
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-[22px] bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/50 transition-all flex flex-col justify-between space-y-4 group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] mb-4 group-hover:scale-110 transition-transform">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-mono text-[#545E5B]">04</div>
                <h3 className="text-base font-bold text-[#F5F7FA] mt-1">Start a claim</h3>
                <p className="text-xs text-[#8E9895] mt-2 leading-relaxed">
                  If something breaks, get guidance and a ready-to-use claim message.
                </p>
              </div>
              <div className="text-[10px] font-mono text-[#D4F82A] pt-3 border-t border-white/5">
                Claim Assistant
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURES GRID */}
      <section className="py-20 sm:py-24 border-b border-white/[0.08] bg-[#0A0E0D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
              FEATURES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F7FA]">
              More than just a tracker.
            </h2>
            <p className="text-sm text-[#8E9895]">
              Everything you need to manage your purchases, warranties and claims, in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feat 1 */}
            <div className="p-7 rounded-[22px] bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-colors space-y-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] group-hover:scale-110 transition-transform">
                <Upload className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#F5F7FA]">AI Bill Extraction</h3>
              <p className="text-xs text-[#8E9895] leading-relaxed">
                Upload your bills and let AssureOne extract the important details automatically.
              </p>
            </div>

            {/* Feat 2 */}
            <div className="p-7 rounded-[22px] bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-colors space-y-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] group-hover:scale-110 transition-transform">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#F5F7FA]">Warranty Tracking</h3>
              <p className="text-xs text-[#8E9895] leading-relaxed">
                Track warranty status, days remaining and get timely reminders.
              </p>
            </div>

            {/* Feat 3 */}
            <div className="p-7 rounded-[22px] bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-colors space-y-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#F5F7FA]">Document Vault</h3>
              <p className="text-xs text-[#8E9895] leading-relaxed">
                Store all your invoices, warranty cards and service documents in one secure place.
              </p>
            </div>

            {/* Feat 4 */}
            <div className="p-7 rounded-[22px] bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-colors space-y-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] group-hover:scale-110 transition-transform">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#F5F7FA]">Claim Assistant</h3>
              <p className="text-xs text-[#8E9895] leading-relaxed">
                Get step-by-step guidance and AI-generated claim messages when something breaks.
              </p>
            </div>

            {/* Feat 5 */}
            <div className="p-7 rounded-[22px] bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-colors space-y-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] group-hover:scale-110 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#F5F7FA]">Spacy AI Assistant</h3>
              <p className="text-xs text-[#8E9895] leading-relaxed">
                Ask questions about your products, warranties and claims with instant vault recall.
              </p>
            </div>

            {/* Feat 6 */}
            <div className="p-7 rounded-[22px] bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-colors space-y-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#18201C] border border-white/10 flex items-center justify-center text-[#D4F82A] group-hover:scale-110 transition-transform">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#F5F7FA]">Notifications & Reminders</h3>
              <p className="text-xs text-[#8E9895] leading-relaxed">
                Stay informed before your warranty expires with automated milestone notifications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRICING SECTION */}
      <section className="py-20 sm:py-24 border-b border-white/[0.08] bg-dot-matrix">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
                PRICING
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F7FA]">
                Simple, transparent pricing.
              </h2>
              <p className="text-sm text-[#8E9895]">
                Start free and upgrade when you need more.
              </p>
            </div>

            {/* Monthly / Yearly Toggle */}
            <div className="flex items-center p-1 bg-[#121614] border border-white/10 rounded-full">
              <button
                onClick={() => setPricingCycle('monthly')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  pricingCycle === 'monthly'
                    ? 'bg-[#1E2822] text-[#F5F7FA] shadow-sm'
                    : 'text-[#8E9895] hover:text-[#F5F7FA]'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setPricingCycle('yearly')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
                  pricingCycle === 'yearly'
                    ? 'bg-[#1E2822] text-[#F5F7FA] shadow-sm'
                    : 'text-[#8E9895] hover:text-[#F5F7FA]'
                }`}
              >
                <span>Yearly</span>
                <span className="text-[10px] font-bold text-[#0A0D0C] bg-[#D4F82A] px-1.5 py-0.2 rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free */}
            <div className="p-8 rounded-[24px] bg-[#111513] border border-white/[0.08] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#F5F7FA]">Free</h3>
                  <p className="text-xs text-[#8E9895] mt-1">A great way to get started.</p>
                </div>

                <div className="pt-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FA] font-mono">
                    ₹0
                  </span>
                  <span className="text-xs text-[#8E9895] font-mono"> / month</span>
                </div>

                <ul className="space-y-2.5 text-xs text-[#8E9895] pt-4 border-t border-white/5">
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Up to 5 products</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Document storage</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Basic warranty tracking</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Email reminders</span>
                  </li>
                </ul>
              </div>

              <CinematicButton
                href="/products/add"
                variant="secondary"
                size="md"
                className="w-full"
              >
                Get Started
              </CinematicButton>
            </div>

            {/* Pro (Highlighted in reference) */}
            <div className="p-8 rounded-[24px] bg-[#131916] border-2 border-[#D4F82A] shadow-[0_10px_35px_rgba(212,248,42,0.15)] flex flex-col justify-between space-y-6 relative">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#F5F7FA]">Pro</h3>
                  <span className="text-[10px] font-mono font-bold text-[#0A0D0C] bg-[#D4F82A] px-2 py-0.5 rounded-full">
                    Popular
                  </span>
                </div>
                <p className="text-xs text-[#8E9895] mt-1">For individuals and families.</p>

                <div className="pt-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#D4F82A] font-mono">
                    {pricingCycle === 'yearly' ? '₹79' : '₹99'}
                  </span>
                  <span className="text-xs text-[#8E9895] font-mono"> / month</span>
                </div>

                <ul className="space-y-2.5 text-xs text-[#F5F7FA] pt-4 border-t border-white/10">
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Up to 50 products</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>AI bill extraction via Gemini</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Claim assistant & generator</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Spacy AI assistant integration</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Priority email & app reminders</span>
                  </li>
                </ul>
              </div>

              <CinematicButton
                href="/products/add"
                variant="primary"
                size="md"
                className="w-full"
              >
                Start Pro
              </CinematicButton>
            </div>

            {/* Family */}
            <div className="p-8 rounded-[24px] bg-[#111513] border border-white/[0.08] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#F5F7FA]">Family</h3>
                  <p className="text-xs text-[#8E9895] mt-1">For complete peace of mind.</p>
                </div>

                <div className="pt-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FA] font-mono">
                    {pricingCycle === 'yearly' ? '₹159' : '₹199'}
                  </span>
                  <span className="text-xs text-[#8E9895] font-mono"> / month</span>
                </div>

                <ul className="space-y-2.5 text-xs text-[#8E9895] pt-4 border-t border-white/5">
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Unlimited products</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Advanced claim tools & letter exports</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Shared family access (up to 5 members)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#D4F82A] shrink-0" />
                    <span>Priority concierge support</span>
                  </li>
                </ul>
              </div>

              <CinematicButton
                href="/products/add"
                variant="secondary"
                size="md"
                className="w-full"
              >
                Get Family Plan
              </CinematicButton>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="py-20 border-b border-white/[0.08] bg-[#0A0E0D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-[#F5F7FA] tracking-tight">
              Clear answers on warranties & privacy
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#111513] border border-white/[0.08] overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#F5F7FA] hover:text-[#D4F82A] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8E9895] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D4F82A]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#8E9895] leading-relaxed border-t border-white/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CALL TO ACTION */}
      <section className="py-20 bg-gradient-to-b from-[#080A09] to-[#040605] relative overflow-hidden">
        {/* Subtle ambient lime glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full blur-[140px] bg-[#D4F82A]/10 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
            Start protecting your products today.
          </h2>

          <p className="text-xs sm:text-sm text-[#8E9895] max-w-md mx-auto leading-relaxed">
            Upload your first purchase invoice in 15 seconds. Let Gemini parse the details and start your warranty countdown.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <CinematicButton
              href="/products/add"
              variant="primary"
              size="md"
              icon={<ArrowRight className="w-4 h-4 stroke-[2.5]" />}
            >
              Upload Purchase Bill
            </CinematicButton>
            <CinematicButton
              href="/dashboard"
              variant="secondary"
              size="md"
            >
              Go to Dashboard
            </CinematicButton>
          </div>
        </div>
      </section>
    </div>
  );
}
