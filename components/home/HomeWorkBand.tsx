/* eslint-disable @next/next/no-img-element */
// Banda „Lucrări” de pe prima pagină (treapta 3 a facelift-ului, planșa geist_lucrari.png, întocmai; planul §1).
// Trei poze (gri, colorate la cursor și la focus; colorate mereu pe ecranele tactile: .work-gray din globals.css), apoi rândul
// de nume, „și încă N” și „Tot portofoliul →”. Totul din registrul limbii (lib/liveProjects.ts) și din harta SHOTS (shotOf);
// N = lucrările din registru − pozele − numele afișate, deci se recalculează singur.
// Înlocuiește pe prima pagină regula din 15 nov („Portofoliu.” = 6 lucrări alese, fără Kalki.work): planșa aprobată trece peste ea.
// Componenta e doar a primei pagini: components/WorkShots.tsx (Pachete, Portofoliu, Despre) nu se schimbă.

import Link from "next/link";
import { Linie } from "@/components/RunningLine";
import { liveProjectsEn, liveProjectsRo, shotOf } from "@/lib/liveProjects";

const SHOWN = ["Bricolando.ro", "RaftPlin.ro", "Numerarium.app"];
const NAMES = ["Kalki.work", "Kalki.nexus", "Millo.asia", "Salariuldupataxe.ro"];

// Marginea laterală e aceeași ca a primului ecran (--hero-gutter din .hero3) și ca în planșe: aliniată cu marginea barei de sus
// (max-w-6xl = 1152 px): 24 px pe telefon, de la 768 px max(48 px, (lățimea − 1152 px) / 2) → 48 px la 1024, 144 px la 1440.
// cqw = lățimea secțiunii (secțiunea e container).
export const HOME_GUTTER = "px-6 md:px-[max(48px,calc((100cqw-1152px)/2))]";

export default function HomeWorkBand({ lang = "ro" }: { lang?: "ro" | "en" }) {
  const en = lang === "en";
  const list = en ? liveProjectsEn : liveProjectsRo;
  const shots = SHOWN.flatMap((n) => {
    const p = list.find((x) => x.name === n);
    const s = shotOf(n);
    return p && s ? [{ ...p, src: s.src }] : [];
  });
  const names = NAMES.flatMap((n) => {
    const p = list.find((x) => x.name === n);
    return p ? [p] : [];
  });
  const more = list.length - shots.length - names.length;

  return (
    <section id="lucrari" className="@container scroll-mt-24 relative z-10 border-b border-white/10">
      <div className={`@container ${HOME_GUTTER} pt-24 pb-14`}>
        <h2 className="mb-12 text-[length:clamp(32px,3.4vw,48px)] font-normal leading-tight tracking-tight text-white">
          <Linie>{en ? "Work." : "Lucrări."}</Linie>
        </h2>

        {/* grid-cols-1 explicit: fără el, coloana implicită se lățește după text și cardul iese din ecran pe telefon. */}
        <ul className="grid grid-cols-1 gap-x-8 gap-y-12 @min-[45rem]:grid-cols-3">
          {shots.map((p) => (
            <li key={p.name} className="min-w-0">
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={en ? `${p.name}: open the live site` : `${p.name}: deschide site-ul`}
                className="work-gray group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-white/60 light:focus-visible:ring-black/50"
              >
                <img
                  src={p.src}
                  alt={en ? `Home page of ${p.name}` : `Prima pagină a site-ului ${p.name}`}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/10] w-full rounded-2xl border border-white/15 object-cover object-top transition-colors group-hover:border-white/40"
                />
                <span className="mt-5 flex items-baseline justify-between gap-4">
                  <span data-no-translate className="min-w-0 text-[24px] font-medium leading-tight tracking-[-0.01em] text-white [overflow-wrap:anywhere]">
                    {p.name}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[15px] text-neutral-300">{en ? "live site ↗" : "site live ↗"}</span>
                </span>
              </a>
              <p className="mt-3 max-w-[64ch] text-[17px] leading-relaxed text-neutral-300">{p.desc}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 @min-[45rem]:flex-row @min-[45rem]:items-center @min-[45rem]:justify-between">
          <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-3 text-[17px]">
            {names.map((p) => (
              <li key={p.name}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-no-translate
                  className="text-neutral-200 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  {p.name}
                </a>
              </li>
            ))}
            {more > 0 && <li className="text-neutral-500">{en ? `and ${more} more` : `și încă ${more}`}</li>}
          </ul>
          <Link
            href={en ? "/en/portfolio" : "/portofoliu"}
            className="shrink-0 self-start rounded-full border border-white/20 px-6 py-3 text-[15px] font-medium text-white transition hover:bg-white hover:text-black @min-[45rem]:self-auto"
          >
            {/* Un singur nod de text (cheia de traducere de azi, „Tot portofoliul →”). */}
            {en ? "Full portfolio →" : "Tot portofoliul →"}
          </Link>
        </div>
      </div>
    </section>
  );
}
