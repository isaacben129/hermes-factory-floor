import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const appId = searchParams.get('app_id');
    
    const db = getDb();
    
    let contentQuery = 'SELECT * FROM content_calendar';
    const params: any[] = [];
    if (appId) { contentQuery += ' WHERE app_id = ?'; params.push(appId); }
    contentQuery += ' ORDER BY scheduled_at ASC';
    
    const content = db.prepare(contentQuery).all(...params);
    const accounts = db.prepare('SELECT * FROM marketing_accounts ORDER BY platform, handle').all();
    
    return NextResponse.json({ content, accounts });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
