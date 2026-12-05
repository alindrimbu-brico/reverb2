import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Linie } from "@/components/RunningLine";
import { company } from "@/lib/company";
import { packages, pkg, priceLei } from "@/lib/packages";
import { enDelivery, enPrice, packagesEn, VAT_LABEL_EN, VAT_NOTE_EN } from "@/lib/packagesEn";

const productionPackages = packages.filter((p) => p.category === "productie");

export const metadata: Metadata = {
  alternates: {
    canonical: "/en/production",
    languages: { ro: "/productie", en: "/en/production", "x-default": "/productie" },
  },
  title: "Physical Branding & Production — Reverb Digital",
  description: `Reverb Digital B2B physical branding and production division: industrial UV printing, DTG and DTF apparel, laser engraving, die-free short-run boxes, illuminated signs and expo stands. Packages ${enPrice("cadouri-corporate-logo")} ${VAT_LABEL_EN}.`,
};

const capabilities = [
  {
    num: "01",
    tag: "INDUSTRIAL UV PRINT",
    title: "Direct print on rigid surfaces",
    items: [
      "Metal, plastic, wood, glass, boxes and rigid panels",
      "Wear-resistant print with white underbase and spot varnish",
      "Built for tools, enclosures, technical plates and branded items",
    ],
  },
  {
    num: "02",
    tag: "DTG & DTF APPAREL",
    title: "Custom team apparel with logo",
    items: [
      "T-shirts, polo shirts, hoodies, caps and workwear",
      "Sharp detail and colour that holds up to repeated washing",
      "From 10 pieces for small teams to full company batches",
    ],
  },
  {
    num: "03",
    tag: "LASER ENGRAVING & CUTTING",
    title: "Permanent precision marking",
    items: [
      "Anodised metal, wood, eco-leather and acrylic",
      "Tumblers, notebooks, tools, office plaques and corporate awards",
      "Clean contour cutting for indoor signage and custom inserts",
    ],
  },
  {
    num: "04",
    tag: "BOXES & PACKAGING",
    title: "Short runs with no die-cut cost",
    items: [
      "Digital contour cutting for custom branded boxes",
      "Protective inserts for corporate gift sets and online orders",
      "Product labels and launch-ready packaging",
    ],
  },
  {
    num: "05",
    tag: "SIGNAGE & EXPO",
    title: "Illuminated signs, wrapping and stands",
    items: [
      "Illuminated signs, lightboxes and 3D volumetric letters",
      "Storefront wrapping and company vehicle fleet branding",
      "Roll-Up, Pop-Up stands, sampling counters and POSM shelf displays",
    ],
  },
  {
    num: "06",
    tag: "TOOLS & INSTRUMENTS",
    title: "Work tools with your company logo",
    items: [
      "Calipers, tape measures, tool kits and workshop tools with your logo",
      "UV-printed logo plate on the tool case, where the lid can't be printed directly",
      "Mock-up on a photo of the real product, then a proof on the first piece",
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Brief & vector logo",
    text: "Send us the items, quantities and your logo in vector format (PDF, AI, SVG or EPS).",
  },
  {
    num: "02",
    title: "Clear quote upfront",
    text: "You receive the total cost, delivery timeline and placement mockup before we start.",
  },
  {
    num: "03",
    title: "Proof on the first piece",
    text: "We produce the first physical unit and send you a photo for approval before the batch.",
  },
  {
    num: "04",
    title: "Production & delivery",
    text: "We run and inspect the full batch, then prepare it for courier delivery or direct pickup.",
  },
];

export default function ProductionPageEN() {
  const whatsappUrl = `${company.whatsapp}?text=${encodeURIComponent("Hello, I would like a quote for Physical Branding & B2B Production.")}`;

  return (
    <div className="bg-[#070809] text-neutral-100 min-h-screen font-sans selection:bg-neutral-700 selection:text-white antialiased">
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* Hero */}
      <section className="relative z-10 pt-32 pb-20 md:pt-40 md:pb-28 border-b border-white/10">
        <div className="relative mx-auto max-w-5xl px-[min(1.5rem,6.2vw)] text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-[0.04em] sm:tracking-[0.14em] text-neutral-300 mb-6 backdrop-blur-md">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
              <span>[ PHYSICAL BRANDING • B2B PRODUCTION ]</span>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-[length:min(3rem,12.5vw)] md:text-7xl font-medium tracking-tight text-white leading-tight">
              <Linie>Physical branding and production.</Linie>
              <br />
              <span className="text-neutral-400 font-light">
                <Linie>From proof to series.</Linie>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl mx-auto text-base md:text-lg text-white font-light leading-relaxed">
              {`Reverb Digital's production division: physical office identity, branded corporate items and expo stands for businesses. Packages ${enPrice("cadouri-corporate-logo")} ${VAT_LABEL_EN} (${priceLei(pkg("cadouri-corporate-logo").price, "en")}).`}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/en/contact?package=identitate-fizica-lansare"
                data-umami-event="contact-click"
                data-umami-event-loc="productie-hero"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-8 py-3.5 text-center text-[13px] leading-snug text-balance font-mono uppercase tracking-wide sm:tracking-widest text-black hover:bg-neutral-200 transition-all font-bold"
              >
                Request a quote →
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="whatsapp-click"
                data-umami-event-loc="productie-hero"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 sm:px-8 py-3.5 text-center text-[13px] leading-snug text-balance font-mono uppercase tracking-wide sm:tracking-widest text-emerald-400 hover:bg-white/10 transition-all font-bold"
              >
                <span>WhatsApp</span>
                <span className="text-neutral-500">·</span>
                <span>{company.phoneDisplay}</span>
                <span>↗</span>
              </a>
            </div>
            <p className="mt-6 text-[13px] font-mono text-neutral-400">{VAT_NOTE_EN}</p>
          </Reveal>
        </div>
      </section>

      {/* 01 / What we produce */}
      <section id="capabilities" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <div className="text-[13px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-3">01 / WHAT WE PRODUCE</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Industrial production for businesses.</Linie>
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

      {/* 02 / B2B Packages */}
      <section id="packages" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <div className="text-[13px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-3">02 / B2B PACKAGES</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Three clear packages, with starting prices.</Linie>
            </h2>
            <p className="mt-4 text-sm text-neutral-400 font-light leading-relaxed">
              Each package adapts to your quantities, materials and artwork. The price agreed before production stays unchanged.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-stretch">
          {productionPackages.map((p, idx) => {
            const details = packagesEn[p.id];
            return (
              <Reveal key={p.id} delay={idx * 90}>
                <div
                  className={`relative h-full rounded-3xl p-[min(2rem,8.2vw)] md:p-10 flex flex-col justify-between break-words border transition-all duration-300 ${
                    p.highlight
                      ? "bg-gradient-to-b from-neutral-900 to-[#121316] border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.06)] lg:scale-[1.02]"
                      : "bg-neutral-900/30 border-white/10"
                  }`}
                >
                  {details.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-[13px] font-mono font-bold uppercase tracking-widest text-black shadow-md">
                      {details.badge}
                    </div>
                  )}

                  <div>
                    <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-2">
                      {`Delivery ${enDelivery(p.id)}`}
                    </div>
                    <h3 className="text-2xl font-medium text-white mb-2">
                      <Linie>{details.name}</Linie>
                    </h3>
                    <div className="text-[length:min(2.25rem,11vw)] font-light text-white mb-1">
                      {enPrice(p.id)}
                      {"\u00a0"}
                      <span className="whitespace-nowrap text-sm font-mono text-neutral-300">{VAT_LABEL_EN}</span>
                    </div>
                    <div className="mb-4 text-[13px] text-neutral-400">{priceLei(p.price, "en")}</div>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed mb-6 border-b border-white/10 pb-6">
                      {details.description}
                    </p>

                    <ul className="space-y-3 text-[13px] text-neutral-300 font-mono mb-8">
                      {details.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5">
                          <span className="text-neutral-400 mt-0.5">•</span>
                          <span className="min-w-0">{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="p-[min(1rem,4.1vw)] rounded-xl bg-white/[0.02] border border-white/5 text-[13px] text-neutral-400 font-light mb-6">
                      <strong className="text-neutral-300 block mb-1">Ideal for:</strong>
                      {details.ideal}
                    </div>
                    <Link
                      href={`/en/contact?package=${p.id}`}
                      data-umami-event="contact-click"
                      data-umami-event-loc="productie-pachet"
                      data-umami-event-pachet={p.id}
                      className={`block w-full text-center rounded-full px-4 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-wider lg:tracking-normal xl:tracking-widest transition-all ${
                        p.highlight
                          ? "bg-white text-black font-bold hover:bg-neutral-200 shadow-md"
                          : "border border-white/20 text-white hover:bg-white hover:text-black"
                      }`}
                    >
                      Request a quote →
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-10 text-[13px] font-mono text-neutral-400">{VAT_NOTE_EN}</p>
      </section>

      {/* 03 / Process in 4 steps */}
      <section id="process" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <div className="text-[13px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-3">03 / HOW WE WORK</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Four steps, no surprises.</Linie>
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
            <Linie>Let&apos;s talk.</Linie>
          </h2>
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-10 max-w-2xl mx-auto">
            Tell us what materials you need and in what quantity. We send your quote within 24 working hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/en/contact?package=cadouri-corporate-logo"
              data-umami-event="contact-click"
              data-umami-event-loc="productie-final"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-normal sm:tracking-wider lg:tracking-widest text-black hover:bg-neutral-200 transition-all font-bold"
            >
              Request a quote →
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="whatsapp-click"
              data-umami-event-loc="productie-final"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 sm:px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-normal sm:tracking-wider lg:tracking-widest text-emerald-400 hover:bg-white/5 transition-all font-bold"
            >
              <span>WhatsApp</span>
              <span className="text-neutral-500">·</span>
              <span>{company.phoneDisplay}</span>
              <span>↗</span>
            </a>
          </div>
          <div className="mt-6">
            <Link
              href="/en/services"
              className="text-[13px] font-mono text-neutral-400 underline underline-offset-4 hover:text-white transition-colors"
            >
              See all services →
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
