import type { Metadata } from "next";
import { partners, customerCountRounded as customerCount, countryCount } from "@/content/customers";
import { Container, PageHero, SectionHeader, CtaBand } from "@/components/Blocks";
import { ClientLedger } from "@/components/ClientLedger";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Customers & Partners",
  description: `${customerCount}+ banks and end users in ${countryCount} countries, and ${partners.length} technology partners, work with InfoMindz.`,
  alternates: { canonical: "/customers/" },
};

export default function CustomersPage() {
  return (
    <>
      <PageHero
        eyebrow="Customers & partners"
        lines={[`${customerCount}+ institutions.`, `${countryCount} countries.`]}
        intro="Banks and end users across Malaysia, India, the Philippines, Indonesia and Thailand rely on InfoMindz — alongside the ATM, payments and RFID companies we partner with."
      />

      <section aria-labelledby="banks-title" className="py-24 sm:py-32">
        <Container>
          <SectionHeader id="banks-title" eyebrow="Banks & end users" title="By country." />
          <div className="mt-14">
            <ClientLedger />
          </div>
        </Container>
      </section>

      <section aria-labelledby="partners-title" className="bg-paper-2 py-24 sm:py-32">
        <Container>
          <SectionHeader id="partners-title" eyebrow="Partners" title="Some of our partners." />
          <ul className="mt-14 grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
            {partners.map((p, i) => (
              <Reveal as="li" key={p} delay={(i % 4) * 0.04} className="border-b border-line py-5 text-lg font-medium tracking-tight">
                {p}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand title="Join them." />
    </>
  );
}
