import { NextResponse } from "next/server";
import { getApps, getAppProgress } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const apps = getApps();
    const tasks = apps.flatMap(app => {
      const progress = getAppProgress(app);
      return progress.blockers.map((blocker, i) => ({
        id: `${app.id}-blocker-${i}`,
        app_id: app.id,
        app_name: app.name,
        title: blocker,
        status: "open",
        priority: i === 0 ? "high" : "medium",
        created_at: "2026-06-27"
      }));
    });
    return NextResponse.json(tasks);
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
