import { NextResponse } from "next/server";
import { getResearchArchive } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const archive = getResearchArchive();
    return NextResponse.json({ archive });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
