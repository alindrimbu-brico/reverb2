// Tabelul „Prețuri clare” din treapta 3 a facelift-ului (planșa geist_preturi.png, 27 nov 2026).
// Totul vine din registru (lib/packages.ts, lib/packagesEn.ts): aici nu se scrie niciun preț.
// Fiecare rând e o legătură spre formular cu pachetul ales; sub 768 px rândurile devin blocuri.
// Fondul plin (.fond-plin, app/globals.css) ține tabelul lizibil peste fundalul cu planete (Alin, 4 dec 2026: „da fond”).
// Tema deschisă: culorile text-white / text-neutral-* sunt remapate global în globals.css (html.light …).

import Link from "next/link";
import { noBreak, pkg, priceLei, splitPrice, VAT_LABEL, type PackageId } from "@/lib/packages";
import { enDelivery, enPrice, packagesEn, VAT_LABEL_EN } from "@/lib/packagesEn";

type Props = { lang: "ro" | "en"; ids: PackageId[] };

export default function PriceTable({ lang, ids }: Props) {
  const en = lang === "en";
  return (
    <div className="fond-plin px-5 sm:px-8">
      <ul className="divide-y divide-white/10 light:divide-black/10">
        {ids.map((id) => {
          const p = pkg(id);
          const name = en ? packagesEn[id].name : p.name;
          const tagline = en ? packagesEn[id].tagline : p.tagline;
          const delivery = en ? enDelivery(id) : p.delivery;
          const { amount, period } = splitPrice(en ? enPrice(id) : p.price);
          const href = en ? `/en/contact?package=${id}#formular` : `/contact?pachet=${id}#formular`;
          return (
            <li key={id}>
              <Link
                href={href}
                data-umami-event="contact-click"
                data-umami-event-loc={`tabel-${id}`}
                className="group grid gap-2 rounded-xl py-6 outline-none focus-visible:ring-2 focus-visible:ring-white/60 light:focus-visible:ring-black/50 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_minmax(0,0.8fr)_auto] md:items-baseline md:gap-6 md:py-8"
              >
                <span className="text-[24px] font-medium leading-tight tracking-[-0.01em] text-white decoration-1 underline-offset-4 group-hover:underline">
                  {name}
                </span>
                <span className="text-[15px] leading-snug text-neutral-300">{tagline}</span>
                <span className="text-[15px] text-neutral-300">{noBreak(delivery)}</span>
                <span className="md:text-right">
                  <span className="block whitespace-nowrap">
                    <span className="text-[24px] font-medium text-white">{amount}</span>
                    {period && <span className="ml-1.5 text-[13px] text-neutral-400">{period}</span>}
                    <span className="ml-1.5 text-[13px] text-neutral-400">{en ? VAT_LABEL_EN : VAT_LABEL}</span>
                  </span>
                  <span className="mt-1 block font-mono text-[13px] text-neutral-400">{priceLei(p.price, lang)}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
