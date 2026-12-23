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
 * Set `resume_url` in your Supabase `profile` table to update your resume
 * anytime without committing; `public/resume.pdf` is used as a fallback.
 */

export const SITE_CONFIG = {
  handle: "dhairyaagrawalcode",
  email: "dhairyaagrawalcode@gmail.com",
  resumeUrl: "/resume.pdf",
  location: "India · IST",
  degree: "B.Tech in Computer Science & AI",
  college: "Newton School of Technology",
  graduationWindow: "2026 — 2030",
  availability: "First-Year CS Student · Open to Internships & Collaborations",
  statement:
    "First-year B.Tech CS student — learning in public by shipping real web tools, solving Codeforces problems daily, and turning ideas into working software.",
};

export interface ProjectCaseNotes {
  category: string;
  tagline: string;
  problem: string;
  built: string;
  outcome: string;
  live_url?: string | null;
  image_url?: string | null;
  techOverride?: string[];
}

/**
 * Structured, honest project proof (Tagline + Problem -> What I Built -> Outcome)
 * keyed by project title. Add `live_url` and `image_url` (e.g. `/projects/monodot.png`)
 * as soon as your live demos and screenshots are ready!
 */
export const PROJECT_CASE_NOTES: Record<string, ProjectCaseNotes> = {
  monodot: {
    category: "Web App",
    tagline: "Daily Codeforces practice planner, 14-topic CP roadmap & Gemini hint assistant.",
    problem:
      "Practicing competitive programming consistently is hard when problems are scattered and study plans aren't tailored to your current Codeforces rating.",
    built:
      "Built a Next.js & TypeScript practice app with a 14-topic beginner CP roadmap (0–1900 rating), live Codeforces API progress charts, and Gemini API routes (/api/chat, /api/optimize) for non-spoiler hints and time/space complexity suggestions.",
    outcome:
      "Used daily for personal Codeforces prep alongside live rating/submission tracking. (In progress · private repo.)",
    techOverride: ["Next.js", "TypeScript", "Gemini API", "Supabase"],
  },
  "newton portal hub": {
    category: "Chrome Extension",
    tagline: "Attendance tracker, 75% bunk calculator, and study tasks for Newton School.",
    problem:
      "Newton School students had to manually calculate whether they were safe above the 75% attendance cutoff or how many classes they needed to recover.",
    built:
      "Built a Manifest V3 Chrome extension that auto-syncs live attendance from my.newtonschool.co, calculates exact safe bunks, simulates +1 attend/miss scenarios, and includes a subject-wise study task list and focus timer offline via Chrome Storage.",
    outcome:
      "100+ GitHub clones across Newton School student batches for daily attendance tracking and coursework checklists.",
  },
  peergrid: {
    category: "Full-Stack",
    tagline: "Campus student network connecting Newton School peers across 4 campuses.",
    problem:
      "Students across different campuses lacked a focused place to discover peers by campus, skills, and project interests.",
    built:
      "Built a mobile-friendly Next.js, TypeScript & Supabase web app supporting email sign-in, student profiles, following peers, and sharing project posts and collaboration calls.",
    outcome:
      "Connecting Newton School of Technology students across 4 campuses with end-to-end Supabase auth and Postgres workflows.",
  },
  canvashub: {
    category: "Full-Stack",
    tagline: "Online art gallery and listing platform for independent artists.",
    problem:
      "Independent student artists needed a simple, distraction-free gallery to list original artwork and share portfolio collections online.",
    built:
      "Implemented the gallery browsing UI, artwork listing flows, responsive grid layouts, and Supabase storage/database integration in Next.js.",
    outcome:
      "Completed end-to-end CRUD listing workflows and image-heavy responsive layouts deployed on Next.js.",
  },
  meetwise: {
    category: "Web App",
    tagline: "Turns recorded meeting audio into structured summaries and action items.",
    problem:
      "Reviewing long recorded meetings or study sessions takes too long when you only need key decisions and action items.",
    built:
      "Built the Next.js & React interface for uploading meeting audio, displaying structured summaries and action points, and persisting notes with Supabase.",
    outcome:
      "Delivered a clean upload-to-summary workflow for turning lecture and team call recordings into scannable bullet notes.",
  },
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
    focus: "Backend systems, open-source contributions, hackathons & ICPC.",
  },
  {
    year: "2028 — 29",
    label: "Year 03 · Internships & Production",
    status: "upcoming",
    focus: "Software internships, production web architecture & practical tooling.",
  },
  {
    year: "2029 — 30",
    label: "Year 04 · Capstone & Launch",
    status: "upcoming",
    focus: "Flagship student products, research, and full-time engineering roles.",
  },
];

export const FALLBACK_PROFILE: Profile = {
  name: "Dhairya Agrawal",
  bio: "First-year B.Tech Computer Science student at Newton School of Technology. I build web apps and developer tools, compete regularly on Codeforces, and share what I learn in public.",
  college: "Newton School of Technology",
  timeline_start: "August 2026",
  photo_url: null,
  resume_url: null,
};

/**
 * Optional local items: add any extra projects, experience, milestones, or
 * skills here anytime. They will automatically appear alongside Supabase data.
 */
export const LOCAL_PROJECTS: ProjectItem[] = [];
export const LOCAL_JOURNEY: JourneyItem[] = [];
export const LOCAL_MILESTONES: MilestoneItem[] = [];
export const LOCAL_SKILLS: TechItem[] = [];
