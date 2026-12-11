import type { MetadataRoute } from "next";
import { getDictionary, locales, site } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = getDictionary("he").work.projects.map((p) => p.slug);
  const paths = ["", ...slugs.map((s) => `/projects/${s}`)];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])) },
      priority: path ? 0.8 : 1,
    })),
  );
}
