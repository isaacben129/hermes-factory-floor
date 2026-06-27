import { NextResponse } from "next/server";
import { getMarketingAccounts, getApps } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const marketing = getMarketingAccounts();
    const apps = getApps();
    return NextResponse.json({
      accounts: marketing,
      apps,
    });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
