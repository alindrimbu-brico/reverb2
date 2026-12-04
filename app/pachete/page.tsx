import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import WhoWeAre from "@/components/WhoWeAre";
import { costLead, costRows, costSummary, costVatNote } from "@/lib/thirdPartyCosts";
import WorkShots from "@/components/WorkShots";
import PriceTable from "@/components/PriceTable";
import { Linie } from "@/components/RunningLine";
import { HOSTING_AFTER_FIRST_YEAR, packages, pkg, priceLei, VAT_LABEL } from "@/lib/packages";
import { liveProjectsRo } from "@/lib/liveProjects";

// Trei lucrări reale arătate lângă prețuri; numele și adresele vin din lista unică de proiecte live.
const LUCRARI = ["Bricolando.ro", "RaftPlin.ro", "Kalki.nexus"];
const lucrari = LUCRARI.map((n) => liveProjectsRo.find((p) => p.name === n)).filter((p) => !!p);

// Prețurile de pornire, din registru: propoziția de sus, descrierea paginii și caseta „Cât plătești în total”.
const site = pkg("site-start");
const magazin = pkg("magazin-start");

export const metadata: Metadata = {
  alternates: { canonical: "/pachete", languages: { ro: "/pachete", en: "/en/packages", "x-default": "/pachete" } },
  title: "Pachete & Prețuri — Reverb Digital",
  description: `Prețuri clare pentru site-uri de prezentare, magazine online și clipuri video pentru rețelele sociale. Site de la ${site.price}, magazin online de la ${magazin.price}, plus TVA.`,
};

// Caseta „Cât plătești în total”: ce scrie în registru și în întrebările frecvente; dedesubt, exemple de prețuri ale altor
// firme, din lib/thirdPartyCosts.ts (Alin, 13 nov 2026: „Ia din listele publice de preț cifre pentru magazin mic”).
// Fiecare rând e un singur șir (traducerea nu se face pe bucăți).
const platesti = (p: { price: string }) =>
  `Ne plătești o singură dată ${p.price} ${VAT_LABEL} (${priceLei(p.price)}): jumătate la început, jumătate la predare.`;
const costSite = [
  platesti(site),
  "Domeniul (numele site-ului, de exemplu numele-firmei.ro): câteva zeci de lei pe an, plătiți de tine firmei de la care îl cumperi.",
  `Găzduirea (locul unde stă site-ul pe internet): inclusă în primul an. Din al doilea an, ${HOSTING_AFTER_FIRST_YEAR} ${VAT_LABEL} sau muți site-ul la altă firmă de găzduire.`,
  `Pe scurt: în primul an ${site.price} și domeniul; apoi ${HOSTING_AFTER_FIRST_YEAR} și domeniul.`,
];
const costMagazin = [
  platesti(magazin),
  "Pentru magazin nu ne plătești nimic lunar.",
  "Plătești și dacă nu vinzi nimic: găzduirea, domeniul și programul de facturare. Le plătești tu, direct firmelor respective.",
  "Plătești doar când vinzi: un comision la fiecare plată cu cardul și curierul la fiecare colet.",
  "Îți spunem dinainte ce să alegi și cât costă fiecare, apoi le legăm noi de magazin.",
];

const faqs = [
  {
    q: "Cât durează un proiect?",
    a: "Pentru promovare video AI, primele livrabile încep în 48 de ore de la semnare. Un website de prezentare durează 7–14 zile, iar un magazin online complet între 14 și 30 de zile.",
  },
  {
    q: "Cum funcționează plata?",
    a: "Pentru pachetele de promovare video, plata se face lunar în avans. Pentru proiectele de construcție web/magazin: 50% avans la începere și 50% la predare și verificare completă.",
  },
  {
    q: "Ce ajutor primesc după lansare?",
    a: "La orice site sau magazin făcut de noi ai 30 de zile de sprijin după lansare: ne scrii pe WhatsApp, ne suni sau ne vedem, online ori la biroul nostru din Focșani. Îți arătăm cum adaugi produse și texte, ce să urmărești în primele săptămâni și ce ai de făcut ca să ajungi la primele comenzi.",
  },
  {
    q: "Ce mai plătesc pe lângă prețul pachetului?",
    a: "TVA-ul, care se adaugă la prețurile afișate. La un site: domeniul (numele site-ului, câteva zeci de lei pe an), pe care îl cumperi pe firma ta; la Site Start găzduirea e inclusă în primul an, apoi o plătești anual (suma e scrisă în pachet) sau muți site-ul unde vrei. La un magazin: găzduirea, domeniul și comisioanele procesatorului de plăți și ale curierului, pe contractele tale. Îți spunem dinainte ce să alegi și cât costă fiecare, apoi le legăm noi de magazin.",
  },
  {
    q: "Se poate schimba prețul după ce începem?",
    a: "Nu. Înainte de început stabilim împreună ce intră în pachet: putem adăuga sau scoate lucruri, după nevoile tale. Prețul stabilit atunci rămâne același până la predare. Dacă pe parcurs vrei ceva în plus, îți spunem întâi cât costă și lucrăm doar după ce ești de acord.",
  },
  {
    q: "Ce înseamnă „pregătit pentru asistenții AI”?",
    a: "Tot mai mulți oameni întreabă ChatGPT, Gemini sau Perplexity în loc să caute pe Google. Scriem datele firmei, produsele și prețurile într-o formă pe care acești asistenți o pot citi corect, ca să îți înțeleagă oferta și să o poată recomanda.",
  },
  {
    q: "Pot să îmi administrez singur magazinul?",
    a: "Da. Primești un panou de administrare din care adaugi produse, schimbi prețuri și vezi comenzile. De obicei e WooCommerce; pentru magazinele care au nevoie de viteză mare construim un panou la comandă, cu editare direct pe pagină.",
  },
  {
    q: "Bugetul de promovare plătită Ads este inclus?",
    a: "Prețurile pachetelor noastre acoperă integral producția video AI, copywritingul, montajul și publicarea pe rețele. Bugetul de reclame plătite pentru reclame Meta, TikTok sau Google Ads se plătește separat, direct către platforme, în contul tău de publicitate.",
  },
];

export default function PachetePage() {
  const socialPackages = packages.filter((p) => p.category === "social");
  const webPackages = packages.filter((p) => p.category === "web" || p.category === "b2b");
  const productionPackages = packages.filter((p) => p.category === "productie");

  return (
    <div className="bg-[#070809] text-neutral-100 min-h-screen font-sans selection:bg-neutral-700 selection:text-white antialiased">
      
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* Hero */}
      <section className="relative z-10 pt-32 pb-20 md:pt-40 md:pb-28 border-b border-white/10">
        <div className="relative mx-auto max-w-5xl px-[min(1.5rem,6.2vw)] text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-[0.04em] sm:tracking-[0.14em] text-neutral-300 mb-6 backdrop-blur-md">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
              <span>[ SITE-URI • MAGAZINE ONLINE • CLIPURI VIDEO ]</span>
            </div>
          </Reveal>
          <Reveal delay={80}>
            {/* Mărimea de bază are un plafon în vw: la 390 px e aceeași (48 px), la zoom de text 200 % cuvântul încape pe ecran. */}
            <h1 className="text-[length:min(3rem,12.5vw)] md:text-7xl font-medium tracking-tight text-white leading-tight">
              <Linie>Prețuri clare.</Linie><br />
              <span className="text-neutral-400 font-light"><Linie>Fără costuri ascunse.</Linie></span>
            </h1>
          </Reveal>
          {/* Treapta 3 a facelift-ului (planul treapta3/plan_constructie.md, §2): primul ecran = titlul + tabelul de prețuri pe fond
              plin, cu cele 6 pachete de site și magazin (filtrul web || b2b, aceleași ca secțiunea #web) și apoi cele 3 de clipuri.
              Tabelul e components/PriceTable.tsx (totul din registru); restul paginii rămâne neschimbat, sub el. */}
          <div className="mt-12 text-left">
            <PriceTable lang="ro" ids={[...webPackages, ...socialPackages].map((p) => p.id)} />
          </div>
          <Reveal delay={160}>
            {/* Ce facem și de la cât pornește (din registru), apoi legătura spre exemplul de cost total. */}
            <p className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-white font-light leading-relaxed">
              {`Facem site-uri de prezentare și magazine online. Site de la ${site.price} ${VAT_LABEL} (${priceLei(site.price)}), magazin online de la ${magazin.price} ${VAT_LABEL} (${priceLei(magazin.price)}).`}
            </p>
            <p className="mt-3 text-sm text-neutral-300 font-light">
              <a href="#cost" className="text-white underline underline-offset-4 decoration-white/40 hover:decoration-white">Vezi un exemplu de cost total ↓</a>
            </p>
            <p className="mt-6 max-w-2xl mx-auto text-base md:text-lg text-neutral-400 font-light leading-relaxed">
              Fiecare pachet are lista lui cu ce primești și un termen ferm de predare și se adaptează proiectului tău. Prețul stabilit la început nu se mai schimbă: orice lucru în plus îl aprobi tu înainte, cu prețul lui. Ce construim poate fi găsit pe Google și de oamenii care întreabă ChatGPT.
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-sm text-neutral-300 font-light leading-relaxed">
              Cauți clipuri pentru rețelele sociale?{" "}
              <a href="#video" className="text-white underline underline-offset-4 decoration-white/40 hover:decoration-white">Vezi pachetele video ↓</a>
            </p>
            <div className="mt-6">
              <WhoWeAre center umamiLoc="pachete-sus" />
            </div>
            <div className="mt-8 mx-auto flex max-w-xl items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3.5 text-left text-sm leading-relaxed font-mono text-emerald-300">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span>Fără contract obligatoriu pe 12 luni: testezi o lună, măsori rezultatele și decizi dacă dorești continuarea.</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Platforme Web & E-Commerce & B2B */}
      <section id="web" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-5xl mb-16">
            <div className="text-[13px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-3">01 / SITE-URI ȘI MAGAZINE</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Site-uri, magazine online și proiecte mari</Linie>
            </h2>
            <p className="mt-4 text-sm text-neutral-400 font-light leading-relaxed">
              Site-uri de prezentare și magazine online cu preț stabilit de la început: de la un început simplu, până la sisteme complete cu clipuri video și proiecte pentru companii mari.
            </p>
            <div className="mt-6">
              <WhoWeAre umamiLoc="pachete-jos" />
            </div>
            <div className="mt-6 text-[13px] font-mono uppercase tracking-[0.14em] text-neutral-500">În administrare</div>
            <WorkShots items={lucrari} />
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link href="/portofoliu" className="rounded-full bg-white px-4 py-2 text-[13px] font-mono font-bold text-black transition hover:bg-neutral-200">Tot portofoliul →</Link>
              <Link href="/showcase" className="rounded-full border border-white/20 px-4 py-2 text-[13px] font-mono text-neutral-200 transition hover:bg-white hover:text-black">Galeria de concepte →</Link>
            </div>
            <p className="mt-6 text-sm text-neutral-400 font-light leading-relaxed">
              „Cere acest pachet” deschide un formular scurt. Îți răspundem în cel mult 24 de ore lucrătoare, fără nicio obligație.
            </p>

            {/* Cât plătești în total: două exemple */}
            <div id="cost" className="scroll-mt-20 mt-8 rounded-2xl border border-white/10 bg-neutral-900/30 p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-medium text-white"><Linie>Cât plătești în total</Linie></h3>
              <p className="mt-2 text-sm text-neutral-400 font-light leading-relaxed">
                Două exemple, cu tot ce se adaugă la prețul pachetului.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                {[
                  { nume: site.name, randuri: costSite },
                  { nume: magazin.name, randuri: costMagazin },
                ].map((ex) => (
                  <div key={ex.nume} className="min-w-0">
                    <h4 className="text-base font-medium text-white">{ex.nume}</h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-neutral-300 font-light leading-relaxed">
                      {ex.randuri.map((rand) => (
                        <li key={rand} className="flex items-start gap-2.5">
                          <span className="text-neutral-500 mt-0.5">•</span>
                          <span className="min-w-0">{rand}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-8 border-t border-white/10 pt-6">
                <h4 className="text-base font-medium text-white">Exemple de prețuri pentru un magazin mic</h4>
                <p className="mt-2 text-sm text-white font-normal leading-relaxed">{costSummary()}</p>
                <p className="mt-2 text-sm text-neutral-400 font-light leading-relaxed">{costLead()}</p>
                <ul className="mt-4 space-y-3 text-sm text-neutral-300 font-light leading-relaxed">
                  {costRows().map((rand) => (
                    <li key={rand.host} className="flex items-start gap-2.5">
                      <span className="text-neutral-500 mt-0.5">•</span>
                      <span className="min-w-0">
                        <span>{rand.text}</span>{" "}
                        <a
                          href={rand.url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          data-no-translate
                          // Cutie întreagă pe rândul ei (ca „nowrap”), dar se poate rupe înăuntru când e mai lată decât rândul (zoom de text 200 %).
                          className="inline-block max-w-full [overflow-wrap:anywhere] font-mono text-[13px] text-neutral-400 underline underline-offset-4 transition hover:text-white"
                        >
                          {`${rand.host}\u00a0↗`}
                        </a>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-neutral-400 font-light leading-relaxed">{costVatNote()}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-stretch">
          {webPackages.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 100}>
              <div
                className={`relative h-full rounded-3xl p-[min(2rem,8.2vw)] md:p-10 flex flex-col justify-between break-words border transition-all duration-300 ${
                  pkg.highlight
                    ? "bg-gradient-to-b from-neutral-900 to-[#121316] border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.06)] scale-100 lg:scale-[1.02]"
                    : "bg-neutral-900/30 border-white/10"
                }`}
              >
                {pkg.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-[13px] font-mono font-bold uppercase tracking-widest text-black shadow-md">
                    {pkg.badge}
                  </div>
                )}

                <div>
                  <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-2">
                    {pkg.delivery}
                  </div>
                  <h3 className="text-2xl font-medium text-white mb-2"><Linie>{pkg.name}</Linie></h3>
                  {/* Prețul și „+ TVA” nu se despart (spațiu care nu se rupe); plafonul în vw ține prețul pe ecran la zoom de text 200 %. */}
                  <div className="text-[length:min(2.25rem,11vw)] font-light text-white mb-1">{pkg.price}{"\u00a0"}<span className="whitespace-nowrap text-sm font-mono text-neutral-300">{VAT_LABEL}</span></div>
                  <div className="mb-4 text-[13px] text-neutral-400">{priceLei(pkg.price)}</div>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed mb-6 border-b border-white/10 pb-6">
                    {pkg.description}
                  </p>

                  <ul className="space-y-3 text-[13px] text-neutral-300 font-mono mb-8">
                    {pkg.includes.map((inc) => (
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
                    {pkg.ideal}
                  </div>
                  <Link
                    href={`/contact?pachet=${pkg.id}`}
                    data-umami-event="contact-click"
                    data-umami-event-loc="pachete-card"
                    data-umami-event-pachet={pkg.id}
                    className={`block w-full text-center rounded-full px-3 lg:px-1 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-wider lg:tracking-normal xl:tracking-widest transition-all ${
                      pkg.highlight
                        ? "bg-white text-black font-bold hover:bg-neutral-200 shadow-md"
                        : "border border-white/20 text-white hover:bg-white hover:text-black"
                    }`}
                  >
                    Cere acest pachet →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Promovare Video Social Media AI */}
      <section id="video" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-5xl mb-16">
            <div className="text-[13px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-3">02 / CLIPURI PENTRU REȚELELE SOCIALE</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Pachete social media • Video scurt și imagini</Linie>
            </h2>
            <p className="mt-4 text-sm text-neutral-400 font-light leading-relaxed">
              Facem cu AI clipuri scurte și imagini pentru TikTok, Reels, Shorts și Facebook: produsele tale arătate pe rând, cu text pe ecran. Tu nu filmezi nimic.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-stretch">
          {socialPackages.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 100}>
              <div
                className={`relative h-full rounded-3xl p-[min(2rem,8.2vw)] md:p-10 flex flex-col justify-between break-words border transition-all duration-300 ${
                  pkg.highlight
                    ? "bg-gradient-to-b from-neutral-900 to-[#121316] border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.06)] scale-100 lg:scale-[1.02]"
                    : "bg-neutral-900/30 border-white/10"
                }`}
              >
                {pkg.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-[13px] font-mono font-bold uppercase tracking-widest text-black shadow-md">
                    {pkg.badge}
                  </div>
                )}

                <div>
                  <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-2">
                    {pkg.delivery}
                  </div>
                  <h3 className="text-2xl font-medium text-white mb-2"><Linie>{pkg.name}</Linie></h3>
                  {/* Prețul și „+ TVA” nu se despart (spațiu care nu se rupe); plafonul în vw ține prețul pe ecran la zoom de text 200 %. */}
                  <div className="text-[length:min(2.25rem,11vw)] font-light text-white mb-1">{pkg.price}{"\u00a0"}<span className="whitespace-nowrap text-sm font-mono text-neutral-300">{VAT_LABEL}</span></div>
                  <div className="mb-4 text-[13px] text-neutral-400">{priceLei(pkg.price)}</div>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed mb-6 border-b border-white/10 pb-6">
                    {pkg.description}
                  </p>

                  <ul className="space-y-3 text-[13px] text-neutral-300 font-mono mb-8">
                    {pkg.includes.map((inc) => (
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
                    {pkg.ideal}
                  </div>
                  <Link
                    href={`/contact?pachet=${pkg.id}`}
                    data-umami-event="contact-click"
                    data-umami-event-loc="pachete-card"
                    data-umami-event-pachet={pkg.id}
                    className={`block w-full text-center rounded-full px-3 lg:px-1 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-wider lg:tracking-normal xl:tracking-widest transition-all ${
                      pkg.highlight
                        ? "bg-white text-black font-bold hover:bg-neutral-200 shadow-md"
                        : "border border-white/20 text-white hover:bg-white hover:text-black"
                    }`}
                  >
                    Alege Pachetul →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Branding Fizic & Producție B2B */}
      <section id="productie" className="scroll-mt-16 relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="max-w-5xl mb-16">
            <div className="text-[13px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-3">03 / BRANDING FIZIC ȘI PRODUCȚIE</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              <Linie>Identitate fizică, obiecte cu logo și standuri expo</Linie>
            </h2>
            <p className="mt-4 text-sm text-neutral-400 font-light leading-relaxed">
              Print UV industrial, personalizare textilă DTG/DTF, gravură laser, cutii de serie mică, firme luminoase și standuri expo.{" "}
              <Link href="/productie" className="text-white underline underline-offset-4 decoration-white/40 hover:decoration-white">
                Vezi pagina dedicată Producție →
              </Link>
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-stretch">
          {productionPackages.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 100}>
              <div
                className={`relative h-full rounded-3xl p-[min(2rem,8.2vw)] md:p-10 flex flex-col justify-between break-words border transition-all duration-300 ${
                  pkg.highlight
                    ? "bg-gradient-to-b from-neutral-900 to-[#121316] border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.06)] scale-100 lg:scale-[1.02]"
                    : "bg-neutral-900/30 border-white/10"
                }`}
              >
                {pkg.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-[13px] font-mono font-bold uppercase tracking-widest text-black shadow-md">
                    {pkg.badge}
                  </div>
                )}

                <div>
                  <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-2">
                    {pkg.delivery}
                  </div>
                  <h3 className="text-2xl font-medium text-white mb-2"><Linie>{pkg.name}</Linie></h3>
                  <div className="text-[length:min(2.25rem,11vw)] font-light text-white mb-1">{pkg.price}{"\u00a0"}<span className="whitespace-nowrap text-sm font-mono text-neutral-300">{VAT_LABEL}</span></div>
                  <div className="mb-4 text-[13px] text-neutral-400">{priceLei(pkg.price)}</div>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed mb-6 border-b border-white/10 pb-6">
                    {pkg.description}
                  </p>

                  <ul className="space-y-3 text-[13px] text-neutral-300 font-mono mb-8">
                    {pkg.includes.map((inc) => (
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
                    {pkg.ideal}
                  </div>
                  <Link
                    href={`/contact?pachet=${pkg.id}`}
                    data-umami-event="contact-click"
                    data-umami-event-loc="pachete-card"
                    data-umami-event-pachet={pkg.id}
                    className={`block w-full text-center rounded-full px-3 lg:px-1 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-wider lg:tracking-normal xl:tracking-widest transition-all ${
                      pkg.highlight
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
      </section>

      {/* Întrebări Frecvente */}
      <section className="relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-5xl mx-auto border-b border-white/10">
        <Reveal>
          <div className="text-center mb-16">
            <div className="text-[13px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-3">Întrebări</div>
            <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight">
              <Linie>Întrebări frecvente despre colaborare.</Linie>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-6">
          {faqs.map((faq) => (
            <Reveal key={faq.q}>
              <div className="rounded-2xl border border-white/10 bg-neutral-900/30 p-[min(2rem,8.2vw)] break-words">
                <h3 className="text-lg font-medium text-white mb-3">{faq.q}</h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed">{faq.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

    </div>
  );
}
