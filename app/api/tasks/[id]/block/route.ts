import { NextResponse } from "next/server";
import { getTasks } from "@/lib/db";

export async function GET() {
  try {
    return NextResponse.json(getTasks().filter(t => t.status === "blocked"));
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
