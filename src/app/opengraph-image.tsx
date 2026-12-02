import { ImageResponse } from "next/og";

export const alt = "MASUM. — Digital Marketer & Creative Designer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#090B12",
          padding: "64px 72px",
          color: "#F8FAFC",
          border: "1px solid rgba(248, 250, 252, 0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            MASUM<span style={{ color: "#818CF8" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#818CF8",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Digital Marketer &amp; Creative Designer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            Creative Ideas. Digital Impact.
          </div>
          <div style={{ fontSize: 28, color: "#A1A1AA", maxWidth: 860 }}>
            Md. Moshiur Rahaman Masum — Turning Ideas Into Meaningful Digital Experiences.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(248, 250, 252, 0.12)",
            paddingTop: 24,
            fontSize: 20,
            color: "#A1A1AA",
          }}
        >
          <span>Rajshahi, Bangladesh</span>
          <span>SEO · Graphic Design · Prompt Engineering</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
