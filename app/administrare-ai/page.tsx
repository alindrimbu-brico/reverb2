import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import IntegrationProject from "@/components/IntegrationProject";
import WorkShots from "@/components/WorkShots";
import { Linie } from "@/components/RunningLine";
import { liveProjectsRo } from "@/lib/liveProjects";
import { AI_TREAPTA_2, AI_TREAPTA_2_ID, pkg, priceLei, splitPrice, VAT_LABEL, VAT_NOTE } from "@/lib/packages";

// Pagina treptelor de administrare cu AI (treapta 3 a facelift-ului, 4 dec 2026). Textele: docs/designs/facelift_10k_2026-11-24/
// treapta3/texte_administrare_ai.md, cuvânt cu cuvânt. Prețurile vin din registru (lib/packages.ts): aici nu se scrie niciun preț.
// Fără WhoWeAre și fără legătură în subsol (planul treptei 3, §3).

const t1 = pkg("administrare-site-ai");
const t3 = pkg("infrastructura-enterprise");

export const metadata: Metadata = {
  alternates: {
    canonical: "/administrare-ai",
    languages: { ro: "/administrare-ai", en: "/en/ai-management", "x-default": "/administrare-ai" },
  },
  // Șablonul din app/layout.tsx adaugă „| Reverb” (sufixul cerut de scripts/check-seo.mjs).
  title: "Administrare site cu AI: trei trepte, prețuri clare",
  description: `Administrăm site-ul tău lună de lună cu ajutorul AI: modificări, articole pregătite pentru aprobarea ta, supraveghere tehnică și evidența fiecărei intervenții. Trei trepte, ${t1.price} ${VAT_LABEL}.`,
};

type Tier = {
  label: string;
  id: string;
  name: string;
  price: string;
  delivery: string;
  includes: readonly string[];
  ideal: string;
  /** Rândul mic de sub buton, ca omul să-și recunoască alegerea în lista formularului. */
  formName?: string;
};

const tiers: Tier[] = [
  {
    label: "Treapta 1",
    id: t1.id,
    name: t1.name,
    price: t1.price,
    delivery: t1.delivery,
    includes: t1.includes,
    ideal: t1.ideal,
  },
  {
    label: "Treapta 2",
    id: AI_TREAPTA_2_ID,
    name: AI_TREAPTA_2.name,
    price: AI_TREAPTA_2.price,
    delivery: AI_TREAPTA_2.delivery,
    includes: AI_TREAPTA_2.includes,
    ideal: AI_TREAPTA_2.ideal,
  },
  {
    label: "Treapta 3",
    id: t3.id,
    name: "Angajați digitali & infrastructură dedicată pentru firme",
    price: t3.price,
    delivery: t3.delivery,
    includes: [...t3.includes, "Reguli scrise: ce face sistemul singur, ce cere aprobarea ta și ce rămâne doar la tine"],
    ideal: t3.ideal,
    formName: t3.name,
  },
];

const control = [
  {
    title: "Rulează singur",
    text: "Supravegherea tehnică: viteză, erori, actualizări și securitate. Rapoartele și alertele, la ora stabilită.",
  },
  {
    title: "Cere aprobarea ta",
    text: "Articolele și răspunsurile la recenzii se publică doar după ce le aprobi. La proiectele mari, regulile scrise spun ce mai cere aprobarea ta.",
  },
  {
    title: "Evidența fiecărei intervenții",
    text: "Pentru fiecare schimbare vezi ce era înainte și ce e după. La nevoie, revenim la versiunea dinainte.",
  },
];

const stores = liveProjectsRo.filter((p) => p.badge === "eCommerce");

export default function AdministrareAiPage() {
  return (
    <div className="bg-[#070809] text-neutral-100 min-h-screen font-sans selection:bg-neutral-700 selection:text-white antialiased">
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* Primul ecran */}
      <section className="relative z-10 pt-32 pb-20 md:pt-40 md:pb-28 border-b border-white/10">
        <div className="relative mx-auto max-w-5xl px-[min(1.5rem,6.2vw)] text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-[0.04em] sm:tracking-[0.14em] text-neutral-300 mb-6 backdrop-blur-md">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
              <span>Administrare și automatizări</span>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-[length:min(3rem,12.5vw)] md:text-7xl font-medium tracking-tight text-white leading-tight">
              <Linie>Site-ul tău, administrat.</Linie>
              <br />
              <span className="text-neutral-400 font-light">
                <Linie>Cu ajutorul AI, sub controlul tău.</Linie>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl mx-auto text-base md:text-lg text-white font-light leading-relaxed">
              Preluăm site-ul pe care îl ai deja și îl ținem la zi lună de lună. Fiecare schimbare are evidență și se poate întoarce.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/contact?pachet=administrare-site-ai#formular"
                data-umami-event="contact-click"
                data-umami-event-loc="administrare-ai-sus"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-normal sm:tracking-wider lg:tracking-widest text-black hover:bg-neutral-200 transition-all font-bold"
              >
                Discută proiectul tău<span aria-hidden="true">&nbsp;→</span>
              </Link>
            </div>
            <p className="mt-6 text-[13px] font-mono text-neutral-400">{VAT_NOTE}</p>
          </Reveal>
        </div>
      </section>

      {/* Magazine pe care le administrăm azi: doar date din lib/liveProjects.ts */}
      <section id="magazine" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight mb-10">
            Magazine pe care le administrăm azi
          </h2>
        </Reveal>
        <WorkShots items={stores} />
      </section>

      {/* Trei trepte */}
      <section id="trepte" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Trei trepte.</Linie>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr_auto] lg:gap-y-0 items-stretch">
          {tiers.map((tier, idx) => {
            const { amount, period } = splitPrice(tier.price);
            return (
              <Reveal key={tier.id} delay={idx * 90} className="h-full lg:row-span-4 lg:grid lg:grid-rows-subgrid">
                <div className="fond-plin h-full p-[min(1.75rem,7.2vw)] md:p-8 flex flex-col justify-between break-words lg:row-span-4 lg:grid lg:grid-rows-subgrid">
                  <div>
                    <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-3">{tier.label}</div>
                    <h3 className="text-xl md:text-[24px] font-medium leading-tight tracking-[-0.01em] text-white mb-5">{tier.name}</h3>
                    <div>
                      <span className="text-[24px] font-medium text-white">{amount}</span>
                      {period && <span className="ml-1.5 text-[13px] text-neutral-400">{period}</span>}
                      <span className="ml-1.5 whitespace-nowrap text-[13px] text-neutral-400">{VAT_LABEL}</span>
                    </div>
                    <div className="mt-1 font-mono text-[13px] text-neutral-400">{priceLei(tier.price)}</div>
                    <div className="mt-3 text-[15px] text-neutral-300">{tier.delivery}</div>
                  </div>

                    <div className="mt-6 border-t border-white/10 pt-6">
                      <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-3">Ce primești</div>
                      <ul className="space-y-3 text-[15px] leading-snug text-neutral-300">
                        {tier.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-2.5">
                            <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                            <span className="min-w-0">{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 mb-8">
                      <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-2">Pentru cine</div>
                      <p className="text-[15px] leading-relaxed text-neutral-300">{tier.ideal}</p>
                    </div>

                  <div className="lg:self-end">
                    {tier.formName && (
                      <p className="mb-3 text-center text-[13px] text-neutral-400">{`În formular: ${tier.formName}`}</p>
                    )}
                    <Link
                      href={`/contact?pachet=${tier.id}#formular`}
                      data-umami-event="contact-click"
                      data-umami-event-loc={`administrare-ai-treapta-${idx + 1}`}
                      className="block w-full text-center rounded-full border border-white/20 px-4 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-wider lg:tracking-normal xl:tracking-widest text-white hover:bg-white hover:text-black light:hover:bg-black/[0.05] transition-all"
                    >
                      Cere această treaptă →
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <IntegrationProject lang="ro" />
      </section>

      {/* Cum păstrezi controlul */}
      <section id="control" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Cum păstrezi controlul.</Linie>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
          {control.map((c, idx) => (
            <Reveal key={c.title} delay={idx * 70} className="h-full">
              <div className="h-full rounded-3xl border border-white/10 bg-neutral-900/30 p-[min(1.75rem,7.2vw)] md:p-8 flex flex-col break-words">
                <h3 className="text-xl font-medium text-white mb-3">
                  <Linie>{c.title}</Linie>
                </h3>
                <p className="text-[17px] text-neutral-300 font-light leading-relaxed">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Capătul */}
      <section className="relative z-10 py-24 px-[min(1.5rem,6.2vw)] text-center max-w-4xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight mb-10">
            <Linie>Hai să vorbim.</Linie>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              data-umami-event="contact-click"
              data-umami-event-loc="administrare-ai-capat"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-normal sm:tracking-wider lg:tracking-widest text-black hover:bg-neutral-200 transition-all font-bold"
            >
              Discută proiectul tău →
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
