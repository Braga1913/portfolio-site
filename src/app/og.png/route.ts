import { ImageResponse } from "next/og";
import { ogCard } from "../_og/card";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    ogCard({
      eyebrow: "PARTHSARTHI.DEV",
      title: "PARTH SARTHI",
      subtitle: "Animation Programmer & Technical Animator",
      tags: ["Unreal Engine", "C++", "Procedural Animation", "Rigging"],
    }),
    { width: 1200, height: 630 }
  );
}
