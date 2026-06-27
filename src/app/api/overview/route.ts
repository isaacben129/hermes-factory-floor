import { NextResponse } from "next/server";
import { getOverviewData } from "@/lib/db";

export async function GET() {
  try {
    const data = getOverviewData();
    return NextResponse.json({ status: "ok", ...data });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
