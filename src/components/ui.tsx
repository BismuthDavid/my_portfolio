import { Reveal } from "./reveal";

export function SectionHeading({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <Reveal className="mb-12 max-w-3xl sm:mb-16">
      <p className="mb-4 text-sm font-medium text-signal-400">{kicker}</p>
      <h2 className="text-3xl leading-[1.15] font-bold tracking-tight text-balance text-ink-100 sm:text-[2.6rem]">{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-pretty text-ink-300">{lead}</p>}
    </Reveal>
  );
}

export function StatusPill({ tone, children }: { tone: "live" | "pending"; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-medium ${
        tone === "live" ? "border-live-500/30 bg-live-500/10 text-live-400" : "border-signal-500/30 bg-signal-500/10 text-signal-300"
      }`}
    >
      <span className={`size-1.5 rounded-full ${tone === "live" ? "bg-live-400 animate-pulse-dot" : "bg-signal-400"}`} />
      {children}
    </span>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="ltr rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-ink-300">{children}</span>
  );
}
