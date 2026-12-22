import React from 'react';

interface AssureOneLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'compact' | 'icon';
  showTagline?: boolean;
}

const ICON_SIZES = {
  sm: { w: 26, h: 26 },
  md: { w: 36, h: 36 },
  lg: { w: 52, h: 52 },
  xl: { w: 76, h: 76 },
};

function LogoEmblem({ w, h }: { w: number; h: number }) {
  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 drop-shadow-sm select-none"
    >
      <defs>
        {/* Cobalt / Royal Blue Ring Gradient */}
        <linearGradient id="assureRingGrad" x1="20" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="60%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>

        {/* Vibrant Amber / Orange Checkmark Gradient with warm highlights */}
        <linearGradient id="assureCheckGrad" x1="30" y1="35" x2="80" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="85%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>

        {/* Subtle drop shadow for depth */}
        <filter id="checkShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="#0F172A" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* 1. Royal Blue Circular Ring Loop with Magnifier Handle (matching reference image) */}
      <g>
        {/* Outer Circular Ring */}
        <circle
          cx="48"
          cy="48"
          r="30"
          stroke="url(#assureRingGrad)"
          strokeWidth="11"
          strokeLinecap="round"
        />

        {/* Magnifying Glass Handle at bottom-right (~45 deg) */}
        <path
          d="M68 68 L82 82"
          stroke="url(#assureRingGrad)"
          strokeWidth="11"
          strokeLinecap="round"
        />
      </g>

      {/* 2. Intersecting Amber / Golden-Orange Bold Checkmark */}
      <g filter="url(#checkShadow)">
        <path
          d="M 33 42 
             L 47 62 
             L 85 14"
          fill="none"
          stroke="url(#assureCheckGrad)"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export default function AssureOneLogo({
  className = '',
  size = 'md',
  variant = 'compact',
  showTagline = false,
}: AssureOneLogoProps) {
  const currentIcon = ICON_SIZES[size] || ICON_SIZES.md;

  if (variant === 'icon') {
    return <LogoEmblem w={currentIcon.w} h={currentIcon.h} />;
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className} group select-none`}>
      <LogoEmblem w={currentIcon.w} h={currentIcon.h} />

      <div className="flex flex-col justify-center">
        {/* ASSUREONE Brand Wordmark */}
        <div className="flex items-center">
          <span className="font-extrabold tracking-tight font-sans text-[#F5F7FA] leading-none text-base sm:text-lg">
            ASSURE<span className="text-[#3B82F6]">ONE</span>
          </span>
        </div>

        {/* Tagline: HELP PEOPLE KEEP TRACK WARRANTY (From Reference Image) */}
        {(showTagline || variant === 'full') && (
          <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.16em] uppercase text-[#F59E0B] leading-tight mt-0.5 font-sans">
            HELP PEOPLE KEEP TRACK WARRANTY
          </span>
        )}
      </div>
    </div>
  );
}
