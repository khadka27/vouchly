import { ImageResponse } from "next/og";
import { SITE_META } from "@/lib/plans";

export const alt = SITE_META.title;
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
          background: "linear-gradient(135deg, #0B1020 0%, #1E1B4B 60%, #4F46E5 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          color: "#F1F5F9",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #4F46E5 0%, #8B5CF6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            V
          </div>
          <span style={{ fontSize: "32px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Vouchly
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            {SITE_META.h1}
          </div>
          <div style={{ fontSize: "26px", lineHeight: 1.4, color: "#CBD5E1" }}>
            {SITE_META.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A5B4FC",
          }}
        >
          <span>Email-verified real customer reviews</span>
          <span>Free to start &bull; Built for US small businesses</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
