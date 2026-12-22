import { ImageResponse } from "next/og";

export const alt = "Everwell Behavioral Care — Helping every child grow, connect and thrive.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social share image, generated at build time and inherited by every page. */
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
          background: "#172B3A",
          color: "#F8F6F0",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "rgba(155, 175, 154, 0.22)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 150,
            top: 110,
            width: 120,
            height: 120,
            borderRadius: 9999,
            background: "#E9A18E",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 40 40">
            <path d="M19.6 35.5C9.4 32.6 5.6 22.8 9.8 12.9c6.6 3 10.6 10.4 9.8 22.6Z" fill="#9BAF9A" />
            <path d="M20.4 35.5c10.2-2.9 14-12.7 9.8-22.6-6.6 3-10.6 10.4-9.8 22.6Z" fill="#F8F6F0" />
            <circle cx="20" cy="8.4" r="4.1" fill="#E9A18E" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, letterSpacing: -1 }}>Everwell</div>
            <div style={{ fontSize: 15, letterSpacing: 5, textTransform: "uppercase", opacity: 0.7 }}>
              Behavioral Care
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2 }}>
            Helping every child grow, connect and thrive.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#9BAF9A" }}>
            Compassionate, individualized ABA therapy for families.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
