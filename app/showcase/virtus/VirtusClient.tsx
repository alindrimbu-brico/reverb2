"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Flame, Shield, Flag, Check, RotateCcw } from "lucide-react";

const DAILY_HABITS = [
  { id: "corp", domain: "Corp", label: "45 min antrenament fizic greu, fără scuze" },
  { id: "minte", domain: "Minte", label: "30 min lectură sau studiu adânc, fără telefon" },
  { id: "cuvant", domain: "Onoare", label: "Respectat integral fiecare promisiune făcută azi" },
  { id: "misiune", domain: "Misiune", label: "Cel puțin 2 ore de muncă neîntreruptă pe obiectivul principal" },
  { id: "calm", domain: "Control", label: "Zero reacții impulsive la nervi sau provocări" },
  { id: "fratie", domain: "Frăție", label: "Un gest concret de sprijin sau sinceritate față de un om de încredere" },
];

const VIRTUS_CODE = [
  { num: "01", title: "Nu aștepți motivația", desc: "Motivația e o stare trecătoare. Disciplina înseamnă să faci lucrul necesar și în dimineața în care nu ai niciun chef." },
  { num: "02", title: "Corpul e primul test al voinței", desc: "Dacă nu îți poți guverna propriul somn, propria hrană și propriul efort, nu vei putea guverna nici haosul din afară." },
  { num: "03", title: "Cuvântul ține loc de semnătură", desc: "Spui puțin, promiți rar, livrezi complet. Încrederea celorlalți se construiește din fapte tăcute, nu din declarații." },
  { num: "04", title: "Alegi oameni care te ridică", desc: "Refuzi bârfa, văicăreala și mediocritatea comodă. Îți ții aproape bărbați care îți spun adevărul în față." },
  { num: "05", title: "Forță pusă în slujba binelui", desc: "Puterea fără caracter este brutalitate. Puterea cu caracter este protecție pentru familia și misiunea ta." },
];

export default function VirtusClient() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem("virtus_daily_v1");
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem("virtus_daily_v1", JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const resetAll = () => {
    setChecked({});
    try {
      localStorage.removeItem("virtus_daily_v1");
    } catch {
      /* ignore */
    }
  };

  const doneCount = DAILY_HABITS.filter((h) => checked[h.id]).length;
  const pct = Math.round((doneCount / DAILY_HABITS.length) * 100);
  const statusLabel =
    doneCount === 0
      ? "Neînceput"
      : doneCount < 4
        ? "În execuție"
        : doneCount < DAILY_HABITS.length
          ? "Disciplină solidă"
          : "Standard Virtus atins";

  return (
    <div
      data-showcase="virtus"
      className="showcase-root bg-[#050506] min-h-screen text-[#F3F2EE] font-sans selection:bg-[#8A1C14] selection:text-white overflow-x-clip"
    >
      {/* STICKY BRUTALIST NAVBAR */}
      <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/10 bg-[#050506]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex justify-between items-center gap-4">
          <Link
            href="/showcase"
            className="uppercase font-mono text-xs tracking-[0.22em] font-semibold text-[#C8C6C0] hover:text-white transition-colors whitespace-nowrap"
          >
            ← Galeria Reverb
          </Link>

          <div className="hidden md:flex items-center gap-7 font-mono text-xs uppercase tracking-[0.2em] text-[#A8A6A0]">
            <a href="#piloni" className="hover:text-white transition-colors">Piloni</a>
            <a href="#manifest" className="hover:text-white transition-colors">Manifest</a>
            <a href="#protocol" className="hover:text-white transition-colors">Protocol</a>
            <a href="#cod" className="hover:text-white transition-colors">Codul</a>
          </div>

          <div className="text-xs sm:text-sm font-black tracking-[0.22em] uppercase text-white whitespace-nowrap">
            VIRTUS PROTOCOL
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative w-full min-h-[100svh] flex flex-col justify-center items-center overflow-hidden bg-black pt-24 pb-20 px-5">
        <div className="absolute inset-0 z-0">
          <img
            src="/showcase/virtus/virtus-hero.webp"
            alt="Halteră de fier brut într-o sală de beton iluminată dramatic"
            className="w-full h-full object-cover object-center opacity-50 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-[#050506]" />
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">
          <span className="font-mono text-[#E2554A] uppercase tracking-[0.38em] text-xs sm:text-sm font-bold mb-7 block">
            NU EXIȘTI CA SĂ FII CONFORTABIL.
          </span>
          <h1 className="font-sans font-black text-5xl sm:text-8xl lg:text-[124px] uppercase leading-[0.88] tracking-tighter text-white/85">
            EXIȘTI SĂ
            <span className="block text-white mt-1">CONSTRUIEȘTI.</span>
          </h1>
          <p className="mt-8 text-base sm:text-lg text-[#D2D0CA] max-w-xl leading-relaxed">
            Disciplină fizică, minte limpede și responsabilitate fără scuze. Un protocol simplu pentru bărbații care își țin standardul sus zi de zi.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#protocol"
              className="bg-white text-black font-black uppercase tracking-[0.2em] text-xs sm:text-sm px-9 py-4 hover:bg-[#9E241B] hover:text-white transition-colors"
            >
              Inițiază Protocolul
            </a>
            <a
              href="#cod"
              className="border border-white/30 text-white font-mono uppercase tracking-[0.2em] text-xs sm:text-sm px-8 py-4 hover:border-white transition-colors"
            >
              Citește Codul
            </a>
          </div>
        </div>
      </section>

      {/* THE 3 PILLARS */}
      <section id="piloni" className="relative z-20 w-full bg-[#0E0E11] border-y border-white/12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/12">
          <div className="p-10 sm:p-14 hover:bg-[#151519] transition-colors group">
            <Flame size={30} className="text-[#D44439] mb-6" />
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-4">Forța Brută</h2>
            <p className="text-[#C0BEB8] leading-relaxed">
              Corpul tău este singura proprietate pe care nu o poți delega nimănui. Instrumentul prin care îți duci misiunea până la capăt — antrenează-l cu consecvență.
            </p>
          </div>
          <div className="p-10 sm:p-14 hover:bg-[#151519] transition-colors group">
            <Shield size={30} className="text-white mb-6" />
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-4">Frăția</h2>
            <p className="text-[#C0BEB8] leading-relaxed">
              Lupul singur obosește și se minte ușor. Apropie-te de bărbați capabili, loiali și sinceri, alături de care standardele urcă, nu coboară.
            </p>
          </div>
          <div className="p-10 sm:p-14 hover:bg-[#151519] transition-colors group">
            <Flag size={30} className="text-[#D44439] mb-6" />
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-4">Misiunea</h2>
            <p className="text-[#C0BEB8] leading-relaxed">
              Nu ești aici doar ca să supraviețuiești comod de la o săptămână la alta. Alege un scop mai mare decât confortul de azi și construiește-l cu răbdare.
            </p>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section id="manifest" className="w-full py-28 sm:py-36 px-5 sm:px-8 bg-[#050506] overflow-hidden relative">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#E2554A] block mb-5">
            Manifesto
          </span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-8 leading-[0.98]">
            Viața nu îți datorează <span className="text-[#C93327]">nimic.</span>
          </h2>
          <p className="text-lg sm:text-2xl font-medium text-[#C5C2BC] leading-relaxed max-w-2xl mx-auto">
            Tot ce contează cu adevărat — sănătatea, respectul, pacea minții și rezultatele — se câștigă din haos prin disciplină zilnică și voință curată.
          </p>
        </div>
      </section>

      {/* VISUAL DYAD (100% LOCAL BESPOKE ASSETS) */}
      <section className="w-full bg-[#0D0D10] py-12 px-5 sm:px-8 border-y border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative overflow-hidden border border-white/12 bg-black">
            <img
              src="/showcase/virtus/virtus-hero.webp"
              alt="Fierul nu minte — antrenament și disciplină"
              className="w-full aspect-[16/10] object-cover contrast-115"
            />
            <div className="p-6 flex items-center justify-between bg-[#08080A] border-t border-white/10">
              <span className="font-black uppercase tracking-tight text-xl text-white">FIERUL NU MINTE.</span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D44439]">01 · Disciplină</span>
            </div>
          </div>

          <div className="relative overflow-hidden border border-white/12 bg-black">
            <img
              src="/showcase/virtus/virtus-mountain.webp"
              alt="Creastă vulcanică în furtună — reziliență stoică"
              className="w-full aspect-[16/10] object-cover contrast-115"
            />
            <div className="p-6 flex items-center justify-between bg-[#08080A] border-t border-white/10">
              <span className="font-black uppercase tracking-tight text-xl text-white">RĂMÂI ÎN PICIOARE.</span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D44439]">02 · Reziliență</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DAILY PROTOCOL */}
      <section id="protocol" className="py-28 px-5 sm:px-8 bg-[#050506]">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#E2554A] block mb-3">
                Execuție Zilnică
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
                Protocolul Zilei de Azi
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="font-mono text-2xl font-bold text-white">{pct}%</div>
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#B8B5AE]">
                  {statusLabel}
                </div>
              </div>
              {doneCount > 0 && (
                <button
                  type="button"
                  onClick={resetAll}
                  aria-label="Resetează bifările zilei"
                  className="p-2.5 border border-white/20 text-[#C8C6C0] hover:text-white hover:border-white transition-colors"
                >
                  <RotateCcw size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="w-full h-2 bg-white/10 mb-8 overflow-hidden">
            <div
              className="h-full bg-[#B8291F] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="space-y-3">
            {DAILY_HABITS.map((item) => {
              const isDone = !!checked[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-pressed={isDone}
                  className={`w-full text-left p-5 border flex items-center justify-between gap-4 transition-colors ${
                    isDone
                      ? "border-[#B8291F] bg-[#140B0C]"
                      : "border-white/12 bg-[#0C0C0F] hover:border-white/35"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`w-6 h-6 flex items-center justify-center border shrink-0 transition-colors ${
                        isDone ? "bg-[#B8291F] border-[#B8291F] text-white" : "border-white/35"
                      }`}
                    >
                      {isDone && <Check size={15} strokeWidth={3} />}
                    </span>
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2554A] mb-0.5">
                        {item.domain}
                      </span>
                      <span className={`text-base ${isDone ? "line-through text-[#9E9B95]" : "text-[#F3F2EE]"}`}>
                        {item.label}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* VIRTUS CODE */}
      <section id="cod" className="py-24 px-5 sm:px-8 bg-[#0C0C0F] border-t border-white/12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#E2554A] block mb-3">
              Standard Nenegociabil
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              Codul Virtus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {VIRTUS_CODE.map((c) => (
              <div key={c.num} className="p-7 border border-white/12 bg-[#070709]">
                <span className="font-mono text-xs tracking-[0.22em] text-[#E2554A] block mb-3">
                  {c.num}
                </span>
                <h3 className="text-xl font-black uppercase tracking-tight text-white mb-3">
                  {c.title}
                </h3>
                <p className="text-sm text-[#C2BFB9] leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-[#050506] pt-16 pb-24 px-5 sm:px-8 border-t-4 border-[#8A1C14]">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="font-black uppercase tracking-[0.22em] text-lg text-white">
                VIRTUS PROTOCOL
              </div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-[#9E9B95] mt-1">
                EST. 2026 · Colecția Arhitecturală Reverb.ro
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/showcase/the-true-man" className="px-4 py-2 border border-white/15 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D6D0] hover:border-[#C69C53] hover:text-white transition-colors">
                The True Man →
              </Link>
              <Link href="/showcase/the-anchor" className="px-4 py-2 border border-white/15 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D6D0] hover:border-[#8A1C14] hover:text-white transition-colors">
                The Anchor →
              </Link>
              <a href="/spatiul-deschis/" className="px-4 py-2 border border-white/15 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D6D0] hover:border-white hover:text-white transition-colors">
                Spațiul Deschis →
              </a>
            </div>
          </div>
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#8E8C86]">
            <div className="flex gap-6">
              <a href="#manifest" className="hover:text-white transition-colors">Manifest</a>
              <a href="#protocol" className="hover:text-white transition-colors">Protocol</a>
              <a href="#cod" className="hover:text-white transition-colors">Codul</a>
            </div>
            <Link href="/showcase" className="hover:text-white transition-colors">
              ← Înapoi la Galeria de concepte
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
