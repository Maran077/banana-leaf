import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background: "#12301A",
          color: "#FBF5E6",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 30, color: "#E3A81C", letterSpacing: 6 }}>பனானா லீப் · TRICHY</div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, marginTop: 12 }}>
          Banana Leaf Highland Restaurant
        </div>
        <div style={{ fontSize: 30, marginTop: 20, opacity: 0.9 }}>
          Family restaurant · Annamalai Nagar, Karur Bypass Rd · 3.9 ★ (3,207 reviews)
        </div>
      </div>
    ),
    { ...size }
  );
}
