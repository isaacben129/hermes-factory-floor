'use client';

import { useEffect, useState } from 'react';
import { Megaphone, Plus, Calendar, Heart, Play, Eye, TrendingUp, Clock } from 'lucide-react';
import { safeArray } from '@/lib/safe';

interface ContentItem {
  id: string;
  app_id: string;
  account_id: string;
  type: string;
  title: string;
  brief: string;
  scheduled_at: string;
  published_at?: string;
  status: string;
  metrics: any;
}

interface Account {
  id: string;
  app_id?: string;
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

function getTypeIcon(type: string) {
  switch (type) {
    case 'video': return '🎬';
    case 'story': return '📊';
    case 'carousel': return '📝';
    default: return '📄';
  }
}

function getTypeColor(type: string) {
  switch (type) {
    case 'video': return 'bg-red-500/20 text-red-300';
    case 'story': return 'bg-blue-500/20 text-blue-300';
    case 'carousel': return 'bg-amber-500/20 text-amber-300';
    default: return 'bg-gray-500/20 text-gray-400';
  }
}

export default function MarketingHub() {
  const [data, setData] = useState<{ content: ContentItem[]; accounts: Account[] }>({ content: [], accounts: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/marketing').then(r => r.json()).then(data => {
      setData({
        content: safeArray<ContentItem>(data?.content),
        accounts: safeArray<Account>(data?.accounts),
      });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading marketing hub...</div>;

  const { content, accounts } = data;
  const published = content.filter(c => c.status === 'published');
  const scheduled = content.filter(c => c.status === 'scheduled');
  const drafts = content.filter(c => c.status === 'draft');

  // Group content by day for calendar
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Megaphone size={24} className="text-amber-400" /> Marketing Hub
          </h1>
          <p className="text-sm text-gray-500 mt-1">Content calendar, publishing, and account health</p>
        </div>
        <button className="px-4 py-2 bg-amber-500/20 text-amber-300 rounded-lg text-sm hover:bg-amber-500/30 transition-colors flex items-center gap-2">
          <Plus size={16} /> Create Content
        </button>
      </div>

      {/* Content Calendar */}
      <div className="factory-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
            <Calendar size={16} /> Content Calendar (This Week)
          </h2>
          <div className="flex gap-2 text-xs text-gray-500">
            <span>🎬 Video</span>
            <span>📊 Story</span>
            <span>📝 Carousel</span>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map(day => {
            const dayContent = content.slice(0, 3); // Simplified: show sample
            return (
              <div key={day} className="min-h-[120px]">
                <div className="text-xs font-medium text-gray-400 mb-2 text-center">{day}</div>
                <div className="space-y-1">
                  {content.filter(c => {
                    if (!c.scheduled_at) return false;
                    const d = new Date(c.scheduled_at);
                    return d.getDay() === days.indexOf(day) + 1 || days.indexOf(day) === 0;
                  }).slice(0, 3).map(item => (
                    <div key={item.id} className={`text-xs p-1.5 rounded ${getTypeColor(item.type)} cursor-pointer hover:opacity-80 transition-opacity`}>
                      <span className="mr-1">{getTypeIcon(item.type)}</span>
                      <span className="truncate block">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Published + Scheduled */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Published This Week */}
        <div className="factory-card p-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
            <Heart size={16} className="text-red-400" /> Published ({published.length})
          </h2>
          <div className="space-y-3">
            {published.map(item => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-[var(--factory-surface)] hover:bg-[var(--factory-border)]/50 transition-colors cursor-pointer">
                <span className="text-lg">{getTypeIcon(item.type)}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">{item.title}</div>
                  <div className="text-xs text-gray-500">{item.account_id}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-emerald-400">{(item.metrics as any)?.views || 0} views</div>
                  <div className="text-xs text-gray-600">{(item.metrics as any)?.likes || 0} likes</div>
                </div>
              </div>
            ))}
            {published.length === 0 && (
              <div className="text-center py-4 text-gray-600 text-sm">No content published this week</div>
            )}
          </div>
        </div>

        {/* Scheduled / Drafts */}
        <div className="factory-card p-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
            <Clock size={16} className="text-blue-400" /> Scheduled & Drafts ({scheduled.length + drafts.length})
          </h2>
          <div className="space-y-3">
            {scheduled.map(item => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-[var(--factory-surface)] hover:bg-[var(--factory-border)]/50 transition-colors">
                <span className="text-lg">{getTypeIcon(item.type)}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">{item.title}</div>
                  <div className="text-xs text-gray-500">
                    {item.scheduled_at ? new Date(item.scheduled_at).toLocaleDateString() : 'No date'}
                  </div>
                </div>
                <button className="px-2 py-1 text-xs bg-emerald-500/20 text-emerald-300 rounded hover:bg-emerald-500/30 transition-colors">
                  <Play size={12} />
                </button>
              </div>
            ))}
            {drafts.map(item => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-[var(--factory-surface)] opacity-70">
                <span className="text-lg">{getTypeIcon(item.type)}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">{item.title}</div>
                  <div className="text-xs text-gray-500">Draft</div>
                </div>
                <button className="px-2 py-1 text-xs bg-[var(--factory-card)] text-gray-400 rounded hover:text-white transition-colors">
                  <Eye size={12} />
                </button>
              </div>
            ))}
            {scheduled.length + drafts.length === 0 && (
              <div className="text-center py-4 text-gray-600 text-sm">No scheduled or draft content</div>
            )}
          </div>
        </div>
      </div>

      {/* Account Health */}
      <div className="factory-card p-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
          <TrendingUp size={16} className="text-emerald-400" /> Account Health
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {accounts.filter(a => a.status === 'active').map(account => (
            <div key={account.id} className="p-4 rounded-lg bg-[var(--factory-surface)] hover:bg-[var(--factory-border)]/50 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-sm font-medium text-white">@{account.handle}</div>
                  <div className="text-xs text-gray-500 capitalize">{account.platform} · {account.content_lane}</div>
                </div>
                <span className={`w-2 h-2 rounded-full ${account.status === 'active' ? 'bg-emerald-500' : 'bg-gray-500'}`} />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-sm font-bold text-white">{account.followers}</div>
                  <div className="text-xs text-gray-500">Followers</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{account.total_likes}</div>
                  <div className="text-xs text-gray-500">Likes</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{account.posts_this_week}</div>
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
      </div>
    </div>
  );
}
