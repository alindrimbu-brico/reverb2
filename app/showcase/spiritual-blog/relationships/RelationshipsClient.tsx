"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";

const REFLECTION_ITEMS = [
  {
    id: "calm",
    text: "Când ajungi acasă lângă celălalt, corpul tău se relaxează — nu intră în gardă.",
  },
  {
    id: "truth",
    text: "Poți spune un adevăr incomod fără teamă că vei fi ironizat, pedepsit cu tăcere sau umilit.",
  },
  {
    id: "effort",
    text: "Efortul fiecăruia este văzut și recunoscut, nu trecut cu vederea ca o obligație invizibilă.",
  },
  {
    id: "repair",
    text: "După o neînțelegere, amândoi căutați repararea legăturii, nu câștigarea disputei.",
  },
];

const FOUNDATIONS = [
  {
    stage: "01 · AUTENTICITATE",
    desc: "Să lași jos masca performanței perfecte și să fii prezent așa cum ești. Relația reală nu are nevoie de un rol impecabil, ci de doi oameni care nu își ascund adevărul.",
  },
  {
    stage: "02 · VULNERABILITATE ASUMATĂ",
    desc: "Curajul de a spune simplu «mă doare», «am greșit» sau «am nevoie de sprijin». Sinceritatea deschide legătura, iar caracterul ferm o ține în picioare.",
  },
  {
    stage: "03 · ASCULTARE REALĂ",
    desc: "Să asculți ca să înțelegi, nu ca să pregătești contraargumentul. Când celălalt se simte auzit fără judecată, jumătate din zidul defensiv dispare de la sine.",
  },
  {
    stage: "04 · CONSECVENȚĂ",
    desc: "Prezență constantă în zilele obișnuite, nu doar gesturi mari o dată pe an. Încrederea nu crește din intensitate de moment, ci din coerență repetată.",
  },
];

export default function RelationshipsClient() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const score = REFLECTION_ITEMS.filter((r) => checked[r.id]).length;
  const verdict =
    score === 0
      ? "Bifează afirmațiile adevărate pentru relația ta ca să vezi o oglindă scurtă."
      : score <= 2
        ? "Există semne clare de tensiune sau defensivă. Merită o conversație onestă, calmă și directă despre respect și granițe înainte ca distanța să devină obișnuință."
        : score === 3
          ? "Fundația este bună, dar un punct rămas nevorbit poate consuma energie în tăcere. Clarificați împreună exact acel aspect."
          : "Ai o alianță rară: siguranță, respect și capacitate reală de reparare. Protejați acest climat în fiecare zi.";

  return (
    <div
      data-showcase="spiritual-blog-relationships"
      className="showcase-root min-h-screen bg-gradient-to-b from-[#130C22] via-[#1C122B] to-[#0B0814] text-[#ECEAF2] font-sans overflow-x-clip"
    >
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b border-emerald-400/15 bg-[#0D0917]/85">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/showcase/spiritual-blog"
            className="flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-300 hover:text-emerald-200 transition-colors"
          >
            ← Înapoi la Spiritual Intelligence
          </Link>
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-300/80">
            Relații &amp; Alianță
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-5 sm:px-8 py-20 lg:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none"
        />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-5 text-xs font-mono uppercase tracking-[0.26em] text-emerald-300">
            Relații &amp; Conexiuni Mature
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-7">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 via-green-200 to-lime-200">
              Inteligența Relațiilor
            </span>
          </h1>
          <p className="text-lg sm:text-2xl text-emerald-100/90 leading-relaxed max-w-2xl mb-8">
            Prietenia, încrederea și intimitatea reală. Cum construim relații care ne ridică pe amândoi, fără jocuri de putere și fără epuizare tăcută.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 text-xs font-semibold tracking-wide">
              8 min lectură
            </span>
            <span className="px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 text-xs font-semibold tracking-wide">
              Alianță în cuplu
            </span>
            <span className="px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 text-xs font-semibold tracking-wide">
              Auto-evaluare inclusă
            </span>
          </div>
        </div>
      </section>

      {/* Venn Diagram Section */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 border-t border-emerald-400/15">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="p-6 rounded-xl border border-emerald-400/20 bg-white/[0.02]">
            <svg viewBox="0 0 400 290" className="w-full h-auto" role="img" aria-label="Diagramă Venn: Prietenie, Încredere și Intimitate formează Alianța">
              <defs>
                <linearGradient id="relGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.38" />
                </linearGradient>
                <linearGradient id="relGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.38" />
                </linearGradient>
                <linearGradient id="relGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.38" />
                </linearGradient>
              </defs>

              <circle cx="135" cy="168" r="72" fill="url(#relGrad1)" stroke="#34d399" strokeWidth="2" />
              <circle cx="265" cy="168" r="72" fill="url(#relGrad2)" stroke="#22d3ee" strokeWidth="2" />
              <circle cx="200" cy="96" r="72" fill="url(#relGrad3)" stroke="#f472b6" strokeWidth="2" />

              <text x="122" y="196" fontSize="12" fill="#6ee7b7" textAnchor="middle" fontWeight="bold">PRIETENIE</text>
              <text x="278" y="196" fontSize="12" fill="#67e8f9" textAnchor="middle" fontWeight="bold">ÎNCREDERE</text>
              <text x="200" y="64" fontSize="12" fill="#f9a8d4" textAnchor="middle" fontWeight="bold">INTIMITATE</text>

              <circle cx="200" cy="144" r="36" fill="#0D0917" fillOpacity="0.65" stroke="#fbbf24" strokeWidth="2" strokeDasharray="5,3" />
              <text x="200" y="149" fontSize="13" fill="#fcd34d" textAnchor="middle" fontWeight="bold">ALIANȚĂ</text>
            </svg>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-200">
              Geometria Conexiunilor
            </h2>
            <p className="text-base sm:text-lg text-[#D5D1E0] leading-relaxed">
              O relație durabilă nu se sprijină doar pe chimia de început. Ea stă pe suprapunerea a trei elemente concrete: prietenie, încredere și intimitate. Când toate trei sunt prezente, apare <strong className="text-amber-300 font-semibold">alianța</strong> — legătura care rezistă și în zilele senine, și în furtună.
            </p>
            <ul className="space-y-3 text-[#D5D1E0]">
              <li className="flex gap-3">
                <span className="text-emerald-400 font-bold">→</span>
                <span><strong className="text-white">Prietenie:</strong> bucuria reală de a fi împreună, umor, dialog firesc și ușurință.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-cyan-300 font-bold">→</span>
                <span><strong className="text-white">Încredere:</strong> loialitate, cuvânt ținut, respect și sprijin fără reproșuri ascunse.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-300 font-bold">→</span>
                <span><strong className="text-white">Intimitate:</strong> deschidere emoțională, atracție vie și siguranță reciprocă.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-16 space-y-16 border-t border-emerald-400/15">
        {/* Growth vs Drain */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-200">
            Relații care te cresc vs. Relații care te consumă
          </h2>
          <p className="text-[#D5D1E0] leading-relaxed text-base sm:text-lg">
            Relațiile apropiate sunt oglinzi fidele. Când o legătură te împinge constant spre tensiune, suspiciune și pierderea respectului de sine, este un semnal limpede pe care nu îl poți ignora la nesfârșit. O relație sănătoasă îți provoacă maturitatea fără să îți strivească liniștea.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 rounded-lg border border-emerald-400/30 bg-emerald-500/[0.06] space-y-3">
              <h3 className="text-lg font-bold text-emerald-200">O relație care te ridică</h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#DDD9E6]">
                <li className="flex gap-2.5"><span className="text-emerald-400">✓</span><span>Te ajută să fii mai întreg și mai lucid, nu mai mic.</span></li>
                <li className="flex gap-2.5"><span className="text-emerald-400">✓</span><span>Îți vede efortul și îți respectă demnitatea chiar și în dezacord.</span></li>
                <li className="flex gap-2.5"><span className="text-emerald-400">✓</span><span>Îți aduce claritate în minte, nu confuzie permanentă.</span></li>
                <li className="flex gap-2.5"><span className="text-emerald-400">✓</span><span>Vorbește direct și ascultă cu adevărat.</span></li>
              </ul>
            </div>

            <div className="p-6 rounded-lg border border-rose-400/25 bg-rose-500/[0.05] space-y-3">
              <h3 className="text-lg font-bold text-rose-200">O relație care te epuizează</h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#DDD9E6]">
                <li className="flex gap-2.5"><span className="text-rose-400">×</span><span>Te ține în defensivă, atent la fiecare cuvânt ca să nu declanșezi un reproș.</span></li>
                <li className="flex gap-2.5"><span className="text-rose-400">×</span><span>Folosește tăcerea, ironia sau comparația ca instrumente de control.</span></li>
                <li className="flex gap-2.5"><span className="text-rose-400">×</span><span>Cere totul de la tine, dar tratează nevoile tale cu indiferență.</span></li>
                <li className="flex gap-2.5"><span className="text-rose-400">×</span><span>Transformă fiecare problemă într-o luptă de orgolii.</span></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Solitude vs Loneliness */}
        <div className="space-y-4 border-l-4 border-cyan-400/70 pl-6 sm:pl-8 py-6 bg-cyan-500/[0.06] rounded-r-lg">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-200">Singurătatea vs. Solitudinea</h2>
          <p className="text-[#D8D4E2] leading-relaxed">
            Solitudinea este o alegere sănătoasă: spațiul liniștit în care îți aduni gândurile, îți recapeți energia și îți verifici busola interioară.
          </p>
          <p className="text-[#D8D4E2] leading-relaxed">
            Singurătatea cronică — senzația de gol și de deconectare chiar lângă omul cu care îți împarți casa — este semnul clar că în relație lipsește adevărul spus și ascultat de ambele părți.
          </p>
        </div>

        {/* 4 Foundations */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-200">
            Cele 4 Fundamente ale unei Legături Mature
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {FOUNDATIONS.map((item) => (
              <div
                key={item.stage}
                className="p-6 rounded-lg border border-emerald-400/20 bg-emerald-500/[0.05] hover:border-emerald-400/45 transition-colors"
              >
                <h3 className="text-sm font-mono font-bold tracking-[0.16em] text-emerald-300 mb-3">
                  {item.stage}
                </h3>
                <p className="text-sm sm:text-base text-[#D5D1E0] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Mirror */}
        <div className="p-7 sm:p-9 rounded-xl border border-emerald-400/30 bg-[#120E20]">
          <span className="block text-xs font-mono uppercase tracking-[0.22em] text-emerald-300 mb-2">
            Auto-evaluare rapidă
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Oglinda Relației Tale
          </h2>
          <p className="text-sm sm:text-base text-[#C8C3D6] mb-6">
            Bifează ce este adevărat astăzi, fără să înfrumusețezi realitatea:
          </p>

          <div className="space-y-3 mb-6">
            {REFLECTION_ITEMS.map((item) => {
              const on = !!checked[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-pressed={on}
                  className={`w-full text-left p-4 rounded-lg border flex items-start gap-3 transition-colors ${
                    on
                      ? "border-emerald-400/60 bg-emerald-500/15 text-white"
                      : "border-white/15 bg-white/[0.02] text-[#D5D1E0] hover:border-emerald-400/35"
                  }`}
                >
                  {on ? (
                    <CheckCircle2 size={20} className="text-emerald-300 shrink-0 mt-0.5" />
                  ) : (
                    <Circle size={20} className="text-[#8E89A0] shrink-0 mt-0.5" />
                  )}
                  <span className="text-sm sm:text-base leading-relaxed">{item.text}</span>
                </button>
              );
            })}
          </div>

          <div className="p-5 rounded-lg bg-black/35 border border-emerald-400/20">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-300 mb-1.5">
              Scor: {score} / {REFLECTION_ITEMS.length}
            </div>
            <p className="text-sm sm:text-base text-[#ECEAF2] leading-relaxed">{verdict}</p>
          </div>
        </div>
      </section>

      {/* Footer / Sibling Collection */}
      <footer className="max-w-4xl mx-auto px-5 sm:px-8 pt-16 pb-24 text-center border-t border-emerald-400/15 space-y-6">
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="/spatiul-deschis/"
            className="px-4 py-2.5 rounded-md border border-emerald-400/30 text-xs font-mono uppercase tracking-[0.15em] text-emerald-200 hover:bg-emerald-500/15 transition-colors"
          >
            Spațiul Deschis →
          </a>
          <Link
            href="/showcase/the-anchor"
            className="px-4 py-2.5 rounded-md border border-emerald-400/30 text-xs font-mono uppercase tracking-[0.15em] text-emerald-200 hover:bg-emerald-500/15 transition-colors"
          >
            The Anchor →
          </Link>
          <Link
            href="/showcase/the-true-man"
            className="px-4 py-2.5 rounded-md border border-emerald-400/30 text-xs font-mono uppercase tracking-[0.15em] text-emerald-200 hover:bg-emerald-500/15 transition-colors"
          >
            The True Man →
          </Link>
          <Link
            href="/showcase/virtus"
            className="px-4 py-2.5 rounded-md border border-emerald-400/30 text-xs font-mono uppercase tracking-[0.15em] text-emerald-200 hover:bg-emerald-500/15 transition-colors"
          >
            Virtus Protocol →
          </Link>
        </div>

        <div className="pt-4">
          <Link
            href="/showcase/spiritual-blog"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            ← Înapoi la Spiritual Intelligence
          </Link>
        </div>
      </footer>
    </div>
  );
}
