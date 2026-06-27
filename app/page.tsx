'use client';

import { useEffect, useState } from 'react';
import { Activity, Bot, BarChart3, Clock, AlertTriangle, CheckCircle2, Plus, ExternalLink } from 'lucide-react';
import { safeArray } from '@/lib/safe';

interface App {
  id: string;
  name: string;
  stage: string;
  category: string;
  monetization?: string;
  health: string;
  accounts: any[];
  repo: string | null;
  packageName: string | null;
  revenueCatIntegrated: boolean;
  supabaseConfigured: boolean;
  paywallScreen: boolean;
  contentLane: string;
}

interface Account {
  id: string;
  name: string;
  platform: string;
  handle: string;
  followers: number;
  totalLikes: number;
  videos: number;
  views: number;
  postsThisWeek: number;
  publishedThisWeek: number;
  status: string;
  contentLane: string;
}

interface Stats {
  totalApps: number;
  liveApps: number;
  inDev: number;
  ideation: number;
  totalFollowers: number;
  totalViews: number;
  totalPostsThisWeek: number;
}

interface OverviewData {
  status: string;
  apps: App[];
  accounts: Account[];
  stats: Stats;
  lastUpdated: string | null;
}

const STAGE_ORDER = ['ideation', 'validation', 'design', 'build', 'launch', 'market', 'live', 'analyze', 'iterate'];

function getStageIndex(stage: string): number {
  const idx = STAGE_ORDER.indexOf(stage);
  return idx >= 0 ? idx : 0;
}

function HealthDot({ health }: { health: string }) {
  const colors: Record<string, string> = {
    green: 'bg-emerald-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
    grey: 'bg-gray-500',
  };
  return <span className={`w-2 h-2 rounded-full ${colors[health] || colors.grey}`} />;
}

export default function FactoryOverview() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/overview')
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(json => {
        setData({
          status: json.status || 'ok',
          apps: safeArray<App>(json.apps),
          accounts: safeArray<Account>(json.accounts),
          stats: json.stats || { totalApps: 0, liveApps: 0, inDev: 0, ideation: 0, totalFollowers: 0, totalViews: 0, totalPostsThisWeek: 0 },
          lastUpdated: json.lastUpdated || null,
        });
        setLoading(false);
        setError(null);
      })
      .catch((err) => {
        console.error('Overview fetch failed:', err);
        setError(err.message || 'Failed to load dashboard data');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading factory...</div>;
  }

  const apps = data?.apps || [];
  const stats = data?.stats || { totalApps: 0, liveApps: 0, inDev: 0, ideation: 0, totalFollowers: 0, totalViews: 0, totalPostsThisWeek: 0 };

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            🏭 Hermes Factory Floor
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {stats.totalApps} apps · {stats.liveApps} live · {stats.inDev} in dev · {stats.ideation} in ideation
          </p>
        </div>
        <div className="flex items-center gap-3">
          {error && (
            <span className="text-xs text-amber-400 bg-amber-500/10 px-2 py-1 rounded">⚠ {error}</span>
          )}
          {data?.lastUpdated && (
            <span className="text-xs text-gray-600">
              Updated: {new Date(data.lastUpdated).toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="factory-card p-4 text-center">
          <div className="text-2xl font-bold text-white">{stats.liveApps}</div>
          <div className="text-xs text-gray-500">Live Apps</div>
        </div>
        <div className="factory-card p-4 text-center">
          <div className="text-2xl font-bold text-white">{stats.inDev}</div>
          <div className="text-xs text-gray-500">In Development</div>
        </div>
        <div className="factory-card p-4 text-center">
          <div className="text-2xl font-bold text-white">{stats.totalFollowers.toLocaleString()}</div>
          <div className="text-xs text-gray-500">Total Followers</div>
        </div>
        <div className="factory-card p-4 text-center">
          <div className="text-2xl font-bold text-white">{stats.totalPostsThisWeek}</div>
          <div className="text-xs text-gray-500">Posts This Week</div>
        </div>
      </div>

      {/* Pipeline Overview - Real Apps with Real Progress */}
      <div className="factory-card p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={18} className="text-blue-400" />
          <h2 className="text-sm font-semibold text-gray-300">Pipeline Overview</h2>
        </div>
        {apps.length === 0 ? (
          <p className="text-sm text-gray-500">No apps in pipeline yet.</p>
        ) : (
          <div className="space-y-4">
            {apps.map(app => {
              const stageIdx = getStageIndex(app.stage);
              const progress = Math.round(((stageIdx + 1) / STAGE_ORDER.length) * 100);
              const activeAccounts = app.accounts.filter(a => a.status === 'active');
              const totalFollowers = activeAccounts.reduce((s, a) => s + a.followers, 0);

              return (
                <div key={app.id} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <HealthDot health={app.health} />
                      <span className="text-sm font-medium text-white">{app.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 capitalize">
                        {app.stage}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      {app.revenueCatIntegrated && <span className="text-emerald-400">RC ✓</span>}
                      {app.supabaseConfigured && <span className="text-blue-400">Supabase ✓</span>}
                      {totalFollowers > 0 && <span>{totalFollowers.toLocaleString()} followers</span>}
                      {app.repo && <ExternalLink size={12} className="text-gray-600" />}
                    </div>
                  </div>
                  {/* Progress bar showing pipeline position */}
                  <div className="w-full h-2 bg-[var(--factory-border)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--factory-accent)] rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-600">
                      {app.category} · {app.monetization}
                    </span>
                    <span className="text-xs text-gray-600">{progress}% through pipeline</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Accounts Section */}
      <div className="factory-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity size={18} className="text-emerald-400" />
          <h2 className="text-sm font-semibold text-gray-300">Marketing Accounts</h2>
        </div>
        {(data?.accounts || []).length === 0 ? (
          <p className="text-sm text-gray-500">No marketing accounts configured.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data?.accounts.filter(a => a.status === 'active').map(account => (
              <div key={account.id} className="p-4 rounded-lg bg-[var(--factory-surface)] border border-[var(--factory-border)]">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-sm font-medium text-white">{account.handle}</div>
                    <div className="text-xs text-gray-500 capitalize">{account.platform} · {account.contentLane}</div>
                  </div>
                  <span className={`w-2 h-2 rounded-full ${account.status === 'active' ? 'bg-emerald-500' : 'bg-gray-500'}`} />
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <div className="text-sm font-bold text-white">{account.followers.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">Followers</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{account.videos}</div>
                    <div className="text-xs text-gray-500">Videos</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{account.postsThisWeek}</div>
                    <div className="text-xs text-gray-500">Posts/wk</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
