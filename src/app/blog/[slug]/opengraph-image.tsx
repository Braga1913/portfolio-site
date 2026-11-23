import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/posts";

export const dynamic = "force-static";

export const alt = "Parth Sarthi — Blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? "Parth Sarthi — Blog";
  const tags = post?.tags?.slice(0, 3) ?? [];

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
            {"PARTHSARTHI.DEV — BLOG"}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: title.length > 60 ? 64 : 82,
              fontWeight: 800,
              color: "#2B211E",
              lineHeight: 1.05,
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                fontSize: 24,
                color: "#B0677A",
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
      </div>
    ),
    { ...size }
  );
}
