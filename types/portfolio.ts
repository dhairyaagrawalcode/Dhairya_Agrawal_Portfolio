/**
 * TypeScript Data Contracts (`types/portfolio.ts`)
 * Defines shared interfaces for Supabase database tables (Profile, JourneyItem,
 * MilestoneItem, TechItem, ProjectItem) and Codeforces API responses.
 */

// User profile row stored in Supabase `profile` table
export interface Profile {
  id?: string | number;
  name: string;
  bio: string;
  college: string;
  timeline_start: string;
  photo_url?: string | null;
  resume_url?: string | null;
}

// Timeline entry from Supabase `journey_timeline` table
export interface JourneyItem {
  id?: string | number;
  period: string;
  type: string;
  role: string;
  institution: string;
  description: string;
  sort_order?: number;
}

export interface MilestoneItem {
  id?: string | number;
  tag: string;
  title: string;
  description: string;
  award: string;
}

export interface TechItem {
  id?: string | number;
  name: string;
  status?: string | null;
  sort_order?: number;
}

// Project record from Supabase `real_projects` table (enriched with optional case-study fields)
export interface ProjectItem {
  id?: string | number;
  title: string;
  description: string;
  git_url: string;
  tech: string[];
  category?: string;
  live_url?: string | null;
  image_url?: string | null;
  problem?: string | null;
  built?: string | null;
  outcome?: string | null;
  year?: string;
}

export interface CFRatingPoint {
  contestId: number;
  contestName: string;
  rank: number;
  ratingUpdateTimeSeconds: number;
  oldRating: number;
  newRating: number;
}

export interface CFSubmissionItem {
  id: number;
  contestId: number;
  index: string;
  name: string;
  rating?: number;
  tags: string[];
  language: string;
  verdict: string;
  creationTimeSeconds: number;
  url: string;
}

// Aggregated Codeforces stats returned by `fetchCodeforcesData`
export interface CodeforcesData {
  handle: string;
  rating: number | null;
  maxRating: number | null;
  rank: string;
  maxRank: string;
  friendOfCount: number;
  contestsCount: number;
  solvedCount: number;
  ratingHistory: CFRatingPoint[];
  recentAccepted: CFSubmissionItem[];
  topTags: { tag: string; count: number }[];
  isLive: boolean;
}

// Complete server-side payload passed from `app/page.tsx` to `PortfolioClient`
export interface PortfolioData {
  profile: Profile | null;
  journey: JourneyItem[];
  milestones: MilestoneItem[];
  techInventory: TechItem[];
  projects: ProjectItem[];
  codeforces: CodeforcesData;
}
