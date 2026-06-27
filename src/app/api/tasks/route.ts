import { NextResponse } from "next/server";
import { getTasks, getApps, getAgents } from "@/lib/db";

export async function GET() {
  try {
    return NextResponse.json(getTasks());
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title || !body.app_id) {
      return NextResponse.json({ error: "title and app_id required" }, { status: 400 });
    }
    return NextResponse.json({ status: "created", id: "task-" + Date.now(), ...body });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
