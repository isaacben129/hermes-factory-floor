import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const db = getDb();
    const { id } = await params;
    const body = await request.json();
    
    db.prepare(`
      UPDATE tasks SET status = ?, progress = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(body.status, body.progress ?? 0, id);
    
    if (body.message) {
      db.prepare(`
        UPDATE tasks SET comments = json_insert(comments, '$[#]', json(?)), updated_at = datetime('now')
        WHERE id = ?
      `).run(JSON.stringify({ text: body.message, timestamp: new Date().toISOString() }), id);
    }
    
    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    if (task) {
      db.prepare(`
        INSERT INTO activities (type, message, agent_id, app_id, metadata)
        VALUES ('status_update', ?, ?, ?, ?)
      `).run(body.message || `Task status: ${body.status}`, (task as any).assignee, (task as any).app_id, JSON.stringify({ task_id: id }));
    }
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
