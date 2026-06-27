import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const db = getDb();
    
    // Check if already seeded
    const agentCount = db.prepare('SELECT COUNT(*) as count FROM agents').get() as { count: number };
    
    if (agentCount.count === 0) {
      // Run seed
      const registryPath = '/opt/data/apps/registry.json';
      const registry = JSON.parse(fs.readFileSync(registryPath, 'utf-8'));
      
      const agentStmt = db.prepare(`
        INSERT OR REPLACE INTO agents (id, name, role, avatar, status, capabilities, capacity_max, apps)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const agents = [
        { id: 'dev-agent', name: 'Ralph', role: 'Developer', avatar: '👷', status: 'working', capabilities: ['code', 'debug', 'deploy'], capacity: 3, apps: ['unbloom', 'held'] },
        { id: 'marketing-agent', name: 'Larry', role: 'Marketer', avatar: '📢', status: 'idle', capabilities: ['content', 'seo', 'social'], capacity: 3, apps: ['cherry', 'web-align-studio'] },
        { id: 'research-agent', name: 'Clara', role: 'Researcher', avatar: '🔬', status: 'idle', capabilities: ['analysis', 'validation', 'trends'], capacity: 2, apps: ['chess-journal'] },
        { id: 'content-agent', name: 'Maya', role: 'Content Creator', avatar: '✍️', status: 'idle', capabilities: ['copywriting', 'video', 'design'], capacity: 3, apps: ['cherry'] },
      ];
      for (const a of agents) {
        agentStmt.run(a.id, a.name, a.role, a.avatar, a.status, JSON.stringify(a.capabilities), a.capacity, JSON.stringify(a.apps));
      }

      const appStmt = db.prepare(`
        INSERT OR REPLACE INTO apps (id, name, stage, category, monetization, health, accounts, metrics)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const appHealth: Record<string, string> = { cherry: 'green', held: 'amber', unbloom: 'amber', 'web-align-studio': 'green' };
      const appStages: Record<string, string> = { cherry: 'market', held: 'launch', unbloom: 'launch', 'web-align-studio': 'market' };
      for (const app of registry.apps) {
        appStmt.run(
          app.id, app.name, appStages[app.id] || 'ideation', app.category, app.monetization,
          appHealth[app.id] || 'grey', JSON.stringify(app.accounts || []),
          JSON.stringify({ downloads: app.id === 'cherry' ? 1247 : 0, revenue: 0, content_per_week: app.id === 'cherry' ? 3 : 0 })
        );
      }

      const acctStmt = db.prepare(`
        INSERT OR REPLACE INTO marketing_accounts (id, app_id, platform, handle, followers, total_likes, videos, views, posts_this_week, published_this_week, status, content_lane)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const acct of registry.accounts) {
        acctStmt.run(
          acct.id, acct.app_id === 'cherry' ? 'cherry' : acct.app_id === 'web-align-studio' ? 'web-align-studio' : null,
          acct.platform, acct.name, acct.followers, acct.totalLikes, acct.videos, acct.views,
          acct.postsThisWeek, acct.publishedThisWeek, acct.status, acct.contentLane
        );
      }

      const taskStmt = db.prepare(`
        INSERT OR REPLACE INTO tasks (id, title, description, app_id, stage, assignee, status, priority, progress)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const tasks = [
        { id: 'task-001', title: 'Wire RevenueCat SDK', description: 'Integrate RC SDK into Unbloom Expo app', app_id: 'unbloom', stage: 'launch', assignee: 'dev-agent', status: 'in_progress', priority: 'high', progress: 80 },
        { id: 'task-002', title: 'Generate App Store screenshots', description: 'Create 5.5" and 6.5" screenshots for Held', app_id: 'held', stage: 'launch', assignee: 'dev-agent', status: 'todo', priority: 'high', progress: 0 },
        { id: 'task-003', title: 'Write store listing copy', description: 'Title, subtitle, description for Held GP listing', app_id: 'held', stage: 'launch', assignee: 'marketing-agent', status: 'done', priority: 'medium', progress: 100 },
        { id: 'task-004', title: 'Cherry content batch', description: 'Create 3 TikTok videos for Cherry week 22', app_id: 'cherry', stage: 'market', assignee: 'content-agent', status: 'in_progress', priority: 'medium', progress: 33 },
        { id: 'task-005', title: 'ASO keyword research', description: 'Research top 10 keywords for Cherry', app_id: 'cherry', stage: 'market', assignee: 'research-agent', status: 'done', priority: 'low', progress: 100 },
        { id: 'task-006', title: 'Chess Journal competitor analysis', description: 'Analyze top 10 chess apps', app_id: 'chess-journal', stage: 'ideation', assignee: 'research-agent', status: 'in_progress', priority: 'high', progress: 60 },
      ];
      for (const t of tasks) {
        taskStmt.run(t.id, t.title, t.description, t.app_id, t.stage, t.assignee, t.status, t.priority, t.progress);
      }

      const actStmt = db.prepare(`INSERT INTO activities (type, message, agent_id, app_id, metadata) VALUES (?, ?, ?, ?, ?)`);
      const activities = [
        { type: 'task_completed', message: 'Research agent completed ASO keyword research', agent_id: 'research-agent', app_id: 'cherry', metadata: { task_id: 'task-005' } },
        { type: 'task_blocked', message: 'Held blocked: needs screenshots for GP submission', agent_id: 'dev-agent', app_id: 'held', metadata: { task_id: 'task-002' } },
        { type: 'task_completed', message: 'Marketing completed Held store listing copy', agent_id: 'marketing-agent', app_id: 'held', metadata: { task_id: 'task-003' } },
        { type: 'content_scheduled', message: 'Cherry TikTok batch scheduled', agent_id: 'content-agent', app_id: 'cherry', metadata: {} },
        { type: 'research_progress', message: 'Chess Journal competitor analysis 60% complete', agent_id: 'research-agent', app_id: 'chess-journal', metadata: { task_id: 'task-006' } },
      ];
      for (const a of activities) {
        actStmt.run(a.type, a.message, a.agent_id, a.app_id, JSON.stringify(a.metadata));
      }

      const researchStmt = db.prepare(`
        INSERT OR REPLACE INTO research_reports (id, title, niche, status, urgency, tam, gaps_found, score, promoted_to)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const reports = [
        { id: 'research-001', title: 'Chess Journal — Social Chess Practice', niche: 'chess', status: 'complete', urgency: 4.2, tam: 1200000, gaps_found: 5, score: 9.2, promoted_to: 'chess-journal' },
        { id: 'research-002', title: 'Habit Breaker — Visual Tree Growth', niche: 'addiction-recovery', status: 'complete', urgency: 3.8, tam: 800000, gaps_found: 4, score: 7.1, promoted_to: 'unbloom' },
        { id: 'research-003', title: 'ADHD Focus Coach', niche: 'adhd-focus', status: 'queued', urgency: 4.5, tam: 3400000, gaps_found: 7, score: null, promoted_to: null },
        { id: 'research-004', title: 'AI Therapy Journal', niche: 'mental-health', status: 'queued', urgency: 4.2, tam: 2100000, gaps_found: 5, score: null, promoted_to: null },
      ];
      for (const r of reports) {
        researchStmt.run(r.id, r.title, r.niche, r.status, r.urgency, r.tam, r.gaps_found, r.score, r.promoted_to);
      }

      const contentStmt = db.prepare(`
        INSERT OR REPLACE INTO content_calendar (id, app_id, account_id, type, title, brief, scheduled_at, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const content = [
        { id: 'cc-001', app_id: 'cherry', account_id: 'cherrysocialanxiety', type: 'video', title: 'Exposure Challenge Day 5', brief: 'Show today\'s exposure exercise', scheduled_at: new Date(today.getTime() + 12 * 3600000).toISOString(), status: 'published' },
        { id: 'cc-002', app_id: 'cherry', account_id: 'usecherryapp', type: 'story', title: '5 Signs You Have Social Anxiety', brief: 'Quick awareness carousel', scheduled_at: new Date(today.getTime() + 24 * 3600000).toISOString(), status: 'scheduled' },
        { id: 'cc-003', app_id: 'cherry', account_id: 'cherrysocialanxiety', type: 'video', title: 'Social Anxiety Myth #3', brief: 'Debunk common myth', scheduled_at: new Date(today.getTime() + 36 * 3600000).toISOString(), status: 'draft' },
        { id: 'cc-004', app_id: 'held', account_id: 'webalignstudio', type: 'carousel', title: 'Prayer Streak Feature', brief: 'Show streak feature demo', scheduled_at: new Date(today.getTime() + 48 * 3600000).toISOString(), status: 'draft' },
      ];
      for (const c of content) {
        contentStmt.run(c.id, c.app_id, c.account_id, c.type, c.title, c.brief, c.scheduled_at, c.status);
      }

      const focusStmt = db.prepare(`
        INSERT OR REPLACE INTO focus_blocks (app_id, title, start_time, end_time, status)
        VALUES (?, ?, ?, ?, ?)
      `);
      const focusBlocks = [
        { app_id: 'cherry', title: 'Fix Postiz MCP + Content Pipeline', start_time: new Date(today.getTime() + 6 * 3600000).toISOString(), end_time: new Date(today.getTime() + 8 * 3600000).toISOString(), status: 'completed' },
        { app_id: 'unbloom', title: 'Wire RevenueCat SDK', start_time: new Date(today.getTime() + 8.25 * 3600000).toISOString(), end_time: new Date(today.getTime() + 10.25 * 3600000).toISOString(), status: 'in_progress' },
        { app_id: 'held', title: 'Store Listing + Screenshots', start_time: new Date(today.getTime() + 10.5 * 3600000).toISOString(), end_time: new Date(today.getTime() + 12 * 3600000).toISOString(), status: 'scheduled' },
      ];
      for (const f of focusBlocks) {
        focusStmt.run(f.app_id, f.title, f.start_time, f.end_time, f.status);
      }
    }

    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
    return NextResponse.json({ status: 'ok', seeded: agentCount.count === 0, tables: (tables as any[]).map(t => t.name) });
  } catch (error: any) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
  }
}
