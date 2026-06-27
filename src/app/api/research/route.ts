import { NextResponse } from "next/server";
import { getResearchReports } from "@/lib/db";

export async function GET() {
  try {
    return NextResponse.json(getResearchReports());
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({ status: "created", id: "research-" + Date.now(), ...body });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
