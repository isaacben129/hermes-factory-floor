import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const db = getDb();
    const reports = db.prepare('SELECT * FROM research_reports ORDER BY urgency DESC').all();
    return NextResponse.json(reports);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const db = getDb();
    const body = await request.json();
    const id = `research-${Date.now()}`;
    
    db.prepare(`
      INSERT INTO research_reports (id, title, niche, status, urgency, tam, gaps_found)
      VALUES (?, ?, ?, 'queued', ?, ?, ?)
    `).run(id, body.query || body.title, body.niche || 'general', body.urgency || 3.0, body.tam || 0, body.gaps_found || 0);
    
    db.prepare(`
      INSERT INTO activities (type, message, metadata)
      VALUES ('research_queued', ?, ?)
    `).run(`Research queued: ${body.query || body.title}`, JSON.stringify({ research_id: id }));
    
    return NextResponse.json({ id, success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
