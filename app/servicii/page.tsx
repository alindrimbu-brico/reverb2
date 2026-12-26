import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ASISTENT_INSTALARE, INTEGRARE, INTEGRARE_ID, pkg, VAT_NOTE } from "@/lib/packages";
import { Linie } from "@/components/RunningLine";

export const metadata: Metadata = {
  alternates: { canonical: "/servicii", languages: { ro: "/servicii", en: "/en/services", "x-default": "/servicii" } },
  title: "Servicii — Reverb Digital",
  description:
    "Auditul și reparația site-ului pe care îl ai, la preț fix, site-uri și magazine online noi, clipuri zilnice făcute cu AI pentru rețelele sociale și ajutor ca afacerea ta să fie găsită și recomandată de asistenți AI precum ChatGPT.",
};

type Service = {
  id: string;
  tag: string;
  price: string;
  title: string;
  deliverables: string[];
  href: string;
  featured?: boolean;
  /** Textul butonului, când „Cere acest serviciu” nu se potrivește. Fără preț în buton (25 nov 2026): prețul e în eticheta
   *  de deasupra, iar cu el butonul nu încăpea pe un rând la 13 px, în nicio limbă. */
  cta?: string;
  /** Legătură opțională către pagina dedicată serviciului. */
  detailsHref?: string;
  detailsLabel?: string;
};

const mainServices: Service[] = [
  {
    // Oferta principală (Alin, 24 dec 2026): textul și prețul din registru.
    id: "01",
    tag: "SITE-UL PE CARE ÎL AI",
    price: pkg("audit-reparatie").price,
    title: pkg("audit-reparatie").name,
    deliverables: [
      pkg("audit-reparatie").tagline,
      ...pkg("audit-reparatie").includes,
      `Preț fix, gata în ${pkg("audit-reparatie").delivery} de când primim accesul`,
    ],
    href: "/contact?pachet=audit-reparatie",
    featured: true,
  },
  {
    id: "02",
    tag: "SITE-URI ȘI MAGAZINE",
    price: `de la ${pkg("magazin-start").price}`,
    title: "Site-uri și magazine online noi",
    deliverables: [
      // Prețul și termenul vin din registru (lib/packages.ts): cititorii nu știau care preț e al site-ului și care al magazinului.
      `Magazin online: ${pkg("magazin-start").price}, în ${pkg("magazin-start").delivery}`,
      `Site cu 15 clipuri video pentru lansare: ${pkg("start-digital").price}, în ${pkg("start-digital").delivery}`,
      "Pagini care se încarcă în mai puțin de 1,2 secunde",
      "Un panou din care adaugi singur produse și schimbi prețuri",
      "Comandă într-un singur pas, ca omul să nu renunțe pe drum",
      "Plată cu cardul, în câțiva pași",
      "Facturi automate (FGO sau SmartBill) și AWB pentru curieri",
      "Merge bine pe orice telefon și tabletă",
    ],
    href: "/contact?pachet=magazin-start",
  },
  {
    // Administrare completă de site asistată de AI: textele și prețul vin direct din registru.
    id: "03",
    tag: "ADMINISTRARE SITE AI",
    price: pkg("administrare-site-ai").price,
    title: pkg("administrare-site-ai").name,
    deliverables: pkg("administrare-site-ai").includes,
    href: "/contact?pachet=administrare-site-ai",
    detailsHref: "/administrare-ai",
    detailsLabel: "Vezi detalii →",
  },
  {
    // Asistentul pentru magazine (Alin, 26 dec 2026). Doar pe pagina română: produsul răspunde în română.
    id: "04",
    tag: "ASISTENT PE SITE",
    price: pkg("asistent-magazin").price,
    title: pkg("asistent-magazin").name,
    deliverables: [
      pkg("asistent-magazin").tagline,
      "Pentru magazine făcute cu WooCommerce, în limba română",
      ...pkg("asistent-magazin").includes,
      `Instalarea se plătește o singură dată: ${ASISTENT_INSTALARE}`,
    ],
    href: pkg("asistent-magazin").href,
    detailsHref: "/asistent-magazin",
    detailsLabel: "Vezi detalii →",
  },
  {
    // Card separat, cu un singur buton (regula „doar date” a cardurilor): verificarea nu e pachet în registru.
    id: "05",
    tag: "VERIFICARE GRATUITĂ",
    price: "Gratuit",
    title: "Verificarea gratuită a site-ului",
    deliverables: [
      "Citim până la 25 de pagini din site-ul tău",
      "Îți scriem pe e-mail, pe înțeles, ce e de reparat, cu exemple pe care le poți deschide",
      "Ce verificăm: linkuri care duc la pagini șterse, butonul de telefon, cum apare fiecare pagină în Google",
      "Primești verificarea în cel mult 2 zile lucrătoare",
      "Nu te obligă la nimic: lista o poate repara și cine ți-a făcut site-ul",
    ],
    href: "/contact?pachet=verificare-site",
    cta: "Cere verificarea →",
  },
  {
    id: "06",
    tag: "REȚELE SOCIALE",
    price: `de la ${pkg("social-growth").price}`,
    title: "Clipuri zilnice pentru rețelele sociale",
    deliverables: [
      "30 până la 90 de clipuri scurte pe lună",
      "TikTok, Instagram Reels, YouTube Shorts, Facebook",
      "Postări cu imagini și carusele de produs pentru fiecare rețea",
      "Voce făcută cu AI, care sună natural, și montaj",
      "Fiecare clip trimite omul spre magazin sau spre pagina de contact",
      "Tu nu filmezi nimic",
    ],
    href: "/contact?pachet=social-growth",
  },
  {
    id: "07",
    tag: "CĂUTAREA CU AI",
    // Serviciul GEO nu e pachet în registru: prețul lui se scrie aici.
    price: "de la €588 / lună",
    title: "Găsit de asistenții AI",
    deliverables: [
      "Firma, produsele și prețurile scrise astfel încât asistenții AI să le citească corect",
      "O listă de prețuri clară și publică pentru pachetele tale",
      "Pagini care răspund la întrebările puse de cumpărători în ChatGPT și Perplexity",
      "Marca ta descrisă la fel peste tot pe internet",
      "Urmărim cum te pomenesc asistenții AI",
    ],
    href: "/contact?pachet=geo-search",
  },
  {
    id: "08",
    tag: "FIRME MARI",
    price: pkg("infrastructura-enterprise").price,
    title: "Proiecte mari și sisteme pentru firme",
    deliverables: [
      "Servere dedicate, care cresc odată cu firma",
      "Portaluri sigure pentru comenzi și contracte între firme",
      "Analiza muncii din firmă și asistenți AI pentru echipa ta",
      "Întreținere permanentă, cu timp de răspuns garantat prin contract",
    ],
    href: "/contact?pachet=infrastructura-enterprise",
  },
  {
    // Proiect separat, scos din abonamentul de administrare cu AI (Alin, 24 dec 2026).
    id: "09",
    tag: "PROIECT SEPARAT",
    price: INTEGRARE.price,
    title: INTEGRARE.name,
    deliverables: [INTEGRARE.description],
    href: `/contact?pachet=${INTEGRARE_ID}`,
    cta: "Cere acest proiect →",
  },
];

export default function ServiciiPage() {
  return (
    <div className="bg-[#070809] text-neutral-100 min-h-screen font-sans selection:bg-neutral-700 selection:text-white antialiased">
      
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* Hero */}
      <section className="relative z-10 pt-32 pb-20 md:pt-40 md:pb-28 border-b border-white/10">
        <div className="relative mx-auto max-w-5xl px-[min(1.5rem,6.2vw)] text-center">
          <Reveal delay={80}>
            {/* Mărimea de bază are un plafon în vw: la 390 px e aceeași (48 px), la zoom de text 200 % cuvântul încape pe ecran. */}
            <h1 className="text-[length:min(3rem,12.5vw)] md:text-7xl font-medium tracking-tight text-white leading-tight">
              <Linie>Servicii.</Linie><br />
              <span className="text-neutral-400 font-light"><Linie>Prețuri clare.</Linie></span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 text-[13px] font-mono text-neutral-400">{VAT_NOTE}</p>
          </Reveal>
        </div>
      </section>

      {/* Lista de Servicii Detaliate */}
      <section className="relative z-10 py-24 px-[min(1.5rem,6.2vw)] lg:px-10 max-w-7xl mx-auto border-b border-white/10">
        <div className="space-y-12">
          {mainServices.map((srv, idx) => (
            <Reveal key={srv.id} delay={idx * 80}>
              <div className={`rounded-3xl border p-[min(2rem,8.2vw)] md:p-12 lg:p-14 break-words transition-all duration-300 ${
                srv.featured
                  ? "bg-gradient-to-b from-neutral-900/60 to-neutral-950/80 border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.05)]"
                  : "bg-neutral-900/30 border-white/10"
              }`}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                  <div className="lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[13px] text-neutral-500 mb-4">
                      <span>/ {srv.id}</span>
                      <span>•</span>
                      <span className="text-neutral-300 uppercase tracking-wider">{srv.tag}</span>
                      <span className="ml-auto inline-block whitespace-nowrap rounded-full bg-white/10 px-3 py-0.5 text-[13px] text-white font-bold border border-white/20">
                        {srv.price}
                      </span>
                    </div>
                    {/* Plafon în vw pe mărimea de bază: neschimbat la 390 px, încape pe ecran la zoom de text 200 %. */}
                    <h2 className="text-[length:min(1.875rem,9vw)] md:text-4xl font-medium text-white mb-6">
                      <Linie>{srv.title}</Linie>
                    </h2>
                    {/* Un singur rând în română; într-o limbă cu text mai lung butonul are voie pe două rânduri echilibrate. */}
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={srv.href}
                        data-umami-event="contact-click"
                        data-umami-event-loc="servicii-card"
                        className="inline-flex items-center justify-center rounded-full bg-white px-5 lg:px-3 xl:px-5 py-3 text-center text-[13px] leading-snug text-balance font-mono uppercase tracking-normal text-black hover:bg-neutral-200 transition-all font-bold"
                      >
                        {srv.cta ?? "Cere acest serviciu →"}
                      </Link>
                      {srv.detailsHref && srv.detailsLabel && (
                        <Link
                          href={srv.detailsHref}
                          className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 lg:px-3 xl:px-5 py-3 text-center text-[13px] leading-snug text-balance font-mono uppercase tracking-normal text-neutral-200 hover:bg-white/10 transition-all"
                        >
                          {srv.detailsLabel}
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-6">

                    <div>
                      <div className="text-[13px] font-mono uppercase tracking-widest text-neutral-500 mb-4">
                        Ce primești:
                      </div>
                      <div className="grid grid-cols-1 gap-3">
                        {srv.deliverables.map((item) => (
                          <div key={item} className="flex items-center gap-3 text-[13px] font-mono text-neutral-300">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                            <span className="min-w-0">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Banner CTA */}
      <section className="relative z-10 py-24 px-[min(1.5rem,6.2vw)] text-center max-w-4xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight mb-6">
            <Linie>Hai să vorbim.</Linie>
          </h2>
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-10 max-w-2xl mx-auto">
            <span>Prima evaluare e gratuită.</span> <span>Răspuns în cel mult 24 de ore lucrătoare.</span>
          </p>
          {/* Pe telefon spațierea literelor și umplutura cedează, ca eticheta să rămână pe un rând și în limbile lungi. */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              data-umami-event="contact-click"
              data-umami-event-loc="final"
              className="inline-flex items-center justify-center rounded-full bg-white px-5 sm:px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-normal sm:tracking-wider lg:tracking-widest text-black hover:bg-neutral-200 transition-all font-bold"
            >
              Contactează Reverb Digital →
            </Link>
            <Link
              href="/pachete"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 sm:px-8 py-3.5 text-[13px] leading-snug text-balance font-mono uppercase tracking-normal sm:tracking-wider lg:tracking-widest text-neutral-300 hover:bg-white/5 transition-all"
            >
              Vezi Toate Pachetele
            </Link>
          </div>
        </Reveal>
      </section>

    </div>
  );
}
