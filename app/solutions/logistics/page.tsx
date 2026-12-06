import type { Metadata } from "next";
import { tTracker, solutions } from "@/content/solutions";
import { Container, PageHero, SectionHeader, SolutionRows, CtaBand } from "@/components/Blocks";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/Tilt";

const s = solutions.find((x) => x.slug === "logistics")!;

export const metadata: Metadata = {
  title: "TTracker RFID Tyre & Inventory Management",
  description: s.summary,
  alternates: { canonical: "/solutions/logistics/" },
};

export default function LogisticsPage() {
  return (
    <>
      <PageHero
        eyebrow={`${s.index} · ${s.industry} · ${s.product}`}
        lines={["Every tyre,", "from entry to disposal."]}
        intro="TTracker is a web-based, RFID-powered tyre and inventory management system. It cuts the time it takes to find and count stock, and makes inventory control accurate and visible."
        scene="tyre"
      >
        <Reveal delay={0.5}>
          <p className="mt-12 max-w-[40ch] border-l-2 border-mint pl-5 text-xl text-fog">{tTracker.costPoint}</p>
        </Reveal>
      </PageHero>

      <section aria-labelledby="life-title" className="py-24 sm:py-32">
        <Container>
          <SectionHeader
            id="life-title"
            eyebrow="Tyre lifecycle"
            title="One record per tyre, for its whole life."
            intro="RFID tags follow each tyre through stock control, service and maintenance — so the data behind every decision is already there."
          />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <span aria-hidden className="absolute top-[0.6rem] right-0 left-0 hidden h-px bg-line md:block" />
            {tTracker.lifecycle.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.1} className="relative">
                <span aria-hidden className="relative z-10 block h-5 w-5 rounded-full border-4 border-paper bg-accent" />
                <span className="mt-6 block font-mono text-sm text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="data-title" className="px-2 sm:px-3">
        <div className="on-night rounded-[1.75rem] bg-night py-24 text-fog sm:py-28">
          <Container className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-mint">Measured data</p>
              <h2 id="data-title" className="display-md mt-6">
                Turn readings into cost decisions.
              </h2>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-fog-muted">
                TTracker captures what each tyre is telling you and uses it to assess:
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {tTracker.outcomes.map((o) => (
                  <li key={o} className="rounded-full bg-mint px-4 py-2 text-sm font-medium text-night">
                    {o}
                  </li>
                ))}
              </ul>
            </Reveal>
            <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
              {tTracker.measures.map((m, i) => (
                <Reveal as="li" key={m.label} delay={i * 0.1} tilt>
                  <TiltCard className="flex flex-col justify-between rounded-2xl border border-night-line bg-night-2 p-6 sm:min-h-56">
                    <h3 className="text-2xl font-semibold tracking-tight">{m.label}</h3>
                    <p className="mt-8 text-fog-muted">{m.body}</p>
                  </TiltCard>
                </Reveal>
              ))}
            </ul>
          </Container>
        </div>
      </section>

      <section aria-labelledby="more-title" className="pt-24 sm:pt-32">
        <Container>
          <h2 id="more-title" className="eyebrow text-accent">
            Other solutions
          </h2>
          <div className="mt-8">
            <SolutionRows exclude="logistics" />
          </div>
        </Container>
      </section>

      <CtaBand title="Put your fleet’s tyres on the record." />
    </>
  );
}
