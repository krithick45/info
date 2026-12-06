import type { Metadata } from "next";
import { site, yearsInBusiness } from "@/content/site";
import { Container, PageHero, SectionHeader, CtaBand } from "@/components/Blocks";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/Tilt";

export const metadata: Metadata = {
  title: "About",
  description: `InfoMindz has built software for the banking sector since ${site.foundedYear}, and today serves logistics and oil & gas as well.`,
  alternates: { canonical: "/about/" },
};

const timeline = [
  { label: String(site.foundedYear), title: "Founded for banking", body: "InfoMindz begins building software for the banking sector." },
  { label: "Then", title: "Into logistics and oil & gas", body: "The same engineering team takes its approach to fleet operators and energy projects." },
  { label: "Today", title: `${yearsInBusiness} years on`, body: `A pioneer in software solutions across ${site.region}, with customers in five countries.` },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About InfoMindz"
        lines={["Innovative solutions.", "Responsive support.", "Real commitment."]}
        intro={`InfoMindz started in ${site.foundedYear} to build software for banks. We use current development tools, put our clients’ needs first, and have grown into logistics and oil & gas without losing either habit.`}
      />

      <section aria-labelledby="story-title" className="py-24 sm:py-32">
        <Container>
          <SectionHeader id="story-title" eyebrow="Our story" title="Two decades of niche software." />
          <ol className="mt-16 border-t border-line">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.08} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-6">
                <span className="font-mono text-sm text-accent md:col-span-3">{t.label}</span>
                <h3 className="text-2xl font-semibold tracking-tight md:col-span-4">{t.title}</h3>
                <p className="text-lg text-muted md:col-span-5">{t.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="values-title" className="px-2 sm:px-3">
        <div className="on-night rounded-[1.75rem] bg-night py-24 text-fog sm:py-28">
          <Container>
            <Reveal>
              <h2 id="values-title" className="eyebrow text-mint">
                Our values
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-y-2 sm:grid-cols-2">
              {site.values.map((v, i) => (
                <Reveal as="li" key={v} delay={i * 0.08} className="display-lg flex items-baseline gap-5">
                  <span className="font-mono text-base font-normal tracking-normal text-mint">0{i + 1}</span>
                  {v}
                </Reveal>
              ))}
            </ul>
          </Container>
        </div>
      </section>

      <section aria-labelledby="drivers-title" className="py-24 sm:py-32">
        <Container>
          <SectionHeader id="drivers-title" eyebrow="Why it works" title="What our success is built on." />
          <ul className="mt-16 grid gap-4 md:grid-cols-2">
            {site.successDrivers.map((d, i) => (
              <Reveal as="li" key={d.title} delay={(i % 2) * 0.08} tilt>
                <TiltCard className="rounded-2xl border border-line bg-paper p-7 shadow-[0_18px_40px_-28px_rgba(10,26,42,0.45)] sm:p-10">
                  <h3 className="text-2xl font-semibold tracking-tight">{d.title}</h3>
                  <p className="mt-3 text-lg text-muted">{d.body}</p>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
