"use client";

import React from "react";

interface CyberGlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function CyberGlowButton({ children, className = "", ...props }: CyberGlowButtonProps) {
  return (
    <button
      {...props}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-lg border border-[#00F0FF]/60 bg-[#071936]/90 px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-[#E0F7FF] transition-all duration-300 hover:border-[#00F0FF] hover:bg-[#00F0FF]/15 hover:text-white hover:shadow-[0_0_28px_rgba(0,240,255,0.45)] active:scale-[0.98] ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#00F0FF]/35 to-transparent transition-all duration-700 group-hover:left-[140%]"
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}
