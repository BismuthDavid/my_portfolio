"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Dictionary } from "@/content/types";

const POINTS = 32; // half-hour intervals 07:00–23:00
const W = 320;
const H = 120;

// Deterministic pseudo-random so server and client render the same first frame.
const rand = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// A typical service-center day: morning peak, lunch dip, smaller afternoon peak.
const forecastAt = (i: number) => {
  const t = i / (POINTS - 1);
  return 0.18 + 0.62 * Math.exp(-((t - 0.22) ** 2) / 0.012) + 0.38 * Math.exp(-((t - 0.58) ** 2) / 0.02) + 0.06 * Math.sin(t * 9);
};

const toPath = (values: number[]) =>
  values
    .map((v, i) => `${i === 0 ? "M" : "L"}${((i / (POINTS - 1)) * W).toFixed(1)},${(H - v * (H - 12) - 4).toFixed(1)}`)
    .join(" ");

const centers = Array.from({ length: 8 }, (_, i) => i);

export function ControlPanel({ t, rtl }: { t: Dictionary["hero"]["panel"]; rtl: boolean }) {
  const reduce = useReducedMotion();
  const [now, setNow] = useState(19);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setNow((n) => (n >= POINTS - 1 ? 8 : n + 1));
      setTick((k) => k + 1);
    }, 1800);
    return () => clearInterval(id);
  }, [reduce]);

  const forecast = useMemo(() => Array.from({ length: POINTS }, (_, i) => forecastAt(i)), []);
  const actual = useMemo(
    () => forecast.slice(0, now + 1).map((v, i) => Math.max(0.05, v * (0.9 + rand(i + tick * 0.0001) * 0.22))),
    [forecast, now, tick],
  );

  const load = actual[actual.length - 1] / forecast[now];
  const sla = Math.min(97.4, 88 + (1.12 - load) * 40 + rand(tick) * 1.5).toFixed(1);
  const agents = Math.round(120 + forecast[now] * 140);
  const queue = Math.max(0, Math.round((load - 0.96) * 90 + rand(tick + 3) * 6));
  const hh = 7 + Math.floor(now / 2);
  const mm = now % 2 ? "30" : "00";

  const nowX = (now / (POINTS - 1)) * W;
  const nowY = H - actual[actual.length - 1] * (H - 12) - 4;

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/80 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)] backdrop-blur"
      role="img"
      aria-label={`${t.title} · ${t.sim}`}
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-live-400 animate-pulse-dot" />
          <span className="text-[13px] font-medium text-ink-200">{t.title}</span>
        </div>
        <span className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-ink-400">{t.sim}</span>
      </div>

      <div className="grid grid-cols-3 divide-x divide-white/[0.06] border-b border-white/[0.06] rtl:divide-x-reverse">
        {[
          { label: t.sla, value: `${sla}%`, tone: "text-signal-400" },
          { label: t.agents, value: String(agents), tone: "text-ink-100" },
          { label: t.queue, value: String(queue), tone: queue > 8 ? "text-alert-500" : "text-ink-100" },
        ].map((s) => (
          <div key={s.label} className="px-4 py-3">
            <div className="text-[11px] text-ink-400">{s.label}</div>
            <div className={`ltr mt-0.5 font-mono text-xl font-semibold tabular ${s.tone}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="px-4 pt-4 pb-2">
        <div className="mb-2 flex items-center justify-between text-[11px] text-ink-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <span className="h-px w-4 border-t border-dashed border-signal-400" />
              {t.forecast}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-4 rounded bg-data-400" />
              {t.actual}
            </span>
          </div>
          <span>
            {t.interval}{" "}
            <span className="ltr font-mono tabular">
              {String(hh).padStart(2, "0")}:{mm}
            </span>
          </span>
        </div>
        {/* The chart is a time axis, so it always runs left→right regardless of page direction. */}
        <svg viewBox={`0 0 ${W} ${H}`} className="h-32 w-full overflow-visible" aria-hidden>
          <defs>
            <linearGradient id="cp-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="rgb(255 255 255 / 0.05)" />
          ))}
          <path d={toPath(forecast)} fill="none" stroke="#ffbf47" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.8" />
          <motion.path
            d={`${toPath(actual)} L${nowX.toFixed(1)},${H} L0,${H} Z`}
            fill="url(#cp-fill)"
            animate={{ d: `${toPath(actual)} L${nowX.toFixed(1)},${H} L0,${H} Z` }}
            transition={{ duration: 0.6 }}
          />
          <motion.path d={toPath(actual)} fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinejoin="round" animate={{ d: toPath(actual) }} transition={{ duration: 0.6 }} />
          <line x1={nowX} x2={nowX} y1="0" y2={H} stroke="rgb(255 255 255 / 0.15)" strokeDasharray="2 3" />
          <circle cx={nowX} cy={nowY} r="3.5" fill="#60a5fa" />
          <circle cx={nowX} cy={nowY} r="8" fill="#60a5fa" opacity="0.2" className="animate-pulse-dot" style={{ transformOrigin: `${nowX}px ${nowY}px` }} />
        </svg>
      </div>

      <div className="border-t border-white/[0.06] px-4 py-3">
        <div className="mb-2 text-[11px] text-ink-400">{t.centers}</div>
        <div className="grid grid-cols-8 gap-1.5" dir={rtl ? "rtl" : "ltr"}>
          {centers.map((c) => {
            const v = 0.45 + rand(c * 7 + Math.floor(tick / 2)) * 0.5;
            const tone = v > 0.88 ? "bg-signal-500" : "bg-live-500";
            return (
              <div key={c} className="flex flex-col items-center gap-1">
                <div className="flex h-9 w-full items-end overflow-hidden rounded-md bg-white/[0.04]">
                  <motion.div className={`w-full rounded-md ${tone} opacity-80`} animate={{ height: `${v * 100}%` }} transition={{ duration: 0.8 }} />
                </div>
                <span className="ltr font-mono text-[10px] text-ink-400">C{c + 1}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
