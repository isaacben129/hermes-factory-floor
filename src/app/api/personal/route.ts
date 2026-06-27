import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const db = getDb();
    
    const decisions = db.prepare(`
      SELECT t.*, a.name as app_name FROM tasks t
      LEFT JOIN apps a ON t.app_id = a.id
      WHERE t.assignee = 'isaac' AND t.status = 'pending_approval'
      ORDER BY t.created_at DESC
    `).all();
    
    const waitingOn = db.prepare(`
      SELECT t.*, a.name as app_name, ag.name as assignee_name, ag.status as agent_status
      FROM tasks t
      LEFT JOIN apps a ON t.app_id = a.id
      LEFT JOIN agents ag ON t.assignee = ag.id
      WHERE t.status IN ('blocked') OR (t.deadline < datetime('now') AND t.status != 'done')
      ORDER BY t.created_at DESC
    `).all();
    
    const focusBlocks = db.prepare(`
      SELECT * FROM focus_blocks
      WHERE date(start_time) >= date('now')
      ORDER BY start_time ASC
      LIMIT 10
    `).all();
    
    return NextResponse.json({ decisions, waitingOn, focusBlocks });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
