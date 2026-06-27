import { NextResponse } from "next/server";
import { getApps, getApp } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split("/").pop();
    if (id && id !== "apps") {
      const found = getApp(id);
      if (!found) return NextResponse.json({ error: "App not found" }, { status: 404 });
      return NextResponse.json({ ...found, tasks: [] });
    }
    return NextResponse.json(getApps());
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
