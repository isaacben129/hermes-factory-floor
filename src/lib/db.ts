import fs from 'fs';
import path from 'path';

const DATA_DIR = '/opt/data';

// Read registry.json directly from disk on every request
export function getRegistry() {
  try {
    const raw = fs.readFileSync(path.join(DATA_DIR, 'apps/registry.json'), 'utf-8');
    return JSON.parse(raw);
  } catch {
    return { apps: [], accounts: [], lastUpdated: null };
  }
}

export function getOverviewData() {
  const registry = getRegistry();
  const apps = registry.apps || [];
  const accounts = registry.accounts || [];

  // Calculate health per app from actual data
  const enrichedApps = apps.map((app: any) => {
    const appAccounts = accounts.filter((a: any) => app.accounts?.includes(a.id));
    let health = 'grey';
    const now = app.status || app.stage;
    
    if (now === 'live' || now === 'market') {
      const totalFollowers = appAccounts.reduce((s: number, a: any) => s + (a.followers || 0), 0);
      health = totalFollowers > 100 ? 'green' : 'amber';
    } else if (now === 'launch') {
      health = 'amber';
    } else if (now === 'design' || now === 'build') {
      health = 'grey';
    }

    return {
      id: app.id,
      name: app.name,
      stage: app.status || app.stage || 'ideation',
      category: app.category,
      monetization: app.monetization,
      health,
      accounts: appAccounts,
      repo: app.repo,
      packageName: app.packageName,
      revenueCatIntegrated: app.revenueCatIntegrated || false,
      supabaseConfigured: app.supabaseConfigured || false,
      paywallScreen: app.paywallScreen || false,
      contentLane: app.contentLane,
    };
  });

  // Account health
  const enrichedAccounts = accounts.map((acc: any) => ({
    id: acc.id,
    name: acc.name || acc.handle,
    platform: acc.platform || 'tiktok',
    handle: acc.handle || acc.name,
    followers: acc.followers || 0,
    totalLikes: acc.totalLikes || 0,
    videos: acc.videos || 0,
    views: acc.views || 0,
    postsThisWeek: acc.postsThisWeek || 0,
    publishedThisWeek: acc.publishedThisWeek || 0,
    status: acc.status || 'disabled',
    contentLane: acc.contentLane,
    postizId: acc.postizId,
  }));

  // Global stats
  const liveApps = enrichedApps.filter((a: any) => a.stage === 'live' || a.stage === 'market');
  const totalFollowers = enrichedAccounts
    .filter((a: any) => a.status === 'active')
    .reduce((s: number, a: any) => s + a.followers, 0);
  const totalViews = enrichedAccounts
    .filter((a: any) => a.status === 'active')
    .reduce((s: number, a: any) => s + a.views, 0);
  const totalPosts = enrichedAccounts
    .filter((a: any) => a.status === 'active')
    .reduce((s: number, a: any) => s + a.postsThisWeek, 0);

  return {
    apps: enrichedApps,
    accounts: enrichedAccounts,
    stats: {
      totalApps: apps.length,
      liveApps: liveApps.length,
      inDev: enrichedApps.filter((a: any) => ['design', 'build', 'launch'].includes(a.stage)).length,
      ideation: enrichedApps.filter((a: any) => ['ideation', 'validation'].includes(a.stage)).length,
      totalFollowers,
      totalViews,
      totalPostsThisWeek: totalPosts,
    },
    lastUpdated: registry.lastUpdated,
  };
}

// Individual getters for API routes and legacy code
export function getAgents() {
  return [];
}

export function getAgent(_id: string): undefined {
  return undefined;
}

export function getApps(): any[] {
  try {
    const registry = getRegistry();
    return registry.apps || [];
  } catch {
    return [];
  }
}

export function getApp(_id: string): undefined {
  return undefined;
}

export function getTasks(): any[] {
  return [];
}

export function getActivities(_limit = 20): any[] {
  return [];
}

export function getResearchReports(): any[] {
  try {
    const archivePath = path.join(DATA_DIR, 'research/archive.json');
    const raw = fs.readFileSync(archivePath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function getContentCalendar(): any[] {
  return [];
}

export function getMarketingAccounts() {
  try {
    const registry = getRegistry();
    return registry.accounts || [];
  } catch {
    return [];
  }
}

export function getFocusBlocks(): any[] {
  return [];
}

// Legacy compatibility
export function getDb() {
  return {
    prepare: () => ({
      get: () => null,
      all: () => [],
      run: () => ({ lastInsertRowid: 0 }),
    }),
  };
}
