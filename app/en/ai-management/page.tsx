import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import IntegrationProject from "@/components/IntegrationProject";
import WorkShots from "@/components/WorkShots";
import { Linie } from "@/components/RunningLine";
import { liveProjectsEn } from "@/lib/liveProjects";
import { AI_TREAPTA_2, AI_TREAPTA_2_ID, pkg, priceEn, priceLei, splitPrice } from "@/lib/packages";
import { AI_TIER_2_EN, enDelivery, enPrice, packagesEn, VAT_LABEL_EN, VAT_NOTE_EN } from "@/lib/packagesEn";

// The AI management tiers page (step 3 of the facelift, 4 Dec 2026). Texts: docs/designs/facelift_10k_2026-11-24/treapta3/
// texte_administrare_ai.md, word for word. Prices come from the registry (lib/packages.ts): no price is written here.
// No WhoWeAre and no footer link (step 3 plan, §3).

const T1 = "administrare-site-ai" as const;
const T3 = "infrastructura-enterprise" as const;

export const metadata: Metadata = {
  alternates: {
    canonical: "/en/ai-management",
    languages: { ro: "/administrare-ai", en: "/en/ai-management", "x-default": "/administrare-ai" },
  },
  // The template in app/layout.tsx adds "| Reverb" (the suffix scripts/check-seo.mjs requires).
  title: "AI-powered website management: three tiers, clear prices",
  description: `We manage your website month after month with the help of AI: page changes, articles prepared for your approval, technical monitoring and a record of every change. Three tiers, ${priceEn(pkg(T1).price)} ${VAT_LABEL_EN}.`,
};

type Tier = {
  label: string;
  id: string;
  name: string;
  /** Price in English (for display) and the registry price in Romanian (for the lei row). */
  price: string;
  priceRo: string;
  delivery: string;
  includes: readonly string[];
  ideal: string;
  /** The small row under the button, so the reader recognises the choice in the form list. */
  formName?: string;
};

const tiers: Tier[] = [
  {
    label: "Tier 1",
    id: T1,
    name: packagesEn[T1].name,
    price: enPrice(T1),
    priceRo: pkg(T1).price,
    delivery: enDelivery(T1),
    includes: packagesEn[T1].includes,
    ideal: packagesEn[T1].ideal,
  },
  {
    label: "Tier 2",
    id: AI_TREAPTA_2_ID,
    name: AI_TIER_2_EN.name,
    price: priceEn(AI_TREAPTA_2.price),
    priceRo: AI_TREAPTA_2.price,
    delivery: AI_TIER_2_EN.delivery,
    includes: AI_TIER_2_EN.includes,
    ideal: AI_TIER_2_EN.ideal,
  },
  {
    label: "Tier 3",
    id: T3,
    name: "Digital Employees & Dedicated Infrastructure for Companies",
    price: enPrice(T3),
    priceRo: pkg(T3).price,
    delivery: enDelivery(T3),
    includes: [
      ...packagesEn[T3].includes,
      "Written rules: what the system does on its own, what needs your approval and what stays only with you",
    ],
    ideal: packagesEn[T3].ideal,
    formName: packagesEn[T3].shortName,
  },
];

const control = [
  {
    title: "Runs on its own",
    text: "Technical monitoring: speed, errors, updates and security. Reports and alerts, at the time you set.",
  },
  {
    title: "Needs your approval",
    text: "Articles and review replies are published only after you approve them. On large projects, the written rules say what else needs your approval.",
  },
  {
    title: "A record of every change",
    text: "For every change you see what was there before and what is there after. If needed, we go back to the previous version.",
  },
];

const stores = liveProjectsEn.filter((p) => p.badge === "eCommerce");

export default function AiManagementPage() {
  return (
    <div className="bg-[#070809] text-neutral-100 min-h-screen font-sans selection:bg-neutral-700 selection:text-white antialiased">
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* First screen */}
      <section className="relative z-10 pt-32 pb-20 md:pt-40 md:pb-28 border-b border-white/10">
        <div className="relative mx-auto max-w-5xl px-[min(1.5rem,6.2vw)] text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-[0.04em] sm:tracking-[0.14em] text-neutral-300 mb-6 backdrop-blur-md">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
              <span>Management and automation</span>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-[length:min(3rem,12.5vw)] md:text-7xl font-medium tracking-tight text-white leading-tight">
              <Linie>Your website, managed.</Linie>
              <br />
              <span className="text-neutral-400 font-light">
                <Linie>With AI, under your control.</Linie>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl mx-auto text-base md:text-lg text-white font-light leading-relaxed">
              We take over the website you already have and keep it up to date month after month. Every change is recorded and can be undone.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/en/contact?package=administrare-site-ai#formular"
                data-umami-event="contact-click"
                data-umami-event-loc="administrare-ai-sus"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-normal sm:tracking-wider lg:tracking-widest text-black hover:bg-neutral-200 transition-all font-bold"
              >
                Discuss your project<span aria-hidden="true">&nbsp;→</span>
              </Link>
            </div>
            <p className="mt-6 text-[13px] font-mono text-neutral-400">{VAT_NOTE_EN}</p>
          </Reveal>
        </div>
      </section>

      {/* Online stores we manage today: data only, from lib/liveProjects.ts */}
      <section id="stores" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight mb-10">
            Online stores we manage today
          </h2>
        </Reveal>
        <WorkShots items={stores} lang="en" />
      </section>

      {/* Three tiers */}
      <section id="tiers" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Three tiers.</Linie>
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
                      <span className="ml-1.5 whitespace-nowrap text-[13px] text-neutral-400">{VAT_LABEL_EN}</span>
                    </div>
                    <div className="mt-1 font-mono text-[13px] text-neutral-400">{priceLei(tier.priceRo, "en")}</div>
                    <div className="mt-3 text-[15px] text-neutral-300">{tier.delivery}</div>
                  </div>

                    <div className="mt-6 border-t border-white/10 pt-6">
                      <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-3">What you get</div>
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
                      <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-2">Who it is for</div>
                      <p className="text-[15px] leading-relaxed text-neutral-300">{tier.ideal}</p>
                    </div>

                  <div className="lg:self-end">
                    {tier.formName && (
                      <p className="mb-3 text-center text-[13px] text-neutral-400">{`In the form: ${tier.formName}`}</p>
                    )}
                    <Link
                      href={`/en/contact?package=${tier.id}#formular`}
                      data-umami-event="contact-click"
                      data-umami-event-loc={`ai-management-tier-${idx + 1}`}
                      className="block w-full text-center rounded-full border border-white/20 px-4 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-wider lg:tracking-normal xl:tracking-widest text-white hover:bg-white hover:text-black light:hover:bg-black/[0.05] transition-all"
                    >
                      Request this tier →
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <IntegrationProject lang="en" />
      </section>

      {/* How you stay in control */}
      <section id="control" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>How you stay in control.</Linie>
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

      {/* End */}
      <section className="relative z-10 py-24 px-[min(1.5rem,6.2vw)] text-center max-w-4xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight mb-10">
            <Linie>Let&apos;s talk.</Linie>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/en/contact"
              data-umami-event="contact-click"
              data-umami-event-loc="ai-management-end"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-normal sm:tracking-wider lg:tracking-widest text-black hover:bg-neutral-200 transition-all font-bold"
            >
              Discuss your project →
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
