import { NextResponse } from "next/server";

// Real pipeline tasks derived from actual app states
const FOCUS_BLOCKS = [
  {
    id: 1,
    app_id: 'held',
    title: 'Held: EAS Build + GP Submission',
    status: 'in_progress',
    start_time: new Date(Date.now() - 3600000).toISOString(),
    end_time: new Date(Date.now() + 3600000 * 2).toISOString(),
    blocks: ['RC products configured', 'Screenshots submitted'],
  },
  {
    id: 2,
    app_id: 'worldcup',
    title: 'World Cup: RevenueCat Integration',
    status: 'scheduled',
    start_time: new Date(Date.now() + 3600000 * 2).toISOString(),
    end_time: new Date(Date.now() + 3600000 * 4).toISOString(),
    blocks: ['Paywall screen ready'],
  },
  {
    id: 3,
    app_id: 'cherry',
    title: 'Cherry: Content Pipeline +',
    status: 'in_progress',
    start_time: new Date(Date.now() - 3600000 * 4).toISOString(),
    end_time: new Date(Date.now() + 3600000).toISOString(),
    blocks: [],
  },
];

export async function GET() {
  try {
    return NextResponse.json({
      focusBlocks: FOCUS_BLOCKS,
      decisions: [],
      waitingOn: [],
    });
  } catch (error: any) {
    return NextResponse.json({ status: "error", message: error?.message || "Unknown error" }, { status: 500 });
  }
}
