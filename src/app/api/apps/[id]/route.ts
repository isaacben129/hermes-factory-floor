import { NextResponse } from "next/server";
import { getRegistry } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split("/").pop();
    if (!id) return NextResponse.json({ error: "No ID provided" }, { status: 400 });
    
    const registry = getRegistry();
    const apps = registry.apps || [];
    const app = apps.find((a: any) => a.id === id) as Record<string, any> | undefined;
    
    if (!app) return NextResponse.json({ error: "App not found" }, { status: 404 });
    
    const appObj: Record<string, any> = { ...app, tasks: [] };
    return NextResponse.json(appObj);
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
