"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";

export function Wordmark({ className = "" }: { className?: string }) {
  // Text wordmark. To use the official logo, replace this with <img src="/logo.svg" alt="InfoMindz" />.
  return (
    <span className={`text-[1.15rem] font-semibold tracking-[-0.03em] ${className}`}>
      Info<span className="text-accent">Mindz</span>
    </span>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const firstLink = useRef<HTMLAnchorElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Close the mobile menu when the route changes (adjusting state during render, per React docs)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on every tap, so links to the current page (e.g. Home while on Home) still close the menu
  const close = () => setOpen(false);

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        open
          ? "border-line bg-paper"
          : scrolled
            ? "border-line bg-paper/90 backdrop-blur-md"
            : "border-transparent bg-paper"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8">
        <Link href="/" className="rounded-sm" aria-label="InfoMindz home">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-[0.95rem] text-muted transition-colors hover:bg-paper-2 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact/"
            className="ml-2 inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-[0.95rem] font-medium text-paper transition-transform hover:-translate-y-px"
          >
            Sales enquiry
          </Link>
        </nav>

        <button
          ref={button}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>
    </header>

      {/* Rendered outside <header>: the header's backdrop-blur would otherwise become the containing
          block for this fixed panel and squash it to the header's height once the page is scrolled. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto overscroll-contain bg-paper px-5 pb-10 md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Mobile" className="flex flex-col border-t border-line" onClick={close}>
              <Link ref={firstLink} href="/" className="border-b border-line py-4 text-2xl font-semibold tracking-tight">
                Home
              </Link>
              {solutions.map((s) => (
                <Link
                  key={s.slug}
                  href={`/solutions/${s.slug}/`}
                  className="flex items-baseline justify-between border-b border-line py-4"
                >
                  <span className="text-2xl font-semibold tracking-tight">{s.industry}</span>
                  <span className="eyebrow text-muted">{s.index}</span>
                </Link>
              ))}
              {site.nav.filter((item) => item.href !== "/" && item.label !== "Solutions").map((item) => (
                <Link key={item.href} href={item.href} className="border-b border-line py-4 text-2xl font-semibold tracking-tight">
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 space-y-2 text-muted">
              <a className="block underline-offset-4 hover:underline" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
              <a className="block underline-offset-4 hover:underline" href={site.contact.phoneHref}>
                {site.contact.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
