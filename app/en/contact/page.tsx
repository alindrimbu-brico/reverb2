import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "./ContactForm";
import PageBackdrop from "@/components/PageBackdrop";
import { visiblePackages } from "@/lib/packages";
import { packagesEn, enPrice, VAT_NOTE_EN } from "@/lib/packagesEn";
import { company } from "@/lib/company";
import { Linie } from "@/components/RunningLine";

export const metadata: Metadata = {
  alternates: { canonical: "/en/contact", languages: { ro: "/contact", en: "/en/contact", "x-default": "/contact" } },
  title: "Contact",
  description:
    "Contact Reverb Digital: phone, WhatsApp, e-mail and a form. An answer within 24 working hours.",
};

// One "direct contact" row (board geist_contact.png): the mono label on the left, the value on the right.
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/10 py-4">
      <dt className="font-mono text-[13px] text-neutral-500">{label}</dt>
      <dd className="ml-auto min-w-0 text-right text-[17px] text-white [overflow-wrap:anywhere]">{children}</dd>
    </div>
  );
}

export default function ContactPageEN() {
  return (
    <div className="text-white">
      <PageBackdrop />

      {/* Two columns (step 3, board geist_contact.png): title and direct contact on the left, the form on a solid panel on the right.
          Below 1024 px the left column dissolves (display: contents) so the order is direct contact, form, prices. */}
      <section className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 md:pt-40 lg:px-10 lg:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 items-start">
          <div className="contents lg:block lg:space-y-12">
            <Reveal className="order-1 lg:order-none">
              <h1 className="text-[clamp(32px,3.4vw,48px)] font-normal tracking-[-0.02em] text-white leading-[1.1]">
                <Linie>Let's talk.</Linie>
              </h1>
              <p className="mt-5 max-w-[64ch] text-[17px] leading-relaxed text-neutral-300">
                An answer within 24 working hours.
              </p>

              <dl className="mt-8 border-t border-white/10">
                <Row label="E-mail">
                  <a href={`mailto:${company.email}`} className="hover:underline">{company.email}</a>
                </Row>
                <Row label="Phone">
                  <span>{company.contactName}</span>
                  <span className="text-neutral-500"> · </span>
                  <a href={company.tel} className="whitespace-nowrap hover:underline">{company.phoneIntl}</a>
                </Row>
                <Row label="WhatsApp">
                  <a
                    href={company.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event="whatsapp-click"
                    data-umami-event-loc="contact"
                    className="inline-flex items-center gap-2 hover:underline"
                  >
                    <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                    <span>Message on WhatsApp ↗</span>
                  </a>
                </Row>
                <Row label="Company">
                  <span>{`${company.legalName} · CUI ${company.cui}`}</span>
                </Row>
              </dl>
            </Reveal>

            <Reveal delay={100} className="order-3 lg:order-none">
              <div className="rounded-3xl border border-white/10 bg-neutral-900/40 p-8 text-white">
                <div className="font-mono text-[13px] uppercase tracking-[0.3em] text-neutral-400">Prices</div>
                <div className="mt-5 space-y-4">
                  {visiblePackages.map((p) => (
                    <div key={p.id} className="flex items-start justify-between gap-4 text-sm">
                      <span className="min-w-0 text-neutral-300">{packagesEn[p.id].shortName}</span>
                      <span className="shrink-0 whitespace-nowrap font-medium text-neutral-300">{enPrice(p.id)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 text-[13px] text-neutral-500">{VAT_NOTE_EN}</div>
              </div>
            </Reveal>
          </div>

          {/* The form (on phones and tablets: second, before the prices). #formular is the target of the tier buttons and of the
              price-table rows; the scroll margin leaves room for the fixed top bar. */}
          <Reveal delay={120} className="order-2 lg:order-none">
            <div id="formular" className="fond-plin" style={{ scrollMarginTop: 112 }}>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
