import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { Container, PageHero, Arrow } from "@/components/Blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/Tilt";

export const metadata: Metadata = {
  title: "Contact & Sales Enquiry",
  description: `Talk to InfoMindz sales: ${site.contact.email}, ${site.contact.phone}. Cyberjaya, Selangor, Malaysia.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        lines={["Tell us about", "your operation."]}
        intro="Send a sales enquiry and the right person on our team will get back to you. Prefer to talk? Call or email us directly."
      />

      <section aria-labelledby="enquiry-title" className="py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="enquiry-title" className="display-md">
              Sales enquiry
            </h2>
            <div className="mt-10">
              <EnquiryForm />
            </div>
          </div>

          <aside aria-label="Contact details" className="space-y-10 lg:col-span-4 lg:col-start-9">
            <Reveal>
              <h2 className="eyebrow text-accent">Sales</h2>
              <a href={`mailto:${site.contact.email}`} className="mt-3 block text-2xl font-semibold tracking-tight break-words underline-offset-4 hover:underline">
                {site.contact.email}
              </a>
              <a href={site.contact.phoneHref} className="mt-1 block text-2xl font-semibold tracking-tight underline-offset-4 hover:underline">
                {site.contact.phone}
              </a>
              <p className="mt-2 text-muted">Fax {site.contact.fax}</p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="eyebrow text-accent">Office</h2>
              <address className="mt-3 text-lg leading-relaxed not-italic">
                <span className="block font-medium">{site.legalName}</span>
                {site.contact.address.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              <a href={site.contact.mapUrl} className="group mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-accent">
                Open in Google Maps
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>

            <Reveal delay={0.16} tilt>
              <TiltCard className="on-night rounded-2xl bg-night p-7 text-fog">
                <h2 className="eyebrow text-mint">Explore our solutions</h2>
                <ul className="mt-4 divide-y divide-night-line">
                  {solutions.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/solutions/${s.slug}/`} className="group flex min-h-14 items-center justify-between gap-4 py-3">
                        <span>
                          <span className="block font-medium">{s.industry}</span>
                          <span className="block text-sm text-fog-muted">{s.product}</span>
                        </span>
                        <Arrow className="shrink-0 text-mint transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          </aside>
        </Container>
      </section>
    </>
  );
}
