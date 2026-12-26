/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageBackdrop from "@/components/PageBackdrop";
import PriceBig from "@/components/PriceBig";
import WorkShots from "@/components/WorkShots";
import { Linie } from "@/components/RunningLine";
import { liveProjectsRo } from "@/lib/liveProjects";
import { ASISTENT_INSTALARE, pkg, priceLei, VAT_LABEL } from "@/lib/packages";

// PREVIZUALIZARE (26 dec 2026): pagina e în NOINDEX, fără legături din meniu, până aprobă Alin prețul și publicarea.
// PROPUNERI de aprobat odată cu prețul (cerute de 3 din 3 cititori fără context): proba gratuită, 3 zile lucrătoare, fără perioadă minimă.
// Fiecare afirmație are dovada ei; ce nu a trecut proba nu se scrie aici (Messenger, Instagram, WhatsApp, voce):
//   răspuns din produsele magazinului, preț, transport → întrebare reală pe un magazin de probă, 26 dec 2026 (captura de sus)
//   starea comenzii după număr + e-mail / telefon, plafonul, formularul, notificarea → reverb/asistent-client/proba/probe/client.php
//   coleg în conversație, poze, protecția pozelor → proba/probe/live.php, poze.php și proba/ca_un_client.py
//   „rulează la” → modulele active pe Bricolando.ro și RaftPlin.ro
const pachet = pkg("asistent-magazin");
const cere = "/contact?pachet=asistent-magazin#formular";

export const metadata: Metadata = {
  alternates: { canonical: "/asistent-magazin" },
  title: "Asistent AI pentru magazinul online",
  description: `Un asistent pe site răspunde din produsele tale, spune starea comenzii și cheamă un om când e nevoie. Pentru magazine WooCommerce, ${pachet.price} ${VAT_LABEL}.`,
  robots: { index: false, follow: true },
};

const face = [
  { title: "Găsește produsul", text: "Clientul scrie ce caută. Asistentul îi arată produsul, prețul și linkul, din magazinul tău." },
  { title: "Spune starea comenzii", text: "Clientul scrie numărul comenzii și e-mailul sau telefonul. Vede pe loc dacă e în pregătire sau trimisă." },
  { title: "Răspunde despre livrare și retur", text: "Folosește regulile magazinului tău, scrise împreună cu tine la început." },
  { title: "Cheamă un om", text: "În programul tău, clientul poate vorbi cu un coleg, în aceeași fereastră. Poate trimite și poze." },
  { title: "Ia mesajul când nu e nimeni", text: "În afara programului, clientul lasă un mesaj. Îl primești pe e-mail, cu tot ce a discutat." },
  { title: "Spune că e AI", text: "Din primul mesaj. Dacă nu știe, trimite clientul la tine." },
];

const pasi = [
  { num: "01", title: "Ne spui regulile", text: "Program, livrare, plată, retur și cele mai dese întrebări ale clienților." },
  { num: "02", title: "Îl instalăm și îl probăm", text: "Cu numele, culoarea și produsele tale, în 3 zile lucrătoare. Îl încerci gratuit, întâi doar tu." },
  { num: "03", title: "Îl pornești", text: "Când ești mulțumit, plătești instalarea și îl văd și clienții. Dacă nu îl vrei, îl scoatem." },
];

const intrebari = [
  {
    q: "Pe ce magazine merge?",
    a: "Pe magazine făcute cu WooCommerce. Dacă ai altă platformă, scrie-ne și îți spunem dacă se poate.",
  },
  {
    q: "Ce se întâmplă după 200 de conversații?",
    a: "Primești un e-mail la 160 și încă unul la 200. Apoi asistentul nu mai începe conversații noi până la 1 ale lunii. Clienții pot lăsa mesaje și pot vorbi cu un coleg mai departe. Nu apare niciun cost de la sine. Dacă îți trebuie mai multe, de exemplu de Black Friday, ne scrii înainte și îți spunem prețul.",
  },
  {
    q: "Cum renunț?",
    a: "Ne scrii și nu mai plătești din luna următoare. Nu există perioadă minimă.",
  },
  {
    q: "Cine răspunde când clientul cere un om?",
    a: "Tu sau colegii tăi. Primești o notificare pe telefon și răspunzi din browser. Pe iPhone pui întâi pagina pe ecranul principal.",
  },
  {
    q: "Poate greși?",
    a: "Da, ca orice asistent AI. De aceea scrie asta în fereastră și ia prețurile din magazin, nu din memorie. Tu poți citi conversațiile.",
  },
  {
    q: "Ce se întâmplă cu datele clienților?",
    a: "Conversațiile stau în magazinul tău și se șterg singure după cel mult 90 de zile. Pentru răspuns, întrebarea trece prin serviciul de AI. Îți dăm textul pentru politica de confidențialitate.",
  },
];

const magazine = liveProjectsRo.filter((p) => p.name === "Bricolando.ro" || p.name === "RaftPlin.ro");

const Buton = ({ loc }: { loc: string }) => (
  <Link
    href={cere}
    data-umami-event="contact-click"
    data-umami-event-loc={`asistent-magazin-${loc}`}
    className="group inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition hover:shadow-xl"
  >
    Cere o probă
    <span aria-hidden="true" className="ml-2 transition group-hover:translate-x-1">→</span>
  </Link>
);

export default function AsistentMagazinPage() {
  return (
    <div className="text-white">
      <PageBackdrop />

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-[min(1.5rem,6.2vw)] pt-32 pb-20 lg:grid-cols-[1.2fr_0.8fr] lg:px-10 lg:pt-36 lg:pb-24">
          <div>
            <Reveal>
              <h1 className="text-[length:min(3rem,12.5vw)] font-medium leading-[0.98] tracking-[-0.04em] md:text-6xl lg:text-[72px]">
                <Linie>Clienții întreabă.</Linie>
                <br />
                <span className="text-neutral-400">
                  <Linie>Magazinul răspunde.</Linie>
                </span>
              </h1>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-300 md:text-xl">
                Un asistent pe site răspunde din produsele tale, spune starea comenzii și cheamă un om când e nevoie. Pentru magazine WooCommerce.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Buton loc="sus" />
                <a
                  href="#pret"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-neutral-900/40 px-7 py-4 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Vezi prețul
                </a>
              </div>
              <p className="mt-5 text-[15px] text-neutral-300">Proba e gratuită. Plătești doar dacă îl păstrezi.</p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <figure className="mx-auto w-full max-w-[372px]">
              <img
                src="/asistent-magazin/client.webp"
                alt="Clientul întreabă ce săpun e bun pentru piele uscată și cât costă transportul. Asistentul răspunde cu produsul, prețul și costul livrării."
                width={748}
                height={1532}
                fetchPriority="high"
                className="block w-full rounded-2xl border border-white/15"
              />
              <figcaption className="mt-3 text-center text-[13px] text-neutral-400">Răspuns real, pe un magazin de probă.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-[min(1.5rem,6.2vw)] py-20 lg:px-10 lg:py-28">
          <Reveal>
            <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-5xl">
              <Linie>Ce face.</Linie>
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {face.map((x, i) => (
              <Reveal key={x.title} delay={(i % 3) * 70}>
                <div className="border-t border-white/15 pt-5">
                  <h3 className="text-xl font-medium">{x.title}</h3>
                  <p className="mt-3 text-[17px] leading-7 text-neutral-300">{x.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-[min(1.5rem,6.2vw)] py-20 lg:px-10 lg:py-28">
          <Reveal>
            <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-5xl">
              <Linie>Când e nevoie, intri tu.</Linie>
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-7 text-neutral-300">
              Vezi conversația, răspunzi, apoi o dai înapoi asistentului. Merge de pe laptop și de pe telefon.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <figure className="mt-10">
              <picture>
                <source media="(max-width: 700px)" srcSet="/asistent-magazin/coleg-telefon.webp" width={780} height={1400} />
                <img
                  src="/asistent-magazin/coleg.webp"
                  alt="Pagina din care un coleg răspunde clientului: lista conversațiilor și mesajele."
                  width={2200}
                  height={1240}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-2xl border border-white/15"
                />
              </picture>
              <figcaption className="mt-3 text-[13px] text-neutral-400">Conversație de exemplu.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-[min(1.5rem,6.2vw)] py-20 lg:px-10 lg:py-28">
          <Reveal>
            <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-5xl">
              <Linie>Îl folosim în magazinele noastre.</Linie>
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-7 text-neutral-300">
              Deschide unul dintre ele și pune-i o întrebare. Semnul asistentului e jos, pe orice pagină.
            </p>
          </Reveal>
          <div className="mt-8">
            <WorkShots items={magazine} />
          </div>
        </div>
      </section>

      <section id="pret" className="scroll-mt-20 border-b border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-[min(1.5rem,6.2vw)] py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
          <Reveal>
            <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-5xl">
              <Linie>Cât costă.</Linie>
            </h2>
            <ol className="mt-10 space-y-8">
              {pasi.map((x) => (
                <li key={x.num} className="flex gap-5">
                  <span className="pt-1 font-mono text-[13px] text-neutral-400">{x.num}</span>
                  <div>
                    <h3 className="text-xl font-medium">{x.title}</h3>
                    <p className="mt-2 text-[17px] leading-7 text-neutral-300">{x.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={80}>
            <div className="fond-plin rounded-3xl border border-white/15 p-[min(2rem,8.2vw)] break-words">
              <h3 className="text-xl font-medium">{pachet.name}</h3>
              <div className="mt-5 text-4xl font-medium md:text-5xl">
                <PriceBig price={pachet.price} vat={VAT_LABEL} />
              </div>
              <div className="mt-2 font-mono text-[13px] text-neutral-400">{priceLei(pachet.price)}</div>
              <p className="mt-5 border-t border-white/10 pt-5 text-[17px] text-neutral-200">
                {`Instalarea, o singură dată: ${ASISTENT_INSTALARE} ${VAT_LABEL}`}
                <span className="mt-1 block font-mono text-[13px] text-neutral-400">{priceLei(ASISTENT_INSTALARE)}</span>
              </p>
              <ul className="mt-6 space-y-3 text-[17px] leading-7 text-neutral-300">
                {pachet.includes.map((x) => (
                  <li key={x} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                    <span className="min-w-0">{x}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Buton loc="pret" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-4xl px-[min(1.5rem,6.2vw)] py-20 lg:px-10 lg:py-28">
          <Reveal>
            <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-5xl">
              <Linie>Întrebări.</Linie>
            </h2>
          </Reveal>
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {intrebari.map((x) => (
              <details key={x.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {x.q}
                  <span aria-hidden="true" className="text-neutral-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl text-[17px] leading-7 text-neutral-300">{x.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-12">
            <p className="mb-6 text-[17px] leading-7 text-neutral-300">
              În mesaj, scrie-ne adresa magazinului, câte comenzi ai pe lună și cine le răspunde azi clienților.
            </p>
            <Buton loc="capat" />
          </div>
        </div>
      </section>
    </div>
  );
}
