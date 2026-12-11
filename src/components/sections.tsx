import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { LinkedinIcon } from "./icons";
import type { Dictionary, Locale } from "@/content/types";
import { ControlPanel } from "./control-panel";
import { ContactForm } from "./contact-form";
import { ProjectVisual } from "./project-visual";
import { Reveal } from "./reveal";
import { Chip, SectionHeading, StatusPill } from "./ui";

type Props = { dict: Dictionary; lang: Locale; links: { linkedin: string; cv: string } };

const container = "mx-auto max-w-6xl px-5 sm:px-8";
// Directional arrows flip in RTL so "forward" always points with the reading direction.
const flip = "rtl:-scale-x-100";

export function Hero({ dict, lang, links }: Props) {
  const t = dict.hero;
  return (
    <section className="noise relative isolate overflow-hidden pt-[calc(var(--header-h)+3.5rem)] pb-20 sm:pb-28 lg:pt-[calc(var(--header-h)+5.5rem)]">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="absolute -top-40 start-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-signal-500/[0.07] blur-[120px] rtl:translate-x-1/2" />
      <div className={`${container} grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12`}>
        <div>
          <Reveal>
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <Image src="/img/david.jpg" alt={lang === "he" ? "דוד ביסמוט" : "David Bismuth"} width={112} height={112} priority className="size-14 rounded-full border-2 border-white/15 object-cover object-top" />
              <div className="text-sm leading-tight">
                <div className="font-medium text-ink-100">{t.eyebrow}</div>
                <div className="mt-1 flex items-center gap-1.5 text-ink-400">
                  <MapPin size={13} />
                  {t.location}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-[2.5rem] leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl lg:text-[4.1rem]">
              <span className="text-ink-100">{t.titleA}</span>{" "}
              <span className="bg-linear-to-l from-signal-300 via-signal-400 to-signal-600 bg-clip-text text-transparent ltr:bg-linear-to-r">{t.titleB}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-ink-300">{t.lead}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className="group inline-flex h-12 items-center gap-2 rounded-full bg-signal-500 px-6 font-semibold text-ink-950 transition hover:bg-signal-400">
                {t.ctaWork}
                <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" />
              </a>
              <a href={links.cv} download className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 font-medium text-ink-100 transition hover:border-white/30 hover:bg-white/[0.04]">
                <Download size={17} />
                {t.ctaCv}
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-12 place-items-center rounded-full border border-white/15 text-ink-200 transition hover:border-white/30 hover:bg-white/[0.04]">
                <LinkedinIcon size={18} />
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-ink-400">
              <span className="size-2 rounded-full bg-live-400 animate-pulse-dot" />
              {t.available}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <ControlPanel t={t.panel} rtl={lang === "he"} />
        </Reveal>
      </div>

      <div className={`${container} mt-20`}>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] lg:grid-cols-4">
          {t.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.05 * i} className="bg-ink-950 p-5 sm:p-7">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <div className="ltr font-mono text-3xl font-semibold tabular text-ink-100 sm:text-4xl">{s.value}</div>
                <div className="mt-2 text-sm leading-snug text-ink-400">{s.label}</div>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Work({ dict, lang }: Props) {
  const t = dict.work;
  return (
    <section id="work" className="py-24 sm:py-32">
      <div className={container}>
        <SectionHeading kicker={t.kicker} title={t.title} lead={t.lead} />
        <div className="grid gap-6">
          {t.projects.map((p, i) => (
            <Reveal key={p.slug} as="article" delay={0.04 * i}>
              <div className="group relative grid overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/60 transition-colors hover:border-white/[0.16] lg:grid-cols-2">
                <div className={`relative h-64 border-b border-white/[0.06] bg-ink-850 sm:h-80 lg:h-auto lg:min-h-[420px] lg:border-b-0 ${i % 2 ? "lg:order-2 lg:border-s" : "lg:border-e"}`}>
                  <ProjectVisual slug={p.slug} lang={lang} />
                </div>
                <div className="flex flex-col p-7 sm:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusPill tone={p.statusTone}>{p.status}</StatusPill>
                    <span className="font-mono text-xs text-ink-400">{p.category}</span>
                  </div>
                  <h3 className="mt-6 text-3xl font-bold tracking-tight text-ink-100">{p.name}</h3>
                  <p className="mt-3 text-lg leading-snug text-pretty text-ink-200">{p.tagline}</p>
                  <p className="mt-4 leading-relaxed text-pretty text-ink-400">{p.summary}</p>
                  <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-ink-200">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-signal-400" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 7).map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
                    <Link href={`/${lang}/projects/${p.slug}`} className="group/link inline-flex items-center gap-2 font-semibold text-signal-400 transition hover:text-signal-300">
                      {t.caseStudy}
                      <span className="sr-only">: {p.name}</span>
                      <ArrowUpRight size={18} className={`transition-transform group-hover/link:-translate-y-0.5 ${flip}`} />
                    </Link>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="ltr font-mono text-sm text-ink-400 underline-offset-4 transition hover:text-ink-100 hover:underline">
                      {p.url.replace("https://", "")} ↗
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Small decorative forecast-vs-actual sparkline used inside the data cards. */
function Spark({ seed }: { seed: number }) {
  const pts = Array.from({ length: 14 }, (_, i) => 22 - (Math.sin(i * 0.9 + seed) * 8 + Math.cos(i * 0.4 + seed * 2) * 5));
  const d = pts.map((y, i) => `${i ? "L" : "M"}${i * 10},${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 130 40" className="h-10 w-full" aria-hidden>
      <path d={d} fill="none" stroke="#60a5fa" strokeWidth="1.6" strokeLinejoin="round" />
      <path d={pts.map((y, i) => `${i ? "L" : "M"}${i * 10},${(y + 3).toFixed(1)}`).join(" ")} fill="none" stroke="#ffbf47" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
    </svg>
  );
}

export function DataOps({ dict }: Props) {
  const t = dict.data;
  return (
    <section id="data" className="relative border-y border-white/[0.06] bg-ink-900/40 py-24 sm:py-32">
      <div className={container}>
        <SectionHeading kicker={t.kicker} title={t.title} lead={t.lead} />
        <div className="grid gap-4 sm:grid-cols-2">
          {t.items.map((it, i) => (
            <Reveal key={it.title} delay={0.05 * i} className="group flex flex-col rounded-2xl border border-white/[0.07] bg-ink-950/60 p-7 transition hover:border-white/[0.14]">
              <div className="flex items-start justify-between gap-6">
                <h3 className="text-xl font-semibold text-ink-100">{it.title}</h3>
                <div className="text-end">
                  <div className="ltr font-mono text-3xl font-semibold text-signal-400">{it.metric}</div>
                  <div className="mt-1 text-xs text-ink-400">{it.metricLabel}</div>
                </div>
              </div>
              <p className="mt-4 leading-relaxed text-pretty text-ink-300">{it.body}</p>
              <div className="mt-auto pt-6 opacity-60 transition-opacity group-hover:opacity-100">
                <Spark seed={i * 1.7 + 0.4} />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex flex-wrap items-center gap-2">
          <span className="me-2 text-sm text-ink-400">{t.tools}</span>
          {["SQL", "Python", "Pandas", "NumPy", "Matplotlib", "Power BI", "Advanced Excel", "BI Queries", "Optiwise WFM"].map((x) => (
            <Chip key={x}>{x}</Chip>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Principles({ dict }: Props) {
  const t = dict.principles;
  return (
    <section id="principles" className="py-24 sm:py-32">
      <div className={container}>
        <SectionHeading kicker={t.kicker} title={t.title} />
        <ol className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-3">
          {t.items.map((p, i) => (
            <Reveal key={p.title} as="li" delay={0.06 * i} className="flex flex-col bg-ink-950 p-8">
              <span className="font-mono text-sm text-signal-400">0{i + 1}</span>
              <h3 className="mt-5 text-xl font-semibold text-ink-100">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-pretty text-ink-300">{p.body}</p>
              <p className="mt-auto pt-8 text-sm text-ink-400">
                <span className="me-2 inline-block h-px w-5 bg-signal-500 align-middle" />
                {p.example}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-20">
          <h3 className="mb-6 text-sm font-medium text-ink-400">{dict.stack.title}</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.stack.groups.map((g) => (
              <div key={g.name}>
                <div className="mb-3 font-mono text-xs tracking-wider text-ink-300 uppercase">{g.name}</div>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Journey({ dict }: Props) {
  const t = dict.journey;
  return (
    <section id="journey" className="border-t border-white/[0.06] py-24 sm:py-32">
      <div className={container}>
        <SectionHeading kicker={t.kicker} title={t.title} />
        <ol className="relative border-s border-white/10">
          {t.items.map((it, i) => (
            <Reveal key={it.role} as="li" delay={0.05 * i} className="relative pb-12 ps-8 last:pb-0 sm:ps-12">
              <span className={`absolute -start-[5px] top-2 size-2.5 rounded-full ring-4 ring-ink-950 ${it.tag === "Dev" ? "bg-signal-400" : it.tag === "Education" ? "bg-ink-300" : "bg-data-400"}`} />
              <div className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <div className="font-mono text-sm text-ink-400">{it.period}</div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-semibold text-ink-100">{it.role}</h3>
                    <span className="ltr rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-ink-400">{it.tag}</span>
                  </div>
                  <p className="mt-1 text-ink-300">{it.org}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-pretty text-ink-400">{it.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-14 flex flex-wrap items-center gap-3 text-sm">
          <span className="text-ink-400">{t.languages}</span>
          <span className="text-ink-200">{t.languageList}</span>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact({ dict, lang, links }: Props) {
  const t = dict.contact;
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32">
      <div className="absolute -bottom-60 start-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-signal-500/[0.06] blur-[120px] rtl:translate-x-1/2" />
      <div className={`${container} grid gap-14 lg:grid-cols-[1fr_1.15fr]`}>
        <div>
          <SectionHeading kicker={t.kicker} title={t.title} lead={t.lead} />
          <Reveal className="-mt-4 flex flex-wrap gap-3">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-ink-100 transition hover:border-white/30 hover:bg-white/[0.04]">
              <LinkedinIcon size={17} />
              {t.linkedin}
              <ArrowUpRight size={16} className={`text-ink-400 ${flip}`} />
            </a>
            <a href={links.cv} download className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-ink-100 transition hover:border-white/30 hover:bg-white/[0.04]">
              <Download size={17} />
              {t.cv}
            </a>
          </Reveal>
          <Reveal delay={0.05} className="mt-12 flex items-center gap-5 border-t border-white/[0.06] pt-8">
            <Image src="/img/david.jpg" alt="" width={192} height={192} className="size-24 rounded-2xl border border-white/10 object-cover object-top grayscale-[15%]" />
            <div>
              <div className="text-lg font-semibold text-ink-100">{lang === "he" ? "דוד ביסמוט" : "David Bismuth"}</div>
              <div className="mt-1 text-sm text-ink-400">{dict.hero.eyebrow}</div>
              <div className="mt-1 text-sm text-ink-400">{dict.hero.location}</div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="relative rounded-3xl border border-white/[0.08] bg-ink-900/70 p-6 sm:p-8">
          <ContactForm t={t} lang={lang} />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className={`${container} flex flex-col items-start justify-between gap-3 text-sm text-ink-400 sm:flex-row sm:items-center`}>
        <span>
          © {dict.footer.rights}
        </span>
        <span>{dict.footer.built}</span>
      </div>
    </footer>
  );
}
