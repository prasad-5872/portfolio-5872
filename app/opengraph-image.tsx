import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const runtime = "edge";

export const alt = "K. Penchala Prasad - Engineering Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090b10",
          padding: "64px 72px",
          fontFamily: "system-ui, sans-serif",
          color: "#f1f5f9",
          border: "8px solid #1e2436",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 16px",
              borderRadius: "8px",
              backgroundColor: "#161b27",
              border: "1px solid #333d54",
              color: "#38bdf8",
              fontSize: "18px",
              fontFamily: "monospace",
              fontWeight: 600,
            }}
          >
            <span>K. PENCHALA PRASAD</span>
            <span style={{ color: "#64748b" }}>·</span>
            <span style={{ color: "#94a3b8" }}>PORTFOLIO</span>
          </div>

          <div
            style={{
              fontSize: "16px",
              color: "#64748b",
              fontFamily: "monospace",
            }}
          >
            MITS · B.Tech CSE (3rd Year)
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Learning by building. Growing through problem-solving.
          </div>

          <div
            style={{
              fontSize: "24px",
              color: "#94a3b8",
              lineHeight: 1.4,
            }}
          >
            {siteConfig.supportingLine}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1e2436",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["C", "Java", "Python", "DSA", "Spring Boot", "MySQL"].map((skill) => (
              <div
                key={skill}
                style={{
                  padding: "6px 14px",
                  borderRadius: "6px",
                  backgroundColor: "#10141d",
                  border: "1px solid #222736",
                  color: "#38bdf8",
                  fontSize: "14px",
                  fontFamily: "monospace",
                  fontWeight: 600,
                }}
              >
                {skill}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: "14px",
              color: "#64748b",
              fontFamily: "monospace",
            }}
          >
            penchala-prasad.dev
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
