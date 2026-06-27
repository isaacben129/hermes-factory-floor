'use client';

import { useEffect, useState } from 'react';
import { User, CheckCircle2, Clock, AlertCircle, FileText, Plus, Calendar, Play } from 'lucide-react';
import { safeArray } from '@/lib/safe';

interface FocusBlock {
  id: number;
  app_id: string;
  title: string;
  start_time: string;
  end_time: string;
  status: string;
  blocks?: string[];
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function MyDesk() {
  const [focusBlocks, setFocusBlocks] = useState<FocusBlock[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/personal').then(r => r.json()).then(data => {
      setFocusBlocks(safeArray<FocusBlock>(data?.focusBlocks));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading your desk...</div>;

  return (
    <div className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <User size={24} className="text-blue-400" /> My Desk
          </h1>
          <p className="text-sm text-gray-500 mt-1">Your command center — focus blocks and pipeline status</p>
        </div>
      </div>

      {/* Focus Blocks */}
      <div className="factory-card p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
          <Clock size={16} className="text-blue-400" /> Active Focus Blocks
        </h2>
        <div className="space-y-2">
          {focusBlocks.length === 0 && (
            <div className="text-center py-4 text-gray-600 text-sm">No active focus blocks</div>
          )}
          {focusBlocks.map(block => (
            <div key={block.id} className={`flex items-center gap-4 p-3 rounded-lg ${
              block.status === 'in_progress' ? 'bg-blue-500/10 border border-blue-500/20' :
              block.status === 'completed' ? 'bg-emerald-500/10 border border-emerald-500/20' :
              'bg-[var(--factory-surface)]'
            }`}>
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                block.status === 'completed' ? 'bg-emerald-500/20' :
                block.status === 'in_progress' ? 'bg-blue-500/20' :
                'bg-[var(--factory-border)]'
              }`}>
                {block.status === 'completed' ? <CheckCircle2 size={20} className="text-emerald-400" /> :
                 block.status === 'in_progress' ? <Play size={20} className="text-blue-400" /> :
                 <Clock size={20} className="text-gray-500" />}
              </div>
              <div className="flex-1">
                <div className="text-sm text-white font-medium">{block.title}</div>
                <div className="text-xs text-gray-500">
                  {formatTime(block.start_time)} – {formatTime(block.end_time)}
                  {block.app_id && ` · ${block.app_id}`}
                </div>
                {block.blocks && block.blocks.length > 0 && (
                  <div className="text-xs text-amber-400 mt-1">
                    Blocked: {block.blocks.join(', ')}
                  </div>
                )}
              </div>
              <span className={`text-xs px-2 py-1 rounded ${
                block.status === 'completed' ? 'bg-emerald-500/20 text-emerald-300' :
                block.status === 'in_progress' ? 'bg-blue-500/20 text-blue-300' :
                'bg-gray-500/20 text-gray-400'
              }`}>
                {block.status === 'completed' ? 'Done' : block.status === 'in_progress' ? 'Active' : 'Upcoming'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Pipeline Status */}
      <div className="factory-card p-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
          <AlertCircle size={16} className="text-amber-400" /> Needs Attention
        </h2>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[var(--factory-surface)] border-l-2 border-amber-500">
            <div className="text-sm text-white font-medium">Held needs RC products for EAS build</div>
            <button className="ml-auto px-3 py-1 text-xs bg-amber-500/20 text-amber-300 rounded hover:bg-amber-500/30 transition-colors">
              Configure
            </button>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[var(--factory-surface)] border-l-2 border-blue-500">
            <div className="text-sm text-white font-medium">World Cup needs paywall screen before launch</div>
            <button className="ml-auto px-3 py-1 text-xs bg-blue-500/20 text-blue-300 rounded hover:bg-blue-500/30 transition-colors">
              Configure
            </button>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[var(--factory-surface)] border-l-2 border-purple-500">
            <div className="text-sm text-white font-medium">Cherry content pipeline: 3 posts scheduled this week</div>
            <button className="ml-auto px-3 py-1 text-xs bg-purple-500/20 text-purple-300 rounded hover:bg-purple-500/30 transition-colors">
              View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
