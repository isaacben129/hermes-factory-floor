import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const db = getDb();
    
    if (id) {
      const app = db.prepare('SELECT * FROM apps WHERE id = ?').get(id);
      if (!app) return NextResponse.json({ error: 'App not found' }, { status: 404 });
      
      const tasks = db.prepare(`
        SELECT t.*, a.name as assignee_name, a.avatar as assignee_avatar
        FROM tasks t
        LEFT JOIN agents a ON t.assignee = a.id
        WHERE t.app_id = ?
        ORDER BY t.created_at DESC
      `).all(id);
      
      return NextResponse.json({ app, tasks });
    }
    
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
