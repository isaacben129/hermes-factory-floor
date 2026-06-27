import { NextResponse } from "next/server";
import { getActivities } from "@/lib/db";

export async function GET() {
  try {
    return NextResponse.json(getActivities(50));
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
