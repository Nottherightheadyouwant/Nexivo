import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Studio Nexivo | Web Design & SEO Agency in Ahmedabad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#070709",
          padding: "72px",
          color: "#F5F2EB",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(61,90,255,0.35), transparent 45%), radial-gradient(circle at 18% 85%, rgba(95,219,174,0.22), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 52, fontWeight: 800, letterSpacing: "-0.04em" }}>
            <span style={{ color: "#F5F2EB" }}>Nex</span>
            <span style={{ color: "#5FDBAE" }}>ivo.</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              border: "2px solid #5FDBAE",
              color: "#5FDBAE",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            India · London
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.04em", maxWidth: 960 }}>
            Web Design &amp; SEO Agency in Ahmedabad
          </div>
          <div style={{ fontSize: 28, color: "#B1B0BE", maxWidth: 880 }}>
            Fast React websites from ₹7,000 · SEO · Google &amp; Meta Ads · 1:1 with the founders
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #252530",
            paddingTop: 28,
            fontSize: 22,
            color: "#888799",
          }}
        >
          <span>studionexivo.com</span>
          <span style={{ color: "#5FDBAE" }}>Crafting digital presence that connects.</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
