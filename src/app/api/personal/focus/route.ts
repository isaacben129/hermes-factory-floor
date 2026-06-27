import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const db = getDb();
    const body = await request.json();
    
    db.prepare(`
      INSERT INTO focus_blocks (app_id, title, start_time, end_time, status)
      VALUES (?, ?, ?, ?, 'scheduled')
    `).run(body.app_id || null, body.title, body.start, body.end);
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
