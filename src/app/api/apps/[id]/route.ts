import { NextResponse } from "next/server";
import { getApp } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const app = getApp(id);
    if (!app) return NextResponse.json({ error: "App not found" }, { status: 404 });
    return NextResponse.json({ ...app, tasks: [] });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
