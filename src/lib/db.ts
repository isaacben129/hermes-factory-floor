import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = '/opt/data/apps/operator-dashboard/src/data/factory.db';

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (db) return db;
  
  db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  
  // Initialize tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS agents (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'worker',
      avatar TEXT NOT NULL DEFAULT '👷',
      status TEXT NOT NULL DEFAULT 'idle',
      capabilities TEXT NOT NULL DEFAULT '[]',
      current_task TEXT,
      capacity_max INTEGER NOT NULL DEFAULT 3,
      capacity_active INTEGER NOT NULL DEFAULT 0,
      stats_completed INTEGER NOT NULL DEFAULT 0,
      stats_failed INTEGER NOT NULL DEFAULT 0,
      apps TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS apps (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      stage TEXT NOT NULL DEFAULT 'ideation',
      category TEXT,
      monetization TEXT NOT NULL DEFAULT 'subscription',
      health TEXT NOT NULL DEFAULT 'grey',
      accounts TEXT NOT NULL DEFAULT '[]',
      metrics TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      app_id TEXT NOT NULL,
      stage TEXT NOT NULL,
      assignee TEXT,
      status TEXT NOT NULL DEFAULT 'todo',
      priority TEXT NOT NULL DEFAULT 'medium',
      progress INTEGER NOT NULL DEFAULT 0,
      deadline TEXT,
      outputs TEXT NOT NULL DEFAULT '[]',
      comments TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (app_id) REFERENCES apps(id),
      FOREIGN KEY (assignee) REFERENCES agents(id)
    );

    CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      message TEXT NOT NULL,
      agent_id TEXT,
      app_id TEXT,
      metadata TEXT NOT NULL DEFAULT '{}',
      timestamp TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS research_reports (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      niche TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'queued',
      urgency REAL NOT NULL DEFAULT 3.0,
      tam INTEGER DEFAULT 0,
      gaps_found INTEGER DEFAULT 0,
      score REAL,
      promoted_to TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      completed_at TEXT,
      report_path TEXT
    );

    CREATE TABLE IF NOT EXISTS content_calendar (
      id TEXT PRIMARY KEY,
      app_id TEXT NOT NULL,
      account_id TEXT NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      brief TEXT DEFAULT '',
      scheduled_at TEXT,
      published_at TEXT,
      postiz_id TEXT,
      status TEXT NOT NULL DEFAULT 'draft',
      metrics TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (app_id) REFERENCES apps(id)
    );

    CREATE TABLE IF NOT EXISTS marketing_accounts (
      id TEXT PRIMARY KEY,
      app_id TEXT,
      platform TEXT NOT NULL DEFAULT 'tiktok',
      handle TEXT NOT NULL,
      followers INTEGER NOT NULL DEFAULT 0,
      total_likes INTEGER NOT NULL DEFAULT 0,
      videos INTEGER NOT NULL DEFAULT 0,
      views INTEGER NOT NULL DEFAULT 0,
      posts_this_week INTEGER NOT NULL DEFAULT 0,
      published_this_week INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'active',
      content_lane TEXT,
      FOREIGN KEY (app_id) REFERENCES apps(id)
    );

    CREATE TABLE IF NOT EXISTS focus_blocks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      app_id TEXT,
      title TEXT NOT NULL,
      start_time TEXT NOT NULL,
      end_time TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'scheduled',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_tasks_app ON tasks(app_id);
    CREATE INDEX IF NOT EXISTS idx_tasks_assignee ON tasks(assignee);
    CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
    CREATE INDEX IF NOT EXISTS idx_activities_timestamp ON activities(timestamp DESC);
    CREATE INDEX IF NOT EXISTS idx_content_app ON content_calendar(app_id);
  `);
  
  return db;
}
