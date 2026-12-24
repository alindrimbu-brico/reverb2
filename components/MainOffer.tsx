// Oferta principală de pe prima pagină (Alin, 24 dec 2026): o singură ofertă, cu preț fix. Totul vine din registru
// (lib/packages.ts, lib/packagesEn.ts): aici nu se scrie niciun preț. Celelalte pachete și ce urmează după reparație stau pe
// /pachete: trei cititori de probă din trei s-au speriat de prețul lunar pus aici.
// Fondul plin (.fond-plin) ține textul lizibil peste fundalul cu planete, ca la components/PriceTable.tsx.

import Link from "next/link";
import { AUDIT_ID, noBreak, pkg, priceLei, VAT_LABEL } from "@/lib/packages";
import { enDelivery, enPrice, packagesEn, VAT_LABEL_EN } from "@/lib/packagesEn";

export default function MainOffer({ lang }: { lang: "ro" | "en" }) {
  const en = lang === "en";
  const p = pkg(AUDIT_ID);
  const t = en ? packagesEn[AUDIT_ID] : p;
  return (
    <div className="fond-plin p-[min(1.75rem,7.2vw)] md:p-12">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <div className="min-w-0">
          <h3 className="text-balance text-[24px] font-medium leading-tight tracking-[-0.01em] text-white md:text-[32px]">{t.name}</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-neutral-300">{t.tagline}</p>
          <ul className="mt-8 space-y-3 text-[15px] leading-relaxed text-neutral-300">
            {t.includes.map((inc) => (
              <li key={inc} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                <span className="min-w-0">{inc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 border-t border-white/10 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <div className="whitespace-nowrap">
            <span className="text-[40px] font-medium leading-none text-white md:text-[48px]">{en ? enPrice(AUDIT_ID) : p.price}</span>
            <span className="ml-2 text-[15px] text-neutral-400">{en ? VAT_LABEL_EN : VAT_LABEL}</span>
          </div>
          <div className="mt-2 font-mono text-[13px] text-neutral-400">{priceLei(p.price, lang)}</div>
          <p className="mt-5 text-[15px] leading-relaxed text-neutral-300">
            {en
              ? `Fixed price. Ready in ${noBreak(enDelivery(AUDIT_ID))} from the day we get access.`
              : `Preț fix. Gata în ${noBreak(p.delivery)} de când primim accesul.`}
          </p>
          <Link
            href={en ? `/en/contact?package=${AUDIT_ID}#formular` : `/contact?pachet=${AUDIT_ID}#formular`}
            data-umami-event="contact-click"
            data-umami-event-loc="oferta-principala"
            data-umami-event-pachet={AUDIT_ID}
            className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3.5 text-center text-[16px] font-medium leading-snug text-black transition hover:bg-neutral-200 sm:w-auto"
          >
            {en ? "Ask for the audit and repair" : "Cere auditul și reparația"}
            <span aria-hidden="true">&nbsp;→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
