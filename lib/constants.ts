/**
 * Global Navigation & Social Constants (`lib/constants.ts`)
 * Single source of truth for external social profiles and top-level section anchors.
 */
export interface SocialLinkItem {
  id: "github" | "linkedin" | "codeforces" | "youtube" | "twitter" | "instagram";
  name: string;
  handle: string;
  url: string;
  tagline: string;
  category: "code" | "content" | "social";
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "codeforces",
    name: "Codeforces",
    handle: "dhairyaagrawalcode",
    url: "https://codeforces.com/profile/dhairyaagrawalcode",
    tagline: "Competitive programming contests & algorithmic problem solving.",
    category: "code",
  },
  {
    id: "github",
    name: "GitHub",
    handle: "@dhairyaagrawalcode",
    url: "https://github.com/dhairyaagrawalcode",
    tagline: "Open-source repositories, web apps, and experiments.",
    category: "code",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "@dhairyaagrawal119",
    url: "https://www.youtube.com/@dhairyaagrawal119",
    tagline: "Videos on coding, tech, and documenting the journey.",
    category: "content",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Dhairya Agrawal",
    url: "https://www.linkedin.com/in/dhairya-agrawal-102307341/",
    tagline: "Professional network, updates, and career milestones.",
    category: "social",
  },
  {
    id: "twitter",
    name: "X (Twitter)",
    handle: "@dhairyaagr119",
    url: "https://x.com/dhairyaagr119",
    tagline: "Quick thoughts on software engineering and tech.",
    category: "social",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@dhairyaagrawal199",
    url: "https://www.instagram.com/dhairyaagrawal199/",
    tagline: "Behind the scenes and everyday snapshots.",
    category: "social",
  },
];

// Primary section anchors rendered in Navbar and mobile navigation drawer
export const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Codeforces", href: "#submissions" },
  { label: "Skills", href: "#background" },
  { label: "About", href: "#chronicle" },
  { label: "Contact", href: "#contact" },
];
