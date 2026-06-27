import { NextResponse } from "next/server";
import { getAgents, getAgent, getTasks, getActivities, getApps } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split("/").pop();
    if (id && id !== "agents") {
      const agent = getAgent(id);
      if (!agent) return NextResponse.json({ error: "Agent not found" }, { status: 404 });
      const agentTasks = getTasks().filter(t => t.assignee === id);
      return NextResponse.json({ ...agent, tasks: agentTasks });
    }
    return NextResponse.json(getAgents());
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
