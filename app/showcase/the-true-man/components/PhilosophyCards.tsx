"use client";

import React, { useState } from "react";
import { Compass, Shield, Flame, Eye } from "lucide-react";

const OSHO_COMPARISONS = [
  {
    context: "În fața unui conflict sau a unei provocări",
    ego: "Ridică tonul, atacă sau fuge în tăcere ostilă ca să își apere imaginea.",
    conscious: "Încetinește respirația, vede limpede ce se întâmplă și răspunde ferm, fără furie oarbă.",
  },
  {
    context: "În relația cu femeia de lângă el",
    ego: "Fie încearcă să controleze din nesiguranță, fie se anulează ca să cumpere liniștea.",
    conscious: "Oferă prezență stabilă și granițe clare: protejează fără posesivitate și respectă fără servilism.",
  },
  {
    context: "În fața eșecului sau a pierderii",
    ego: "Caută vinovați în exterior sau își ascunde vulnerabilitatea sub cinism.",
    conscious: "Privește realitatea direct, extrage lecția, își asumă partea lui și reconstruiește tăcut.",
  },
  {
    context: "Raportarea la validarea celorlalți",
    ego: "Trăiește după aplauze, statut afișat și teama de ce ar spune lumea.",
    conscious: "Acționează după busola proprie; liniștea conștiinței cântărește mai mult decât opinia mulțimii.",
  },
];

const STOIC_PILLARS = [
  {
    num: "I",
    thinker: "Marcus Aurelius",
    title: "Stânca din mijlocul valurilor",
    quote: "„Fii asemenea promontoriului de care se sparg neîncetat valurile: el stă neclintit, iar în jurul lui mânia apelor se potolește.”",
    practice: "Separă în fiecare dimineață ce depinde de tine (gândul, tonul, fapta) de ce nu depinde de tine (reacția altora, trecutul, zgomotul lumii).",
  },
  {
    num: "II",
    thinker: "Seneca",
    title: "Puterea controlului de sine",
    quote: "„Cel mai puternic om este cel care se stăpânește pe sine însuși.”",
    practice: "Între stimul și răspuns lasă un spațiu de tăcere. Cine își stăpânește impulsurile nu poate fi manipulat prin provocare sau lingușire.",
  },
  {
    num: "III",
    thinker: "Epictet",
    title: "Disciplina acțiunii tăcute",
    quote: "„Nu explica filozofia ta. Trăiește-o.”",
    practice: "Fă lucrul greu înainte să îl ceară cineva. Respectul de sine se câștigă din promisiunile mărunte ținute față de tine însuți.",
  },
];

const ROGUE_TENETS = [
  {
    code: "R-01",
    title: "Nu urmează turma",
    text: "Refuză scenariile pregătite de alții pentru viața lui. Își verifică propriile convingeri prin experiență directă, nu prin sloganuri.",
  },
  {
    code: "R-02",
    title: "Rupe măștile și lanțurile",
    text: "Nu joacă rolul „băiatului cuminte” ca să fie plăcut și nici rolul durului artificial ca să fie temut. Își asumă cine este fără scuze.",
  },
  {
    code: "R-03",
    title: "Curaj creator, nu agresivitate",
    text: "Energia lui sălbatică nu distruge — construiește, deschide drumuri noi și protejează fără ezitare oamenii și valorile pe care le iubește.",
  },
  {
    code: "R-04",
    title: "Fidel propriului cod",
    text: "Chiar când nu privește nimeni, nu își trădează cuvântul. Libertatea fără onoare este haos; libertatea cu onoare este suveranitate.",
  },
];

export default function PhilosophyCards() {
  const [lens, setLens] = useState<"conscious" | "ego">("conscious");

  return (
    <>
      {/* ACT II: THE CONSCIOUS MAN (OSHO) */}
      <section
        id="act-2"
        className="relative py-28 px-5 sm:px-8 border-t border-white/10 bg-[#0B0C10]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative max-w-md mx-auto border border-[#C69C53]/25 bg-[#070709] p-3">
                <img
                  src="/showcase/the-true-man/osho-consciousness.webp"
                  alt="Lumină conștientă în mijlocul furtunii interioare"
                  className="w-full aspect-square object-cover"
                />
                <div className="pt-3 pb-1 px-2 flex justify-between text-xs font-mono uppercase tracking-[0.18em] text-[#B8B2A7]">
                  <span>Centrul Tăcut · Prezență</span>
                  <span className="text-[#C69C53]">02 / 05</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.26em] text-[#E2BF7D]">
                <Eye size={16} />
                <span>Actul II · Bărbatul Conștient (Viziunea lui Osho)</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl leading-[1.14] text-[#F5F1E8]">
                Adevărata masculinitate nu este zgomot — este{" "}
                <span className="italic text-[#C69C53]">prezență lucidă.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#C9C3B8] leading-relaxed">
                Osho face o distincție tăioasă: omul condus de ego doar <em>reacționează</em> — este o marionetă a furiei, a orgoliului sau a fricii. Bărbatul conștient <em>răspunde</em>. El nu își confundă forța cu violența și nici blândețea cu slăbiciunea; inițiativa lui vine din claritate și aventură interioară.
              </p>

              {/* Interactive lens switch */}
              <div className="pt-2">
                <div
                  role="group"
                  aria-label="Comută perspectiva"
                  className="inline-flex border border-white/15 bg-[#070709] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setLens("conscious")}
                    aria-pressed={lens === "conscious"}
                    className={`px-5 py-2.5 text-xs font-mono uppercase tracking-[0.18em] transition-colors ${
                      lens === "conscious"
                        ? "bg-[#C69C53] text-[#070709] font-bold"
                        : "text-[#B8B2A7] hover:text-white"
                    }`}
                  >
                    Putere Conștientă
                  </button>
                  <button
                    type="button"
                    onClick={() => setLens("ego")}
                    aria-pressed={lens === "ego"}
                    className={`px-5 py-2.5 text-xs font-mono uppercase tracking-[0.18em] transition-colors ${
                      lens === "ego"
                        ? "bg-[#8A1C14] text-white font-bold"
                        : "text-[#B8B2A7] hover:text-white"
                    }`}
                  >
                    Falsă Putere (Ego)
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OSHO_COMPARISONS.map((item) => (
              <div
                key={item.context}
                className={`p-7 border transition-colors ${
                  lens === "conscious"
                    ? "border-[#C69C53]/30 bg-[#101218]"
                    : "border-[#8A1C14]/45 bg-[#120B0C]"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#C69C53]">
                    {item.context}
                  </span>
                  <span
                    className={`text-[11px] font-mono uppercase tracking-[0.14em] px-2.5 py-0.5 ${
                      lens === "conscious"
                        ? "bg-[#C69C53]/15 text-[#E2BF7D]"
                        : "bg-[#8A1C14]/25 text-[#F2A7A2]"
                    }`}
                  >
                    {lens === "conscious" ? "Răspuns" : "Reacție"}
                  </span>
                </div>
                <p className="text-base text-[#EAE5DC] leading-relaxed">
                  {lens === "conscious" ? item.conscious : item.ego}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT III: THE STOIC ANCHOR */}
      <section
        id="act-3"
        className="relative py-28 px-5 sm:px-8 border-t border-white/10 bg-[#070709]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16 space-y-5">
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.26em] text-[#E2BF7D]">
              <Shield size={16} />
              <span>Actul III · Ancora Stoică</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.14] text-[#F5F1E8]">
              Disciplină rece în exterior.{" "}
              <span className="italic text-[#C69C53]">Foc liniștit în interior.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#C9C3B8] leading-relaxed">
              Stoicismul nu înseamnă să nu simți nimic. Înseamnă să simți totul cu intensitate deplină și totuși să rămâi stăpân pe deciziile tale atunci când furtuna lovește.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {STOIC_PILLARS.map((card) => (
              <article
                key={card.num}
                className="flex flex-col justify-between p-8 border border-white/12 bg-[#0F1014] hover:border-[#C69C53]/60 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                    <span className="font-serif text-3xl text-[#C69C53]">{card.num}</span>
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8B2A7]">
                      {card.thinker}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#F5F1E8] mb-4">{card.title}</h3>
                  <blockquote className="text-base font-serif italic text-[#DFC592] leading-relaxed border-l-2 border-[#C69C53]/60 pl-4 mb-6">
                    {card.quote}
                  </blockquote>
                </div>
                <div className="pt-5 border-t border-white/10">
                  <span className="block text-xs font-mono uppercase tracking-[0.18em] text-[#A7A198] mb-2">
                    Practica zilnică
                  </span>
                  <p className="text-sm text-[#D6D0C6] leading-relaxed">{card.practice}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACT IV: THE ROGUE ARCHETYPE */}
      <section
        id="act-4"
        className="relative py-28 px-5 sm:px-8 border-t border-[#8A1C14]/35 bg-[#0C0809] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#8A1C14]/15 blur-[130px] pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.26em] text-[#E06D64]">
              <Flame size={16} />
              <span>Actul IV · Arhetipul Rogue</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.12] text-[#F5F1E8]">
              Rebelul asumat care{" "}
              <span className="italic text-[#D94B40]">rupe măștile</span> și păstrează onoarea.
            </h2>

            <p className="text-base sm:text-lg text-[#D2CBC1] leading-relaxed">
              Arhetipul Rogue nu este cinicul fără direcție. Este bărbatul care a ieșit din somnul conformismului: nu se vinde pentru aprobare facilă, își cunoaște propriile umbre și știe că adevărata protecție cere coloană vertebrală, nu supunere comodă.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {ROGUE_TENETS.map((t) => (
                <div
                  key={t.code}
                  className="p-5 border border-[#8A1C14]/40 bg-[#140B0C]/90 hover:border-[#D94B40]/70 transition-colors"
                >
                  <span className="block text-xs font-mono tracking-[0.2em] text-[#E06D64] mb-2">
                    {t.code}
                  </span>
                  <h3 className="font-serif text-xl text-[#F5F1E8] mb-2">{t.title}</h3>
                  <p className="text-sm text-[#CFC8BE] leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative max-w-lg mx-auto border border-[#8A1C14]/50 bg-[#070709] p-3">
              <img
                src="/showcase/the-true-man/rogue-archetype.webp"
                alt="Bărbat lăsând jos masca și lanțurile — arhetipul Rogue"
                className="w-full aspect-square object-cover contrast-115"
              />
              <div className="pt-4 pb-2 px-2 flex items-center justify-between text-xs font-mono uppercase tracking-[0.18em] text-[#D2CBC1]">
                <span className="inline-flex items-center gap-2">
                  <Compass size={14} className="text-[#E06D64]" />
                  Libertate · Asumare · Protecție
                </span>
                <span className="text-[#E06D64]">04 / 05</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
