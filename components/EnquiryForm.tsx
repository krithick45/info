"use client";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { useId, useMemo, useRef, useState } from "react";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";

/**
 * Sales enquiry form with custom, animated validation.
 * - Fields are checked when you leave them, then live as you correct them.
 * - On submit, every problem is shown, the first one is focused, and the button shakes.
 * - When valid, the visitor's email app opens with the enquiry filled in (works on any static host).
 *   To send from the page instead, replace `deliver()` with a call to a form service or your enquiry_form.php.
 */

type Values = { name: string; company: string; email: string; phone: string; interest: string; message: string };
type Key = keyof Values;

const MIN_MESSAGE = 20;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Partial<Record<Key, string>> {
  const e: Partial<Record<Key, string>> = {};
  if (v.name.trim().length < 2) e.name = v.name.trim() ? "That looks a little short — please enter your full name." : "Please tell us your name.";
  if (v.company.trim().length < 2) e.company = v.company.trim() ? "Please enter your company’s full name." : "Which company are you with?";
  if (!v.email.trim()) e.email = "We need an email address to reply to you.";
  else if (!emailRe.test(v.email.trim())) e.email = "That email doesn’t look right — check for a missing @ or domain.";
  if (v.phone.trim()) {
    const digits = v.phone.replace(/\D/g, "");
    if (!/^[+\d\s()-]+$/.test(v.phone.trim()) || digits.length < 7 || digits.length > 15)
      e.phone = "Use digits only, with an optional + and country code (e.g. +60 3-8319 5690).";
  }
  if (!v.interest) e.interest = "Pick the solution you’re interested in.";
  if (v.message.trim().length < MIN_MESSAGE)
    e.message = v.message.trim()
      ? `A little more detail helps us route your enquiry — ${MIN_MESSAGE - v.message.trim().length} more characters.`
      : "Tell us a bit about your operation and what you need.";
  return e;
}

const fieldOrder: Key[] = ["name", "company", "email", "phone", "interest", "message"];
const interests = [...solutions.map((s) => ({ value: s.product, label: s.industry, sub: s.product })), { value: "Something else", label: "Other", sub: "Something else" }];

function Tick() {
  return (
    <motion.svg
      viewBox="0 0 20 20"
      className="h-5 w-5 text-accent"
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.6, opacity: 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
      aria-hidden
    >
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.14" />
      <motion.path
        d="M6 10.5l2.6 2.6L14 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, delay: 0.05 }}
      />
    </motion.svg>
  );
}

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  return (
    <AnimatePresence initial={false}>
      {msg && (
        <motion.p
          key={msg}
          id={id}
          initial={{ opacity: 0, height: 0, y: -4 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0, y: -4 }}
          transition={{ duration: 0.22 }}
          className="flex items-start gap-2 overflow-hidden pt-2 text-sm text-danger"
        >
          <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden>
            <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.15" />
            <path d="M10 5.5v5.5M10 14v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>{msg}</span>
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function EnquiryForm() {
  const uid = useId();
  const [values, setValues] = useState<Values>({ name: "", company: "", email: "", phone: "", interest: solutions[0].product, message: "" });
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [announce, setAnnounce] = useState("");
  const refs = useRef<Partial<Record<Key, HTMLElement | null>>>({});
  const shake = useAnimationControls();

  const errors = useMemo(() => validate(values), [values]);
  const show = (k: Key) => (touched[k] || submitted) && errors[k];
  const ok = (k: Key) => (touched[k] || submitted) && !errors[k] && (k !== "phone" || values.phone.trim() !== "");

  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const blur = (k: Key) => () => setTouched((t) => ({ ...t, [k]: true }));

  const deliver = () => {
    const v = values;
    const subject = `Sales enquiry — ${v.interest} — ${v.company.trim()}`;
    const body = [`Name: ${v.name.trim()}`, `Company: ${v.company.trim()}`, `Email: ${v.email.trim()}`, `Phone: ${v.phone.trim() || "-"}`, `Interested in: ${v.interest}`, "", v.message.trim()].join("\n");
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const bad = fieldOrder.filter((k) => errors[k]);
    if (bad.length) {
      setAnnounce(`${bad.length} ${bad.length === 1 ? "field needs" : "fields need"} attention.`);
      refs.current[bad[0]]?.focus();
      shake.start({ x: [0, -10, 10, -7, 7, -3, 0], transition: { duration: 0.45 } });
      return;
    }
    setAnnounce("");
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 700));
    deliver();
    setStatus("done");
  };

  const reset = () => {
    setValues({ name: "", company: "", email: "", phone: "", interest: solutions[0].product, message: "" });
    setTouched({});
    setSubmitted(false);
    setStatus("idle");
  };

  const base =
    "peer block w-full rounded-xl border bg-paper px-4 py-3.5 text-base text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-muted/60 focus:outline-none focus-visible:outline-none";
  const ring = (k: Key) =>
    show(k)
      ? "border-danger shadow-[0_0_0_4px_rgba(180,35,24,0.10)] focus:shadow-[0_0_0_4px_rgba(180,35,24,0.18)]"
      : ok(k)
        ? "border-accent/60 focus:border-accent focus:shadow-[0_0_0_4px_rgba(11,107,87,0.14)]"
        : "border-line hover:border-muted focus:border-ink focus:shadow-[0_0_0_4px_rgba(10,26,42,0.10)]";

  const msgLen = values.message.trim().length;

  const Field = ({ k, label, optional, type = "text", autoComplete, inputMode, placeholder }: { k: Key; label: string; optional?: boolean; type?: string; autoComplete?: string; inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"]; placeholder?: string }) => (
    <div>
      <label htmlFor={`${uid}-${k}`} className="flex items-baseline justify-between text-sm font-medium">
        <span>{label}</span>
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      <div className="relative mt-2">
        <input
          ref={(el) => {
            refs.current[k] = el;
          }}
          id={`${uid}-${k}`}
          name={k}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={values[k]}
          onChange={set(k)}
          onBlur={blur(k)}
          aria-invalid={!!show(k)}
          aria-describedby={show(k) ? `${uid}-${k}-err` : undefined}
          className={`${base} pr-11 ${ring(k)}`}
        />
        <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2">
          <AnimatePresence>{ok(k) && <Tick />}</AnimatePresence>
        </span>
      </div>
      <ErrorText id={`${uid}-${k}-err`} msg={show(k) || undefined} />
    </div>
  );

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 20, rotateX: -12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 900 }}
            className="on-night relative overflow-hidden rounded-3xl bg-night p-8 text-fog sm:p-12"
            role="status"
          >
            <motion.svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}>
              <circle cx="40" cy="40" r="38" fill="#7ce0c3" />
              <motion.path d="M24 41l11 11 21-23" fill="none" stroke="#0a1a2a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.25 }} />
            </motion.svg>
            <h3 className="display-md mt-8">Thanks, {values.name.trim().split(" ")[0]}.</h3>
            <p className="mt-4 max-w-[48ch] text-lg text-fog-muted">
              Your email app should now be open with your enquiry addressed to <span className="text-fog">{site.contact.email}</span>. Press send there and our team will take it from here.
            </p>
            <p className="mt-3 max-w-[48ch] text-fog-muted">
              If it didn’t open, email us at{" "}
              <a className="text-mint underline underline-offset-4" href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or call{" "}
              <a className="text-mint underline underline-offset-4" href={site.contact.phoneHref}>{site.contact.phone}</a>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={deliver} className="inline-flex min-h-12 items-center rounded-full bg-mint px-6 font-medium text-night">
                Open email again
              </button>
              <button type="button" onClick={reset} className="inline-flex min-h-12 items-center rounded-full border border-night-line px-6 font-medium text-fog hover:border-fog">
                Start a new enquiry
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid gap-6 sm:grid-cols-2"
            aria-describedby={`${uid}-hint`}
          >
            {Field({ k: "name", label: "Your name", autoComplete: "name", placeholder: "Full name" })}
            {Field({ k: "company", label: "Company", autoComplete: "organization", placeholder: "Bank or organisation" })}
            {Field({ k: "email", label: "Work email", type: "email", autoComplete: "email", inputMode: "email", placeholder: "you@company.com" })}
            {Field({ k: "phone", label: "Phone", optional: true, type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "+60 3-0000 0000" })}

            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-medium">Interested in</legend>
              <div className="mt-2 grid grid-cols-2 gap-3 lg:grid-cols-4" role="radiogroup">
                {interests.map((opt, i) => {
                  const active = values.interest === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`relative flex min-h-20 cursor-pointer flex-col justify-between rounded-xl border p-3.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                        active ? "border-ink bg-ink text-paper" : "border-line bg-paper hover:border-muted"
                      }`}
                    >
                      <input
                        ref={i === 0 ? (el) => { refs.current.interest = el; } : undefined}
                        type="radio"
                        name="interest"
                        value={opt.value}
                        checked={active}
                        onChange={() => setValues((v) => ({ ...v, interest: opt.value }))}
                        className="sr-only"
                      />
                      <span className="flex items-center justify-between">
                        <span className="font-medium">{opt.label}</span>
                        <motion.span
                          aria-hidden
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${active ? "border-mint bg-mint" : "border-line"}`}
                          animate={{ scale: active ? 1 : 0.85 }}
                        >
                          {active && <motion.span layoutId={`${uid}-dot`} className="h-2 w-2 rounded-full bg-night" />}
                        </motion.span>
                      </span>
                      <span className={`mt-2 text-xs ${active ? "text-fog-muted" : "text-muted"}`}>{opt.sub}</span>
                    </label>
                  );
                })}
              </div>
              <ErrorText id={`${uid}-interest-err`} msg={show("interest") || undefined} />
            </fieldset>

            <div className="sm:col-span-2">
              <label htmlFor={`${uid}-message`} className="text-sm font-medium">
                How can we help?
              </label>
              <div className="relative mt-2">
                <textarea
                  ref={(el) => {
                    refs.current.message = el;
                  }}
                  id={`${uid}-message`}
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={set("message")}
                  onBlur={blur("message")}
                  placeholder="e.g. We run 400 ATMs and want to automate cash balancing and reconciliation."
                  aria-invalid={!!show("message")}
                  aria-describedby={`${uid}-message-count${show("message") ? ` ${uid}-message-err` : ""}`}
                  className={`${base} resize-y ${ring("message")}`}
                />
              </div>
              <div className="mt-2 flex items-center gap-3">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-line" aria-hidden>
                  <motion.div
                    className={`h-full rounded-full ${msgLen >= MIN_MESSAGE ? "bg-accent" : "bg-muted"}`}
                    animate={{ width: `${Math.min(100, (msgLen / MIN_MESSAGE) * 100)}%` }}
                    transition={{ type: "spring", stiffness: 200, damping: 30 }}
                  />
                </div>
                <span id={`${uid}-message-count`} className="text-xs text-muted tabular-nums">
                  {msgLen >= MIN_MESSAGE ? "Looks good" : `${msgLen}/${MIN_MESSAGE} characters minimum`}
                </span>
              </div>
              <ErrorText id={`${uid}-message-err`} msg={show("message") || undefined} />
            </div>

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p id={`${uid}-hint`} className="text-sm text-muted">
                Opens your email app with the enquiry ready to send to {site.contact.email}.
              </p>
              <motion.button
                type="submit"
                animate={shake}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                disabled={status === "sending"}
                className="relative inline-flex min-h-13 min-w-44 items-center justify-center gap-3 overflow-hidden rounded-full bg-ink px-7 font-medium text-paper shadow-[0_12px_30px_-12px_rgba(10,26,42,0.7)] disabled:cursor-wait"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {status === "sending" ? (
                    <motion.span key="s" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} className="flex items-center gap-3">
                      <motion.span aria-hidden className="h-4 w-4 rounded-full border-2 border-paper/30 border-t-mint" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} />
                      Preparing…
                    </motion.span>
                  ) : (
                    <motion.span key="i" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }}>
                      Send enquiry
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
            <p role="status" aria-live="polite" className="sr-only">
              {announce}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
