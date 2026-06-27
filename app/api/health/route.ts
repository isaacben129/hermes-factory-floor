import { NextResponse } from "next/server";
import { getAgents, getApps, getTasks, getActivities } from "@/lib/db";

export async function GET() {
  try {
    const agents = getAgents();
    const apps = getApps();
    const tasks = getTasks();
    const activities = getActivities(5);
    return NextResponse.json({
      status: "healthy",
      agents: agents.length,
      apps: apps.length,
      tasks: tasks.length,
      recentActivity: activities.map(a => a.message).slice(0, 3),
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
