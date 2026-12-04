/* eslint-disable @next/next/no-img-element */
// Lucrarea din dreapta primului ecran (treapta 3 a facelift-ului, planșa geist_ecran1.png; planul:
// docs/designs/facelift_10k_2026-11-24/treapta3/plan_constructie.md, §1). Apare doar la peisaj ≥ 1024 (.hero3-work, globals.css).
// Poza vine din harta SHOTS (shotOf), numele, felul și adresa din registrul limbii (lib/liveProjects.ts): aici nu se scrie nimic de mână.
// Bricolando.ro apare și în banda „Lucrări” de dedesubt, ca în planșă.

import { liveProjectsEn, liveProjectsRo, shotOf } from "@/lib/liveProjects";

const NAME = "Bricolando.ro";

export default function HeroWork({ lang = "ro" }: { lang?: "ro" | "en" }) {
  const en = lang === "en";
  const p = (en ? liveProjectsEn : liveProjectsRo).find((x) => x.name === NAME);
  const shot = shotOf(NAME);
  if (!p || !shot) return null;
  return (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={en ? `${p.name}: open the live site` : `${p.name}: deschide site-ul`}
      className="group block outline-none focus-visible:ring-2 focus-visible:ring-white/60 light:focus-visible:ring-black/50 rounded-2xl"
    >
      <img
        src={shot.src}
        alt={en ? `Home page of ${p.name}` : `Prima pagină a site-ului ${p.name}`}
        width={800}
        height={500}
        decoding="async"
        fetchPriority="high"
        className="block aspect-[16/10] w-full rounded-2xl border border-white/15 object-cover object-top transition group-hover:border-white/40"
      />
      {/* Numele la stânga, felul și „site live ↗” la dreapta; felul apare de la 1280 px (la 1024 rândul e îngust, ca în geist_ecran1024.png). */}
      <span className="mt-4 flex items-baseline justify-between gap-4">
        <span data-no-translate className="text-[17px] font-medium text-white">{p.name}</span>
        <span className="font-mono text-[15px] text-neutral-300">
          {p.kind ? (
            <span className="hidden xl:inline">
              <span className="lowercase">{p.kind}</span> <span aria-hidden="true" className="text-neutral-500">·</span>{" "}
            </span>
          ) : null}
          <span className="whitespace-nowrap">{en ? "live site ↗" : "site live ↗"}</span>
        </span>
      </span>
    </a>
  );
}
