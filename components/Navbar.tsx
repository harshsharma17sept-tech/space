'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Shield,
  Search,
  Menu,
  X,
  Settings,
  User,
  RefreshCw,
  FolderOpen,
  ArrowRight,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import GlobalSearchModal from './GlobalSearchModal';
import CinematicButton from './CinematicButton';

export default function Navbar() {
  const pathname = usePathname();
  const {
    reloadDemoData,
    resetToEmptyVault,
    products,
  } = useAssureStore();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'How it works', href: '/how-it-works' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Dashboard', href: '/dashboard' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#080A09]/75 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between backdrop-blur-md bg-white/[0.02] border-x border-b border-white/[0.04] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
          {/* Left: Brand Identity */}
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2 group">
              <span className="text-lg font-extrabold tracking-tight text-[#F5F7FA] font-sans">
                Assure<span className="text-[#D4F82A]">One</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative text-xs font-medium py-1 transition-colors ${
                      isActive
                        ? 'text-[#F5F7FA]'
                        : 'text-[#8E9895] hover:text-[#F5F7FA]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4F82A] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center space-x-2.5 sm:space-x-4">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-white/[0.04] rounded-lg transition-colors"
              title="Search vault (Cmd+K)"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Primary Pill Button: Get Started → with Cinematic smooth transition */}
            <CinematicButton
              href="/products/add"
              variant="primary"
              size="sm"
              icon={<ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />}
            >
              Get Started
            </CinematicButton>

            {/* Profile Avatar / Quick Menu */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="w-8 h-8 rounded-full bg-[#18201C] border border-[#D4F82A]/40 flex items-center justify-center text-xs font-bold text-[#D4F82A] hover:border-[#D4F82A] transition-colors"
                title="Account & Demo Options"
              >
                H
              </button>

              {isProfileOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-[#0D100F] border border-white/10 rounded-xl shadow-2xl py-1 z-50 text-xs"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="px-4 py-2 border-b border-white/10">
                    <div className="font-semibold text-[#F5F7FA]">Harsh Sharma</div>
                    <div className="text-[11px] text-[#8E9895] truncate">
                      harshsharma17sept@gmail.com
                    </div>
                  </div>

                  <Link
                    href="/dashboard"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center space-x-2 px-4 py-2 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-white/[0.04]"
                  >
                    <Shield className="w-3.5 h-3.5 text-[#D4F82A]" />
                    <span>Dashboard</span>
                  </Link>

                  <Link
                    href="/products"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center space-x-2 px-4 py-2 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-white/[0.04]"
                  >
                    <Shield className="w-3.5 h-3.5 text-[#D4F82A]" />
                    <span>My Products ({products.length})</span>
                  </Link>

                  <Link
                    href="/claims"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center space-x-2 px-4 py-2 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-white/[0.04]"
                  >
                    <Shield className="w-3.5 h-3.5 text-[#D4F82A]" />
                    <span>Claims Management</span>
                  </Link>

                  <Link
                    href="/documents"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center space-x-2 px-4 py-2 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-white/[0.04]"
                  >
                    <FolderOpen className="w-3.5 h-3.5 text-[#BAC2CC]" />
                    <span>Document Vault</span>
                  </Link>

                  <Link
                    href="/settings"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center space-x-2 px-4 py-2 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-white/[0.04]"
                  >
                    <Settings className="w-3.5 h-3.5 text-[#8E9895]" />
                    <span>Settings & Backup</span>
                  </Link>

                  <div className="my-1 border-t border-white/10" />

                  {/* Demo Controls */}
                  <div className="px-4 py-1.5 text-[10px] font-mono uppercase text-[#545E5B]">
                    Vault Data Controls
                  </div>

                  <button
                    onClick={() => {
                      reloadDemoData();
                      setIsProfileOpen(false);
                    }}
                    className="w-full text-left flex items-center space-x-2 px-4 py-1.5 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-white/[0.04] text-xs"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[#D4F82A]" />
                    <span>Reset / Load Demo Data</span>
                  </button>

                  <button
                    onClick={() => {
                      resetToEmptyVault();
                      setIsProfileOpen(false);
                    }}
                    className="w-full text-left flex items-center space-x-2 px-4 py-1.5 text-rose-300 hover:bg-rose-950/30 text-xs"
                  >
                    <FolderOpen className="w-3.5 h-3.5 text-rose-400" />
                    <span>Clear Vault (Empty State)</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 text-[#8E9895] hover:text-[#F5F7FA] md:hidden"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#080A09] px-4 pt-3 pb-5 space-y-2.5">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                  pathname === item.href
                    ? 'text-[#D4F82A] bg-[#121614]'
                    : 'text-[#8E9895] hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3">
              <Link
                href="/products/add"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-2.5 bg-[#D4F82A] text-[#0A0D0C] rounded-full font-bold text-xs"
              >
                Get Started →
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Modals */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
