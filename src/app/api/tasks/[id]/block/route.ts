import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const db = getDb();
    const { id } = await params;
    const body = await request.json();
    
    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as any;
    if (!task) return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    
    db.prepare(`
      UPDATE tasks SET status = 'blocked', updated_at = datetime('now')
      WHERE id = ?
    `).run(id);
    
    db.prepare(`
      UPDATE tasks SET comments = json_insert(comments, '$[#]', json(?)), updated_at = datetime('now')
      WHERE id = ?
    `).run(JSON.stringify({ text: `Blocked: ${body.reason}`, timestamp: new Date().toISOString() }), id);
    
    db.prepare(`
      INSERT INTO activities (type, message, agent_id, app_id, metadata)
      VALUES ('task_blocked', ?, ?, ?, ?)
    `).run(`Blocked: ${task.title} — ${body.reason}`, task.assignee, task.app_id, JSON.stringify({ task_id: id, reason: body.reason }));
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
