import { NextResponse } from "next/server";
import { getAgents, getAgent } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split("/").pop();
    if (id && id !== "agents") {
      const agent = getAgent(id);
      if (!agent) return NextResponse.json({ error: "Agent not found" }, { status: 404 });
      return NextResponse.json({ ...agent, tasks: [] });
    }
    return NextResponse.json(getAgents());
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
