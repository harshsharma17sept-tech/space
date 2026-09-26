'use client';

import React, { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

export default function FaqPage() {
  const [search, setSearch] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      category: 'Product & Vision',
      q: 'Does AssureOne approve or decide my warranty claim?',
      a: 'No. AssureOne is a warranty management, invoice vault, and claim preparation assistant. The final determination of warranty coverage and claim approval belongs entirely to the manufacturer, seller, or authorized service provider. AssureOne ensures your claims are organized, timely, and supported by verified invoices.',
    },
    {
      category: 'AI & Invoices',
      q: 'How does Gemini extract details from bills?',
      a: 'AssureOne uses Google Gemini to read purchase invoices in PDF, PNG, JPG, and WEBP formats. The model extracts key metadata such as commercial product name, brand, model code, serial number, purchase date, price, seller, and warranty text into structured JSON. You can always review and edit every field before confirming.',
    },
    {
      category: 'AI & Invoices',
      q: 'What if my invoice is partially crumpled or faded?',
      a: 'If certain information (such as serial number or purchase time) is not clearly visible, Gemini returns null rather than inventing data. You can easily fill in the missing fields during the human review step.',
    },
    {
      category: 'Warranty Tracking',
      q: 'How are warranty countdowns calculated?',
      a: 'Countdowns are calculated dynamically based on the current UTC date relative to your purchase date and duration in months. Leap years and month-end boundaries are accurately handled.',
    },
    {
      category: 'Warranty Tracking',
      q: 'What is the difference between Active, Expiring Soon, and Expired?',
      a: 'An "Active" warranty has more than 30 days remaining. "Expiring Soon" means 30 days or fewer remain—prompting you to check your hardware for any defects. "Expired" indicates the coverage period has passed.',
    },
    {
      category: 'Claims',
      q: 'What does the "Something Broke" workflow do?',
      a: 'When an item malfunctions, "Something Broke" asks you to describe the problem in natural language. The Claim Assistant structures the issue, compiles an evidence checklist, and drafts a polite, formal service request letter ready to send to manufacturer customer support.',
    },
    {
      category: 'Privacy & Security',
      q: 'Are my purchase invoices secure?',
      a: 'Yes. All file operations and Gemini API queries run via server-side isolated routes. We do not sell your personal purchase data to advertisers or retailers.',
    },
    {
      category: 'Data Portability',
      q: 'Can I export my data offline?',
      a: 'Yes. Under Settings, you can export your entire product vault and claim history as a structured JSON file at any time with a single click.',
    },
  ];

  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase()) ||
      f.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 text-[#F5F7FA]">
      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
          Knowledge Base
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F7FA]">
          Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-[#8E9895] max-w-md mx-auto">
          Everything you need to know about warranties, invoice storage, and claim preparation.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md mx-auto">
        <Search className="w-4 h-4 text-[#8E9895] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter questions..."
          className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] placeholder-[#545E5B] text-xs rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-[#D4F82A] transition-colors"
        />
      </div>

      {/* FAQ Items */}
      <div className="space-y-3">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-[#111513] border border-white/[0.08] overflow-hidden transition-colors hover:border-white/20"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full text-left p-5 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#F5F7FA] hover:text-[#D4F82A] transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#8E9895] transition-transform duration-200 shrink-0 ml-2 ${
                    isOpen ? 'rotate-180 text-[#D4F82A]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-xs text-[#8E9895] leading-relaxed border-t border-white/[0.08] pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
