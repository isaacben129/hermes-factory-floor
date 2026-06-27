// In-memory data store - works on Vercel without native modules
// Data persists for the lifetime of the serverless function instance

export interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: string;
  current_task?: string;
  capabilities: string[];
  capacity_max: number;
  capacity_active: number;
  stats_completed: number;
  stats_failed: number;
  apps: string[];
}

export interface App {
  id: string;
  name: string;
  stage: string;
  category: string;
  monetization: string;
  health: string;
  accounts: string[];
  metrics: { downloads: number; revenue: number; content_per_week: number };
}

export interface Task {
  id: string;
  title: string;
  description: string;
  app_id: string;
  stage: string;
  assignee: string | null;
  status: string;
  priority: string;
  progress: number;
  deadline?: string;
  outputs: any[];
  comments: any[];
}

export interface Activity {
  id: number;
  type: string;
  message: string;
  agent_id?: string;
  app_id?: string;
  metadata: Record<string, any>;
  timestamp: string;
}

export interface ResearchReport {
  id: string;
  title: string;
  niche: string;
  status: string;
  urgency: number;
  tam: number;
  gaps_found: number;
  score: number | null;
  promoted_to: string | null;
  created_at: string;
  completed_at?: string;
}

export interface ContentItem {
  id: string;
  app_id: string;
  account_id: string;
  type: string;
  title: string;
  brief: string;
  scheduled_at: string;
  published_at?: string;
  status: string;
  metrics: Record<string, any>;
}

export interface MarketingAccount {
  id: string;
  app_id: string;
  platform: string;
  handle: string;
  followers: number;
  total_likes: number;
  videos: number;
  views: number;
  posts_this_week: number;
  published_this_week: number;
  status: string;
  content_lane: string;
}

export interface FocusBlock {
  id: number;
  app_id: string;
  title: string;
  start_time: string;
  end_time: string;
  status: string;
}

// Seed data
const agents: Agent[] = [
  { id: 'dev-agent', name: 'Ralph', role: 'Developer', avatar: '👷', status: 'working', capabilities: ['code', 'debug', 'deploy'], capacity_max: 3, capacity_active: 2, stats_completed: 47, stats_failed: 3, apps: ['unbloom', 'held'], current_task: 'Wire RevenueCat SDK' },
  { id: 'marketing-agent', name: 'Larry', role: 'Marketer', avatar: '📢', status: 'idle', capabilities: ['content', 'seo', 'social'], capacity_max: 3, capacity_active: 1, stats_completed: 32, stats_failed: 1, apps: ['cherry', 'web-align-studio'] },
  { id: 'research-agent', name: 'Clara', role: 'Researcher', avatar: '🔬', status: 'working', capabilities: ['analysis', 'validation', 'trends'], capacity_max: 2, capacity_active: 2, stats_completed: 28, stats_failed: 0, apps: ['chess-journal'], current_task: 'Chess Journal competitor analysis' },
  { id: 'content-agent', name: 'Maya', role: 'Content Creator', avatar: '✍️', status: 'working', capabilities: ['copywriting', 'video', 'design'], capacity_max: 3, capacity_active: 1, stats_completed: 54, stats_failed: 2, apps: ['cherry'], current_task: 'Cherry TikTok batch' },
];

const apps: App[] = [
  { id: 'cherry', name: 'Cherry', stage: 'market', category: 'mental-health', monetization: 'subscription', health: 'green', accounts: ['cherrysocialanxiety', 'usecherryapp'], metrics: { downloads: 1247, revenue: 890, content_per_week: 3 } },
  { id: 'held', name: 'Held', stage: 'launch', category: 'prayer', monetization: 'subscription', health: 'amber', accounts: ['webalignstudio'], metrics: { downloads: 0, revenue: 0, content_per_week: 0 } },
  { id: 'unbloom', name: 'Unbloom', stage: 'launch', category: 'addiction-recovery', monetization: 'subscription', health: 'amber', accounts: [], metrics: { downloads: 0, revenue: 0, content_per_week: 0 } },
  { id: 'web-align-studio', name: 'Web Align Studio', stage: 'market', category: 'website-builder', monetization: 'subscription', health: 'green', accounts: ['webalignstudio'], metrics: { downloads: 340, revenue: 0, content_per_week: 1 } },
  { id: 'chess-journal', name: 'Chess Journal', stage: 'ideation', category: 'chess', monetization: 'subscription', health: 'grey', accounts: [], metrics: { downloads: 0, revenue: 0, content_per_week: 0 } },
  { id: 'freshmood', name: 'FreshMood', stage: 'ideation', category: 'mental-health', monetization: 'subscription', health: 'grey', accounts: [], metrics: { downloads: 0, revenue: 0, content_per_week: 0 } },
];

const tasks: Task[] = [
  { id: 'task-001', title: 'Wire RevenueCat SDK', description: 'Integrate RC SDK into Unbloom Expo app', app_id: 'unbloom', stage: 'launch', assignee: 'dev-agent', status: 'in_progress', priority: 'high', progress: 80, outputs: [], comments: [] },
  { id: 'task-002', title: 'Generate App Store screenshots', description: 'Create 5.5" and 6.5" screenshots for Held', app_id: 'held', stage: 'launch', assignee: 'dev-agent', status: 'todo', priority: 'high', progress: 0, outputs: [], comments: [] },
  { id: 'task-003', title: 'Write store listing copy', description: 'Title, subtitle, description for Held GP listing', app_id: 'held', stage: 'launch', assignee: 'marketing-agent', status: 'done', priority: 'medium', progress: 100, outputs: [], comments: [] },
  { id: 'task-004', title: 'Cherry content batch', description: 'Create 3 TikTok videos for Cherry week 22', app_id: 'cherry', stage: 'market', assignee: 'content-agent', status: 'in_progress', priority: 'medium', progress: 33, outputs: [], comments: [] },
  { id: 'task-005', title: 'ASO keyword research', description: 'Research top 10 keywords for Cherry', app_id: 'cherry', stage: 'market', assignee: 'research-agent', status: 'done', priority: 'low', progress: 100, outputs: [], comments: [] },
  { id: 'task-006', title: 'Chess Journal competitor analysis', description: 'Analyze top 10 chess apps', app_id: 'chess-journal', stage: 'ideation', assignee: 'research-agent', status: 'in_progress', priority: 'high', progress: 60, outputs: [], comments: [] },
];

const activities: Activity[] = [
  { id: 1, type: 'task_completed', message: 'Research agent completed ASO keyword research', agent_id: 'research-agent', app_id: 'cherry', metadata: { task_id: 'task-005' }, timestamp: new Date(Date.now() - 3600000 * 2).toISOString() },
  { id: 2, type: 'task_blocked', message: 'Held blocked: needs screenshots for GP submission', agent_id: 'dev-agent', app_id: 'held', metadata: { task_id: 'task-002' }, timestamp: new Date(Date.now() - 3600000 * 4).toISOString() },
  { id: 3, type: 'task_completed', message: 'Marketing completed Held store listing copy', agent_id: 'marketing-agent', app_id: 'held', metadata: { task_id: 'task-003' }, timestamp: new Date(Date.now() - 3600000 * 8).toISOString() },
  { id: 4, type: 'content_scheduled', message: 'Cherry TikTok batch scheduled', agent_id: 'content-agent', app_id: 'cherry', metadata: {}, timestamp: new Date(Date.now() - 3600000 * 12).toISOString() },
  { id: 5, type: 'research_progress', message: 'Chess Journal competitor analysis 60% complete', agent_id: 'research-agent', app_id: 'chess-journal', metadata: { task_id: 'task-006' }, timestamp: new Date(Date.now() - 3600000 * 24).toISOString() },
];

const researchReports: ResearchReport[] = [
  { id: 'research-001', title: 'Chess Journal — Social Chess Practice', niche: 'chess', status: 'complete', urgency: 4.2, tam: 1200000, gaps_found: 5, score: 9.2, promoted_to: 'chess-journal', created_at: '2026-06-20T10:00:00Z', completed_at: '2026-06-25T14:00:00Z' },
  { id: 'research-002', title: 'Habit Breaker — Visual Tree Growth', niche: 'addiction-recovery', status: 'complete', urgency: 3.8, tam: 800000, gaps_found: 4, score: 7.1, promoted_to: 'unbloom', created_at: '2026-06-15T10:00:00Z', completed_at: '2026-06-22T16:00:00Z' },
  { id: 'research-003', title: 'ADHD Focus Coach', niche: 'adhd-focus', status: 'queued', urgency: 4.5, tam: 3400000, gaps_found: 7, score: null, promoted_to: null, created_at: '2026-06-26T08:00:00Z' },
  { id: 'research-004', title: 'AI Therapy Journal', niche: 'mental-health', status: 'queued', urgency: 4.2, tam: 2100000, gaps_found: 5, score: null, promoted_to: null, created_at: '2026-06-27T09:00:00Z' },
];

const contentCalendar: ContentItem[] = [
  { id: 'cc-001', app_id: 'cherry', account_id: 'cherrysocialanxiety', type: 'video', title: 'Exposure Challenge Day 5', brief: "Show today's exposure exercise", scheduled_at: new Date(Date.now() + 12 * 3600000).toISOString(), status: 'published', metrics: {} },
  { id: 'cc-002', app_id: 'cherry', account_id: 'usecherryapp', type: 'story', title: '5 Signs You Have Social Anxiety', brief: 'Quick awareness carousel', scheduled_at: new Date(Date.now() + 24 * 3600000).toISOString(), status: 'scheduled', metrics: {} },
  { id: 'cc-003', app_id: 'cherry', account_id: 'cherrysocialanxiety', type: 'video', title: 'Social Anxiety Myth #3', brief: 'Debunk common myth', scheduled_at: new Date(Date.now() + 36 * 3600000).toISOString(), status: 'draft', metrics: {} },
  { id: 'cc-004', app_id: 'held', account_id: 'webalignstudio', type: 'carousel', title: 'Prayer Streak Feature', brief: 'Show streak feature demo', scheduled_at: new Date(Date.now() + 48 * 3600000).toISOString(), status: 'draft', metrics: {} },
];

const marketingAccounts: MarketingAccount[] = [
  { id: 'cherrysocialanxiety', app_id: 'cherry', platform: 'tiktok', handle: '@cherrysocialanxiety', followers: 12400, total_likes: 45000, videos: 23, views: 180000, posts_this_week: 3, published_this_week: 3, status: 'active', content_lane: 'exposure-challenge' },
  { id: 'usecherryapp', app_id: 'cherry', platform: 'instagram', handle: '@usecherryapp', followers: 3200, total_likes: 12000, videos: 8, views: 45000, posts_this_week: 1, published_this_week: 1, status: 'active', content_lane: 'testimonials' },
  { id: 'webalignstudio', app_id: 'web-align-studio', platform: 'tiktok', handle: '@webalignstudio', followers: 890, total_likes: 2100, videos: 4, views: 12000, posts_this_week: 1, published_this_week: 0, status: 'active', content_lane: 'prayer-features' },
];

const focusBlocks: FocusBlock[] = [
  { id: 1, app_id: 'cherry', title: 'Fix Postiz MCP + Content Pipeline', start_time: new Date(Date.now() - 3600000 * 2).toISOString(), end_time: new Date(Date.now() - 3600000).toISOString(), status: 'completed' },
  { id: 2, app_id: 'unbloom', title: 'Wire RevenueCat SDK', start_time: new Date(Date.now() - 3600000).toISOString(), end_time: new Date(Date.now() + 3600000).toISOString(), status: 'in_progress' },
  { id: 3, app_id: 'held', title: 'Store Listing + Screenshots', start_time: new Date(Date.now() + 3600000).toISOString(), end_time: new Date(Date.now() + 3600000 * 3).toISOString(), status: 'scheduled' },
];

// Data access helpers
export function getAgents(): Agent[] { return agents; }
export function getAgent(id: string): Agent | undefined { return agents.find(a => a.id === id); }
export function getApps(): App[] { return apps; }
export function getApp(id: string): App | undefined { return apps.find(a => a.id === id); }
export function getTasks(): Task[] { return tasks; }
export function getActivities(limit = 20): Activity[] { return activities.slice(0, limit); }
export function getResearchReports(): ResearchReport[] { return researchReports; }
export function getContentCalendar(): ContentItem[] { return contentCalendar; }
export function getMarketingAccounts(): MarketingAccount[] { return marketingAccounts; }
export function getFocusBlocks(): FocusBlock[] { return focusBlocks; }

export function getOverviewData() {
  return {
    agents,
    apps,
    activities: activities.slice(0, 10),
    stats: {
      activeTasks: tasks.filter(t => t.status === 'in_progress').length,
      completedToday: tasks.filter(t => t.status === 'done').length,
      onlineAgents: agents.filter(a => a.status !== 'idle').length,
    },
    research: researchReports.slice(0, 5),
    content: contentCalendar.slice(0, 10),
    accounts: marketingAccounts,
    focusBlocks,
  };
}
