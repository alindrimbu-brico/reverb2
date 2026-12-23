"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, Flame, Shield, HeartHandshake } from "lucide-react";

const SCENARIOS = [
  {
    id: "furia",
    label: "Furia izbucnește brusc",
    situation: "Când tensiunea adunată se revarsă în reproșuri aspre și ton ridicat.",
    reaction: "Răspunde cu aceeași monedă, intră în luptă de orgolii sau trântește ușa și pleacă în tăcere ostilă.",
    anchor: "Își păstrează vocea joasă și respirația calmă. Nu acceptă lipsa de respect, dar nici nu toarnă benzină pe foc: «Te ascult, dar vorbim când ne putem respecta unul pe celălalt.»",
  },
  {
    id: "tacerea",
    label: "Retragerea în armură",
    situation: "Când frica de respingere ridică un zid rece și apare distanța bruscă.",
    reaction: "Presupune răul, presează agresiv după explicații sau se închide și el într-o răceală simetrică.",
    anchor: "Rămâne prezent fără să sufoce: lasă spațiu pentru liniștire, dar transmite clar disponibilitatea și siguranța — fără jocuri de putere.",
  },
  {
    id: "critica",
    label: "Frica mascată în critică",
    situation: "Când nesiguranța se ascunde în ironie, teste de rezistență sau nemulțumire continuă.",
    reaction: "Fie se supune tăcut și acumulează resentiment, fie devine cinic și își retrage afecțiunea.",
    anchor: "Numește direct ce se întâmplă cu demnitate și luciditate: separă nevoia reală de tonul care rănește și cere dialog onest, nu probe ascunse.",
  },
];

export default function AnchorClient() {
  const [progress, setProgress] = useState(0);
  const [scenarioIdx, setScenarioIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = SCENARIOS[scenarioIdx];

  return (
    <div
      data-showcase="the-anchor"
      className="showcase-root bg-[#050506] min-h-screen text-[#ECEAE5] font-sans overflow-x-clip selection:bg-[#8A1C14] selection:text-white"
    >
      {/* Top progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] z-[60] bg-[#B8291F] transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />

      {/* Minimal sticky header */}
      <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/10 bg-[#050506]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex justify-between items-center gap-4">
          <Link
            href="/showcase"
            className="uppercase font-mono text-xs tracking-[0.22em] text-[#C8C4BC] hover:text-white transition-colors whitespace-nowrap"
          >
            ← Galeria Reverb
          </Link>

          <div className="hidden md:flex items-center gap-7 font-mono text-xs uppercase tracking-[0.18em] text-[#A8A49C]">
            <a href="#prolog" className="hover:text-white transition-colors">Prolog</a>
            <a href="#haos" className="hover:text-white transition-colors">Haosul</a>
            <a href="#ancora" className="hover:text-white transition-colors">Ancora</a>
            <a href="#legi" className="hover:text-white transition-colors">Cele 3 Legi</a>
            <a href="#epilog" className="hover:text-white transition-colors">Epilog</a>
          </div>

          <div className="font-serif italic text-sm tracking-[0.18em] text-[#D8D4CC] whitespace-nowrap">
            THE ANCHOR
          </div>
        </div>
      </nav>

      {/* ACT I: PROLOG */}
      <section
        id="prolog"
        className="relative w-full min-h-[100svh] flex flex-col justify-center items-center px-5 sm:px-8 pt-24 pb-20 overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="/showcase/the-anchor/haosul-interior.webp"
            alt="Ancora liniștită în fața furtunii"
            className="w-full h-full object-cover object-center opacity-25 grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050506] via-[#050506]/55 to-[#050506]" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="font-mono text-xs uppercase tracking-[0.36em] text-[#D4A7A3] mb-10 flex items-center justify-center gap-4">
            <span className="w-10 h-[1px] bg-[#8A1C14]" />
            <span>Prolog</span>
            <span className="w-10 h-[1px] bg-[#8A1C14]" />
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[88px] leading-[1.08] tracking-tight mb-10 text-[#F4F2ED]">
            Bărbatul adevărat <br /> nu fuge de{" "}
            <span className="italic text-[#B5AEA4]">umbrele</span> tale.
          </h1>

          <p className="text-lg sm:text-2xl font-light text-[#D5D1C9] max-w-2xl mx-auto leading-relaxed font-serif">
            Bărbatul nu e cel care își umflă pieptul și se aruncă în luptă cu toți balaurii imaginari care îți apar în cale.
            <span className="block mt-4 italic text-[#A9A49B]">
              Nu e eroul de poveste care te salvează de fiecare dată doar ca să își confirme propria putere.
            </span>
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href="#haos"
              className="px-7 py-3.5 bg-[#8A1C14] text-white font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#A82319] transition-colors"
            >
              Citește Eseul
            </a>
            <a
              href="#legi"
              className="px-7 py-3.5 border border-white/25 text-[#ECEAE5] font-mono text-xs uppercase tracking-[0.2em] hover:border-white transition-colors"
            >
              Cele 3 Legi
            </a>
          </div>
        </div>

        <a
          href="#haos"
          aria-label="Derulează spre Haosul Interior"
          className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors"
        >
          <ArrowDown size={28} strokeWidth={1.2} />
        </a>
      </section>

      {/* ACT II: HAOSUL INTERIOR */}
      <section id="haos" className="relative py-28 sm:py-36 px-5 sm:px-8 bg-[#050506] border-t border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[900px] h-[640px] bg-[#8A1C14] rounded-full blur-[200px] opacity-12 pointer-events-none"
        />

        <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div className="order-2 lg:order-1 relative group max-w-md mx-auto lg:mx-0 w-full">
            <div className="relative p-3 border border-white/15 bg-[#0A0A0D]">
              <img
                src="/showcase/the-anchor/barbat-adevarat.webp"
                alt="Bărbat adevărat — prezență calmă și fermă în furtună"
                className="relative z-10 w-full aspect-square object-cover contrast-115"
              />
              <div className="pt-3 pb-1 px-1 flex justify-between text-xs font-mono uppercase tracking-[0.18em] text-[#B3AEA6]">
                <span>Prezența neclintită</span>
                <span className="text-[#D4544A]">Act II</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-7">
              <Flame className="text-[#C7382D]" size={22} />
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#E06D64] font-semibold">
                Haosul Interior
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.15] mb-8 text-[#F4F2ED]">
              Nu, bărbatul adevărat e acela care rămâne lângă tine atunci când chiar tu devii balaurul.
            </h2>

            <div className="space-y-6 text-[#CBC6BE] text-lg font-light leading-relaxed">
              <p>
                Când demonii tăi urlă în vorbele tale și sufletul tău pare că arde tot ce întâlnește în cale.
              </p>
              <p className="pl-6 border-l-2 border-[#B8291F] italic text-[#E5E1D9]">
                Când slăbiciunile ies la suprafață și masca perfectă a fost aruncată… bărbatul adevărat nu te abandonează în acel haos, dar nici nu se pierde pe sine în el.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACT III: THE ANCHOR */}
      <section id="ancora" className="relative py-28 sm:py-36 px-5 sm:px-8 bg-[#0E0E11] border-y border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/15">
              <Shield size={18} strokeWidth={1.5} className="text-[#E06D64]" />
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#D8D4CC]">
                Act III · Ancora
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.18] text-[#F4F2ED] tracking-tight">
              El nu îți răspunde cu răni, ci îți oferă liniștea de care ai nevoie ca să îți regăsești echilibrul.
            </h2>

            <p className="text-lg sm:text-xl text-[#C2BDB5] font-light leading-relaxed">
              El nu pleacă atunci când devii dificilă sau când fricile îți transformă iubirea în foc.{" "}
              <span className="text-white font-normal">
                El rămâne, te privește în ochi, ține linia fermă cu respect
              </span>{" "}
              și îți amintește că nu ești singură în lupta cu furtuna din tine.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="p-3 border border-[#8A1C14]/45 bg-[#070709]">
              <img
                src="/showcase/the-anchor/haosul-interior.webp"
                alt="Bărbatul ca ancoră lângă furtuna interioară"
                className="w-full aspect-square object-cover"
              />
              <div className="pt-3 pb-1 px-1 flex justify-between text-xs font-mono uppercase tracking-[0.18em] text-[#B3AEA6]">
                <span>Focul și Stânca</span>
                <span className="text-[#D4544A]">Act III</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT IV: INTERACTIVE RESPONSE & THE 3 LAWS */}
      <section id="legi" className="py-28 sm:py-36 px-5 sm:px-8 bg-[#050506]">
        <div className="max-w-6xl mx-auto">
          {/* Interactive comparison */}
          <div className="mb-24 p-7 sm:p-10 border border-white/12 bg-[#0B0B0E]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-white/10">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#E06D64] block mb-2">
                  În practică · Reacție vs. Ancoră
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl text-[#F4F2ED]">
                  Cum arată prezența matură în trei clipe grele
                </h2>
              </div>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Situații de cuplu">
                {SCENARIOS.map((sc, i) => (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={scenarioIdx === i}
                    onClick={() => setScenarioIdx(i)}
                    className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] border transition-colors ${
                      scenarioIdx === i
                        ? "bg-[#8A1C14] border-[#8A1C14] text-white font-semibold"
                        : "border-white/15 text-[#BEB9B1] hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-base text-[#D8D4CC] mb-6 font-serif italic">
              Situația: {current.situation}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 border border-white/10 bg-[#120A0B]">
                <span className="block font-mono text-xs uppercase tracking-[0.2em] text-[#E08982] mb-3">
                  Capcana reacției impulsive
                </span>
                <p className="text-sm sm:text-base text-[#CCC6BE] leading-relaxed">{current.reaction}</p>
              </div>
              <div className="p-6 border border-[#8A1C14]/55 bg-[#101014]">
                <span className="block font-mono text-xs uppercase tracking-[0.2em] text-[#F0D5A2] mb-3">
                  Răspunsul Ancorei
                </span>
                <p className="text-sm sm:text-base text-[#F4F2ED] leading-relaxed">{current.anchor}</p>
              </div>
            </div>
          </div>

          {/* 3 Pillars */}
          <div className="text-center mb-16">
            <h2 className="font-mono text-xs uppercase tracking-[0.34em] text-[#B8B3AB] mb-4">
              Pilonii Ancorei
            </h2>
            <h3 className="font-serif text-3xl sm:text-6xl italic text-[#F4F2ED]">
              Pentru că iubirea nu înseamnă <br className="hidden sm:block" /> doar să te bucuri de lumină.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0B0B0E] p-9 border border-white/12 hover:border-[#8A1C14]/70 transition-colors flex flex-col items-center text-center">
              <div className="font-mono text-[#E06D64] text-xs tracking-[0.2em] mb-6 border border-[#8A1C14]/50 px-3.5 py-1">
                LEGEA I
              </div>
              <h4 className="font-serif text-2xl mb-4 text-[#F4F2ED]">Să fii acolo în întuneric</h4>
              <p className="text-[#C2BDB5] font-light text-sm sm:text-base leading-relaxed">
                Să nu ceri lumină exact când partenerul tău a uitat cum să o aprindă, ci să te așezi lângă el până când ochii vi se adaptează la beznă.
              </p>
            </div>

            <div className="bg-[#0B0B0E] p-9 border border-white/12 hover:border-[#8A1C14]/70 transition-colors flex flex-col items-center text-center">
              <div className="font-mono text-[#E06D64] text-xs tracking-[0.2em] mb-6 border border-[#8A1C14]/50 px-3.5 py-1">
                LEGEA II
              </div>
              <h4 className="font-serif text-2xl mb-4 text-[#F4F2ED]">Să accepți imperfecțiunea</h4>
              <p className="text-[#C2BDB5] font-light text-sm sm:text-base leading-relaxed">
                Măștile cad. Balaurii apar. A iubi un om real — fără să îl idealizezi fals și fără să îl umilești — este forma cea mai rară de curaj.
              </p>
            </div>

            <div className="bg-[#0B0B0E] p-9 border border-white/12 hover:border-[#8A1C14]/70 transition-colors flex flex-col items-center text-center">
              <div className="font-mono text-[#E06D64] text-xs tracking-[0.2em] mb-6 border border-[#8A1C14]/50 px-3.5 py-1">
                LEGEA III
              </div>
              <h4 className="font-serif text-2xl mb-4 text-[#F4F2ED]">Să luptați împreună</h4>
              <p className="text-[#C2BDB5] font-light text-sm sm:text-base leading-relaxed">
                Nu unul împotriva celuilalt. Când haosul lovește, energia nu se îndreaptă spre atac reciproc, ci spre consolidarea alianței dintre voi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EPILOGUE */}
      <section id="epilog" className="relative py-28 sm:py-36 px-5 sm:px-8 bg-[#EAE6DE] text-[#111215]">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <HeartHandshake size={44} strokeWidth={1.2} className="mx-auto mb-8 text-[#8A1C14]" />

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.14] tracking-tight mb-8">
            Așa că, dacă ai lângă tine un bărbat care rămâne ancoră în cele mai grele clipe,{" "}
            <span className="italic font-semibold text-[#6E140E]">ai găsit ceva rar.</span>
          </h2>

          <p className="text-lg sm:text-2xl text-[#3E3C38] max-w-2xl mx-auto leading-relaxed">
            Nu un erou de poveste, ci un partener adevărat.
            <span className="block mt-6 text-xs sm:text-sm font-mono tracking-[0.18em] uppercase font-semibold text-[#111215]">
              Iar asta valorează mai mult decât orice luptă câștigată împotriva unui balaur imaginar.
            </span>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-[#050506] pt-14 pb-24 px-5 sm:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="font-serif italic text-base text-[#D8D4CC]">The Anchor Concept · Reverb.ro</div>
            <div className="flex flex-wrap gap-3">
              <Link href="/showcase/the-true-man" className="px-4 py-2 border border-white/15 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D4CC] hover:border-[#C69C53] hover:text-white transition-colors">
                The True Man →
              </Link>
              <a href="/spatiul-deschis/" className="px-4 py-2 border border-white/15 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D4CC] hover:border-white hover:text-white transition-colors">
                Spațiul Deschis →
              </a>
              <Link href="/showcase/virtus" className="px-4 py-2 border border-white/15 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D4CC] hover:border-[#8A1C14] hover:text-white transition-colors">
                Virtus Protocol →
              </Link>
            </div>
          </div>
          <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#8E8A82]">
            <span>Manifest filosofic · Colecția Reverb Digital</span>
            <Link href="/showcase" className="hover:text-white transition-colors">
              ← Înapoi la Galeria de concepte
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
