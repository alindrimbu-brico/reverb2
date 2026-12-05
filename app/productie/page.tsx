import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Linie } from "@/components/RunningLine";
import { company } from "@/lib/company";
import { packages, pkg, priceLei, VAT_LABEL, VAT_NOTE } from "@/lib/packages";

const cadouri = pkg("cadouri-corporate-logo");
const productionPackages = packages.filter((p) => p.category === "productie");

export const metadata: Metadata = {
  alternates: {
    canonical: "/productie",
    languages: { ro: "/productie", en: "/en/production", "x-default": "/productie" },
  },
  title: "Branding Fizic & Producție — Reverb Digital",
  description: `Divizia de producție publicitară și personalizare B2B Reverb Digital: print UV industrial, textil DTG și DTF, gravură laser, cutii de serie mică fără matriță, firme luminoase și standuri expo. Pachete ${cadouri.price} ${VAT_LABEL}.`,
};

const capabilities = [
  {
    num: "01",
    tag: "PRINT UV INDUSTRIAL",
    title: "Print direct pe suprafețe rigide",
    items: [
      "Metal, plastic, lemn, sticlă, cutii și panouri rigide",
      "Imprimare rezistentă la uzură, cu strat de alb și lac selectiv",
      "Potrivit pentru scule, carcase, plăcuțe tehnice și obiecte de firmă",
    ],
  },
  {
    num: "02",
    tag: "TEXTIL DTG & DTF",
    title: "Echipamente și textile cu logo",
    items: [
      "Tricouri, polo, hanorace, șepci și echipamente de lucru",
      "Detalii fine și culori care rezistă la spălări repetate",
      "De la 10 bucăți pentru echipe mici până la loturi de firmă",
    ],
  },
  {
    num: "03",
    tag: "GRAVURĂ & TĂIERE LASER",
    title: "Marcaj permanent de precizie",
    items: [
      "Metal anodizat, lemn, piele ecologică și acrilic",
      "Termosuri, agende, scule, plăcuțe de sediu și trofee corporate",
      "Decupare curată pentru semnalistică de interior și inserții",
    ],
  },
  {
    num: "04",
    tag: "CUTII & AMBALAJE",
    title: "Serii mici fără cost de matriță",
    items: [
      "Decupare digitală pe contur pentru cutii personalizate",
      "Inserții de protecție pentru seturi cadou și livrări e-commerce",
      "Etichete de produs și ambalaje gata de lansare",
    ],
  },
  {
    num: "05",
    tag: "SEMNALISTICĂ & EXPO",
    title: "Firme luminoase, colantare și standuri",
    items: [
      "Firme luminoase, casete și litere volumetrice 3D",
      "Colantare vitrine comerciale și flote auto de firmă",
      "Roll-Up, Pop-Up, mese de sampling și display-uri de raft POSM",
    ],
  },
  {
    num: "06",
    tag: "SCULE & INSTRUMENTE",
    title: "Scule de lucru cu logo-ul firmei",
    items: [
      "Șublere, rulete, truse și scule de atelier cu logo-ul firmei tale",
      "Plăcuță printată UV pe cutia trusei, acolo unde capacul nu se printează direct",
      "Machetă pe poza produsului real, apoi probă pe prima bucată",
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Brief & logo vectorial",
    text: "Ne trimiți produsele, cantitățile și sigla în format vectorial (PDF, AI, SVG sau EPS).",
  },
  {
    num: "02",
    title: "Ofertă clară de la început",
    text: "Primești costul total, termenul de execuție și simularea de poziționare înainte să pornim.",
  },
  {
    num: "03",
    title: "Probă pe prima bucată",
    text: "Executăm prima piesă fizică și ți-o trimitem pe poză pentru aprobare, înainte de serie.",
  },
  {
    num: "04",
    title: "Producție și livrare",
    text: "Tipărim și verificăm întregul lot, apoi îl pregătim de livrare prin curier sau ridicare directă.",
  },
];

export default function ProductiePage() {
  const whatsappUrl = `${company.whatsapp}?text=${encodeURIComponent("Salut, vreau o ofertă pentru Branding Fizic & Producție B2B.")}`;

  return (
    <div className="bg-[#070809] text-neutral-100 min-h-screen font-sans selection:bg-neutral-700 selection:text-white antialiased">
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* Hero */}
      <section className="relative z-10 pt-32 pb-20 md:pt-40 md:pb-28 border-b border-white/10">
        <div className="relative mx-auto max-w-5xl px-[min(1.5rem,6.2vw)] text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-[0.04em] sm:tracking-[0.14em] text-neutral-300 mb-6 backdrop-blur-md">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
              <span>[ BRANDING FIZIC • PRODUCȚIE B2B ]</span>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-[length:min(3rem,12.5vw)] md:text-7xl font-medium tracking-tight text-white leading-tight">
              <Linie>Branding fizic și producție.</Linie>
              <br />
              <span className="text-neutral-400 font-light">
                <Linie>De la probă la serie.</Linie>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl mx-auto text-base md:text-lg text-white font-light leading-relaxed">
              {`Divizia de producție a Reverb Digital: identitate fizică de sediu, obiecte cu logo și standuri expo pentru firme. Pachete ${cadouri.price} ${VAT_LABEL} (${priceLei(cadouri.price)}).`}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact?pachet=identitate-fizica-lansare"
                data-umami-event="contact-click"
                data-umami-event-loc="productie-hero"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-8 py-3.5 text-center text-[13px] leading-snug text-balance font-mono uppercase tracking-wide sm:tracking-widest text-black hover:bg-neutral-200 transition-all font-bold"
              >
                Cere ofertă →
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="whatsapp-click"
                data-umami-event-loc="productie-hero"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 sm:px-8 py-3.5 text-center text-[13px] leading-snug text-balance font-mono uppercase tracking-wide sm:tracking-widest text-emerald-400 hover:bg-white/10 transition-all font-bold"
              >
                <span data-no-translate>WhatsApp</span>
                <span className="text-neutral-500">·</span>
                <span data-no-translate>{company.phoneDisplay}</span>
                <span>↗</span>
              </a>
            </div>
            <p className="mt-6 text-[13px] font-mono text-neutral-400">{VAT_NOTE}</p>
          </Reveal>
        </div>
      </section>

      {/* 01 / Ce producem */}
      <section id="ce-producem" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <div className="text-[13px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-3">01 / CE PRODUCEM</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Producție industrială pentru firme.</Linie>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {capabilities.map((cap, idx) => (
            <Reveal key={cap.num} delay={idx * 70}>
              <div className="h-full rounded-3xl border border-white/10 bg-neutral-900/30 p-[min(1.75rem,7.2vw)] md:p-8 flex flex-col break-words">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[13px] text-neutral-500 mb-4">
                  <span>/ {cap.num}</span>
                  <span>•</span>
                  <span className="text-neutral-300 uppercase tracking-wider">{cap.tag}</span>
                </div>
                <h3 className="text-xl font-medium text-white mb-5">
                  <Linie>{cap.title}</Linie>
                </h3>
                <ul className="space-y-3 text-[13px] font-mono text-neutral-300">
                  {cap.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span className="min-w-0 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 02 / Pachete B2B */}
      <section id="pachete" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <div className="text-[13px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-3">02 / PACHETE B2B</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Trei direcții clare, cu preț de pornire.</Linie>
            </h2>
            <p className="mt-4 text-sm text-neutral-400 font-light leading-relaxed">
              Fiecare pachet se adaptează la cantitatea, suporturile și grafica firmei tale. Prețul stabilit înainte de producție rămâne neschimbat.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-stretch">
          {productionPackages.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 90}>
              <div
                className={`relative h-full rounded-3xl p-[min(2rem,8.2vw)] md:p-10 flex flex-col justify-between break-words border transition-all duration-300 ${
                  p.highlight
                    ? "bg-gradient-to-b from-neutral-900 to-[#121316] border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.06)] lg:scale-[1.02]"
                    : "bg-neutral-900/30 border-white/10"
                }`}
              >
                {p.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-[13px] font-mono font-bold uppercase tracking-widest text-black shadow-md">
                    {p.badge}
                  </div>
                )}

                <div>
                  <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-2">
                    {`Livrare ${p.delivery}`}
                  </div>
                  <h3 className="text-2xl font-medium text-white mb-2">
                    <Linie>{p.name}</Linie>
                  </h3>
                  <div className="text-[length:min(2.25rem,11vw)] font-light text-white mb-1">
                    {p.price}
                    {"\u00a0"}
                    <span className="whitespace-nowrap text-sm font-mono text-neutral-300">{VAT_LABEL}</span>
                  </div>
                  <div className="mb-4 text-[13px] text-neutral-400">{priceLei(p.price)}</div>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed mb-6 border-b border-white/10 pb-6">
                    {p.description}
                  </p>

                  <ul className="space-y-3 text-[13px] text-neutral-300 font-mono mb-8">
                    {p.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <span className="text-neutral-400 mt-0.5">•</span>
                        <span className="min-w-0">{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="p-[min(1rem,4.1vw)] rounded-xl bg-white/[0.02] border border-white/5 text-[13px] text-neutral-400 font-light mb-6">
                    <strong className="text-neutral-300 block mb-1">Ideal pentru:</strong>
                    {p.ideal}
                  </div>
                  <Link
                    href={`/contact?pachet=${p.id}`}
                    data-umami-event="contact-click"
                    data-umami-event-loc="productie-pachet"
                    data-umami-event-pachet={p.id}
                    className={`block w-full text-center rounded-full px-4 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-wider lg:tracking-normal xl:tracking-widest transition-all ${
                      p.highlight
                        ? "bg-white text-black font-bold hover:bg-neutral-200 shadow-md"
                        : "border border-white/20 text-white hover:bg-white hover:text-black"
                    }`}
                  >
                    Cere ofertă →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-[13px] font-mono text-neutral-400">{VAT_NOTE}</p>
      </section>

      {/* 03 / Procesul în 4 pași */}
      <section id="proces" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <div className="text-[13px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-3">03 / CUM LUCRĂM</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Patru pași, fără surprize.</Linie>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 items-stretch">
          {steps.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 70}>
              <div className="h-full rounded-3xl border border-white/10 bg-neutral-900/30 p-[min(1.75rem,7.2vw)] md:p-8 flex flex-col break-words">
                <div className="text-3xl font-mono font-light text-neutral-500 mb-4">{step.num}</div>
                <h3 className="text-xl font-medium text-white mb-3">
                  <Linie>{step.title}</Linie>
                </h3>
                <p className="text-sm text-neutral-300 font-light leading-relaxed">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-24 px-[min(1.5rem,6.2vw)] text-center max-w-4xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight mb-6">
            <Linie>Hai să vorbim.</Linie>
          </h2>
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-10 max-w-2xl mx-auto">
            Spune-ne ce materiale ai nevoie și în ce cantitate. Îți trimitem oferta în cel mult 24 de ore lucrătoare.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?pachet=cadouri-corporate-logo"
              data-umami-event="contact-click"
              data-umami-event-loc="productie-final"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-normal sm:tracking-wider lg:tracking-widest text-black hover:bg-neutral-200 transition-all font-bold"
            >
              Cere ofertă →
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="whatsapp-click"
              data-umami-event-loc="productie-final"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 sm:px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-normal sm:tracking-wider lg:tracking-widest text-emerald-400 hover:bg-white/5 transition-all font-bold"
            >
              <span data-no-translate>WhatsApp</span>
              <span className="text-neutral-500">·</span>
              <span data-no-translate>{company.phoneDisplay}</span>
              <span>↗</span>
            </a>
          </div>
          <div className="mt-6">
            <Link
              href="/servicii"
              className="text-[13px] font-mono text-neutral-400 underline underline-offset-4 hover:text-white transition-colors"
            >
              Vezi toate serviciile →
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
