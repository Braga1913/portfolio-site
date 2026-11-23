import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Parth Sarthi — Blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FBF7F1",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              background: "#E8A0AC",
            }}
          />
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#8A7A72" }}>
            {"PARTHSARTHI.DEV"}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 800, color: "#2B211E", lineHeight: 1 }}>
            {"NOTES FROM"}
          </div>
          <div style={{ fontSize: 96, fontWeight: 800, color: "#B0677A", lineHeight: 1 }}>
            {"THE ENGINE ROOM"}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#8A7A72" }}>
          {"Animation systems, engine tools, and shipping games."}
        </div>
      </div>
    ),
    { ...size }
  );
}
