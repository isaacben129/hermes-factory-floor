import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const db = getDb();
    const apps = db.prepare(`
      SELECT a.*, 
        (SELECT COUNT(*) FROM tasks WHERE app_id = a.id AND status IN ('todo', 'in_progress')) as active_tasks,
        (SELECT COUNT(*) FROM tasks WHERE app_id = a.id AND status = 'done') as completed_tasks
      FROM apps a
      ORDER BY a.name
    `).all();
    return NextResponse.json(apps);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const db = getDb();
    const body = await request.json();
    const id = body.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    
    db.prepare(`
      INSERT INTO apps (id, name, stage, category, monetization, health, metrics)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(id, body.name, body.stage || 'ideation', body.category || null, body.monetization || 'subscription', 'grey', JSON.stringify(body.metrics || {}));
    
    return NextResponse.json({ id, success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
