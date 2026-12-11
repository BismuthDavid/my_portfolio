import Image from "next/image";
import type { Locale, ProjectSlug } from "@/content/types";
import { screens, type Screens } from "@/content/screens";

const domains: Record<ProjectSlug, string> = { pinukit: "pinukit5.com", itstash: "itstash.app", galshaket: "galshaket.com" };

/**
 * Shows real screenshots when the project has them (see content/screens.ts);
 * otherwise an illustrative, hand-built UI sketch with sample data.
 * No real client, employee or organization data is ever shown on the portfolio.
 */
export function ProjectVisual({ slug, lang }: { slug: ProjectSlug; lang: Locale }) {
  const real = screens[slug];
  if (real) return <RealScreens shots={real} label={domains[slug]} lang={lang} />;
  return (
    <div aria-hidden className="relative h-full w-full select-none overflow-hidden" dir={lang === "he" ? "rtl" : "ltr"}>
      {slug === "pinukit" && <Pinukit lang={lang} />}
      {slug === "itstash" && <ItStash lang={lang} />}
      {slug === "galshaket" && <GalShaket lang={lang} />}
    </div>
  );
}

function Chrome({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="absolute inset-x-5 top-6 bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-ink-900 shadow-2xl transition-transform duration-700 group-hover:-translate-y-1.5 sm:inset-x-8">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3 py-2">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="ltr ms-3 rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-ink-400">{label}</span>
      </div>
      {children}
    </div>
  );
}

/** Real desktop screenshot in a browser frame, with the mobile screenshot in a phone frame on top. */
function RealScreens({ shots, label, lang }: { shots: Screens; label: string; lang: Locale }) {
  return (
    <div className="relative h-full w-full select-none overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(255_178_36/0.12),transparent_60%)]" />
      <Chrome label={label}>
        <div className="relative h-full w-full">
          <Image
            src={shots.desktop}
            alt={shots.alt[lang]}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover object-top"
          />
        </div>
      </Chrome>
      {shots.mobile && (
        <div className="absolute end-4 bottom-[-12%] hidden w-[22%] max-w-36 min-w-24 rounded-[1.4rem] border-[5px] border-ink-700 bg-ink-950 shadow-[0_20px_50px_-10px_rgb(0_0_0/0.9)] transition-transform duration-700 group-hover:-translate-y-2 sm:block sm:end-6">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[1rem]">
            <Image src={shots.mobile} alt="" fill sizes="144px" className="object-cover object-top" />
          </div>
        </div>
      )}
    </div>
  );
}

function Pinukit({ lang }: { lang: Locale }) {
  const he = lang === "he";
  const steps = he ? ["הזמנה", "אישור", "ייצור", "משלוח", "נחתם"] : ["Order", "Approved", "Production", "Delivery", "Signed"];
  const rows = he
    ? [
        ["#2418", "סניף מרכז", "ייצור", 2],
        ["#2417", "אולמות הדר", "משלוח", 3],
        ["#2415", "קפה שדרות", "נחתם", 4],
      ]
    : [
        ["#2418", "Central branch", "Production", 2],
        ["#2417", "Hadar Events", "Delivery", 3],
        ["#2415", "Café Sderot", "Signed", 4],
      ];
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgb(255_178_36/0.16),transparent_60%)]" />
      <Chrome label="pinukit5.com">
        <div className="grid grid-cols-[1fr] gap-3 p-4 sm:grid-cols-[1.4fr_1fr]">
          <div className="space-y-2">
            {rows.map(([id, name, status, step]) => (
              <div key={id as string} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-ink-200">{name}</span>
                  <span className="ltr font-mono text-ink-400">{id}</span>
                </div>
                <div className="mt-2 flex gap-1">
                  {steps.map((s, i) => (
                    <span key={s} className={`h-1 flex-1 rounded-full ${i <= (step as number) ? "bg-signal-500" : "bg-white/10"}`} />
                  ))}
                </div>
                <div className="mt-1.5 text-[10px] text-signal-300">{status}</div>
              </div>
            ))}
          </div>
          <div className="hidden flex-col gap-2 sm:flex">
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
              <div className="text-[10px] text-ink-400">{he ? "תעודת משלוח" : "Delivery note"}</div>
              <svg viewBox="0 0 120 40" className="mt-1 h-10 w-full">
                <path d="M5 30 C 20 5, 30 38, 45 18 S 70 8, 78 26 S 100 30, 115 12" fill="none" stroke="#ffbf47" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <div className="ltr mt-1 font-mono text-[9px] text-ink-400">PDF · 14:32</div>
            </div>
            <div className="flex-1 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
              <div className="text-[10px] text-ink-400">{he ? "תפקידים" : "Roles"}</div>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {(he ? ["מנהל-על", "מנהל", "מפעל", "נהג", "לקוח"] : ["Admin", "Manager", "Factory", "Driver", "Client"]).map((r) => (
                  <span key={r} className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[9px] text-ink-200">{r}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Chrome>
    </>
  );
}

function ItStash({ lang }: { lang: Locale }) {
  const he = lang === "he";
  const items = he
    ? [
        ["LT-0142", "מחשב נייד", "מושאל", "bg-data-400"],
        ["MN-0087", "מסך 27״", "במלאי", "bg-live-400"],
        ["LT-0139", "מחשב נייד", "בתיקון", "bg-signal-500"],
        ["DS-0021", "תחנת עגינה", "במלאי", "bg-live-400"],
      ]
    : [
        ["LT-0142", "Laptop", "On loan", "bg-data-400"],
        ["MN-0087", "27″ monitor", "In stock", "bg-live-400"],
        ["LT-0139", "Laptop", "In repair", "bg-signal-500"],
        ["DS-0021", "Dock", "In stock", "bg-live-400"],
      ];
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgb(96_165_250/0.16),transparent_60%)]" />
      <Chrome label="itstash.app">
        <div className="flex gap-4 p-4">
          <div className="relative hidden size-24 shrink-0 sm:block">
            <svg viewBox="0 0 36 36" className="size-24 -rotate-90">
              <circle cx="18" cy="18" r="14" fill="none" stroke="rgb(255 255 255 / 0.06)" strokeWidth="5" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#4ade80" strokeWidth="5" strokeDasharray="52 88" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#60a5fa" strokeWidth="5" strokeDasharray="26 88" strokeDashoffset="-52" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#ffb224" strokeWidth="5" strokeDasharray="10 88" strokeDashoffset="-78" />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <div className="ltr font-mono text-sm font-semibold text-ink-100">412</div>
                <div className="text-[9px] text-ink-400">{he ? "פריטים" : "assets"}</div>
              </div>
            </div>
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            {items.map(([id, name, status, dot]) => (
              <div key={id} className="flex items-center justify-between gap-2 rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-2 text-[11px]">
                <span className="ltr font-mono text-ink-400">{id}</span>
                <span className="flex-1 truncate text-ink-200">{name}</span>
                <span className="flex items-center gap-1.5 text-ink-300">
                  <span className={`size-1.5 rounded-full ${dot}`} />
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Chrome>
    </>
  );
}

function GalShaket({ lang }: { lang: Locale }) {
  const he = lang === "he";
  const news = he
    ? ["סיכום 24 שעות: 3 התראות באזור הדרום", "עדכון: חזרה לשגרה בכל האזורים", "מבזק: הנחיות פיקוד העורף ללא שינוי"]
    : ["24h summary: 3 alerts in the south", "Update: all areas back to routine", "Flash: Home Front guidance unchanged"];
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(239_68_68/0.16),transparent_60%)]" />
      <Chrome label="galshaket.com">
        <div className="flex flex-col">
          <div className="overflow-hidden border-b border-white/[0.06] bg-white/[0.02] py-1.5" dir="ltr">
            <div className="marquee-track flex w-max animate-marquee gap-8 whitespace-nowrap text-[10px] text-ink-300" dir={he ? "rtl" : "ltr"}>
              {[...news, ...news].map((n, i) => (
                <span key={i}>• {n}</span>
              ))}
            </div>
          </div>
          <div className="m-4 rounded-lg p-4 text-center animate-alert">
            <div className="text-[10px] font-medium tracking-wide text-white/80">{he ? "צבע אדום" : "RED ALERT"}</div>
            <div className="mt-1 text-lg font-bold text-white">{he ? "אזור לדוגמה" : "Sample area"}</div>
            <div className="ltr mt-1 font-mono text-[10px] text-white/70">00:59</div>
          </div>
          <div className="mx-4 grid grid-cols-3 gap-2 pb-4">
            {(he ? ["אזור א׳", "אזור ב׳", "אזור ג׳"] : ["Area A", "Area B", "Area C"]).map((a, i) => (
              <div key={a} className="flex items-center justify-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] py-1.5 text-[10px] text-ink-300">
                <span className={`size-1.5 rounded-full ${i === 0 ? "bg-alert-500" : "bg-live-400"}`} />
                {a}
              </div>
            ))}
          </div>
        </div>
      </Chrome>
    </>
  );
}
