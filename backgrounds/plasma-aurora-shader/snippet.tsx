"use client";

import React from "react";

export function PlasmaAuroraBg({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#020617] text-[#F0F9FF]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full bg-[#00F0FF]/20 blur-[120px] animate-pulse motion-reduce:animate-none" />
        <div className="absolute right-[-10%] top-[18%] h-[480px] w-[620px] rounded-full bg-[#2563EB]/25 blur-[130px]" />
        <div className="absolute bottom-[-15%] left-[25%] h-[420px] w-[580px] rounded-full bg-[#38BDF8]/15 blur-[120px]" />
        {/* Subtle Dot Matrix Overlay */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: "radial-gradient(rgba(0, 240, 255, 0.35) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
