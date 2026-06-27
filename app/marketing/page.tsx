'use client';

import { useEffect, useState } from 'react';
import { Megaphone, Plus, Heart, Play, Eye, TrendingUp, Clock } from 'lucide-react';
import { safeArray } from '@/lib/safe';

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

interface App {
  id: string;
  name: string;
  stage: string;
  accounts: string[];
}

interface MarketingData {
  accounts: Account[];
  apps: App[];
}

export default function MarketingHub() {
  const [data, setData] = useState<MarketingData>({ accounts: [], apps: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/marketing').then(r => r.json()).then(json => {
      setData({
        accounts: safeArray<Account>(json?.accounts),
        apps: safeArray<App>(json?.apps),
      });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading marketing hub...</div>;

  const activeAccounts = data.accounts.filter(a => a.status === 'active');
  const totalFollowers = activeAccounts.reduce((s, a) => s + a.followers, 0);
  const totalViews = activeAccounts.reduce((s, a) => s + a.views, 0);
  const totalPosts = activeAccounts.reduce((s, a) => s + a.postsThisWeek, 0);

  return (
    <div className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Megaphone size={24} className="text-amber-400" /> Marketing Hub
          </h1>
          <p className="text-sm text-gray-500 mt-1">{activeAccounts.length} active accounts · {totalFollowers.toLocaleString()} total followers</p>
        </div>
        <button className="px-4 py-2 bg-amber-500/20 text-amber-300 rounded-lg text-sm hover:bg-amber-500/30 transition-colors flex items-center gap-2">
          <Plus size={16} /> Create Content
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="factory-card p-4 text-center">
          <div className="text-2xl font-bold text-white">{activeAccounts.length}</div>
          <div className="text-xs text-gray-500">Active Accounts</div>
        </div>
        <div className="factory-card p-4 text-center">
          <div className="text-2xl font-bold text-white">{totalFollowers.toLocaleString()}</div>
          <div className="text-xs text-gray-500">Total Followers</div>
        </div>
        <div className="factory-card p-4 text-center">
          <div className="text-2xl font-bold text-white">{totalViews.toLocaleString()}</div>
          <div className="text-xs text-gray-500">Total Views</div>
        </div>
        <div className="factory-card p-4 text-center">
          <div className="text-2xl font-bold text-white">{totalPosts}</div>
          <div className="text-xs text-gray-500">Posts This Week</div>
        </div>
      </div>

      {/* Account Health */}
      <div className="factory-card p-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
          <TrendingUp size={16} className="text-emerald-400" /> Account Health
        </h2>
        {activeAccounts.length === 0 ? (
          <div className="text-center py-8 text-gray-600 text-sm">No active marketing accounts.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeAccounts.map(account => (
              <div key={account.id} className="p-4 rounded-lg bg-[var(--factory-surface)] hover:bg-[var(--factory-border)]/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-3">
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
                    <div className="text-sm font-bold text-white">{account.totalLikes.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">Likes</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{account.postsThisWeek}</div>
                    <div className="text-xs text-gray-500">Posts/wk</div>
                  </div>
                </div>
                {/* Mini sparkline placeholder */}
                <div className="mt-3 h-8 flex items-end gap-0.5">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-[var(--factory-accent)]/30 rounded-t"
                      style={{ height: `${20 + Math.random() * 80}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
