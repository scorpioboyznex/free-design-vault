"use client";

import React from "react";

export function CyberPerspectiveGrid({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#020617] text-[#F0F9FF]">
      {/* Ambient Cobalt & Cyan Radial Bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 35%, rgba(0, 240, 255, 0.22), rgba(37, 99, 235, 0.14) 45%, transparent 75%)",
        }}
      />

      {/* Glowing Horizon Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-[46%] h-px bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent opacity-70 shadow-[0_0_24px_#00F0FF]"
      />

      {/* 3D Perspective Floor Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] overflow-hidden [perspective:520px]"
      >
        <div
          className="h-[220%] w-full origin-top animate-[gridScroll_12s_linear_infinite] motion-reduce:animate-none"
          style={{
            transform: "rotateX(64deg)",
            backgroundImage:
              "linear-gradient(to right, rgba(0, 240, 255, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 240, 255, 0.22) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 35%, black 100%)",
          }}
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-10">{children}</div>

      <style jsx>{`
        @keyframes gridScroll {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 0 56px;
          }
        }
      `}</style>
    </div>
  );
}
