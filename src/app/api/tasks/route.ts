import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const appId = searchParams.get('app_id');
    const agentId = searchParams.get('agent_id');
    const stage = searchParams.get('stage');
    const status = searchParams.get('status');
    
    const db = getDb();
    let query = `
      SELECT t.*, a.name as app_name, a.avatar as assignee_avatar, ag.name as assignee_name
      FROM tasks t
      LEFT JOIN apps a ON t.app_id = a.id
      LEFT JOIN agents ag ON t.assignee = ag.id
      WHERE 1=1
    `;
    const params: any[] = [];
    
    if (appId) { query += ' AND t.app_id = ?'; params.push(appId); }
    if (agentId) { query += ' AND t.assignee = ?'; params.push(agentId); }
    if (stage) { query += ' AND t.stage = ?'; params.push(stage); }
    if (status) { query += ' AND t.status = ?'; params.push(status); }
    
    query += ' ORDER BY t.created_at DESC';
    
    const tasks = db.prepare(query).all(...params);
    return NextResponse.json(tasks);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const db = getDb();
    const body = await request.json();
    const id = `task-${Date.now()}`;
    
    db.prepare(`
      INSERT INTO tasks (id, title, description, app_id, stage, assignee, status, priority, deadline)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, body.title, body.description || '', body.app_id, body.stage || 'ideation', body.assignee || null, 'todo', body.priority || 'medium', body.deadline || null);
    
    db.prepare(`
      UPDATE agents SET capacity_active = capacity_active + 1, updated_at = datetime('now')
      WHERE id = ?
    `).run(body.assignee);
    
    db.prepare(`
      INSERT INTO activities (type, message, agent_id, app_id, metadata)
      VALUES ('task_created', ?, ?, ?, ?)
    `).run(`Task "${body.title}" created`, body.assignee || null, body.app_id, JSON.stringify({ task_id: id }));
    
    return NextResponse.json({ id, success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
