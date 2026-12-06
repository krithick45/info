import Link from "next/link";
import { site, yearsInBusiness } from "@/content/site";
import { partners, customerCountRounded as customerCount, countryCount } from "@/content/customers";
import { Container, SectionHeader, SolutionRows, CtaBand, Arrow } from "@/components/Blocks";
import { StaggerLines } from "@/components/motion/StaggerLines";
import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { ReconVisual } from "@/components/ReconVisual";
import { ClientLedger } from "@/components/ClientLedger";
import { Marquee } from "@/components/Marquee";
import { SceneFrame } from "@/components/three/SceneFrame";
import { Magnetic, Spotlight, TiltCard } from "@/components/motion/Tilt";

const flow = [
  { title: "Dispense", body: "Terminals across your network serve customers; software, journals and camera files sync to the centre automatically.", module: "Software Management" },
  { title: "Monitor", body: "Cash levels at every ATM, deposit machine, counter and vault, with indents raised before anything runs dry.", module: "Cash Management" },
  { title: "Balance", body: "Local, admin and Cash Balancing Report totals compared — terminals with a variance flagged instantly.", module: "Replenishment Balancing" },
  { title: "Reconcile", body: "Journal, switch, cash and GL matched 2-, 3- or 4-way; exceptions go straight into dispute workflow.", module: "Reconciliation & Disputes" },
];

export default function Home() {
  const stats = [
    { value: yearsInBusiness, suffix: "", label: `Years building software, since ${site.foundedYear}` },
    { value: customerCount, suffix: "+", label: "Banks and end users on our customer list" },
    { value: countryCount, suffix: "", label: "Countries across Asia Pacific" },
    { value: partners.length, suffix: "", label: "Technology and channel partners" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="px-2 sm:px-3">
        <div className="on-night ledger-grid relative overflow-hidden rounded-[1.75rem] bg-night text-fog">
          <Spotlight />
          <Container className="relative grid items-center gap-6 pt-16 pb-6 sm:pt-24 lg:grid-cols-12 lg:gap-12 lg:pb-16">
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-mint">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-mint" aria-hidden />
                Self-service banking software · {site.region}
              </p>
              <StaggerLines lines={["Making", "transactions", "effortless."]} className="display-xl mt-6" />
              <Reveal delay={0.45}>
                <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-fog-muted sm:text-xl">
                  Since {site.foundedYear}, banks across {site.region} have run their ATMs, cash and reconciliation on
                  InfoMindz software. We bring the same innovative solutions, responsive support and client commitment
                  to oil &amp; gas and logistics.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Magnetic>
                    <Link
                      href="/#solutions"
                      className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-mint px-6 font-medium text-night shadow-[0_0_40px_-8px_rgba(124,224,195,0.7)]"
                    >
                      Explore solutions
                      <Arrow className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Magnetic>
                  <Link
                    href="/contact/"
                    className="inline-flex min-h-12 items-center rounded-full border border-night-line px-6 font-medium text-fog transition-colors hover:border-fog"
                  >
                    Sales enquiry
                  </Link>
                </div>
              </Reveal>
            </div>
            <SceneFrame
              scene="network"
              className="-mx-5 h-[340px] sm:h-[440px] lg:col-span-5 lg:mx-0 lg:h-[560px]"
              fallback={<div className="flex h-full items-center"><ReconVisual /></div>}
            />
          </Container>

          {/* Stats ledger */}
          <Container className="relative">
            <dl className="grid grid-cols-2 border-t border-night-line lg:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex flex-col-reverse justify-end py-8 pr-4 ${i % 2 === 1 ? "border-l border-night-line pl-5 sm:pl-8" : ""} ${
                    i === 2 ? "lg:border-l lg:pl-8" : ""
                  } ${i >= 2 ? "border-t border-night-line lg:border-t-0" : ""}`}
                >
                  <dt className="mt-2 max-w-[22ch] text-sm text-fog-muted">{s.label}</dt>
                  <dd className="text-5xl font-semibold tracking-[-0.04em] text-fog sm:text-6xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
      </section>

      {/* Solutions */}
      <section aria-labelledby="solutions-title" id="solutions" className="py-24 sm:py-32">
        <Container>
          <SectionHeader
            id="solutions-title"
            eyebrow="Solutions"
            title="Niche software, built and supported by one team."
            intro="Our programmers build software for vendors across industries — mainly banking — and stay with it after go-live."
          />
          <div className="mt-16">
            <SolutionRows />
          </div>
        </Container>
      </section>

      {/* Terminal → ledger flow */}
      <section aria-labelledby="flow-title" className="px-2 sm:px-3">
        <div className="on-night relative overflow-hidden rounded-[1.75rem] bg-night py-24 text-fog sm:py-32">
          <Spotlight />
          <Container className="relative">
            <Reveal className="max-w-3xl">
              <p className="eyebrow text-mint">Self-service banking, end to end</p>
              <h2 id="flow-title" className="display-lg mt-6">
                From the terminal to the ledger.
              </h2>
              <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-fog-muted">
                Every cash transaction passes four checkpoints. Our banking suite covers each one, so nothing falls between systems.
              </p>
            </Reveal>
            <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
              <ol className="relative grid gap-4 lg:col-span-7">
                <span aria-hidden className="absolute top-6 bottom-6 left-[1.35rem] w-px bg-night-line" />
                {flow.map((f, i) => (
                  <Reveal as="li" key={f.title} delay={i * 0.12} className="relative">
                    <TiltCard max={5} className="flex gap-5 rounded-2xl border border-night-line bg-night-2/80 p-5 backdrop-blur sm:p-6">
                      <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint font-mono text-sm font-semibold text-night">
                        {i + 1}
                      </span>
                      <span>
                        <span className="flex flex-wrap items-baseline gap-x-3">
                          <span className="text-xl font-semibold tracking-tight">{f.title}</span>
                          <span className="font-mono text-xs tracking-wide text-mint uppercase">{f.module}</span>
                        </span>
                        <span className="mt-2 block text-fog-muted">{f.body}</span>
                      </span>
                    </TiltCard>
                  </Reveal>
                ))}
              </ol>
              <div className="lg:col-span-5">
                <ReconVisual />
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Commitments */}
      <section aria-labelledby="commit-title" className="bg-paper-2 py-24 sm:py-32">
        <Container>
          <SectionHeader id="commit-title" eyebrow="What we provide" title="InfoMindz believes in providing…" />
          <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {site.commitments.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.07} tilt>
                <TiltCard className="flex flex-col rounded-2xl border border-line bg-paper p-6 shadow-[0_1px_0_rgba(10,26,42,0.04),0_18px_40px_-28px_rgba(10,26,42,0.45)] sm:p-7">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-10 text-xl font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-3 text-muted">{c.body}</p>
                </TiltCard>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Customers */}
      <section aria-labelledby="customers-title" className="py-24 sm:py-32">
        <Container>
          <SectionHeader
            id="customers-title"
            eyebrow="Customers"
            title={`Trusted by ${customerCount}+ banks and institutions in ${countryCount} countries.`}
          />
          <div className="mt-14">
            <ClientLedger limit={9} />
            <Link href="/customers/" className="group mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-accent">
              See the full customer list
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-24">
            <p className="eyebrow text-muted">Some of our partners</p>
            <div className="mt-6">
              <Marquee items={partners} label="Partners" />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
