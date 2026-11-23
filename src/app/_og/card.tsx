import type { ReactElement } from "react";

type CardOptions = {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  subtitle?: string;
  tags?: string[];
  titleSize?: number;
};

const CREAM = "#FBF7F1";
const INK = "#2B211E";
const MUTED = "#8A7A72";
const ACCENT = "#B0677A";
const SAKURA = "#E8A0AC";

export function ogCard({
  eyebrow,
  title,
  accentTitle,
  subtitle,
  tags = [],
  titleSize,
}: CardOptions): ReactElement {
  const size = titleSize ?? 82;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: CREAM,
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
            background: SAKURA,
          }}
        />
        <div style={{ fontSize: 22, letterSpacing: 6, color: MUTED }}>
          {eyebrow}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: size, fontWeight: 800, color: INK, lineHeight: 1.05 }}>
          {title}
        </div>
        {accentTitle ? (
          <div style={{ fontSize: size, fontWeight: 800, color: ACCENT, lineHeight: 1.05 }}>
            {accentTitle}
          </div>
        ) : null}
        {subtitle ? (
          <div style={{ fontSize: 34, color: MUTED, marginTop: 18 }}>
            {subtitle}
          </div>
        ) : null}
      </div>

      {tags.length > 0 ? (
        <div style={{ display: "flex", gap: 12 }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                fontSize: 24,
                color: ACCENT,
                background: "#FFFFFF",
                border: "1px solid #EADFD6",
                padding: "10px 20px",
                borderRadius: 999,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: "flex", fontSize: 26, color: MUTED }}>
          {"Animation systems, engine tools, and shipping games."}
        </div>
      )}
    </div>
  );
}
