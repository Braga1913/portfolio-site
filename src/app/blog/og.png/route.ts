import { ImageResponse } from "next/og";
import { ogCard } from "../../_og/card";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    ogCard({
      eyebrow: "PARTHSARTHI.DEV — BLOG",
      title: "NOTES FROM",
      accentTitle: "THE ENGINE ROOM",
    }),
    { width: 1200, height: 630 }
  );
}
