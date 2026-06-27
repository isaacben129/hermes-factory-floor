import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const db = getDb();
    const body = await request.json();
    const id = `cc-${Date.now()}`;
    
    db.prepare(`
      INSERT INTO content_calendar (id, app_id, account_id, type, title, brief, scheduled_at, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'scheduled')
    `).run(id, body.app_id, body.account_id, body.type, body.title, body.brief || '', body.scheduled_at);
    
    db.prepare(`
      INSERT INTO activities (type, message, app_id, metadata)
      VALUES ('content_scheduled', ?, ?, ?)
    `).run(`Content scheduled: ${body.title}`, body.app_id, JSON.stringify({ content_id: id }));
    
    return NextResponse.json({ id, success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
