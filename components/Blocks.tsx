import Link from "next/link";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { Reveal } from "./motion/Reveal";
import { StaggerLines } from "./motion/StaggerLines";
import { Magnetic, Spotlight } from "./motion/Tilt";
import { SceneFrame, type SceneName } from "./three/SceneFrame";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[90rem] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={`h-4 w-4 ${className}`} fill="none" stroke="currentColor" strokeWidth={1.75}>
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
}) {
  return (
    <Reveal className="grid gap-6 md:grid-cols-12">
      <p className="eyebrow text-accent md:col-span-3 md:pt-3">{eyebrow}</p>
      <div className="md:col-span-9">
        <h2 id={id} className="display-lg max-w-[18ch]">
          {title}
        </h2>
        {intro && <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
    </Reveal>
  );
}

/** Dark hero panel used at the top of inner pages. */
export function PageHero({
  eyebrow,
  lines,
  intro,
  children,
  scene,
}: {
  eyebrow: string;
  lines: string[];
  intro: string;
  children?: React.ReactNode;
  /** Optional 3D scene shown beside the text. */
  scene?: SceneName;
}) {
  return (
    <section className="px-2 sm:px-3">
      <div className="on-night ledger-grid relative overflow-hidden rounded-[1.75rem] bg-night text-fog">
        <Spotlight />
        <Container className={`relative pt-16 pb-16 sm:pt-24 sm:pb-20 ${scene ? "grid items-center gap-6 lg:grid-cols-12" : ""}`}>
          <div className={scene ? "lg:col-span-7" : ""}>
            <p className="eyebrow text-mint">{eyebrow}</p>
            <StaggerLines lines={lines} className="display-lg mt-6 max-w-[20ch]" />
            <Reveal delay={0.35}>
              <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-fog-muted sm:text-xl">{intro}</p>
            </Reveal>
            {children}
          </div>
          {scene && <SceneFrame scene={scene} className="-mx-5 h-[320px] sm:h-[400px] lg:col-span-5 lg:mx-0 lg:h-[480px]" />}
        </Container>
      </div>
    </section>
  );
}

export function SolutionRows({ exclude }: { exclude?: string }) {
  const list = solutions.filter((s) => s.slug !== exclude);
  return (
    <ul className="border-t border-line">
      {list.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={i * 0.08} tilt>
          <Link
            href={`/solutions/${s.slug}/`}
            className="group grid gap-3 border-b border-line py-8 transition-colors hover:bg-paper-2 sm:py-10 md:grid-cols-12 md:items-baseline md:gap-6 md:px-4"
          >
            <span className="font-mono text-sm text-muted md:col-span-1">{s.index}</span>
            <span className="md:col-span-4">
              <span className="eyebrow block text-accent">{s.industry}</span>
              <span className="display-md mt-2 block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                {s.product}
              </span>
            </span>
            <span className="text-muted md:col-span-6 md:text-lg">{s.summary}</span>
            <span className="flex items-center gap-2 font-medium md:col-span-1 md:justify-end">
              <span className="md:sr-only">Explore</span>
              <span className="sr-only">{s.product}</span>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                <Arrow />
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

export function CtaBand({ title = "Let’s talk about your operation." }: { title?: string }) {
  return (
    <section aria-labelledby="cta-title" className="pt-8 pb-24 sm:pb-32">
      <Container>
        <Reveal className="grid gap-10 border-t border-ink pt-10 md:grid-cols-12">
          <h2 id="cta-title" className="display-lg md:col-span-8">
            {title}
          </h2>
          <div className="flex flex-col gap-4 md:col-span-4 md:items-end md:justify-end">
            <Magnetic>
              <Link
                href="/contact/"
                className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-ink px-7 text-lg font-medium text-paper shadow-[0_10px_30px_-10px_rgba(10,26,42,0.6)]"
              >
                Send a sales enquiry
                <Arrow className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <p className="text-muted md:text-right">
              Or email{" "}
              <a className="text-ink underline underline-offset-4" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
              <br />
              call{" "}
              <a className="text-ink underline underline-offset-4" href={site.contact.phoneHref}>
                {site.contact.phone}
              </a>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
