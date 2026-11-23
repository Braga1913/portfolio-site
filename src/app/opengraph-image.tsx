import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Parth Sarthi — Animation Programmer & Technical Animator";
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
            {"PARTH SARTHI"}
          </div>
          <div style={{ fontSize: 38, color: "#B0677A", marginTop: 20 }}>
            {"Animation Programmer & Technical Animator"}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["Unreal Engine", "C++", "Procedural Animation", "Rigging"].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                fontSize: 22,
                color: "#4A3B36",
                background: "#FFFFFF",
                border: "1px solid #EADFD6",
                padding: "10px 18px",
                borderRadius: 999,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
