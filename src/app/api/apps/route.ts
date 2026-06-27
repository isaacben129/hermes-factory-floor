import { NextResponse } from "next/server";
import { getRegistry } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split("/").pop();
    if (id && id !== "apps") {
      const registry = getRegistry();
      const apps = registry.apps || [];
      const found = apps.find((a: any) => a.id === id);
      if (!found) return NextResponse.json({ error: "App not found" }, { status: 404 });
      const appObj: Record<string, any> = { ...found, tasks: [] };
      return NextResponse.json(appObj);
    }
    return NextResponse.json(getRegistry().apps || []);
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
