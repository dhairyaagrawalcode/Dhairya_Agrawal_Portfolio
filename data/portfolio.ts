import type {
  JourneyItem,
  MilestoneItem,
  Profile,
  ProjectItem,
  TechItem,
} from "@/types/portfolio";

/**
 * ============================================================================
 * 4-YEAR PORTFOLIO CONTENT CONFIG (2026 — 2030)
 * ============================================================================
 * Edit this file anytime over the next 4 years to add new projects, skills,
 * internships, hackathons, or milestones — OR keep managing them in Supabase.
 * Any items added in Supabase automatically merge with or override defaults here.
 */

export const SITE_CONFIG = {
  handle: "dhairyaagrawalcode",
  email: "dhairyaagrawalcode@gmail.com",
  location: "India · IST",
  degree: "B.Tech in Computer Science & AI",
  college: "Newton School of Technology",
  graduationWindow: "2026 — 2030",
  availability: "Open to collaborations & internships",
  statement:
    "Documenting a four-year engineering journey — crafting fast web experiences, sharpening algorithmic thinking on Codeforces, and building in public.",
};

export interface CollegeChapter {
  year: string;
  label: string;
  status: "active" | "upcoming" | "completed";
  focus: string;
}

export const FOUR_YEAR_ROADMAP: CollegeChapter[] = [
  {
    year: "2026 — 27",
    label: "Year 01 · Foundations",
    status: "active",
    focus: "CS fundamentals, DSA & Codeforces contests, full-stack web apps.",
  },
  {
    year: "2027 — 28",
    label: "Year 02 · Systems & Open Source",
    status: "upcoming",
    focus: "Distributed systems, open-source contributions, hackathons & ICPC.",
  },
  {
    year: "2028 — 29",
    label: "Year 03 · Industry & Scale",
    status: "upcoming",
    focus: "Software engineering internships, production architecture & AI tooling.",
  },
  {
    year: "2029 — 30",
    label: "Year 04 · Capstone & Launch",
    status: "upcoming",
    focus: "Flagship engineering products, research, and full-time launch.",
  },
];

export const FALLBACK_PROFILE: Profile = {
  name: "Dhairya Agrawal",
  bio: "B.Tech student at Newton School of Technology building modern web software, competing on Codeforces, and sharing what I learn along the way.",
  college: "Newton School of Technology",
  timeline_start: "August 2026",
  photo_url: null,
};

/**
 * Optional local items: add any extra projects, experience, milestones, or
 * skills here anytime. They will automatically appear alongside Supabase data.
 */
export const LOCAL_PROJECTS: ProjectItem[] = [];
export const LOCAL_JOURNEY: JourneyItem[] = [];
export const LOCAL_MILESTONES: MilestoneItem[] = [];
export const LOCAL_SKILLS: TechItem[] = [];
