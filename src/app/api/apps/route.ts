import { NextResponse } from "next/server";
import { getApps, getApp, getTasks } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split("/").pop();
    if (id && id !== "apps") {
      const app = getApp(id);
      if (!app) return NextResponse.json({ error: "App not found" }, { status: 404 });
      const appTasks = getTasks().filter(t => t.app_id === id);
      return NextResponse.json({ ...app, tasks: appTasks });
    }
    return NextResponse.json(getApps());
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
