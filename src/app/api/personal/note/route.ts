import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const db = getDb();
    const body = await request.json();
    
    db.prepare(`
      INSERT INTO activities (type, message, metadata)
      VALUES ('personal_note', ?, ?)
    `).run(body.text, JSON.stringify({}));
    
    // Append to work-log.md
    const worklogPath = path.join(process.cwd(), '..', '..', 'work-log.md');
    const timestamp = new Date().toISOString().split('T')[0];
    const entry = `## Quick Note — ${timestamp}
${body.text}

`;
    
    try {
      fs.appendFileSync(worklogPath, entry);
    } catch {
      // work-log path might not exist from dashboard cwd
    }
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
