import { NextResponse } from "next/server";
import {
  getApps,
  getAccounts,
  getAgents,
  getActivities,
  getResearchArchive,
  getMarketingAccounts,
  getOverviewStats
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const stats = getOverviewStats();
    const apps = getApps();
    const accounts = getAccounts();
    const agents = getAgents();
    const activities = getActivities();
    const research = getResearchArchive();
    const marketing = getMarketingAccounts();

    return NextResponse.json({
      status: "ok",
      stats,
      apps,
      accounts,
      agents: agents.slice(0, 10),
      activities: activities.slice(0, 8),
      research: research.slice(0, 5),
      marketing,
      lastUpdated: new Date().toISOString()
    });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
