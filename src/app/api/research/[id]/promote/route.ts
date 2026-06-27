import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const db = getDb();
    const { id } = await params;
    
    const report = db.prepare('SELECT * FROM research_reports WHERE id = ?').get(id) as any;
    if (!report) return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    
    const appId = report.niche.replace(/[^a-z0-9]/g, '-');
    
    db.prepare(`
      INSERT INTO apps (id, name, stage, category, monetization, health)
      VALUES (?, ?, 'design', ?, 'subscription', 'grey')
    `).run(appId, report.title, report.niche,);
    
    db.prepare(`
      UPDATE research_reports SET status = 'promoted', promoted_to = ? WHERE id = ?
    `).run(appId, id);
    
    db.prepare(`
      INSERT INTO activities (type, message, metadata)
      VALUES ('research_promoted', ?, ?)
    `).run(`Research "${report.title}" promoted to ideation as app "${appId}"`, JSON.stringify({ research_id: id, app_id: appId }));
    
    return NextResponse.json({ app_id: appId, success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
