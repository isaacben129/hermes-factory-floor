import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const db = getDb();
    const { id } = await params;
    const body = await request.json();
    
    db.prepare(`
      INSERT INTO activities (type, message, metadata)
      VALUES ('research_progress', ?, ?)
    `).run(`Research ${id}: ${body.status}`, JSON.stringify({ research_id: id, step: body.step, status: body.status }));
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
