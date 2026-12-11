import { ImageResponse } from "next/og";

export const alt = "David Bismuth — Operations & Data Analyst · Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview card. Kept in English for both locales: the default OG font has no Hebrew glyphs.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(ellipse at 20% 0%, rgba(255,178,36,0.18), transparent 60%), #07090c",
          color: "#e8ebef",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              width: 64,
              height: 64,
              borderRadius: 14,
              border: "3px solid rgba(255,178,36,0.5)",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffbf47",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            DB
          </div>
          <div style={{ fontSize: 30, color: "#9aa4b0" }}>Operations & Data Analyst · Full-Stack Developer</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>David Bismuth</div>
          <div style={{ fontSize: 40, color: "#ffbf47", marginTop: 12 }}>Complex operations → data → systems that ship.</div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 26, color: "#9aa4b0" }}>
          <span>pinukit5.com</span>
          <span>itstash.app</span>
          <span>galshaket.com</span>
        </div>
      </div>
    ),
    size,
  );
}
