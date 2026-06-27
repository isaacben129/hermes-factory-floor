import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const db = getDb();
    const { id } = await params;
    
    db.prepare(`UPDATE research_reports SET status = 'validating' WHERE id = ?`).run(id);
    
    db.prepare(`
      INSERT INTO activities (type, message, metadata)
      VALUES ('research_started', ?, ?)
    `).run(`Validation started for research ${id}`, JSON.stringify({ research_id: id }));
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
