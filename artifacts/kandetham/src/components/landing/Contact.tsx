"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, AlertTriangle, CheckCircle2, Loader2, MailWarning } from "lucide-react";
import { contactSchema } from "@/lib/validation";

type Fields = { name: string; email: string; subject: string; message: string; website: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = { kind: "idle" | "loading" | "success" | "error"; message?: string };

const empty: Fields = { name: "", email: "", subject: "", message: "", website: "" };

function firstErrors(src: Record<string, string[] | undefined> | undefined): Errors {
  const out: Errors = {};
  if (!src) return out;
  for (const [k, v] of Object.entries(src)) if (v && v[0]) out[k as keyof Fields] = v[0];
  return out;
}

export function Contact({ contactConfigured }: { contactConfigured: boolean }) {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(firstErrors(parsed.error.flatten().fieldErrors as Record<string, string[]>));
      setStatus({ kind: "error", message: "Please fix the highlighted fields." });
      return;
    }
    setErrors({});
    setStatus({ kind: "loading" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(parsed.data),
      });
      let body: { message?: string; errors?: Record<string, string[]> } = {};
      try { body = await res.json(); } catch { /* non-JSON */ }
      if (res.ok) {
        setStatus({ kind: "success", message: body.message || "Message sent. We will get back to you." });
        setValues(empty);
      } else {
        setErrors(firstErrors(body.errors));
        setStatus({ kind: "error", message: body.message || `Something went wrong (${res.status}). Please try again.` });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Check your connection and try again." });
    }
  }

  const field = "w-full border-[3px] border-ink bg-snow px-4 py-3 text-base outline-none transition-shadow focus:shadow-[4px_4px_0_#FACC15] focus-visible:outline-none";
  const loading = status.kind === "loading";

  const input = (k: Exclude<keyof Fields, "website" | "message">, label: string, type = "text", auto?: string) => (
    <div>
      <label htmlFor={`c-${k}`} className="mb-2 block text-sm font-bold uppercase tracking-wider">{label}</label>
      <input
        id={`c-${k}`} name={k} type={type} autoComplete={auto} value={values[k]} onChange={set(k)}
        aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `c-${k}-err` : undefined}
        className={`${field} ${errors[k] ? "border-chili" : ""}`} data-testid={`input-${k}`}
      />
      {errors[k] && <p id={`c-${k}-err`} className="mt-1.5 text-sm font-bold text-chili">{errors[k]}</p>}
    </div>
  );

  return (
    <section id="contact" className="relative bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="reveal">
          <p className="inline-block border-2 border-ink bg-sun px-3 py-1 text-xs font-bold tracking-[0.2em]">04 / GET IN TOUCH</p>
          <h2 className="font-display mt-6 text-[clamp(3rem,9vw,6.5rem)] leading-[0.9]">LET&apos;S<br />TALK.</h2>
          <p className="mt-6 max-w-md text-lg">Have a question, suggestion or partnership idea? We&apos;d love to hear from you.</p>
          {!contactConfigured && (
            <div role="note" className="mt-8 flex max-w-md items-start gap-3 border-[3px] border-dashed border-ink bg-snow p-4 text-sm" data-testid="status-contact-config">
              <MailWarning className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <p>Our inbox is still being connected. You can fill the form, but messages cannot be delivered until email is configured — we will tell you honestly if it fails.</p>
            </div>
          )}
          <div aria-hidden className="mt-12 hidden gap-3 lg:flex">
            <span className="h-14 w-14 rounded-full border-[3px] border-ink bg-sun" />
            <span className="h-14 w-14 border-[3px] border-ink bg-ink" />
            <span className="h-14 w-14 rotate-45 border-[3px] border-ink bg-snow" />
          </div>
        </div>

        <form noValidate onSubmit={onSubmit} className="reveal brut space-y-5 bg-sun p-6 sm:p-8" aria-busy={loading} data-testid="form-contact">
          <div className="grid gap-5 sm:grid-cols-2">
            {input("name", "Full name", "text", "name")}
            {input("email", "Email address", "email", "email")}
          </div>
          {input("subject", "Subject")}
          <div>
            <label htmlFor="c-message" className="mb-2 block text-sm font-bold uppercase tracking-wider">Message</label>
            <textarea
              id="c-message" name="message" rows={6} value={values.message} onChange={set("message")}
              aria-invalid={!!errors.message} aria-describedby={errors.message ? "c-message-err" : undefined}
              className={`${field} resize-y ${errors.message ? "border-chili" : ""}`} data-testid="input-message"
            />
            {errors.message && <p id="c-message-err" className="mt-1.5 text-sm font-bold text-chili">{errors.message}</p>}
          </div>
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="c-website">Website</label>
            <input id="c-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
          </div>

          <button type="submit" disabled={loading} className="btn-brut w-full bg-ink text-sun sm:w-auto" data-testid="button-submit-contact">
            {loading ? (<><Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending…</>) : (<>Send message <ArrowRight className="arrow h-5 w-5" aria-hidden /></>)}
          </button>

          <div aria-live="polite" role="status">
            {status.kind === "success" && (
              <p className="flex items-start gap-2 border-[3px] border-ink bg-snow p-3 font-bold" data-testid="status-contact-success">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden /> {status.message}
              </p>
            )}
            {status.kind === "error" && (
              <p className="flex items-start gap-2 border-[3px] border-ink bg-ink p-3 font-bold text-sun" data-testid="status-contact-error">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> {status.message}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
