import { NextResponse } from "next/server";
import { getTasks } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split("/")[3] || "unknown";
    const tasks = getTasks();
    const task = tasks.find(t => t.id === id);
    if (!task) return NextResponse.json({ error: "Task not found" }, { status: 404 });
    return NextResponse.json(task);
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split("/")[3] || "unknown";
    const body = await request.json();
    return NextResponse.json({ status: "updated", id, ...body });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
