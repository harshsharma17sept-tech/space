'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#080A09] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center space-x-2.5">
              <span className="text-base font-extrabold tracking-tight text-[#F5F7FA]">
                Assure<span className="text-[#D4F82A]">One</span>
              </span>
            </Link>
            <p className="mt-3 text-xs text-[#8E9895] max-w-sm leading-relaxed">
              Everything you own. Assured. Keep your purchase bills, warranties, serial numbers, and
              claims organized in one secure vault.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-bold text-[#F5F7FA] uppercase tracking-wider font-mono">
              Product
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/dashboard" className="text-[#8E9895] hover:text-[#F5F7FA] transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-[#8E9895] hover:text-[#F5F7FA] transition-colors">
                  Product Vault
                </Link>
              </li>
              <li>
                <Link href="/products/add" className="text-[#8E9895] hover:text-[#F5F7FA] transition-colors">
                  Upload Bill
                </Link>
              </li>
            </ul>
          </div>

          {/* Learn & Explore */}
          <div>
            <h4 className="text-xs font-bold text-[#F5F7FA] uppercase tracking-wider font-mono">
              Explore
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/how-it-works" className="text-[#8E9895] hover:text-[#F5F7FA] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#8E9895] hover:text-[#F5F7FA] transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-[#8E9895] hover:text-[#F5F7FA] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h4 className="text-xs font-bold text-[#F5F7FA] uppercase tracking-wider font-mono">
              Company
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/about" className="text-[#8E9895] hover:text-[#F5F7FA] transition-colors">
                  About AssureOne
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#8E9895] hover:text-[#F5F7FA] transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-[#8E9895] hover:text-[#F5F7FA] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[#8E9895] hover:text-[#F5F7FA] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between text-xs text-[#545E5B] gap-4">
          <p>© {new Date().getFullYear()} AssureOne Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
