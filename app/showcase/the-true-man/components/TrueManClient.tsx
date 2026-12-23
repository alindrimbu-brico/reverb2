"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import HeroSection from "./HeroSection";
import PhilosophyCards from "./PhilosophyCards";
import MantraGrid from "./MantraGrid";

const CHAPTERS = [
  { id: "act-1", label: "I. Trezirea" },
  { id: "act-2", label: "II. Conștient" },
  { id: "act-3", label: "III. Stoic" },
  { id: "act-4", label: "IV. Rogue" },
  { id: "act-5", label: "V. Codul" },
];

export default function TrueManClient() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("act-1");

  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0);

      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActive(CHAPTERS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      data-showcase="the-true-man"
      className="showcase-root min-h-screen bg-[#070709] text-[#EBE7DF] font-sans overflow-x-clip selection:bg-[#C69C53] selection:text-[#070709]"
    >
      {/* Top progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] z-[60] bg-gradient-to-r from-[#C69C53] via-[#E2BF7D] to-[#9E241B] transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />

      {/* Minimal sticky navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-[#070709]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/showcase"
            className="font-mono text-xs uppercase tracking-[0.22em] text-[#C9C2B6] hover:text-[#E2BF7D] transition-colors whitespace-nowrap"
          >
            ← Galeria Reverb
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className={`font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
                  active === ch.id
                    ? "text-[#E2BF7D] font-semibold"
                    : "text-[#A7A198] hover:text-[#EBE7DF]"
                }`}
              >
                {ch.label}
              </a>
            ))}
          </div>

          <span className="font-serif italic text-sm tracking-[0.14em] text-[#C69C53] whitespace-nowrap">
            THE TRUE MAN
          </span>
        </div>
      </nav>

      <HeroSection />
      <PhilosophyCards />
      <MantraGrid />

      {/* Editorial footer with sibling links */}
      <footer className="border-t border-white/10 bg-[#050507] pt-14 pb-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="font-serif text-lg tracking-[0.18em] text-[#E2BF7D]">
                THE TRUE MAN
              </div>
              <p className="text-sm text-[#A7A198] mt-1">
                Stoic · Conștient · Rogue — Manifest arhitectural din colecția Reverb.ro
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/showcase/the-anchor"
                className="px-4 py-2 border border-white/15 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D2C8] hover:border-[#C69C53] hover:text-[#E2BF7D] transition-colors"
              >
                The Anchor →
              </Link>
              <Link
                href="/showcase/virtus"
                className="px-4 py-2 border border-white/15 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D2C8] hover:border-[#9E241B] hover:text-white transition-colors"
              >
                Virtus Protocol →
              </Link>
              <a
                href="/spatiul-deschis/"
                className="px-4 py-2 border border-white/15 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D2C8] hover:border-[#C69C53] hover:text-[#E2BF7D] transition-colors"
              >
                Spațiul Deschis →
              </a>
            </div>
          </div>
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs font-mono uppercase tracking-[0.16em] text-[#8E8980]">
            <span>© 2026 The True Man Concept</span>
            <Link href="/showcase" className="hover:text-[#E2BF7D] transition-colors">
              ← Înapoi la Galeria de concepte
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
