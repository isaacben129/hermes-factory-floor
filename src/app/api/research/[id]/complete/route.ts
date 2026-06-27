import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const db = getDb();
    const { id } = await params;
    const body = await request.json();
    
    db.prepare(`
      UPDATE research_reports SET status = 'complete', score = ?, report_path = ?, completed_at = datetime('now')
      WHERE id = ?
    `).run(body.score || null, body.report_path || null, id);
    
    db.prepare(`
      INSERT INTO activities (type, message, metadata)
      VALUES ('research_complete', ?, ?)
    `).run(`Research ${id} complete — Score: ${body.score}/10`, JSON.stringify({ research_id: id, score: body.score }));
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
