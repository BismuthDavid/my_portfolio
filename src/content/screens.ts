import type { Locale, ProjectSlug } from "./types";

/**
 * Real screenshots per system (captured with `node scripts/capture.mjs`).
 * A project listed here shows its screenshots; otherwise the illustrative sketch is used.
 * Only add screenshots that contain demo / simulated data — never real client or employee data.
 */
export type Screens = { desktop: string; mobile?: string; alt: Record<Locale, string> };

export const screens: Partial<Record<ProjectSlug, Screens>> = {
  galshaket: {
    desktop: "/projects/galshaket/desktop.webp",
    mobile: "/projects/galshaket/mobile.webp",
    alt: {
      he: "מסך הקיוסק של גל שקט במצב סימולציית אזעקה, עם שעון, זמני שבת וטיקרים של התראות ומבזקים",
      en: "Gal Shaket kiosk screen in alarm-simulation mode, with clock, Shabbat times and alert and news tickers",
    },
  },
};
