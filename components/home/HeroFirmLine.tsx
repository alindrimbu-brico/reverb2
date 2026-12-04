// Rândul firmei de jos din primul ecran (treapta 3 a facelift-ului, planșele geist_ecran1.png / geist_ecran1024.png; planul §1).
// Cine vinde urcă în primul ecran (planul-mamă); pe prima pagină nu se mai dublează în banda de lucrări (fără WhoWeAre acolo).
// Datele vin din lib/company.ts. Rândul firmei, prenumele și telefonul au `data-no-translate` (nume proprii, aceleași în toate limbile).
// Telefonul apare o singură dată pe primul ecran: aici de la 1280 px; sub 1280 px îl poartă butonul WhatsApp de deasupra.
// Marginea laterală vine din .hero3-firm (globals.css), aceeași ca a textului primului ecran.

import { company } from "@/lib/company";

export default function HeroFirmLine({ lang = "ro" }: { lang?: "ro" | "en" }) {
  const en = lang === "en";
  const phone = en ? company.phoneIntl : company.phoneDisplay;
  return (
    <div className="hero3-firm mt-10">
      <div className="flex flex-col gap-2 border-t border-white/10 pt-5 pb-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <p data-no-translate className="text-[15px] leading-relaxed text-neutral-300">
          <span className="font-medium text-white">{company.brand}</span>
          {` · ${company.legalName} · ${company.city} · CUI ${company.cui}`}
        </p>
        <p className="shrink-0 font-mono text-[15px] text-neutral-300">
          <span data-no-translate>{company.contactName}</span>
          <span className="hidden xl:inline">
            <span aria-hidden="true"> · </span>
            <a
              href={company.tel}
              data-no-translate
              aria-label={en ? `Call ${company.phoneIntl}` : `Sună la ${company.phoneDisplay}`}
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              {phone}
            </a>
          </span>
        </p>
      </div>
    </div>
  );
}
