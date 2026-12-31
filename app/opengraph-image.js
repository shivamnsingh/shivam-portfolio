import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// @vercel/og's Node asset-path handling produces invalid URLs on Windows.
export const runtime = "edge";

// Social sharing card, rendered on demand by the Edge runtime.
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
          padding: "72px 80px",
          background: "#F6F5F1",
          color: "#121212",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#0016EC" }} />
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>
            Data Scientist · ML &amp; LLM Applications
          </div>
          <div style={{ fontSize: 30, color: "#5C5B57" }}>{site.disciplines.join("  ·  ")}</div>
        </div>
      </div>
    ),
    size
  );
}
