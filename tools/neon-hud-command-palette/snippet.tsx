"use client";

import React, { useEffect, useState } from "react";

export interface PaletteItem {
  id: string;
  title: string;
  category: string;
  onSelect: () => void;
}

export function NeonCommandPalette({ items }: { items: PaletteItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = items.filter((i) =>
    `${i.title} ${i.category}`.toLowerCase().includes(query.toLowerCase())
  );

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-[#071126]/80 px-3 py-1.5 font-mono text-xs text-sky-200 transition hover:border-[#00F0FF] hover:shadow-[0_0_18px_rgba(0,240,255,0.28)]"
      >
        <span>Search Hub...</span>
        <kbd className="rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] text-[#00F0FF]">⌘K</kbd>
      </button>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[#00F0FF]/40 bg-[#071126]/95 shadow-[0_0_40px_rgba(0,240,255,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari theme, prompt, shader, atau DESIGN.md..."
          className="w-full border-b border-cyan-400/20 bg-transparent px-4 py-3.5 text-sm text-[#F0F9FF] placeholder-slate-400 focus:outline-none"
        />
        <ul className="max-h-72 overflow-y-auto p-2">
          {filtered.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => {
                  item.onSelect();
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-sky-100 transition hover:bg-cyan-400/10 hover:text-[#00F0FF]"
              >
                <span>{item.title}</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400/80">
                  {item.category}
                </span>
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center font-mono text-xs text-slate-400">
              NO_MATCH_FOUND
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
