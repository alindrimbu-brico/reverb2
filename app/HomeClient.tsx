"use client";

import Link from "next/link";
import { OutlineRun, Linie } from "@/components/RunningLine";
import { heroRo } from "@/lib/outlineRun/heroRo";
import PriceTable from "@/components/PriceTable";
import HeroWork from "@/components/home/HeroWork";
import HeroFirmLine from "@/components/home/HeroFirmLine";
import HomeWorkBand, { HOME_GUTTER } from "@/components/home/HomeWorkBand";
import { OWN_PRODUCTS } from "@/lib/ownProducts";
import { company } from "@/lib/company";
import { pkg, priceLei, VAT_LABEL, VAT_NOTE } from "@/lib/packages";

// Prima pagină, treapta 3 a facelift-ului (planșele Geist din 27 nov 2026; planul:
// docs/designs/facelift_10k_2026-11-24/treapta3/plan_constructie.md, §1). Ordinea: primul ecran → Lucrări → pilonii →
// Cum lucrăm → Prețuri clare → Software propriu → căutarea cu AI → capătul. Aceeași pagină în engleză: app/en/HomeClientEn.tsx.
// Prețurile și termenele vin doar din registru (lib/packages.ts); tabelul de prețuri e components/PriceTable.tsx.
// Secțiunea „Portofoliu.” de jos (6 lucrări alese) a ieșit, ca în planșe: toate lucrările rămân pe /portofoliu.
const social = pkg("social-growth");
const siteStart = pkg("site-start");
const siteVideo = pkg("start-digital");
const magazinStart = pkg("magazin-start");
const magazinVideo = pkg("magazin-digital-activ");
const vizibilLocal = pkg("vizibil-local");

// „aproximativ 1.730 lei cu TVA” → „aproximativ 1.730 lei” (rândul de sub prețuri spune o singură dată că e cu TVA).
const lei = (price: string) => priceLei(price).replace(" cu TVA", "");

// Scara treptei 3 (în afara h1, care își ia mărimea din .hero3 h1): titlu de secțiune, nume și preț 24 px, text 17 px,
// secundar 15 px, etichetă 13 px; grosimi 400 și 500 (atlasul liniei are w400 și w500).
const H2 = "text-[length:clamp(32px,3.4vw,48px)] font-normal leading-tight tracking-tight text-white";
const BTN_MAIN =
  "inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-center text-[16px] font-medium leading-snug text-black transition hover:bg-neutral-200";
const BTN_LINE =
  "inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-center text-[16px] font-medium leading-snug text-white transition hover:bg-white/10";
const WA_TEXT = "https://wa.me/40767235693?text=Salut,%20vreau%20o%20discuție%20pentru%20un%20proiect%20cu%20Reverb%20Digital";

/** „Discută proiectul tău” + săgeata separată: textul e o cheie de traducere existentă, săgeata nu se traduce. */
function DiscutaLabel() {
  return (
    <>
      Discută proiectul tău<span aria-hidden="true">&nbsp;→</span>
    </>
  );
}

export default function HomePage() {
  // Fără lumina de sub cursor (facelift, 25 nov 2026), fără înclinarea cardurilor, linia „laser”, eticheta care sare și spațierea
  // animată; magnetul și ridicarea butoanelor rămân (globals.css, lib/motion/magnetic.ts).
  return (
    <div className="relative bg-[#070809] text-neutral-100 min-h-screen font-sans selection:bg-neutral-700 selection:text-white overflow-x-hidden antialiased">

      {/* Ambient Radial Vignette */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* ── Primul ecran: geometria (textul în afara discului Soarelui) e în .hero3 din app/globals.css; aici fără padding orizontal. ── */}
      <section className="hero3 relative z-10 border-b border-white/10">
        <div className="hero3-row">
          <div className="hero3-text">
            <div className="hero3-top">
              <p className="hero3-label mb-5 font-mono text-[13px] text-neutral-400">Agenție web din Focșani</p>
              {/* Rândul gri (Alin, 15 nov 2026). Textul e și în lib/outlineRun/heroRo.ts (scripts/linia_litere.py) și în IN_PLUS din
                  scripts/i18n_extrage.py: se schimbă împreună. Grosimea (medium / light) și spațierea −0,04em rămân: contururile
                  sunt făcute pentru ele. Mărimea vine din .hero3 h1. */}
              <h1 className="font-medium tracking-[-0.04em] leading-[1.04] text-white break-words">
                Site-uri și magazine online.<br />
                <span className="text-neutral-400 font-light">
                  <OutlineRun text="De la lansare la scalare." data={heroRo} />
                </span>
              </h1>
            </div>

            <div className="hero3-rest">
              {/* De la cât pornește fiecare (din registru). Un singur șir, ca traducerea să nu se facă pe bucăți. */}
              <p className="max-w-[40rem] text-balance text-[17px] leading-relaxed text-white [@media(min-aspect-ratio:1/1)_and_(min-width:1024px)]:mt-7">
                {`Site de la ${siteStart.price} · magazin online de la ${magazinStart.price} · clipuri de la ${social.price}`}
                <span className="mt-2 block text-[15px] leading-relaxed text-neutral-400">{`Prețuri fără TVA. În lei, cu TVA inclus: site de la ${lei(siteStart.price)}, magazin de la ${lei(magazinStart.price)}.`}</span>
              </p>

              {/* Pe telefon cele trei pe toată lățimea; de la 640 px pe un rând (WhatsApp trece singur dedesubt când nu încape). */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-3">
                <Link href="/contact" data-umami-event="contact-click" data-umami-event-loc="acasa-sus" className={BTN_MAIN}>
                  <DiscutaLabel />
                </Link>
                <a href="#pachete" className={BTN_LINE}>
                  Vezi prețurile
                </a>
                {/* Telefonul apare o dată pe primul ecran: aici sub 1280 px, în rândul firmei de la 1280 px. */}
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
                  <span data-no-translate className="xl:hidden">{`· ${company.phoneDisplay}`}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero3-work">
            <HeroWork lang="ro" />
          </div>
        </div>

        <HeroFirmLine lang="ro" />
      </section>

      {/* ── Lucrări: trei poze + rândul de nume + „Tot portofoliul →” (planșa geist_lucrari.png) ── */}
      <HomeWorkBand lang="ro" />

      {/* ── Patru piloni (Alin, 15 nov 2026: un cuvânt + o frază), sub lucrări, ca în planșă. Termenele vin din registru
          (un singur șir pe frază, pentru traducere); cele 30 de zile și SLA-ul sunt în textele pachetelor. Aceiași patru în
          app/en/HomeClientEn.tsx. Coloanele se aleg după lățimea rândului în rem (container query): la zoom de text 200 %
          cuvintele nu se înghesuie (P0 Z2, rapoarte/breakui_limbi.md). ── */}
      <section className="@container relative z-10 border-b border-white/10">
        <div className={`@container ${HOME_GUTTER} py-14`}>
          <div className="grid grid-cols-1 @min-[19rem]:grid-cols-2 @min-[45rem]:grid-cols-4 gap-x-8 gap-y-10">
            <div className="min-w-0">
              <div data-no-translate className="mb-3 font-mono text-[13px] text-neutral-500">01</div>
              <div className="mb-2 text-[24px] font-medium leading-tight text-white">Strategie</div>
              <p className="max-w-[64ch] text-balance text-[15px] leading-relaxed text-neutral-300">Consultanță la pornirea afacerii: de la idee la planul de lansare.</p>
            </div>
            <div className="min-w-0">
              <div data-no-translate className="mb-3 font-mono text-[13px] text-neutral-500">02</div>
              <div className="mb-2 text-[24px] font-medium leading-tight text-white">Lansare</div>
              <p className="max-w-[64ch] text-balance text-[15px] leading-relaxed text-neutral-300">{`Site în ${siteStart.delivery}, magazin online în ${magazinStart.delivery}.`}</p>
            </div>
            <div className="min-w-0">
              <div data-no-translate className="mb-3 font-mono text-[13px] text-neutral-500">03</div>
              <div className="mb-2 text-[24px] font-medium leading-tight text-white">Scalare</div>
              <p className="max-w-[64ch] text-balance text-[15px] leading-relaxed text-neutral-300">Proiecte mari: arhitectură dedicată, SLA prin contract.</p>
            </div>
            <div className="min-w-0">
              <div data-no-translate className="mb-3 font-mono text-[13px] text-neutral-500">04</div>
              <div className="mb-2 text-[24px] font-medium leading-tight text-white">Susținere</div>
              <p className="max-w-[64ch] text-balance text-[15px] leading-relaxed text-neutral-300">30 de zile incluse, apoi mentenanță și consultanță continuă.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Cum lucrăm: patru pași ── */}
      {/* Grilele de carduri de mai jos își aleg coloanele după lățimea conținutului măsurată în rem (@container), nu după ecran:
          la zoom de text 200 % cardurile trec pe mai puține coloane în loc să se strivească (breakui_limbi.md). Pe telefon
          marginea interioară e în px (p-[32px]): nu se dublează la zoom de text. */}
      <section id="how-we-operate" className="@container scroll-mt-16 relative z-20 border-b border-white/10">
        <div className={`@container ${HOME_GUTTER} py-24`}>

          <h2 className={`mb-12 ${H2}`}>
            <Linie>Cum lucrăm.</Linie>
          </h2>

          <div className="grid grid-cols-1 gap-6 @min-[45rem]:grid-cols-2 @min-[59rem]:grid-cols-4">

            <div className="relative rounded-2xl border border-white/10 bg-neutral-900/30 p-[32px]">
              <div className="font-mono text-[13px] text-neutral-500 mb-6">/ 01 — DISCUTĂM</div>
              <h3 className="text-[24px] leading-tight font-medium text-white mb-3"><Linie>Ce ai nevoie</Linie></h3>
              <p className="text-[15px] text-neutral-300 leading-relaxed">
                De la tine: texte și poze. De la noi: termenul și prețul, stabilite înainte de început.
              </p>
            </div>

            <div className="relative rounded-2xl border border-white/10 bg-neutral-900/30 p-[32px]">
              <div className="font-mono text-[13px] text-neutral-500 mb-6">/ 02 — CONSTRUIM</div>
              <h3 className="text-[24px] leading-tight font-medium text-white mb-3"><Linie>Site-ul sau magazinul</Linie></h3>
              <p className="text-[15px] text-neutral-300 leading-relaxed">
                {`Site: ${siteStart.delivery}. Magazin: ${magazinStart.delivery}. Plată: jumătate la început, jumătate la predare.`}
              </p>
            </div>

            <div className="relative rounded-2xl border border-white/10 bg-neutral-900/30 p-[32px]">
              <div className="font-mono text-[13px] text-neutral-500 mb-6">/ 03 — PROMOVĂM</div>
              <h3 className="text-[24px] leading-tight font-medium text-white mb-3"><Linie>Clipuri, dacă le vrei</Linie></h3>
              <p className="text-[15px] text-neutral-300 leading-relaxed">
                Clipuri video pentru rețelele sociale. Pachete separate, cu plată lunară.
              </p>
            </div>

            <div className="relative rounded-2xl border border-white/10 bg-neutral-900/30 p-[32px]">
              <div className="font-mono text-[13px] text-neutral-500 mb-6">/ 04 — RĂMÂNEM</div>
              <h3 className="text-[24px] leading-tight font-medium text-white mb-3"><Linie>30 de zile lângă tine</Linie></h3>
              <p className="text-[15px] text-neutral-300 leading-relaxed">
                Sprijin pe WhatsApp, la telefon sau față în față.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ── Prețuri clare: tabelul din registru pe fond plin (planșele geist_preturi.png, geist_preturi_tel.png) ── */}
      <section id="pachete" className="@container scroll-mt-16 relative z-10 border-b border-white/10">
        <div className={`@container ${HOME_GUTTER} py-24`}>

          <div className="mb-10 flex flex-col gap-5 @min-[45rem]:flex-row @min-[45rem]:items-end @min-[45rem]:justify-between @min-[45rem]:gap-10">
            <h2 className={H2}>
              <Linie>Prețuri clare.</Linie>
            </h2>
            <p className="max-w-[34rem] text-[15px] leading-relaxed text-neutral-300">
              Pachetele se adaptează proiectului tău. Prețul stabilit la început nu se mai schimbă: orice lucru în plus îl aprobi tu înainte, cu prețul lui. Fără contract obligatoriu pe 12 luni. {VAT_NOTE}
            </p>
          </div>

          <PriceTable lang="ro" ids={["site-start", "magazin-start", "social-growth", "daily-impact"]} />

          {/* Firma care are deja site (Alin, 15 nov 2026). Textul și prețul din registru, un singur șir. Spațiul nedespărțit dinaintea
              lui „+ TVA” îl ține lângă preț; spațiile nedespărțite se strâng la traducere (`norm` din lib/i18n/store.ts). */}
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-4 text-[15px] leading-relaxed text-neutral-300 sm:flex-row sm:items-center sm:justify-between">
            <div>{`Ai deja site? ${vizibilLocal.tagline} Pachetul ${vizibilLocal.name}, de la ${vizibilLocal.price} ${VAT_LABEL}.`}</div>
            <Link href="/servicii" className="shrink-0 text-[15px] font-medium text-white hover:underline underline-offset-4">
              Vezi serviciile&nbsp;→
            </Link>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link href="/pachete" className={BTN_LINE}>
              Vezi toate pachetele&nbsp;→
            </Link>
            <Link href="/contact" data-umami-event="contact-click" data-umami-event-loc="acasa-preturi" className={BTN_MAIN}>
              <DiscutaLabel />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Software propriu (Alin, 15 nov 2026). Datele și sursa fiecărei afirmații: lib/ownProducts.ts. ── */}
      <section id="software" className="@container scroll-mt-24 relative z-10 border-b border-white/10">
        <div className={`@container ${HOME_GUTTER} py-24`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <h2 className={H2}>
              <Linie>Software propriu.</Linie>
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
                  <div className="font-mono text-[13px] text-neutral-500 mb-6">{p.label.ro}</div>
                  <h3 className="text-[24px] leading-tight font-medium text-white mb-3" {...(p.isName ? { "data-no-translate": "" } : {})}>
                    {p.isName ? p.name : <Linie>{p.name}</Linie>}
                  </h3>
                  <p className="text-[15px] text-neutral-300 leading-relaxed">{p.desc.ro}</p>
                  {p.where && <p className="mt-3 text-[15px] text-neutral-400">{p.where.ro}</p>}
                </div>
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name} pe kalki.work`}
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

      {/* ── Cum caută oamenii acum: asistenții AI ── */}
      <section id="ai-search-geo" className="@container scroll-mt-16 relative z-20 border-b border-white/10">
        <div className={`${HOME_GUTTER} py-24`}>
          <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-neutral-900/40 via-neutral-950/70 to-neutral-900/30 p-[32px] md:p-14 backdrop-blur-md">

            <h2 className={`max-w-3xl ${H2}`}>
              <Linie>În 2026, clienții nu mai caută doar pe Google.</Linie><br />
              <span className="text-neutral-400"><Linie>Întreabă și asistenții AI.</Linie></span>
            </h2>

            {/* În ce pachete intră (numele din registru) și unde se cere separat. Un singur șir. */}
            <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[15px] leading-relaxed text-neutral-300">
              <div>{`Intră în pachetele ${siteVideo.name} și ${magazinVideo.name}. Se poate face și separat, pentru orice site.`}</div>
              <Link href="/servicii" className="shrink-0 text-[15px] font-medium text-white hover:underline underline-offset-4">
                Vezi serviciile&nbsp;→
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── Capătul: e-mailul scris mare (planșa geist_capat.png). Eticheta e titlul de azi „Hai să vorbim.” (aceeași cheie de
          traducere ca pe Contact și Servicii). ── */}
      <section className="@container relative z-10">
        <div className={`${HOME_GUTTER} pt-24 pb-28`}>
          <h2 className="font-mono text-[13px] font-normal text-neutral-400">Hai să vorbim.</h2>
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
              <a href={company.tel} data-no-translate aria-label={`Sună la ${company.phoneDisplay}`} className="whitespace-nowrap transition-colors hover:text-white">
                {company.phoneDisplay}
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
            <Link href="/contact" data-umami-event="contact-click" data-umami-event-loc="acasa-capat" className={`${BTN_MAIN} self-start sm:self-auto`}>
              <DiscutaLabel />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
