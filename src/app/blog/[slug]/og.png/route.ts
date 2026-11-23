import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/posts";
import { ogCard } from "../../../_og/card";

export const dynamic = "force-static";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? "Parth Sarthi — Blog";

  return new ImageResponse(
    ogCard({
      eyebrow: "PARTHSARTHI.DEV — BLOG",
      title,
      titleSize: title.length > 60 ? 60 : 78,
      tags: post?.tags?.slice(0, 3) ?? [],
    }),
    { width: 1200, height: 630 }
  );
}
