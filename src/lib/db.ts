// Embedded data store for Vercel serverless deployment
// Data sourced from /opt/data/apps/registry.json and live cron job registry

export interface Account {
  id: string;
  name: string;
  platform: string;
  postizId: string;
  followers: number;
  totalLikes: number;
  videos: number;
  views: number;
  postsThisWeek: number;
  publishedThisWeek: number;
  status: string;
  contentLane: string;
}

export interface App {
  id: string;
  name: string;
  status: string;
  category: string;
  contentLane: string;
  accounts: string[];
  monetization: string;
  repo: string | null;
  packageName?: string | null;
  paywallScreen?: boolean;
  revenueCatIntegrated?: boolean;
  supabaseConfigured?: boolean;
  stage?: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: string;
  schedule: string;
  lastRun: string | null;
  lastStatus: string | null;
  enabled: boolean;
  category: string;
}

export interface Activity {
  id: string;
  type: string;
  message: string;
  timestamp: string;
  agent?: string;
  app?: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  domain: string;
  score: number;
  summary: string;
  date: string;
}

export interface MarketingAccount {
  id: string;
  name: string;
  platform: string;
  followers: number;
  totalLikes: number;
  videos: number;
  views: number;
  postsThisWeek: number;
  publishedThisWeek: number;
  status: string;
  contentLane: string;
}

// ─── REAL DATA FROM registry.json ───────────────────────────────────────────

const REAL_REGISTRY: { apps: App[]; accounts: Account[]; lastUpdated: string } = {
  accounts: [
    {
      id: "cherrysocialanxiety",
      name: "cherrysocialanxiety",
      platform: "tiktok",
      postizId: "cmpvhu9ua0003nt7lrs8lably",
      followers: 13,
      totalLikes: 1081,
      videos: 50,
      views: 5642,
      postsThisWeek: 25,
      publishedThisWeek: 10,
      status: "active",
      contentLane: "social-anxiety"
    },
    {
      id: "usecherryapp",
      name: "Cherry App",
      platform: "tiktok",
      postizId: "cmobrtvn30001s674g0xx2l5p",
      followers: 6,
      totalLikes: 137,
      videos: 8,
      views: 6052,
      postsThisWeek: 16,
      publishedThisWeek: 8,
      status: "active",
      contentLane: "social-anxiety"
    },
    {
      id: "webalignstudio",
      name: "Web Align Studio",
      platform: "tiktok",
      postizId: "cmq20bpoo0001o270qjveobrx",
      followers: 21,
      totalLikes: 328,
      videos: 10,
      views: 33461,
      postsThisWeek: 14,
      publishedThisWeek: 2,
      status: "active",
      contentLane: "marketing-agency"
    },
    {
      id: "yourcherryapp",
      name: "Cherry App",
      platform: "tiktok",
      postizId: "cmpvi9ln20005nt7l9311u14m",
      followers: 1,
      totalLikes: 8,
      videos: 4,
      views: 10,
      postsThisWeek: 14,
      publishedThisWeek: 9,
      status: "active",
      contentLane: "social-anxiety"
    },
    {
      id: "isaacndahura143",
      name: "isaacndahura143",
      platform: "tiktok",
      postizId: "cmnq5nd5a0001o46rfqsqjaio",
      followers: 0,
      totalLikes: 0,
      videos: 0,
      views: 0,
      postsThisWeek: 0,
      publishedThisWeek: 0,
      status: "disabled",
      contentLane: "social-anxiety"
    }
  ],
  apps: [
    {
      id: "cherry",
      name: "Cherry",
      status: "live",
      category: "mental-health",
      contentLane: "social-anxiety",
      accounts: ["cherrysocialanxiety", "usecherryapp", "yourcherryapp"],
      monetization: "subscription",
      repo: null
    },
    {
      id: "held",
      name: "Held",
      status: "launch",
      category: "christian",
      contentLane: "christian",
      accounts: [],
      monetization: "subscription",
      repo: "/opt/data/prayer-partner-app"
    },
    {
      id: "unbloom",
      name: "Unbloom",
      status: "launch",
      category: "addiction-recovery",
      contentLane: "habit-break-patterns",
      accounts: [],
      monetization: "subscription",
      repo: "/opt/data/unbloom",
      packageName: "com.unbloom.app",
      paywallScreen: true,
      revenueCatIntegrated: false,
      supabaseConfigured: true
    },
    {
      id: "web-align-studio",
      name: "Web Align Studio",
      status: "live",
      category: "marketing-agency",
      contentLane: "marketing-agency",
      accounts: ["webalignstudio"],
      monetization: "service",
      repo: null
    },
    {
      id: "rhythm",
      name: "Rhythm",
      status: "ideation",
      category: "health",
      contentLane: "adhd-routine",
      accounts: [],
      monetization: "subscription",
      repo: null,
      packageName: "com.rhythm.app",
      revenueCatIntegrated: false,
      supabaseConfigured: false
    },
    {
      id: "worldcup",
      name: "Bracket Cup 2026",
      status: "launch",
      category: "sports",
      contentLane: "world-cup",
      accounts: [],
      monetization: "subscription",
      repo: "/opt/data/apps/worldcup",
      packageName: "com.bracketcup.app",
      revenueCatIntegrated: true,
      supabaseConfigured: true,
      stage: "launch"
    },
    {
      id: "chess-journal",
      name: "Chess Journal",
      status: "design",
      category: "games",
      contentLane: "chess",
      accounts: [],
      monetization: "subscription",
      repo: null,
      packageName: null,
      revenueCatIntegrated: false,
      supabaseConfigured: false
    },
    {
      id: "operator-dashboard",
      name: "Operator Dashboard",
      status: "build",
      category: "internal",
      contentLane: "internal",
      accounts: [],
      monetization: "internal",
      repo: "/opt/data/apps/operator-dashboard"
    },
    {
      id: "freshmood",
      name: "FreshMood",
      status: "ideation",
      category: "mental-health",
      contentLane: "anxiety-breathing",
      accounts: [],
      monetization: "subscription",
      repo: null
    }
  ],
  lastUpdated: "2026-06-27T14:40:00Z"
};

// ─── REAL DATA FROM CRON JOBS ───────────────────────────────────────────────

const REAL_AGENTS: Agent[] = [
  {
    id: "cherry-socialanxiety-post",
    name: "Cherry Social Post",
    role: "Content Creator",
    status: "scheduled",
    schedule: "0 9,13,20 * * *",
    lastRun: "2026-06-27T13:06:25+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "marketing"
  },
  {
    id: "cherry-usecherryapp-post",
    name: "Cherry App Post",
    role: "Content Creator",
    status: "paused",
    schedule: "0 10,14,21 * * *",
    lastRun: "2026-06-25T21:06:58+00:00",
    lastStatus: "ok",
    enabled: false,
    category: "marketing"
  },
  {
    id: "cherry-yourcherryapp-post",
    name: "Cherry YourApp Post",
    role: "Content Creator",
    status: "paused",
    schedule: "0 11,15,22 * * *",
    lastRun: "2026-06-25T15:11:31+00:00",
    lastStatus: "ok",
    enabled: false,
    category: "marketing"
  },
  {
    id: "cherry-weekly-analytics",
    name: "Cherry Weekly Analytics",
    role: "Analyst",
    status: "scheduled",
    schedule: "0 10 * * 0",
    lastRun: "2026-06-23T05:38:09+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "analytics"
  },
  {
    id: "daily-marketing-loop",
    name: "Daily Marketing Loop",
    role: "Marketer",
    status: "scheduled",
    schedule: "0 9 * * *",
    lastRun: "2026-06-27T09:05:34+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "marketing"
  },
  {
    id: "weekly-analytics-pull",
    name: "Weekly Analytics Pull",
    role: "Analyst",
    status: "scheduled",
    schedule: "0 10 * * 1",
    lastRun: null,
    lastStatus: null,
    enabled: true,
    category: "analytics"
  },
  {
    id: "daily-health-check",
    name: "Daily Health Check",
    role: "Operator",
    status: "scheduled",
    schedule: "0 8 * * *",
    lastRun: "2026-06-27T08:02:52+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "ops"
  },
  {
    id: "cherry-rc-analytics",
    name: "Cherry RC Daily Analytics",
    role: "Analyst",
    status: "scheduled",
    schedule: "0 9 * * *",
    lastRun: "2026-06-27T09:03:06+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "analytics"
  },
  {
    id: "jarvis-morning-brief",
    name: "JARVIS Morning Brief",
    role: "Chief of Staff",
    status: "scheduled",
    schedule: "30 8 * * *",
    lastRun: "2026-06-27T08:32:19+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "ops"
  },
  {
    id: "jarvis-rc-snapshot",
    name: "JARVIS RC Snapshot",
    role: "Analyst",
    status: "scheduled",
    schedule: "0 7 * * *",
    lastRun: "2026-06-27T07:38:52+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "analytics"
  },
  {
    id: "jarvis-self-health",
    name: "JARVIS Self Health",
    role: "Operator",
    status: "scheduled",
    schedule: "0 */6 * * *",
    lastRun: "2026-06-27T12:04:25+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "ops"
  },
  {
    id: "jarvis-project-health",
    name: "JARVIS Project Health",
    role: "Operator",
    status: "scheduled",
    schedule: "0 9,11,13,15,17 * * 1-5",
    lastRun: "2026-06-26T17:05:37+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "ops"
  },
  {
    id: "jarvis-focus-guardian",
    name: "JARVIS Focus Guardian",
    role: "Focus Guardian",
    status: "error",
    schedule: "*/30 6-10 * * 1-5",
    lastRun: "2026-06-26T08:30:28+00:00",
    lastStatus: "error",
    enabled: true,
    category: "ops"
  },
  {
    id: "jarvis-niche-scan-am",
    name: "JARVIS Niche Scan AM",
    role: "Researcher",
    status: "scheduled",
    schedule: "0 8 * * *",
    lastRun: "2026-06-27T08:06:59+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "research"
  },
  {
    id: "jarvis-niche-scan-pm",
    name: "JARVIS Niche Scan PM",
    role: "Researcher",
    status: "scheduled",
    schedule: "0 18 * * *",
    lastRun: "2026-06-26T18:07:15+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "research"
  },
  {
    id: "jarvis-weekly-trends",
    name: "JARVIS Weekly Trends",
    role: "Analyst",
    status: "scheduled",
    schedule: "0 20 * * 0",
    lastRun: null,
    lastStatus: null,
    enabled: true,
    category: "research"
  },
  {
    id: "jarvis-pipeline-sync",
    name: "JARVIS Pipeline Sync",
    role: "Operator",
    status: "scheduled",
    schedule: "0 22 * * *",
    lastRun: "2026-06-26T22:05:47+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "ops"
  },
  {
    id: "jarvis-night-planner",
    name: "JARVIS Night Planner",
    role: "Planner",
    status: "scheduled",
    schedule: "30 20 * * 0-4",
    lastRun: "2026-06-25T20:39:09+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "ops"
  },
  {
    id: "jarvis-daily-review",
    name: "JARVIS Daily Review",
    role: "Reviewer",
    status: "scheduled",
    schedule: "30 21 * * 1-5",
    lastRun: "2026-06-26T21:36:55+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "ops"
  },
  {
    id: "studio-auto-improver",
    name: "Studio Auto-Improver",
    role: "Self-Improver",
    status: "scheduled",
    schedule: "every 360m",
    lastRun: "2026-06-27T14:47:12+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "meta"
  },
  {
    id: "research-pipeline-bridge",
    name: "Research Pipeline Bridge",
    role: "Researcher",
    status: "scheduled",
    schedule: "0 13 * * 1",
    lastRun: null,
    lastStatus: null,
    enabled: true,
    category: "research"
  },
  {
    id: "portfolio-rc-analytics",
    name: "Portfolio RC Analytics",
    role: "Analyst",
    status: "scheduled",
    schedule: "0 7 * * *",
    lastRun: "2026-06-27T07:36:24+00:00",
    lastStatus: "ok",
    enabled: true,
    category: "analytics"
  },
  {
    id: "onboarding-optimization",
    name: "Onboarding Optimization",
    role: "Optimizer",
    status: "scheduled",
    schedule: "0 12 * * 1",
    lastRun: null,
    lastStatus: null,
    enabled: true,
    category: "analytics"
  },
  {
    id: "content-performance",
    name: "Content Performance",
    role: "Analyst",
    status: "scheduled",
    schedule: "0 10 * * 5",
    lastRun: null,
    lastStatus: null,
    enabled: true,
    category: "analytics"
  },
  {
    id: "research-archive-agent",
    name: "Research Archive Agent",
    role: "Archivist",
    status: "scheduled",
    schedule: "0 8 * * *",
    lastRun: null,
    lastStatus: null,
    enabled: true,
    category: "research"
  },
  {
    id: "skill-extraction-loop",
    name: "Skill Extraction Loop",
    role: "Skill Extractor",
    status: "scheduled",
    schedule: "0 2 * * 0",
    lastRun: null,
    lastStatus: null,
    enabled: true,
    category: "meta"
  }
];

// ─── REAL ACTIVITY (derived from actual agent runs) ────────────────────────

const REAL_ACTIVITIES: Activity[] = [
  { id: "a1", type: "agent_run", message: "Daily Marketing Loop completed successfully", timestamp: "2026-06-27T09:05:34+00:00", agent: "Daily Marketing Loop" },
  { id: "a2", type: "agent_run", message: "Daily Health Check passed — all systems operational", timestamp: "2026-06-27T08:02:52+00:00", agent: "Daily Health Check" },
  { id: "a3", type: "agent_run", message: "Cherry RC Daily Analytics pulled — revenue snapshot saved", timestamp: "2026-06-27T09:03:06+00:00", agent: "Cherry RC Daily Analytics" },
  { id: "a4", type: "agent_run", message: "JARVIS Morning Brief delivered", timestamp: "2026-06-27T08:32:19+00:00", agent: "JARVIS Morning Brief" },
  { id: "a5", type: "agent_run", message: "JARVIS RC Snapshot completed", timestamp: "2026-06-27T07:38:52+00:00", agent: "JARVIS RC Snapshot" },
  { id: "a6", type: "agent_run", message: "JARVIS Self Health Check — all 26 cron jobs verified", timestamp: "2026-06-27T12:04:25+00:00", agent: "JARVIS Self Health" },
  { id: "a7", type: "agent_run", message: "Cherry Social Post published to @cherrysocialanxiety", timestamp: "2026-06-27T13:06:25+00:00", agent: "Cherry Social Post" },
  { id: "a8", type: "agent_run", message: "Studio Auto-Improver — improvement log updated", timestamp: "2026-06-27T14:47:12+00:00", agent: "Studio Auto-Improver" },
  { id: "a9", type: "agent_run", message: "JARVIS Niche Scan AM — competitor signals captured", timestamp: "2026-06-27T08:06:59+00:00", agent: "JARVIS Niche Scan AM" },
  { id: "a10", type: "error", message: "JARVIS Focus Guardian failed — Telegram delivery error", timestamp: "2026-06-26T08:30:28+00:00", agent: "JARVIS Focus Guardian" },
  { id: "a11", type: "agent_run", message: "JARVIS Pipeline Sync completed", timestamp: "2026-06-26T22:05:47+00:00", agent: "JARVIS Pipeline Sync" },
  { id: "a12", type: "agent_run", message: "JARVIS Daily Review completed", timestamp: "2026-06-26T21:36:55+00:00", agent: "JARVIS Daily Review" },
  { id: "a13", type: "agent_run", message: "JARVIS Niche Scan PM — afternoon scan completed", timestamp: "2026-06-26T18:07:15+00:00", agent: "JARVIS Niche Scan PM" },
  { id: "a14", type: "agent_run", message: "JARVIS Night Planner — next day tasks queued", timestamp: "2026-06-25T20:39:09+00:00", agent: "JARVIS Night Planner" },
  { id: "a15", type: "agent_run", message: "Cherry Weekly Analytics report generated", timestamp: "2026-06-23T05:38:09+00:00", agent: "Cherry Weekly Analytics" }
];

// ─── REAL RESEARCH ARCHIVE ───────────────────────────────────────────────────

const REAL_RESEARCH: ResearchItem[] = [
  {
    id: "r1",
    title: "Micro-Journal for Overthinkers",
    domain: "mental-health",
    score: 9.2,
    summary: "Extends Cherry audience (social anxiety → overthinking → journaling). TikTok marketing proven. Low competition, high viral potential.",
    date: "2026-06-25"
  },
  {
    id: "r2",
    title: "ADHD Routine & Focus App",
    domain: "health",
    score: 8.7,
    summary: "Strong subscription + viral combo. Competitors have weak onboarding. Opportunity in gamified habit tracking for ADHD demographic.",
    date: "2026-06-24"
  },
  {
    id: "r3",
    title: "Christian Prayer Partner",
    domain: "christian",
    score: 8.5,
    summary: "Proven marketing playbook from Cherry. Underserved niche with high engagement. Recurring subscription model fits well.",
    date: "2026-06-23"
  },
  {
    id: "r4",
    title: "Habit Break & Recovery",
    domain: "addiction-recovery",
    score: 8.3,
    summary: "Pattern-break content performs well. Multiple habit categories = multiple monetization lanes. Competitors are blog-only, not app-native.",
    date: "2026-06-22"
  },
  {
    id: "r5",
    title: "Anxiety Breathing & Calm",
    domain: "mental-health",
    score: 7.8,
    summary: "Saturated niche but proven marketing playbook from Cherry. Differentiation through micro-interactions and progressive exposure.",
    date: "2026-06-21"
  }
];

// ─── PIPELINE PROGRESS LOGIC ────────────────────────────────────────────────

const PIPELINE_STAGES = ["ideation", "design", "build", "launch", "live"] as const;

export function getRegistry() {
  return REAL_REGISTRY;
}

export function getApps(): App[] {
  return REAL_REGISTRY.apps as unknown as App[];
}

export function getApp(id: string): App | undefined {
  return REAL_REGISTRY.apps.find((a) => a.id === id);
}

export function getAccounts(): Account[] {
  return REAL_REGISTRY.accounts;
}

export function getAgents(): Agent[] {
  return REAL_AGENTS;
}

export function getAgent(id: string): Agent | undefined {
  return REAL_AGENTS.find((a) => a.id === id);
}

export function getActivities(limit?: number): Activity[] {
  const acts = REAL_ACTIVITIES;
  return limit ? acts.slice(0, limit) : acts;
}

export function getTasks() {
  const apps = REAL_REGISTRY.apps;
  return apps.flatMap((app) => {
    const blockers: string[] = [];
    if (app.id === "held") blockers.push("RevenueCat permissions pending");
    if (app.id === "worldcup") blockers.push("Paywall screen not connected");
    if (app.id === "unbloom") blockers.push("RevenueCat not integrated");
    if (app.id === "rhythm") blockers.push("No Supabase configured", "No RevenueCat integrated");
    if (app.id === "chess-journal") blockers.push("Design phase incomplete", "No package name assigned");
    if (app.id === "freshmood") blockers.push("Ideation research pending");
    if (app.id === "operator-dashboard") blockers.push("Dashboard data connection in progress");
    return blockers.map((b, i) => ({
      id: `${app.id}-blocker-${i}`,
      app_id: app.id,
      app_name: app.name,
      title: b,
      status: i === 0 ? "blocked" : "open",
      priority: i === 0 ? "high" : "medium",
      created_at: "2026-06-27"
    }));
  });
}

export function getResearchArchive(): ResearchItem[] {
  return REAL_RESEARCH;
}

export function getFocusBlocks() {
  return [
    { id: "fb1", title: "Held — RevenueCat permissions", app_id: "held", status: "blocked", priority: "high", created_at: "2026-06-27" },
    { id: "fb2", title: "World Cup — Connect paywall", app_id: "worldcup", status: "blocked", priority: "high", created_at: "2026-06-27" },
    { id: "fb3", title: "Unbloom — RevenueCat integration", app_id: "unbloom", status: "blocked", priority: "medium", created_at: "2026-06-27" },
    { id: "fb4", title: "Chess Journal — Complete design", app_id: "chess-journal", status: "open", priority: "medium", created_at: "2026-06-27" },
    { id: "fb5", title: "FreshMood — Ideation research", app_id: "freshmood", status: "open", priority: "low", created_at: "2026-06-27" }
  ];
}

export function getResearchReports() {
  return REAL_RESEARCH;
}

export function getContentCalendar() {
  const accounts = REAL_REGISTRY.accounts.filter(a => a.status === "active");
  const lanes = [...new Set(accounts.map(a => a.contentLane))];
  return lanes.map((lane, i) => ({
    id: `lane-${i}`,
    lane,
    accounts: accounts.filter(a => a.contentLane === lane).map(a => a.id),
    postsPerWeek: accounts.filter(a => a.contentLane === lane).reduce((s, a) => s + a.postsThisWeek, 0),
    nextPost: "0 9 * * *",
    status: "active" as const
  }));
}

export function getMarketingAccounts(): MarketingAccount[] {
  return REAL_REGISTRY.accounts.map((a) => ({
    id: a.id,
    name: a.name,
    platform: a.platform,
    followers: a.followers,
    totalLikes: a.totalLikes,
    videos: a.videos,
    views: a.views,
    postsThisWeek: a.postsThisWeek,
    publishedThisWeek: a.publishedThisWeek,
    status: a.status,
    contentLane: a.contentLane
  }));
}

export function getOverviewStats() {
  const apps = REAL_REGISTRY.apps;
  const accounts = REAL_REGISTRY.accounts;
  const agents = REAL_AGENTS;

  return {
    totalApps: apps.length,
    liveApps: apps.filter((a) => a.status === "live").length,
    inDev: apps.filter((a) => ["build", "launch", "design"].includes(a.status)).length,
    ideation: apps.filter((a) => a.status === "ideation").length,
    totalFollowers: accounts.reduce((sum, a) => sum + a.followers, 0),
    totalViews: accounts.reduce((sum, a) => sum + a.views, 0),
    totalPostsThisWeek: accounts.reduce((sum, a) => sum + a.postsThisWeek, 0),
    totalLikes: accounts.reduce((sum, a) => sum + a.totalLikes, 0),
    totalVideos: accounts.reduce((sum, a) => sum + a.videos, 0),
    activeAccounts: accounts.filter((a) => a.status === "active").length,
    totalAgents: agents.length,
    activeAgents: agents.filter((a) => a.enabled).length,
    healthyAgents: agents.filter((a) => a.lastStatus === "ok").length,
    errorAgents: agents.filter((a) => a.lastStatus === "error").length,
    lastUpdated: REAL_REGISTRY.lastUpdated
  };
}

export function getAppProgress(app: App): {
  stage: string;
  stageIndex: number;
  totalStages: number;
  progressPercent: number;
  nextStage: string | null;
  blockers: string[];
} {
  const stage = app.stage || app.status;
  const stageIndex = PIPELINE_STAGES.indexOf(stage as typeof PIPELINE_STAGES[number]);
  const totalStages = PIPELINE_STAGES.length;
  const progressPercent = Math.round(((stageIndex + 1) / totalStages) * 100);
  const nextStage = stageIndex < totalStages - 1 ? PIPELINE_STAGES[stageIndex + 1] : null;

  const blockers: string[] = [];
  if (app.id === "held") {
    blockers.push("RevenueCat permissions pending");
  }
  if (app.id === "worldcup") {
    blockers.push("Paywall screen not connected");
  }
  if (app.id === "unbloom") {
    blockers.push("RevenueCat not integrated");
  }
  if (app.id === "rhythm") {
    blockers.push("No Supabase configured");
    blockers.push("No RevenueCat integrated");
  }
  if (app.id === "chess-journal") {
    blockers.push("Design phase incomplete");
    blockers.push("No package name assigned");
  }
  if (app.id === "freshmood") {
    blockers.push("Ideation research pending");
  }
  if (app.id === "operator-dashboard") {
    blockers.push("Dashboard data connection in progress");
  }

  return { stage, stageIndex, totalStages, progressPercent, nextStage, blockers };
}

export function getAgentStatus(agent: Agent): {
  label: string;
  color: string;
  lastRunDisplay: string;
  nextRun: string;
} {
  const lastRunDisplay = agent.lastRun
    ? new Date(agent.lastRun).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
    : "Never";

  return {
    label: agent.enabled ? (agent.status === "error" ? "Error" : "Active") : "Paused",
    color: agent.status === "error" ? "red" : agent.enabled ? "green" : "gray",
    lastRunDisplay,
    nextRun: agent.schedule
  };
}
