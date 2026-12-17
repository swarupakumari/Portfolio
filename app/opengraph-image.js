import { ImageResponse } from "next/og";

// Preview image used when the portfolio link is shared (LinkedIn, Slack, email).
export const alt = "Swarupa Kumari — Full-Stack Engineering, AI Systems & Client Delivery";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "radial-gradient(70% 70% at 80% 0%, #2a2118 0%, #0b0d12 65%)",
          color: "#e8eaef",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 16,
            border: "2px solid #343c4d",
            color: "#e3ad6a",
            fontSize: 28,
            fontWeight: 600,
          }}
        >
          SK
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>Swarupa Kumari</div>
          <div style={{ marginTop: 16, fontSize: 36, color: "#9aa3b4" }}>
            Full-Stack Engineering · AI Systems · Client Delivery
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#e3ad6a" }}>
          React · Node.js · LLM integrations · RAG · Automation
        </div>
      </div>
    ),
    size
  );
}
