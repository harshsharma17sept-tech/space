'use client';

import React from 'react';
import Link from 'next/link';
import { Check, Shield, ArrowRight, HelpCircle } from 'lucide-react';
import CinematicButton from '@/components/CinematicButton';

export default function PricingPage() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
          Transparent Pricing
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
          Simple, honest plans for every home.
        </h1>
        <p className="text-sm sm:text-base text-[#8E9895] leading-relaxed">
          No hidden fees, no fake scarcity countdowns. Store your invoices and protect your hardware
          with confidence.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Tier 1: Personal Vault (Free) */}
        <div className="p-8 rounded-3xl bg-[#111513] border border-white/[0.08] hover:border-white/[0.16] transition-all flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#F5F7FA]">Personal Vault</h2>
              <span className="text-xs font-mono text-[#8E9895] uppercase bg-white/[0.05] border border-white/10 px-2.5 py-0.5 rounded-full">
                Free Forever
              </span>
            </div>

            <p className="text-xs text-[#8E9895] leading-relaxed">
              Ideal for individuals tracking their everyday laptops, smartphones, and home
              appliances.
            </p>

            <div className="pt-2">
              <span className="text-4xl font-extrabold font-mono text-[#F5F7FA]">$0</span>
              <span className="text-xs text-[#8E9895] font-mono"> / month</span>
            </div>

            <ul className="space-y-2.5 text-xs text-[#BAC2CC] pt-4 border-t border-white/[0.06]">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>Track up to 15 registered products</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>AI bill extraction via Gemini</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>Live days-remaining warranty countdowns</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>&quot;Something Broke&quot; Claim Assistant</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>Document Vault for invoices & warranty cards</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>IndexedDB local-first storage backup</span>
              </li>
            </ul>
          </div>

          <Link
            href="/products/add"
            className="w-full py-3 bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F7FA] font-semibold text-xs rounded-xl border border-white/10 transition-colors text-center block"
          >
            Start Free Personal Vault
          </Link>
        </div>

        {/* Tier 2: Pro Protection Vault */}
        <div className="p-8 rounded-3xl bg-[#111513] border-2 border-[#D4F82A] shadow-[0_0_35px_rgba(212,248,42,0.18)] flex flex-col justify-between space-y-6 relative">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#F5F7FA]">Pro Protection Vault</h2>
              <span className="text-xs font-mono text-[#080A09] uppercase bg-[#D4F82A] font-bold px-3 py-0.5 rounded-full shadow-sm">
                Power Users
              </span>
            </div>

            <p className="text-xs text-[#8E9895] leading-relaxed">
              For tech enthusiasts, home offices, and families with extensive electronics inventories.
            </p>

            <div className="pt-2">
              <span className="text-4xl font-extrabold font-mono text-[#F5F7FA]">$4.99</span>
              <span className="text-xs text-[#8E9895] font-mono"> / month (or $49/year)</span>
            </div>

            <ul className="space-y-2.5 text-xs text-[#BAC2CC] pt-4 border-t border-white/[0.06]">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>
                  <strong>Unlimited</strong> product records
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>Automated email reminder alerts</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>Detailed Warranty Terms Intelligence analysis</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>Priority Spacy AI assistant queries</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>Unlimited document attachment storage</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span>Multi-format claim letters & PDF export</span>
              </li>
            </ul>
          </div>

          <Link
            href="/dashboard"
            className="w-full py-3 bg-[#D4F82A] hover:bg-[#CCFF00] text-[#080A09] font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all text-center block shadow-[0_4px_20px_0_rgba(212,248,42,0.3)]"
          >
            Upgrade to Pro Vault
          </Link>
        </div>
      </div>

      {/* FAQ callout */}
      <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] text-center text-xs text-[#8E9895] max-w-xl mx-auto space-y-2">
        <div className="font-semibold text-[#F5F7FA] flex items-center justify-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-[#D4F82A]" />
          <span>Can I export my data if I decide to leave?</span>
        </div>
        <p>
          Yes. AssureOne adheres to complete data portability. You can export a structured JSON
          backup of your entire vault at any time with one click.
        </p>
      </div>
    </div>
  );
}
