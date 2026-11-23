export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://parthsarthi.dev"
).replace(/\/$/, "");

export const SITE = {
  url: SITE_URL,
  name: "Parth Sarthi",
  title: "Parth Sarthi — Animation Programmer & Technical Animator",
  description:
    "Portfolio of Parth Sarthi — animation programmer building real-time character systems, procedural rigs, and playful interactive tools.",
  email: "contact@parthsarthi.dev",
  github: "https://github.com/Braga1913",
  linkedin: "https://www.linkedin.com/in/parth-sarthi-9a1143289",
  location: "Navi Mumbai, Maharashtra, India",
  keywords: [
    "Parth Sarthi",
    "animation programmer",
    "technical animator",
    "Unreal Engine",
    "procedural animation",
    "runtime animation",
    "rigging",
    "technical artist",
    "game animation",
    "Navi Mumbai",
    "game development",
  ],
} as const;

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "Animation Programmer & Technical Animator",
  url: SITE_URL,
  image: absoluteUrl("/images/profile.jpg"),
  email: `mailto:${SITE.email}`,
  sameAs: [SITE.github, SITE.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Navi Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Animation Programming",
    "Technical Animation",
    "Procedural Animation",
    "Motion Matching",
    "Runtime Rigs",
    "Unreal Engine",
    "C++",
    "Tool Development",
  ],
} as const;
