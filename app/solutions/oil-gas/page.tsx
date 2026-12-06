import type { Metadata } from "next";
import { eSheams, solutions } from "@/content/solutions";
import { Container, PageHero, SectionHeader, SolutionRows, CtaBand } from "@/components/Blocks";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/Tilt";

const s = solutions.find((x) => x.slug === "oil-gas")!;

export const metadata: Metadata = {
  title: "eSHEAMS Action Tracking for Oil & Gas",
  description: s.summary,
  alternates: { canonical: "/solutions/oil-gas/" },
};

export default function OilGasPage() {
  return (
    <>
      <PageHero
        eyebrow={`${s.index} · ${s.industry} · ${s.product}`}
        lines={["Every safety action,", "tracked to close-out."]}
        intro="eSHEAMS is a workflow-based system for closing out Safety, Health and Environment risk action items — with email notifications to the people responsible and a full trail behind every decision."
        scene="actions"
      >
        <Reveal delay={0.5}>
          <p className="eyebrow mt-12 text-fog-muted">Action items from</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {eSheams.sources.map((src) => (
              <li key={src} className="rounded-full border border-night-line px-4 py-2 text-sm text-fog">
                {src}
              </li>
            ))}
          </ul>
        </Reveal>
      </PageHero>

      <section aria-labelledby="how-title" className="py-24 sm:py-32">
        <Container>
          <SectionHeader id="how-title" eyebrow="How it works" title="From spreadsheet to signed-off in four steps." />
          <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {eSheams.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.1} tilt>
                <TiltCard className="rounded-2xl border border-line bg-paper p-6 shadow-[0_18px_40px_-28px_rgba(10,26,42,0.45)]">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink font-mono text-sm text-mint">{i + 1}</span>
                  <h3 className="mt-8 text-2xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
                </TiltCard>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="features-title" className="bg-paper-2 py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-accent">Features</p>
              <h2 id="features-title" className="display-md mt-6">
                Built for multi-country, multi-project operations.
              </h2>
            </Reveal>
            <ul className="mt-10 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {eSheams.features.map((f) => (
                <li key={f} className="flex gap-3 border-b border-line py-4">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <Reveal className="on-night rounded-2xl bg-night p-8 text-fog sm:p-10">
              <h2 className="eyebrow text-mint">Benefits</h2>
              <ul className="mt-6 space-y-4">
                {eSheams.benefits.map((b) => (
                  <li key={b} className="flex items-baseline gap-3 text-lg">
                    <span aria-hidden className="text-mint">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section aria-labelledby="more-title" className="pt-24 sm:pt-32">
        <Container>
          <h2 id="more-title" className="eyebrow text-accent">
            Other solutions
          </h2>
          <div className="mt-8">
            <SolutionRows exclude="oil-gas" />
          </div>
        </Container>
      </section>

      <CtaBand title="Ask for an eSHEAMS walkthrough." />
    </>
  );
}
