import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { INTEGRARE, INTEGRARE_ID, priceEn } from "@/lib/packages";
import { enDelivery, enPrice, INTEGRARE_EN, packagesEn, VAT_NOTE_EN } from "@/lib/packagesEn";
import { Linie } from "@/components/RunningLine";

export const metadata: Metadata = {
  alternates: { canonical: "/en/services", languages: { ro: "/servicii", en: "/en/services", "x-default": "/servicii" } },
  title: "Services — Reverb Digital",
  description:
    "Audit and repair of the website you have, at a fixed price, new websites and online stores, daily AI-made videos for social media, and help to be found and recommended by AI assistants such as ChatGPT.",
};

type ServiceEn = {
  id: string;
  tag: string;
  price: string;
  title: string;
  deliverables: string[];
  href: string;
  featured?: boolean;
  detailsHref?: string;
  detailsLabel?: string;
};

const mainServices: ServiceEn[] = [
  {
    // The main offer (Alin, 24 Dec 2026): text and price from the registry.
    id: "01",
    tag: "THE WEBSITE YOU HAVE",
    price: enPrice("audit-reparatie"),
    title: packagesEn["audit-reparatie"].name,
    deliverables: [
      packagesEn["audit-reparatie"].tagline,
      ...packagesEn["audit-reparatie"].includes,
      `Fixed price, ready in ${enDelivery("audit-reparatie")} from the day we get access`,
    ],
    href: "/en/contact?package=audit-reparatie",
    featured: true,
  },
  {
    id: "02",
    tag: "WEBSITES & STORES",
    price: `from ${enPrice("magazin-start")}`,
    title: "New Websites & Online Stores",
    deliverables: [
      // Price and delivery term come from the registry (lib/packages.ts).
      `Online store: ${enPrice("magazin-start")}, in ${enDelivery("magazin-start")}`,
      `Website with 15 launch videos: ${enPrice("start-digital")}, in ${enDelivery("start-digital")}`,
      "Pages that load in under 1.2 seconds",
      "An admin panel where you add products and change prices yourself",
      "Checkout in one step, so buyers do not give up halfway",
      "Card payment in a few steps",
      "Automatic invoices and courier labels (AWB)",
      "Works well on every phone and tablet",
    ],
    href: "/en/contact?package=magazin-start",
  },
  {
    id: "03",
    tag: "AI WEBSITE MANAGEMENT",
    price: enPrice("administrare-site-ai"),
    title: packagesEn["administrare-site-ai"].name,
    deliverables: packagesEn["administrare-site-ai"].includes,
    href: "/en/contact?package=administrare-site-ai",
    detailsHref: "/en/ai-management",
    detailsLabel: "See details →",
  },
  {
    id: "04",
    tag: "SOCIAL MEDIA",
    price: `from ${enPrice("social-growth")}`,
    title: "Daily Videos for Social Media",
    deliverables: [
      "30 to 90 short videos a month",
      "TikTok, Instagram Reels, YouTube Shorts, Facebook",
      "Image posts and product carousels for each network",
      "Natural-sounding AI voice-over and editing",
      "Every video sends viewers to your store or contact page",
      "You do not film anything",
    ],
    href: "/en/contact?package=social-growth",
  },
  {
    id: "05",
    tag: "AI SEARCH",
    // The GEO service is not a package in the registry: its price is written here.
    price: "from €588 / month",
    title: "Found by AI Assistants",
    deliverables: [
      "Your company, products and prices written so AI assistants read them correctly",
      "A clear, public price list for your packages",
      "Pages that answer the questions buyers ask ChatGPT and Perplexity",
      "Your brand described the same way everywhere online",
      "We track how AI assistants mention your business",
    ],
    href: "/en/contact?package=geo-search",
  },
  {
    // A separate project, taken out of the AI management subscription (Alin, 24 Dec 2026).
    id: "06",
    tag: "SEPARATE PROJECT",
    price: priceEn(INTEGRARE.price),
    title: INTEGRARE_EN.name,
    deliverables: [INTEGRARE_EN.description],
    href: `/en/contact?package=${INTEGRARE_ID}`,
  },
];

export default function ServicesPageEN() {
  return (
    <div className="bg-[#070809] text-neutral-100 min-h-screen font-sans selection:bg-neutral-700 selection:text-white antialiased">
      
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* Hero */}
      <section className="relative z-10 pt-32 pb-20 md:pt-40 md:pb-28 border-b border-white/10">
        <div className="relative mx-auto max-w-5xl px-[min(1.5rem,6.2vw)] text-center">
          <Reveal delay={0.1}>
            {/* The base size has a vw cap: the same 48 px at 390 px, and the word stays on screen at 200 % text zoom. */}
            <h1 className="text-[length:min(3rem,12.5vw)] md:text-7xl font-medium tracking-tight text-white leading-tight">
              <Linie>Services.</Linie><br />
              <span className="text-neutral-400 font-light"><Linie>Clear pricing.</Linie></span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-8 text-[13px] font-mono text-neutral-400">{VAT_NOTE_EN}</p>
          </Reveal>
        </div>
      </section>

      {/* Main Pillars Grid */}
      <section className="relative z-10 py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-[min(1.5rem,6.2vw)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mainServices.map((srv, idx) => (
              <Reveal
                key={srv.id}
                delay={0.1 * idx}
                className={mainServices.length % 2 === 1 && idx === mainServices.length - 1 ? "lg:col-span-2" : undefined}
              >
                <div
                  className={`relative flex flex-col justify-between break-words p-[min(2rem,8.2vw)] sm:p-10 rounded-2xl border transition-all duration-300 h-full ${
                    srv.featured
                      ? "bg-gradient-to-b from-neutral-900/60 to-neutral-950/80 border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.05)]"
                      : "bg-[#0c0d0e]/80 border-white/10 hover:border-white/20"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[13px] text-neutral-400 mb-6 pb-4 border-b border-white/10">
                      <span className="tracking-[0.2em]">{`${srv.id} / 0${mainServices.length}`}</span>
                      <span className="whitespace-nowrap text-[13px] uppercase tracking-widest text-neutral-300 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                        {srv.tag}
                      </span>
                    </div>

                    <div className="text-2xl font-mono text-white mb-2 font-light">
                      {srv.price}
                    </div>

                    <h2 className="text-xl sm:text-2xl font-medium text-white mb-6">
                      <Linie>{srv.title}</Linie>
                    </h2>

                    <div className="space-y-2.5 pt-6 border-t border-white/10 font-mono text-[13px] text-neutral-400 mb-8">
                      <div className="text-[13px] uppercase tracking-[0.14em] text-neutral-400 font-bold mb-3">
                        What you get:
                      </div>
                      {srv.deliverables.map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                          <span className="text-white text-[13px] mt-0.5">▪</span>
                          <span className="min-w-0 text-neutral-300 font-sans text-sm leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Link
                      href={srv.href}
                      data-umami-event="contact-click"
                      data-umami-event-loc="servicii-card"
                      className={`inline-flex items-center justify-center rounded-full py-3.5 px-4 lg:px-5 text-[13px] leading-snug text-balance font-mono uppercase tracking-wider lg:tracking-normal xl:tracking-widest transition-all text-center ${
                        srv.featured 
                          ? "bg-white text-black hover:bg-neutral-200 shadow-md font-bold" 
                          : "border border-white/20 bg-white/5 text-white hover:bg-white/10"
                      }`}
                    >
                      Ask about this service →
                    </Link>
                    {srv.detailsHref && srv.detailsLabel && (
                      <Link
                        href={srv.detailsHref}
                        className="inline-flex items-center justify-center rounded-full border border-white/15 py-3 px-4 text-[13px] leading-snug text-balance font-mono uppercase tracking-wider text-neutral-300 hover:bg-white/10 hover:text-white transition-all text-center"
                      >
                        {srv.detailsLabel}
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 py-20 border-t border-white/10 bg-[#050607]">
        <div className="mx-auto max-w-4xl px-[min(1.5rem,6.2vw)] text-center">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight mb-6">
              <Linie>Let&apos;s talk.</Linie>
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xl mx-auto mb-8 font-light">
              The first review is free. An answer within 24 working hours.
            </p>
            <Link
              href="/en/contact"
              data-umami-event="contact-click"
              data-umami-event-loc="final"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-widest text-black hover:bg-neutral-200 transition-colors font-bold shadow-lg"
            >
              Talk to us →
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
