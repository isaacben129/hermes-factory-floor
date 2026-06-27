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
      UPDATE tasks SET status = 'done', progress = 100, outputs = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(JSON.stringify(body.output ? [body.output] : []), id);
    
    db.prepare(`
      UPDATE agents SET capacity_active = MAX(capacity_active - 1, 0), stats_completed = stats_completed + 1, updated_at = datetime('now')
      WHERE id = ?
    `).run(task.assignee);
    
    db.prepare(`
      INSERT INTO activities (type, message, agent_id, app_id, metadata)
      VALUES ('task_completed', ?, ?, ?, ?)
    `).run(body.summary || `Completed: ${task.title}`, task.assignee, task.app_id, JSON.stringify({ task_id: id }));
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
