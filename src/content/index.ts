import "server-only";
import he from "./he";
import en from "./en";
import type { Dictionary, Locale } from "./types";

export * from "./types";

const dictionaries: Record<Locale, Dictionary> = { he, en };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  linkedin: "https://www.linkedin.com/in/bismuth-david",
  cv: "/cv/David-Bismuth-CV.pdf",
};
