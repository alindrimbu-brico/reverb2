"use client";

import React from "react";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="act-1"
      className="relative min-h-[100svh] flex items-center pt-24 pb-20 px-5 sm:px-8 overflow-hidden"
    >
      {/* Background atmospheric image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/showcase/the-true-man/hero-stoic.webp"
          alt="Bărbat stoic privind furtuna de pe stâncă"
          className="w-full h-full object-cover object-center opacity-35 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/80 to-[#070709]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.28em] text-[#E2BF7D]">
            <span className="w-10 h-[1px] bg-[#C69C53]" />
            <span>Actul I · Trezirea</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[74px] leading-[1.06] tracking-tight text-[#F5F1E8]">
            Nu e eroul de basm.
            <span className="block italic text-[#C69C53] mt-2">
              Ci forța care rămâne calmă în furtună.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-[#CFC9BE] leading-relaxed max-w-2xl font-light">
            Dincolo de măștile zgomotoase și de supunerea tăcută, bărbatul adevărat își clădește
            coloana vertebrală din trei surse rare: <strong className="text-white font-medium">conștiența</strong> care nu reacționează orb,{" "}
            <strong className="text-white font-medium">disciplina stoică</strong> care stă neclintită în haos și{" "}
            <strong className="text-white font-medium">libertatea „Rogue”</strong> care nu cere permisiune să fie autentică.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#act-2"
              className="px-7 py-4 bg-[#C69C53] text-[#070709] font-mono text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#DFBC7C] transition-colors"
            >
              Intră în Manifest
            </a>
            <a
              href="#act-5"
              className="px-7 py-4 border border-white/25 text-[#F5F1E8] font-mono text-xs uppercase tracking-[0.2em] hover:border-[#C69C53] hover:text-[#E2BF7D] transition-colors"
            >
              Codul &amp; Afirmațiile
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative max-w-md mx-auto lg:ml-auto border border-[#C69C53]/30 bg-[#0D0D10]/90 p-3">
            <img
              src="/showcase/the-true-man/hero-stoic.webp"
              alt="Stânca în mijlocul valurilor — arhetipul stoic"
              className="w-full aspect-square object-cover grayscale contrast-115"
            />
            <div className="pt-4 pb-2 px-2 flex items-center justify-between text-xs font-mono uppercase tracking-[0.18em] text-[#C9C2B6]">
              <span>Stoic · Conștient · Rogue</span>
              <span className="text-[#C69C53]">01 / 05</span>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#act-2"
        aria-label="Derulează spre Actul II"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 text-[#C69C53]/70 hover:text-[#E2BF7D] transition-colors"
      >
        <ArrowDown size={26} strokeWidth={1.25} />
      </a>
    </section>
  );
}
