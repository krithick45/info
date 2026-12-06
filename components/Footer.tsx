import Link from "next/link";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { Wordmark } from "./Nav";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-night bg-night text-fog">
      <div className="mx-auto max-w-[90rem] px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark className="text-2xl [&>span]:text-mint" />
            <p className="mt-4 max-w-sm text-fog-muted">
              Software for banks and enterprises across {site.region}, since {site.foundedYear}.
            </p>
            <div className="mt-8 space-y-1 text-lg">
              <a className="block w-fit underline-offset-4 hover:underline" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
              <a className="block w-fit underline-offset-4 hover:underline" href={site.contact.phoneHref}>
                {site.contact.phone}
              </a>
            </div>
          </div>

          <nav aria-label="Solutions" className="md:col-span-2">
            <h2 className="eyebrow text-fog-muted">Solutions</h2>
            <ul className="mt-4 space-y-3">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}/`} className="hover:text-mint">
                    {s.industry}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="md:col-span-2">
            <h2 className="eyebrow text-fog-muted">Company</h2>
            <ul className="mt-4 space-y-3">
              <li><Link href="/about/" className="hover:text-mint">About</Link></li>
              <li><Link href="/customers/" className="hover:text-mint">Customers</Link></li>
              <li><Link href="/contact/" className="hover:text-mint">Contact</Link></li>
            </ul>
          </nav>

          <address className="not-italic md:col-span-3">
            <h2 className="eyebrow text-fog-muted">Office</h2>
            <p className="mt-4 leading-relaxed">
              {site.contact.address.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </p>
            <p className="mt-3 text-fog-muted">Fax {site.contact.fax}</p>
          </address>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-night-line pt-6 text-sm text-fog-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.legalName}</p>
          <ul className="flex gap-6">
            <li><a href={site.links.terms} className="hover:text-fog">Terms &amp; Conditions</a></li>
            <li><a href={site.links.privacy} className="hover:text-fog">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
