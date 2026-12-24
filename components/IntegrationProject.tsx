// Proiectul separat „documentele, preluate automat în programele firmei” (Alin, 24 dec 2026): a ieșit din abonamentul de pe
// treapta 2 și se cere singur. Textul și prețul vin din registru (INTEGRARE în lib/packages.ts, INTEGRARE_EN în packagesEn.ts).

import Link from "next/link";
import { INTEGRARE, INTEGRARE_ID, priceEn, priceLei, VAT_LABEL } from "@/lib/packages";
import { INTEGRARE_EN, VAT_LABEL_EN } from "@/lib/packagesEn";

export default function IntegrationProject({ lang }: { lang: "ro" | "en" }) {
  const en = lang === "en";
  const t = en ? INTEGRARE_EN : INTEGRARE;
  return (
    <div className="fond-plin mt-6 grid gap-6 p-[min(1.75rem,7.2vw)] md:p-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_auto] lg:items-center lg:gap-10">
      <div className="min-w-0">
        <div className="mb-3 font-mono text-[13px] uppercase tracking-widest text-neutral-500">{en ? "Separate project" : "Proiect separat"}</div>
        <h3 className="text-xl font-medium leading-tight tracking-[-0.01em] text-white md:text-[24px]">{t.name}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-neutral-300">{t.description}</p>
      </div>
      <div className="min-w-0">
        <span className="whitespace-nowrap text-[24px] font-medium text-white">{en ? priceEn(INTEGRARE.price) : INTEGRARE.price}</span>
        <span className="ml-1.5 whitespace-nowrap text-[13px] text-neutral-400">{en ? VAT_LABEL_EN : VAT_LABEL}</span>
        <div className="mt-1 font-mono text-[13px] text-neutral-400">{priceLei(INTEGRARE.price, lang)}</div>
      </div>
      <Link
        href={en ? `/en/contact?package=${INTEGRARE_ID}#formular` : `/contact?pachet=${INTEGRARE_ID}#formular`}
        data-umami-event="contact-click"
        data-umami-event-loc="administrare-ai-integrare"
        className="block rounded-full border border-white/20 px-6 py-3.5 text-center font-mono text-[13px] uppercase leading-snug tracking-wider text-white transition-all hover:bg-white hover:text-black light:hover:bg-black/[0.05]"
      >
        {en ? "Ask for this project →" : "Cere acest proiect →"}
      </Link>
    </div>
  );
}
