'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home, AlertTriangle } from 'lucide-react';
import CinematicButton from '@/components/CinematicButton';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('App-level error caught:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center py-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-rose-500/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-md mx-auto space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-[#18201C] border border-white/10 flex items-center justify-center text-rose-400 mx-auto shadow-xl">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-rose-400 font-bold">
            APPLICATION ERROR
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F5F7FA] tracking-tight">
            Something Went Wrong
          </h1>
          <p className="text-xs sm:text-sm text-[#8E9895] leading-relaxed">
            An unexpected error occurred while loading this view. You can retry or head back safely to the dashboard.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs rounded-full transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-[#2563EB]/25"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <CinematicButton href="/" variant="glass" size="md" icon={<Home className="w-4 h-4" />}>
            Back to Home
          </CinematicButton>
        </div>
      </div>
    </div>
  );
}
