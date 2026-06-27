import { NextResponse } from "next/server";

export async function POST() {
  try {
    return NextResponse.json({ status: "published", timestamp: new Date().toISOString() });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
