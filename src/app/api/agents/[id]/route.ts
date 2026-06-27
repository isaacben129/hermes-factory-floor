import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const db = getDb();
    const { id } = await params;
    const agent = db.prepare('SELECT * FROM agents WHERE id = ?').get(id);
    if (!agent) return NextResponse.json({ error: 'Agent not found' }, { status: 404 });
    
    const tasks = db.prepare(`
      SELECT t.*, a.name as app_name
      FROM tasks t
      JOIN apps a ON t.app_id = a.id
      WHERE t.assignee = ?
      ORDER BY t.created_at DESC
    `).all(id);
    
    return NextResponse.json({ agent, tasks });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
