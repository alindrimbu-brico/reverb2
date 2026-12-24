import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "./ContactForm";
import { visiblePackages, VAT_NOTE } from "@/lib/packages";
import { company } from "@/lib/company";
import { Linie } from "@/components/RunningLine";

export const metadata: Metadata = {
  alternates: { canonical: "/contact", languages: { ro: "/contact", en: "/en/contact", "x-default": "/contact" } },
  title: "Contact — Reverb Digital",
  description:
    "Contact Reverb Digital: telefon, WhatsApp, e-mail și formular. Răspuns în cel mult 24 de ore lucrătoare.",
};

// Un rând din „contact direct” (planșa geist_contact.png): eticheta mono în stânga, valoarea în dreapta.
function Rand({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/10 py-4">
      <dt className="font-mono text-[13px] text-neutral-500">{label}</dt>
      <dd className="ml-auto min-w-0 text-right text-[17px] text-white [overflow-wrap:anywhere]">{children}</dd>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-[#070809] text-neutral-100 min-h-screen font-sans selection:bg-neutral-700 selection:text-white antialiased">

      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* Două coloane (treapta 3, planșa geist_contact.png): stânga titlul și contactul direct, dreapta formularul pe fond plin.
          Sub 1024 px coloana stângă se desface (display: contents), ca ordinea să fie contact direct, formular, prețuri. */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-20 md:pt-40 lg:px-10 lg:pb-28 border-b border-white/10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 items-start">

          <div className="contents lg:block lg:space-y-12">
            <Reveal className="order-1 lg:order-none">
              <h1 className="text-[clamp(32px,3.4vw,48px)] font-normal tracking-[-0.02em] text-white leading-[1.1]">
                <Linie>Hai să vorbim.</Linie>
              </h1>
              <p className="mt-5 max-w-[64ch] text-[17px] leading-relaxed text-neutral-300">
                Răspuns în cel mult 24 de ore lucrătoare.
              </p>

              <dl className="mt-8 border-t border-white/10">
                <Rand label="E-mail">
                  <a href={`mailto:${company.email}`} data-no-translate className="hover:underline">{company.email}</a>
                </Rand>
                <Rand label="Telefon">
                  <span data-no-translate>{company.contactName}</span>
                  <span className="text-neutral-500"> · </span>
                  <a href={company.tel} data-no-translate className="whitespace-nowrap hover:underline">{company.phoneDisplay}</a>
                </Rand>
                <Rand label="WhatsApp">
                  <a
                    href={company.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event="whatsapp-click"
                    data-umami-event-loc="contact"
                    className="inline-flex items-center gap-2 hover:underline"
                  >
                    <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                    <span>Mesaj rapid WhatsApp ↗</span>
                  </a>
                </Rand>
                <Rand label="Firma">
                  <span data-no-translate>{`${company.legalName} · CUI ${company.cui}`}</span>
                </Rand>
              </dl>
            </Reveal>

            <Reveal delay={100} className="order-3 lg:order-none">
              <div className="rounded-3xl border border-white/10 bg-neutral-900/40 p-8">
                <div className="text-[13px] font-mono uppercase tracking-[0.25em] text-neutral-500 mb-4">Prețuri</div>
                <div className="space-y-3.5 text-[13px] font-mono">
                  {visiblePackages.map((p, i) => (
                    <div
                      key={p.id}
                      className={`flex items-start justify-between gap-4 ${i < visiblePackages.length - 1 ? "border-b border-white/5 pb-2.5" : ""}`}
                    >
                      <span className="min-w-0 text-neutral-300">{p.shortName}</span>
                      <span className="shrink-0 whitespace-nowrap text-white font-bold">{p.price}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 text-[13px] font-mono text-neutral-500">{VAT_NOTE}</div>
              </div>
            </Reveal>
          </div>

          {/* Formularul (pe telefon și tabletă: al doilea, înaintea prețurilor). #formular = ținta butoanelor „Cere această treaptă →”
              și a rândurilor din tabelul de prețuri; scroll-margin lasă loc barei fixe de sus. */}
          <div className="order-2 lg:order-none">
            <Reveal delay={150}>
              <div id="formular" className="fond-plin" style={{ scrollMarginTop: 112 }}>
                <ContactForm />
              </div>
            </Reveal>
          </div>

        </div>
      </section>

    </div>
  );
}
