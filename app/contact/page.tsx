'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Send, CheckCircle, AlertCircle, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Validation
    if (!name.trim()) {
      setErrorMsg('Please provide your name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (message.trim().length < 15) {
      setErrorMsg('Please enter a message of at least 15 characters.');
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedMessage(
        `Thank you, ${name.trim()}. Your message regarding "${subject}" has been received. Our support team will reply to ${email.trim()} within 1 business day.`
      );
      setName('');
      setEmail('');
      setMessage('');
    }, 700);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8 text-[#F5F7FA]">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4F82A] font-bold">
          Support & Inquiries
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F7FA]">
          Contact AssureOne
        </h1>
        <p className="text-xs sm:text-sm text-[#8E9895] max-w-md mx-auto">
          Have a question about document extraction, warranty claims, or enterprise accounts? Reach
          out directly.
        </p>
      </div>

      {submittedMessage ? (
        <div className="p-8 rounded-2xl bg-[#111513] border border-[#D4F82A]/30 text-center space-y-4 animate-fade-in">
          <div className="w-12 h-12 rounded-full bg-[#D4F82A]/10 border border-[#D4F82A]/40 flex items-center justify-center text-[#D4F82A] mx-auto">
            <CheckCircle className="w-6 h-6 text-[#D4F82A]" />
          </div>
          <h2 className="text-lg font-bold text-[#F5F7FA]">Message Dispatched</h2>
          <p className="text-xs sm:text-sm text-[#BAC2CC] leading-relaxed max-w-md mx-auto">
            {submittedMessage}
          </p>
          <div className="pt-2">
            <button
              onClick={() => setSubmittedMessage(null)}
              className="px-4 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg transition-colors border border-white/10"
            >
              Send Another Message
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-8 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-4 shadow-xl"
        >
          {errorMsg && (
            <div className="p-3.5 rounded-lg bg-rose-950/50 border border-rose-800 text-rose-300 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Your Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Henderson"
                className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] placeholder-[#545E5B] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#BAC2CC] mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. alex@example.com"
                className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] placeholder-[#545E5B] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Subject / Topic</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A] cursor-pointer"
            >
              <option value="General Inquiry" className="bg-[#121614] text-[#F5F7FA]">General Product Inquiry</option>
              <option value="Invoice Extraction Feedback" className="bg-[#121614] text-[#F5F7FA]">Invoice Extraction Feedback</option>
              <option value="Claim Assistant Question" className="bg-[#121614] text-[#F5F7FA]">Claim Assistant Question</option>
              <option value="Data Privacy & Security" className="bg-[#121614] text-[#F5F7FA]">Data Privacy & Security</option>
              <option value="Bug Report" className="bg-[#121614] text-[#F5F7FA]">Technical Bug Report</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Message *</label>
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we assist you with your warranty records or claims?..."
              className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] placeholder-[#545E5B] rounded-lg p-3 text-xs focus:outline-none focus:border-[#D4F82A] leading-relaxed"
            />
            <div className="text-[10px] text-[#545E5B] text-right mt-1 font-mono">
              {message.length} characters (minimum 15 required)
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#D4F82A] hover:bg-[#CCFF00] disabled:opacity-40 text-[#080A09] font-extrabold text-xs rounded-xl transition-colors flex items-center justify-center space-x-2 shadow-[0_4px_20px_0_rgba(212,248,42,0.25)]"
            >
              <Send className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{isSubmitting ? 'Sending Message...' : 'Submit Message'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
