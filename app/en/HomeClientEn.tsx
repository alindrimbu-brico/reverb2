"use client";

import Link from "next/link";
import { OutlineRun, Linie } from "@/components/RunningLine";
import { heroEn } from "@/lib/outlineRun/heroEn";
import PriceTable from "@/components/PriceTable";
import HeroWork from "@/components/home/HeroWork";
import HeroFirmLine from "@/components/home/HeroFirmLine";
import HomeWorkBand, { HOME_GUTTER } from "@/components/home/HomeWorkBand";
import { OWN_PRODUCTS, MODULES_TITLE_EN } from "@/lib/ownProducts";
import { company } from "@/lib/company";
import { pkg, priceLei } from "@/lib/packages";
import { packagesEn, enPrice, enDelivery, VAT_NOTE_EN } from "@/lib/packagesEn";

// The English home page, step 3 of the facelift (the Geist boards of 27 Nov 2026; the plan:
// docs/designs/facelift_10k_2026-11-24/treapta3/plan_constructie.md, §1). Order: first screen → Work → pillars → How we work →
// Clear pricing → Our own software → AI search → the closing block. The same page in Romanian: app/HomeClient.tsx.
// Prices and delivery terms come only from the registry (lib/packages.ts, lib/packagesEn.ts); the price table is components/PriceTable.tsx.
// The lower "Portfolio." section (6 selected projects) is gone, as on the boards: every project stays on /en/portfolio.

// "approx. 1,730 lei incl. VAT" → "approx. 1,730 lei" (the row under the prices says once that VAT is included).
const lei = (id: "start-digital" | "magazin-digital-activ") => priceLei(pkg(id).price, "en").replace(" incl. VAT", "");

// The step-3 type scale (outside the h1, which takes its size from .hero3 h1): section title, names and prices 24 px,
// text 17 px, secondary 15 px, label 13 px; weights 400 and 500 (the line atlas has w400 and w500).
const H2 = "text-[length:clamp(32px,3.4vw,48px)] font-normal leading-tight tracking-tight text-white";
const BTN_MAIN =
  "inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-center text-[16px] font-medium leading-snug text-black transition hover:bg-neutral-200";
const BTN_LINE =
  "inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-center text-[16px] font-medium leading-snug text-white transition hover:bg-white/10";
const WA_TEXT = "https://wa.me/40767235693?text=Hello,%20I%20would%20like%20to%20discuss%20a%20project%20with%20Reverb%20Digital";

function DiscussLabel() {
  return (
    <>
      Discuss your project<span aria-hidden="true">&nbsp;→</span>
    </>
  );
}

export default function EnglishHomePage() {
  // No light under the cursor (facelift, 25 Nov 2026), no card tilt, "laser" line, jumping badge or animated letter spacing;
  // the magnetic and lifting buttons stay (globals.css, lib/motion/magnetic.ts).
  return (
    <div className="relative bg-[#070809] text-neutral-100 min-h-screen font-sans selection:bg-neutral-700 selection:text-white overflow-x-hidden antialiased">

      {/* Ambient Radial Vignette */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* ── First screen: the geometry (text outside the Sun's disc) is .hero3 in app/globals.css; no side padding here. ── */}
      <section className="hero3 relative z-10 border-b border-white/10">
        <div className="hero3-row">
          <div className="hero3-text">
            <div className="hero3-top">
              <p className="hero3-label mb-5 font-mono text-[13px] text-neutral-400">Web agency in Focșani, Romania</p>
              {/* The grey row (Alin, 15 Nov 2026). Its text is also in lib/outlineRun/heroEn.ts (scripts/linia_litere.py): they change
                  together. The weights (medium / light) and the −0.04em spacing stay: the outlines are made for them. The size comes from .hero3 h1. */}
              <h1 className="font-medium tracking-[-0.04em] leading-[1.04] text-white break-words">
                Websites and online stores.<br />
                <span className="text-neutral-400 font-light">
                  <OutlineRun text="From launch to scale." data={heroEn} />
                </span>
              </h1>
            </div>

            <div className="hero3-rest">
              {/* Where each one starts (from the registry). */}
              <p className="max-w-[40rem] text-balance text-[17px] leading-relaxed text-white [@media(min-aspect-ratio:1/1)_and_(min-width:1024px)]:mt-7">
                {`Website from ${enPrice("start-digital")} · online store from ${enPrice("magazin-digital-activ")} · AI management ${enPrice("administrare-site-ai")}`}
                <span className="mt-2 block text-[15px] leading-relaxed text-neutral-400">{`Prices exclude VAT. In lei, VAT included: website from ${lei("start-digital")}, online store from ${lei("magazin-digital-activ")}.`}</span>
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-3">
                <Link href="/en/contact" data-umami-event="contact-click" data-umami-event-loc="acasa-sus" className={BTN_MAIN}>
                  <DiscussLabel />
                </Link>
                <a href="#packages" className={BTN_LINE}>
                  See prices
                </a>
                {/* The phone number appears once on the first screen: here below 1280 px, in the company row from 1280 px. */}
                <a
                  href={WA_TEXT}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="whatsapp-click"
                  data-umami-event-loc="acasa-sus"
                  data-no-lift
                  data-no-magnetic
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-500/40 px-6 py-3.5 text-center text-[16px] font-medium leading-snug text-white transition hover:bg-white/5 sm:justify-start sm:border-transparent sm:px-1 sm:py-1 sm:font-mono sm:text-[15px] sm:font-normal sm:text-neutral-300 sm:hover:bg-transparent sm:hover:text-white"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>WhatsApp</span>
                  <span className="xl:hidden">{`· ${company.phoneIntl}`}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero3-work">
            <HeroWork lang="en" />
          </div>
        </div>

        <HeroFirmLine lang="en" />
      </section>

      {/* ── Work: three pictures + the row of names + "Full portfolio →" (board geist_lucrari.png) ── */}
      <HomeWorkBand lang="en" />

      {/* ── Four pillars (Alin, 15 Nov 2026), under the work, as on the board; the same four as app/HomeClient.tsx.
          Delivery terms come from the registry; the 30 days and the SLA are in the package texts. Columns follow the row width
          in rem (container query): at 200 % text zoom the words get more room. ── */}
      <section className="@container relative z-10 border-b border-white/10">
        <div className={`@container ${HOME_GUTTER} py-14`}>
          <div className="grid grid-cols-1 @min-[19rem]:grid-cols-2 @min-[45rem]:grid-cols-4 gap-x-8 gap-y-10">
            <div className="min-w-0">
              <div className="mb-3 font-mono text-[13px] text-neutral-500">01</div>
              <div className="mb-2 text-[24px] font-medium leading-tight text-white">Strategy</div>
              <p className="max-w-[64ch] text-balance text-[15px] leading-relaxed text-neutral-300">Consulting for starting your business: from idea to launch plan.</p>
            </div>
            <div className="min-w-0">
              <div className="mb-3 font-mono text-[13px] text-neutral-500">02</div>
              <div className="mb-2 text-[24px] font-medium leading-tight text-white">Launch</div>
              <p className="max-w-[64ch] text-balance text-[15px] leading-relaxed text-neutral-300">{`Website in ${enDelivery("start-digital")}, online store in ${enDelivery("magazin-digital-activ")}.`}</p>
            </div>
            <div className="min-w-0">
              <div className="mb-3 font-mono text-[13px] text-neutral-500">03</div>
              <div className="mb-2 text-[24px] font-medium leading-tight text-white">Scale</div>
              <p className="max-w-[64ch] text-balance text-[15px] leading-relaxed text-neutral-300">Large projects: dedicated architecture, contract-backed SLA.</p>
            </div>
            <div className="min-w-0">
              <div className="mb-3 font-mono text-[13px] text-neutral-500">04</div>
              <div className="mb-2 text-[24px] font-medium leading-tight text-white">Support</div>
              <p className="max-w-[64ch] text-balance text-[15px] leading-relaxed text-neutral-300">30 days included, then ongoing maintenance and advice.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── How we work: four steps ── */}
      <section className="@container relative z-10 border-b border-white/10">
        <div className={`@container ${HOME_GUTTER} py-24`}>
          <h2 className={`mb-12 ${H2}`}>
            <Linie>How we work.</Linie>
          </h2>

          <div className="grid grid-cols-1 @min-[45rem]:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl border border-white/10 bg-neutral-900/30">
              <div className="font-mono text-[13px] text-neutral-500 mb-4">01</div>
              <h3 className="text-[24px] leading-tight font-medium text-white mb-2">We talk</h3>
              <p className="text-[15px] text-neutral-300 leading-relaxed">
                From you: texts and photos. From us: the deadline and the price, both set before work begins.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-neutral-900/30">
              <div className="font-mono text-[13px] text-neutral-500 mb-4">02</div>
              <h3 className="text-[24px] leading-tight font-medium text-white mb-2">We build</h3>
              <p className="text-[15px] text-neutral-300 leading-relaxed">
                {`Website: ${enDelivery("start-digital")}. Store: ${enDelivery("magazin-digital-activ")}. Payment: half at the start, half on delivery.`}
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-neutral-900/30">
              <div className="font-mono text-[13px] text-neutral-500 mb-4">03</div>
              <h3 className="text-[24px] leading-tight font-medium text-white mb-2">We promote, if you want</h3>
              <p className="text-[15px] text-neutral-300 leading-relaxed">
                Videos for social media. Separate packages, paid monthly.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-neutral-900/30">
              <div className="font-mono text-[13px] text-neutral-500 mb-4">04</div>
              <h3 className="text-[24px] leading-tight font-medium text-white mb-2">We stay for 30 days</h3>
              <p className="text-[15px] text-neutral-300 leading-relaxed">
                Support on WhatsApp, by phone or face to face.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Clear pricing: the registry table on a solid panel (boards geist_preturi.png, geist_preturi_tel.png) ── */}
      <section id="packages" className="@container scroll-mt-16 relative z-10 border-b border-white/10">
        {/* The automatic jump from the Romanian page keeps the #… part of the address; its anchor there is #pachete. */}
        <span id="pachete" className="block scroll-mt-16" aria-hidden="true" />
        <div className={`@container ${HOME_GUTTER} py-24`}>

          <div className="mb-10 flex flex-col gap-5 @min-[45rem]:flex-row @min-[45rem]:items-end @min-[45rem]:justify-between @min-[45rem]:gap-10">
            <h2 className={H2}>
              <Linie>Clear pricing.</Linie>
            </h2>
            <p className="max-w-[34rem] text-[15px] leading-relaxed text-neutral-300">
              Packages adapt to your project. The price agreed at the start doesn&apos;t change: anything extra is approved by you first, with its price. No mandatory 12-month contract. {VAT_NOTE_EN}
            </p>
          </div>

          <PriceTable lang="en" ids={["start-digital", "magazin-digital-activ", "administrare-site-ai", "infrastructura-enterprise"]} />

          {/* The Romanian page has a "Vizibil Local" row here (for businesses that already have a site). The English page had no
              such row before step 3 and the plan gives no English sentence for it, so it is left out (see the step-3 report). */}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link href="/en/packages" className={BTN_LINE}>
              See all packages&nbsp;→
            </Link>
            <Link href="/en/contact" data-umami-event="contact-click" data-umami-event-loc="acasa-preturi" className={BTN_MAIN}>
              <DiscussLabel />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Our own software (Alin, 15 Nov 2026). Data and the source of every claim: lib/ownProducts.ts. `#software` works on both pages. ── */}
      <section id="software" className="@container scroll-mt-24 relative z-10 border-b border-white/10">
        <div className={`@container ${HOME_GUTTER} py-24`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <h2 className={H2}>
              <Linie>Our own software.</Linie>
            </h2>
            <a
              href="https://kalki.work"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 self-start md:self-auto rounded-full border border-white/20 px-4 py-2 text-[13px] font-mono text-neutral-200 transition hover:bg-white hover:text-black"
            >
              <span data-no-translate>Kalki Work</span> ↗
            </a>
          </div>
          <div className="grid grid-cols-1 gap-6 @min-[45rem]:grid-cols-3">
            {OWN_PRODUCTS.map((p) => (
              <div key={p.name} className="relative rounded-2xl border border-white/10 bg-neutral-900/30 p-[32px] flex flex-col justify-between [overflow-wrap:break-word]">
                <div>
                  <div className="font-mono text-[13px] text-neutral-500 mb-6">{p.label.en}</div>
                  <h3 className="text-[24px] leading-tight font-medium text-white mb-3" {...(p.isName ? { "data-no-translate": "" } : {})}>
                    {p.isName ? p.name : <Linie>{MODULES_TITLE_EN}</Linie>}
                  </h3>
                  <p className="text-[15px] text-neutral-300 leading-relaxed">{p.desc.en}</p>
                  {p.where && <p className="mt-3 text-[15px] text-neutral-400">{p.where.en}</p>}
                </div>
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} on kalki.work`}
                    className="mt-6 self-start text-[13px] font-mono text-neutral-400 hover:text-white transition-colors"
                  >
                    kalki.work ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How people search now: AI assistants ── */}
      <section id="ai-search-geo" className="@container scroll-mt-16 relative z-20 border-b border-white/10">
        <div className={`${HOME_GUTTER} py-24`}>
          <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-neutral-900/40 via-neutral-950/70 to-neutral-900/30 p-[32px] md:p-14 backdrop-blur-md">

            <h2 className={`max-w-3xl ${H2}`}>
              <Linie>In 2026, people no longer just search Google.</Linie><br />
              <span className="text-neutral-400"><Linie>They also ask AI assistants.</Linie></span>
            </h2>

            {/* Which packages include it (names from the registry texts) and where to ask for it separately. */}
            <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[15px] leading-relaxed text-neutral-300">
              <div>{`Included in the ${packagesEn["start-digital"].name} and ${packagesEn["magazin-digital-activ"].name} packages. Also available separately, for any site.`}</div>
              <Link href="/en/services" className="shrink-0 text-[15px] font-medium text-white hover:underline underline-offset-4">
                See all services&nbsp;→
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── The closing block: the e-mail written large (board geist_capat.png). The label is today's title "Let's talk.". ── */}
      <section className="@container relative z-10">
        <div className={`${HOME_GUTTER} pt-24 pb-28`}>
          <h2 className="font-mono text-[13px] font-normal text-neutral-400">Let&apos;s talk.</h2>
          <a
            href={`mailto:${company.email}`}
            data-no-translate
            className="mt-6 inline-block text-[length:clamp(34px,7vw,88px)] font-light leading-[1.05] tracking-[-0.03em] text-white [overflow-wrap:anywhere] hover:underline decoration-1 underline-offset-8"
          >
            {company.email}
          </a>
          <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[17px] text-neutral-300">
              <span data-no-translate className="font-medium text-white">{company.contactName}</span>
              <span aria-hidden="true"> · </span>
              <a href={company.tel} aria-label={`Call ${company.phoneIntl}`} className="whitespace-nowrap transition-colors hover:text-white">
                {company.phoneIntl}
              </a>
              <span aria-hidden="true"> · </span>
              <a
                href={WA_TEXT}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="whatsapp-click"
                data-umami-event-loc="acasa-capat"
                className="transition-colors hover:text-white"
              >
                WhatsApp
              </a>
            </p>
            <Link href="/en/contact" data-umami-event="contact-click" data-umami-event-loc="acasa-capat" className={`${BTN_MAIN} self-start sm:self-auto`}>
              <DiscussLabel />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
