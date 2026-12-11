import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getDictionary, hasLocale, locales } from "@/content";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/sections";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { Chip, StatusPill } from "@/components/ui";

export async function generateStaticParams() {
  const slugs = getDictionary("he").work.projects.map((p) => p.slug);
  return locales.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

function load(lang: string, slug: string) {
  if (!hasLocale(lang)) return null;
  const dict = getDictionary(lang);
  const project = dict.work.projects.find((p) => p.slug === slug);
  return project ? { dict, project, lang } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const data = load(lang, slug);
  if (!data) return {};
  return {
    title: data.project.name,
    description: data.project.tagline,
    alternates: { canonical: `/${lang}/projects/${slug}`, languages: { he: `/he/projects/${slug}`, en: `/en/projects/${slug}` } },
  };
}

const container = "mx-auto max-w-6xl px-5 sm:px-8";

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang: rawLang, slug } = await params;
  const data = load(rawLang, slug);
  if (!data) notFound();
  const { dict, project: p, lang } = data;
  const t = dict.caseStudy;
  const cs = p.caseStudy;
  const others = dict.work.projects.filter((o) => o.slug !== p.slug);

  return (
    <>
      <SiteHeader lang={lang} nav={dict.nav} isHome={false} />
      <main id="main" className="pt-[calc(var(--header-h)+2.5rem)]">
        <div className={container}>
          <Reveal>
            <Link href={`/${lang}#work`} className="group inline-flex items-center gap-2 text-sm text-ink-400 transition hover:text-ink-100">
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:translate-x-0.5" />
              {t.back}
            </Link>
          </Reveal>

          <header className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <StatusPill tone={p.statusTone}>{p.status}</StatusPill>
                <span className="font-mono text-xs text-ink-400">{p.category}</span>
              </div>
              <h1 className="mt-6 text-5xl font-bold tracking-tight text-ink-100 sm:text-6xl">{p.name}</h1>
              <p className="mt-5 max-w-2xl text-xl leading-relaxed text-pretty text-ink-200">{p.tagline}</p>
            </Reveal>
            <Reveal delay={0.08} className="lg:text-end">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-signal-500 px-6 font-semibold text-ink-950 transition hover:bg-signal-400"
              >
                {t.visit}
                <span className="ltr font-mono text-sm font-normal opacity-70">{p.url.replace("https://", "")}</span>
                <ArrowUpRight size={18} className="rtl:-scale-x-100" />
              </a>
            </Reveal>
          </header>

          <Reveal delay={0.1} className="group relative mt-12 h-72 overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-850 sm:h-[26rem]">
            <ProjectVisual slug={p.slug} lang={lang} />
          </Reveal>

          <div className="mt-20 grid gap-16 lg:grid-cols-[14rem_1fr]">
            <aside className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
              <h2 className="mb-3 text-sm font-medium text-ink-400">{t.stack}</h2>
              <div className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </aside>

            <article className="max-w-3xl space-y-16">
              <Block title={t.problem} index="01">
                <p className="text-lg leading-relaxed text-pretty text-ink-200">{cs.problem}</p>
              </Block>

              <Block title={t.approach} index="02">
                <ol className="space-y-4">
                  {cs.approach.map((a, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="ltr mt-0.5 font-mono text-sm text-signal-400">{String(i + 1).padStart(2, "0")}</span>
                      <p className="leading-relaxed text-pretty text-ink-300">{a}</p>
                    </li>
                  ))}
                </ol>
              </Block>

              <Block title={t.architecture} index="03">
                <dl className="divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.08]">
                  {cs.architecture.map((a) => (
                    <div key={a.layer} className="grid gap-1 bg-ink-900/50 px-5 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
                      <dt className="ltr font-mono text-sm text-signal-300">{a.layer}</dt>
                      <dd className="text-ink-300">{a.detail}</dd>
                    </div>
                  ))}
                </dl>
              </Block>

              <Block title={t.security} index="04">
                <ul className="grid gap-3">
                  {cs.security.map((s) => (
                    <li key={s} className="flex gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-ink-300">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-live-400" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Block>

              <Block title={t.opsAngle} index="05">
                <blockquote className="border-s-2 border-signal-500 ps-6 text-xl leading-relaxed text-pretty text-ink-100">{cs.opsAngle}</blockquote>
              </Block>

              <Block title={t.next} index="06">
                <p className="text-lg leading-relaxed text-pretty text-ink-300">{cs.next}</p>
              </Block>
            </article>
          </div>

          <section className="mt-28 border-t border-white/[0.06] pt-14 pb-24">
            <h2 className="mb-8 text-sm font-medium text-ink-400">{t.more}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/${lang}/projects/${o.slug}`}
                  className="group flex items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-ink-900/50 p-6 transition hover:border-white/[0.18]"
                >
                  <div>
                    <div className="text-xl font-semibold text-ink-100">{o.name}</div>
                    <div className="mt-1 text-sm text-pretty text-ink-400">{o.tagline}</div>
                  </div>
                  <ArrowUpRight size={20} className="shrink-0 text-signal-400 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer dict={dict} />
    </>
  );
}

function Block({ title, index, children }: { title: string; index: string; children: React.ReactNode }) {
  return (
    <Reveal as="section">
      <h2 className="mb-6 flex items-baseline gap-3 text-2xl font-bold tracking-tight text-ink-100">
        <span className="ltr font-mono text-sm font-normal text-ink-400">{index}</span>
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

