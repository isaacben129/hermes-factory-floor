import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const appId = searchParams.get('app_id');
    const agentId = searchParams.get('agent_id');
    const type = searchParams.get('type');
    const limit = parseInt(searchParams.get('limit') || '50');
    
    const db = getDb();
    let query = `SELECT * FROM activities WHERE 1=1`;
    const params: any[] = [];
    
    if (appId) { query += ' AND app_id = ?'; params.push(appId); }
    if (agentId) { query += ' AND agent_id = ?'; params.push(agentId); }
    if (type) { query += ' AND type = ?'; params.push(type); }
    
    query += ' ORDER BY timestamp DESC LIMIT ?';
    params.push(limit);
    
    const activities = db.prepare(query).all(...params);
    return NextResponse.json(activities);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const db = getDb();
    const body = await request.json();
    
    db.prepare(`
      INSERT INTO activities (type, message, agent_id, app_id, metadata)
      VALUES (?, ?, ?, ?, ?)
    `).run(body.type || 'info', body.message, body.agent_id || null, body.app_id || null, JSON.stringify(body.metadata || {}));
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
