"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import type { Dictionary, Locale } from "@/content/types";

type State = "idle" | "sending" | "success" | "error" | "unavailable" | "invalid";

export function ContactForm({ t, lang }: { t: Dictionary["contact"]; lang: Locale }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setState("invalid");
      form.reportValidity();
      return;
    }
    setState("sending");
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
      });
      if (res.ok) {
        setState("success");
        form.reset();
      } else setState(res.status === 503 ? "unavailable" : res.status === 400 ? "invalid" : "error");
    } catch {
      setState("error");
    }
  }

  const field =
    "peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 pt-6 pb-2.5 text-ink-100 outline-none transition placeholder:text-transparent focus:border-signal-500/60 focus:bg-white/[0.05] aria-[invalid=true]:border-alert-500/70";
  const label =
    "pointer-events-none absolute start-4 top-4 text-sm text-ink-400 transition-all peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-signal-300 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px]";
  const message = { success: t.success, error: t.error, unavailable: t.unavailable, invalid: t.invalid } as Record<string, string>;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3" aria-describedby="contact-status">
      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden className="absolute -z-10 size-0 overflow-hidden opacity-0">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="relative">
          <input id="cf-name" name="name" required maxLength={100} autoComplete="name" placeholder=" " className={field} aria-invalid={state === "invalid" || undefined} />
          <label htmlFor="cf-name" className={label}>{t.name}</label>
        </div>
        <div className="relative">
          <input id="cf-email" name="email" type="email" dir="ltr" required maxLength={200} autoComplete="email" placeholder=" " className={`${field} text-start`} aria-invalid={state === "invalid" || undefined} />
          <label htmlFor="cf-email" className={label}>{t.email}</label>
        </div>
      </div>
      <div className="relative">
        <textarea id="cf-message" name="message" required minLength={5} maxLength={4000} rows={5} placeholder=" " className={`${field} resize-none`} aria-invalid={state === "invalid" || undefined} />
        <label htmlFor="cf-message" className={label}>{t.message}</label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-xs text-ink-400">{t.privacy}</p>
        <button
          type="submit"
          disabled={state === "sending"}
          className="group inline-flex h-12 items-center gap-2 rounded-full bg-signal-500 px-6 font-semibold text-ink-950 transition hover:bg-signal-400 disabled:opacity-70"
        >
          {state === "sending" ? <Loader2 size={18} className="animate-spin" /> : state === "success" ? <Check size={18} /> : null}
          {state === "sending" ? t.sending : t.send}
          {state !== "sending" && state !== "success" && (
            <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
          )}
        </button>
      </div>
      <div id="contact-status" role="status" aria-live="polite" className="min-h-6">
        <AnimatePresence mode="wait">
          {message[state] && (
            <motion.p
              key={state}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`text-sm ${state === "success" ? "text-live-400" : "text-signal-300"}`}
            >
              {message[state]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
