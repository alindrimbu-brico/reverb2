"use client";

import React, { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";

type Category = "Toate" | "Stoicism" | "Conștiență" | "Rogue" | "Relație";

interface Mantra {
  id: string;
  category: Exclude<Category, "Toate">;
  text: string;
  note: string;
  featured?: boolean;
}

const MANTRAS: Mantra[] = [
  {
    id: "m1",
    category: "Stoicism",
    text: "Sunt ancora în mijlocul furtunii.",
    note: "Stabilitatea mea nu depinde de vremea din jur, ci de centrul pe care îl păstrez în mine.",
    featured: true,
  },
  {
    id: "m2",
    category: "Conștiență",
    text: "Puterea mea vine din calm, nu din zgomot.",
    note: "Cine își stăpânește mintea nu are nevoie să ridice tonul ca să fie respectat.",
  },
  {
    id: "m3",
    category: "Rogue",
    text: "Îmi asum propriile umbre și le transform în foc creator.",
    note: "Nu mă ascund în spatele unei măști perfecte; adevărul mă face de neclintit.",
  },
  {
    id: "m4",
    category: "Relație",
    text: "Protejez cu loialitate, dar nu negociez niciodată respectul de sine.",
    note: "Iubirea matură se sprijină pe demnitate egală, nu pe compromisul care mă șterge.",
    featured: true,
  },
  {
    id: "m5",
    category: "Stoicism",
    text: "Cuvântul meu este contractul meu cel mai scump.",
    note: "Promit rar, dar ceea ce spun devine realitate prin fapte.",
  },
  {
    id: "m6",
    category: "Conștiență",
    text: "Nu reacționez din orgoliu; aleg răspunsul din luciditate.",
    note: "O secundă de tăcere înainte de vorbă salvează ani de regret.",
  },
  {
    id: "m7",
    category: "Rogue",
    text: "Nu cer permisiune să trăiesc după propriul meu cod.",
    note: "Îmi respect angajamentele, dar nu îmi trădez drumul pentru aplauze trecătoare.",
  },
  {
    id: "m8",
    category: "Relație",
    text: "Aduc pace acasă, nu competiție — și aleg oameni care prețuiesc această pace.",
    note: "Prezența mea ridică spațiul în care intru și nu rămân acolo unde respectul lipsește.",
  },
  {
    id: "m9",
    category: "Stoicism",
    text: "Greul nu mă frânge; îmi scoate la lumină măsura reală.",
    note: "Disciplina din zilele obișnuite pregătește liniștea din zilele grele.",
  },
];

const CATEGORIES: Category[] = ["Toate", "Stoicism", "Conștiență", "Rogue", "Relație"];

export default function MantraGrid() {
  const [selected, setSelected] = useState<Category>("Toate");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible = selected === "Toate" ? MANTRAS : MANTRAS.filter((m) => m.category === selected);

  const copyText = async (m: Mantra) => {
    try {
      await navigator.clipboard.writeText(m.text);
      setCopiedId(m.id);
      setTimeout(() => setCopiedId((prev) => (prev === m.id ? null : prev)), 1800);
    } catch {
      /* clipboard indisponibil */
    }
  };

  return (
    <section
      id="act-5"
      className="py-28 px-5 sm:px-8 border-t border-white/10 bg-[#070709]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.26em] text-[#E2BF7D]">
              <Sparkles size={16} />
              <span>Actul V · Codul &amp; Afirmațiile</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.12] text-[#F5F1E8]">
              Nouă repere de citit{" "}
              <span className="italic text-[#C69C53]">înainte să începi ziua.</span>
            </h2>
            <p className="text-base text-[#C9C3B8]">
              Filtrează după pilon sau copiază afirmația de care ai nevoie azi.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrează afirmațiile">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                aria-pressed={selected === cat}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] border transition-colors ${
                  selected === cat
                    ? "bg-[#C69C53] border-[#C69C53] text-[#070709] font-bold"
                    : "border-white/15 bg-[#0F1014] text-[#C9C2B6] hover:border-[#C69C53]/60 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((m) => (
            <article
              key={m.id}
              className={`group flex flex-col justify-between p-7 border transition-colors ${
                m.featured && selected === "Toate"
                  ? "md:col-span-2 lg:col-span-1 border-[#C69C53]/45 bg-gradient-to-b from-[#14120E] to-[#0D0E12]"
                  : "border-white/12 bg-[#0F1014] hover:border-[#C69C53]/50"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`text-xs font-mono uppercase tracking-[0.18em] ${
                      m.category === "Rogue" ? "text-[#E06D64]" : "text-[#C69C53]"
                    }`}
                  >
                    {m.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(m)}
                    aria-label={`Copiază: ${m.text}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A7A198] hover:text-[#E2BF7D] transition-colors"
                  >
                    {copiedId === m.id ? (
                      <>
                        <Check size={14} className="text-[#E2BF7D]" />
                        <span className="text-[#E2BF7D]">Copiat</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copiază</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="font-serif text-2xl leading-snug text-[#F5F1E8] mb-4">
                  „{m.text}”
                </p>
              </div>

              <p className="text-sm text-[#B8B2A7] leading-relaxed pt-4 border-t border-white/10">
                {m.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
