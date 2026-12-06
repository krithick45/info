import type { Metadata } from "next";
import { bankingModules, reconSources, solutions } from "@/content/solutions";
import { Container, PageHero, SectionHeader, SolutionRows, CtaBand } from "@/components/Blocks";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/Tilt";
import { ReconVisual } from "@/components/ReconVisual";

const s = solutions.find((x) => x.slug === "banking")!;

export const metadata: Metadata = {
  title: "Self-Service Banking Software",
  description: s.summary,
  alternates: { canonical: "/solutions/banking/" },
};

export default function BankingPage() {
  return (
    <>
      <PageHero
        eyebrow={`${s.index} · ${s.industry}`}
        lines={["Every ATM, cash point", "and branch vault.", "One view."]}
        intro="Self-service software for banks and service providers. Distribute software to your terminals, keep cash where it is needed, balance and reconcile every transaction, and resolve disputes — in one suite."
        scene="atm"
      >
        <Reveal delay={0.5}>
          <ul className="mt-12 flex flex-wrap gap-2">
            {bankingModules.map((m) => (
              <li key={m.id}>
                <a
                  href={`#${m.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-night-line px-4 text-sm text-fog-muted transition-colors hover:border-mint hover:text-fog"
                >
                  {m.title}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </PageHero>

      <section aria-labelledby="modules-title" className="py-24 sm:py-32">
        <Container>
          <SectionHeader
            id="modules-title"
            eyebrow="Modules"
            title="Six modules. One self-service operation."
            intro="Deploy the modules you need today and add the rest as your network grows."
          />
          <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {bankingModules.map((m, i) => (
              <Reveal as="li" key={m.id} delay={(i % 3) * 0.08} tilt>
                <TiltCard className="rounded-2xl border border-line bg-paper shadow-[0_18px_40px_-28px_rgba(10,26,42,0.45)]">
                <article id={m.id} className="flex h-full scroll-mt-24 flex-col p-7 sm:p-9">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-12 text-2xl font-semibold tracking-tight">{m.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{m.body}</p>
                  <p className="mt-auto pt-8 font-mono text-xs tracking-wide text-ink uppercase">{m.detail}</p>
                </article>
                </TiltCard>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="recon-title" className="px-2 sm:px-3">
        <div className="on-night rounded-[1.75rem] bg-night py-24 text-fog sm:py-28">
          <Container className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-mint">Transaction reconciliation</p>
              <h2 id="recon-title" className="display-md mt-6">
                2-way, 3-way or 4-way. Every variance surfaced.
              </h2>
              <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-fog-muted">
                Reconcile across terminal journals, switch logs, cash reports and the general ledger, and work only on
                the exceptions — not on spreadsheets.
              </p>
            </Reveal>
            <div className="grid gap-8 lg:col-span-7">
            <ReconVisual />
            <ol className="grid gap-3 sm:grid-cols-2">
              {reconSources.map((src, i) => (
                <Reveal as="li" key={src} delay={i * 0.08}>
                  <div className="flex items-center justify-between rounded-2xl border border-night-line bg-night-2 px-6 py-5">
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-sm text-mint">{i + 1}</span>
                      <span className="text-lg">{src}</span>
                    </span>
                    <span className="font-mono text-xs tracking-wide text-fog-muted uppercase">
                      {i === 0 ? "Source" : `${i + 1}-way`}
                    </span>
                  </div>
                </Reveal>
              ))}
            </ol>
            </div>
          </Container>
        </div>
      </section>

      <section aria-labelledby="more-title" className="pt-24 sm:pt-32">
        <Container>
          <h2 id="more-title" className="eyebrow text-accent">
            Other solutions
          </h2>
          <div className="mt-8">
            <SolutionRows exclude="banking" />
          </div>
        </Container>
      </section>

      <CtaBand title="See it running on your network." />
    </>
  );
}
