import { notFound } from "next/navigation";
import { getDictionary, hasLocale, site } from "@/content";
import { SiteHeader } from "@/components/site-header";
import { Contact, DataOps, Footer, Hero, Journey, Principles, Work } from "@/components/sections";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const props = { dict, lang, links: { linkedin: site.linkedin, cv: site.cv } };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: lang === "he" ? "דוד ביסמוט" : "David Bismuth",
    alternateName: "David Bismuth",
    jobTitle: dict.hero.eyebrow,
    url: `${site.url}/${lang}`,
    sameAs: [site.linkedin, ...dict.work.projects.map((p) => p.url)],
    knowsLanguage: ["he", "en", "fr"],
  };

  return (
    <>
      <SiteHeader lang={lang} nav={dict.nav} isHome />
      <main id="main">
        <Hero {...props} />
        <Work {...props} />
        <DataOps {...props} />
        <Principles {...props} />
        <Journey {...props} />
        <Contact {...props} />
      </main>
      <Footer dict={dict} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
