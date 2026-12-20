import React from "react";
import { supabase } from "@/lib/supabase";
import { fetchCodeforcesData, CF_HANDLE } from "@/lib/codeforces";
import {
  FALLBACK_PROFILE,
  LOCAL_JOURNEY,
  LOCAL_MILESTONES,
  LOCAL_PROJECTS,
  LOCAL_SKILLS,
} from "@/data/portfolio";
import { PortfolioClient } from "@/components/PortfolioClient";
import type { PortfolioData } from "@/types/portfolio";

export const dynamic = "force-dynamic";

async function getPortfolioData(): Promise<PortfolioData> {
  const [supabaseData, codeforces] = await Promise.all([
    (async () => {
      try {
        const [profileRes, journeyRes, milestonesRes, skillsRes, projectsRes] =
          await Promise.all([
            supabase.from("profile").select("*").maybeSingle(),
            supabase
              .from("journey_timeline")
              .select("*")
              .order("sort_order", { ascending: true }),
            supabase.from("milestones").select("*"),
            supabase
              .from("tech_inventory")
              .select("*")
              .order("sort_order", { ascending: true }),
            supabase
              .from("real_projects")
              .select("*")
              .order("id", { ascending: true }),
          ]);

        return {
          profile: profileRes.data ?? FALLBACK_PROFILE,
          journey: [...(journeyRes.data ?? []), ...LOCAL_JOURNEY],
          milestones: [...(milestonesRes.data ?? []), ...LOCAL_MILESTONES],
          techInventory: [...(skillsRes.data ?? []), ...LOCAL_SKILLS],
          projects: [...(projectsRes.data ?? []), ...LOCAL_PROJECTS],
        };
      } catch (err) {
        console.error("Failed to fetch Supabase portfolio data:", err);
        return {
          profile: FALLBACK_PROFILE,
          journey: LOCAL_JOURNEY,
          milestones: LOCAL_MILESTONES,
          techInventory: LOCAL_SKILLS,
          projects: LOCAL_PROJECTS,
        };
      }
    })(),
    fetchCodeforcesData(CF_HANDLE),
  ]);

  return {
    ...supabaseData,
    codeforces,
  };
}

export default async function HomePage() {
  const data = await getPortfolioData();
  return <PortfolioClient data={data} />;
}
