import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const db = getDb();
    const agents = db.prepare('SELECT * FROM agents ORDER BY name').all();
    return NextResponse.json(agents);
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
      INSERT INTO agents (id, name, role, avatar, status, capabilities, capacity_max, apps)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, body.name, body.role || 'worker', body.avatar || '👷', body.status || 'idle', JSON.stringify(body.capabilities || []), body.capacity || 3, JSON.stringify(body.apps || []));
    
    return NextResponse.json({ id, success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
