import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const db = getDb();
    const { id } = await params;
    
    db.prepare(`
      UPDATE content_calendar SET status = 'published', published_at = datetime('now')
      WHERE id = ?
    `).run(id);
    
    const item = db.prepare('SELECT * FROM content_calendar WHERE id = ?').get(id) as any;
    db.prepare(`
      INSERT INTO activities (type, message, app_id, metadata)
      VALUES ('content_published', ?, ?, ?)
    `).run(`Published: ${item?.title || id}`, item?.app_id, JSON.stringify({ content_id: id }));
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
