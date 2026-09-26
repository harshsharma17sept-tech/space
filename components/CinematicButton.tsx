'use client';

import React from 'react';
import Link from 'next/link';

interface CinematicButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'lime' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export default function CinematicButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  icon,
  iconPosition = 'right',
}: CinematicButtonProps) {
  // Ultra-fast base styling with 0ms click lag and hardware-accelerated transitions
  let variantClasses = '';
  switch (variant) {
    case 'primary':
    case 'lime':
      variantClasses =
        'bg-[#D4F82A] text-[#0A0D0C] font-extrabold border border-[#E5FF4D]/30 shadow-[0_2px_16px_rgba(212,248,42,0.25)] hover:bg-[#CCFF00] hover:shadow-[0_4px_24px_rgba(212,248,42,0.4)] active:bg-[#B8E600] active:scale-[0.97]';
      break;
    case 'secondary':
      variantClasses =
        'bg-[#121614] text-[#F5F7FA] border border-white/10 hover:border-[#D4F82A]/40 hover:bg-[#18201C] hover:text-white active:scale-[0.97] shadow-md';
      break;
    case 'glass':
      variantClasses =
        'bg-white/[0.04] backdrop-blur-xl text-[#F5F7FA] border border-white/15 hover:bg-white/[0.08] hover:border-[#D4F82A]/40 active:scale-[0.97] shadow-lg';
      break;
    case 'outline':
      variantClasses =
        'bg-transparent text-[#F5F7FA] border border-white/15 hover:border-[#D4F82A]/50 hover:bg-[#D4F82A]/10 hover:text-[#D4F82A] active:scale-[0.97]';
      break;
    case 'ghost':
      variantClasses =
        'bg-transparent text-[#8E9895] hover:text-[#F5F7FA] hover:bg-white/5 active:scale-[0.97]';
      break;
  }

  let sizeClasses = '';
  switch (size) {
    case 'sm':
      sizeClasses = 'px-3.5 py-1.5 text-xs rounded-full gap-1.5';
      break;
    case 'md':
      sizeClasses = 'px-5 py-2.5 text-xs sm:text-sm rounded-full gap-2';
      break;
    case 'lg':
      sizeClasses = 'px-7 py-3.5 text-sm sm:text-base rounded-full gap-2.5';
      break;
  }

  const baseClasses = `relative inline-flex items-center justify-center font-sans tracking-wide transition-all duration-150 ease-out cursor-pointer select-none overflow-hidden ${variantClasses} ${sizeClasses} ${className} ${
    disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''
  }`;

  const content = (
    <span className="relative z-10 flex items-center justify-center gap-2">
      {icon && iconPosition === 'left' && <span className="shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5">{icon}</span>}
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={`group ${baseClasses}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`group ${baseClasses}`}
    >
      {content}
    </button>
  );
}
