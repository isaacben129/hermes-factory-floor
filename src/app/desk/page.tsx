'use client';

import { useEffect, useState } from 'react';
import { User, CheckCircle2, Clock, AlertCircle, FileText, Plus, Calendar, Play } from 'lucide-react';
import { safeArray } from '@/lib/safe';

interface Decision {
  id: string;
  title: string;
  app_name: string;
  status: string;
  created_at: string;
}

interface WaitingItem {
  id: string;
  title: string;
  app_name: string;
  assignee_name: string;
  agent_status: string;
  deadline?: string;
}

interface FocusBlock {
  id: number;
  app_id?: string;
  title: string;
  start_time: string;
  end_time: string;
  status: string;
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function MyDesk() {
  const [data, setData] = useState<{ decisions: Decision[]; waitingOn: WaitingItem[]; focusBlocks: FocusBlock[] }>({
    decisions: [], waitingOn: [], focusBlocks: []
  });
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/personal').then(r => r.json()).then(data => {
      setData({
        decisions: safeArray<Decision>(data?.decisions),
        waitingOn: safeArray<WaitingItem>(data?.waitingOn),
        focusBlocks: safeArray<FocusBlock>(data?.focusBlocks),
      });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const saveNote = async () => {
    if (!note.trim()) return;
    await fetch('/api/personal/note', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: note }),
    });
    setNote('');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading your desk...</div>;

  const { decisions, waitingOn, focusBlocks } = data;

  return (
    <div className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <User size={24} className="text-blue-400" /> My Desk
          </h1>
          <p className="text-sm text-gray-500 mt-1">Your command center — decisions, focus, and notes</p>
        </div>
      </div>

      {/* Focus Blocks */}
      <div className="factory-card p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
          <Clock size={16} className="text-blue-400" /> Today&apos;s Focus Blocks
        </h2>
        <div className="space-y-2">
          {focusBlocks.map(block => (
            <div key={block.id} className={`flex items-center gap-4 p-3 rounded-lg ${
              block.status === 'completed' ? 'bg-emerald-500/10 border border-emerald-500/20' :
              block.status === 'in_progress' ? 'bg-blue-500/10 border border-blue-500/20' :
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
          {focusBlocks.length === 0 && (
            <div className="text-center py-4 text-gray-600 text-sm">No focus blocks scheduled today</div>
          )}
          <button className="w-full py-2 border border-dashed border-[var(--factory-border)] rounded-lg text-xs text-gray-500 hover:border-[var(--factory-accent)] hover:text-[var(--factory-accent)] transition-colors flex items-center justify-center gap-1">
            <Plus size={14} /> Add Focus Block
          </button>
        </div>
      </div>

      {/* Decisions + Waiting */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Decisions */}
        <div className="factory-card p-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
            <AlertCircle size={16} className="text-red-400" /> Needs Your Decision ({decisions.length})
          </h2>
          <div className="space-y-3">
            {decisions.map(decision => (
              <div key={decision.id} className="p-3 rounded-lg bg-[var(--factory-surface)] border-l-2 border-amber-500">
                <div className="text-sm text-white font-medium mb-1">{decision.title}</div>
                <div className="text-xs text-gray-500 mb-3">{decision.app_name}</div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-xs bg-emerald-500/20 text-emerald-300 rounded hover:bg-emerald-500/30 transition-colors">
                    Approve
                  </button>
                  <button className="px-3 py-1 text-xs bg-blue-500/20 text-blue-300 rounded hover:bg-blue-500/30 transition-colors">
                    Edit
                  </button>
                  <button className="px-3 py-1 text-xs bg-red-500/20 text-red-300 rounded hover:bg-red-500/30 transition-colors">
                    Reject
                  </button>
                </div>
              </div>
            ))}
            {decisions.length === 0 && (
              <div className="text-center py-4 text-gray-600 text-sm flex flex-col items-center gap-2">
                <CheckCircle2 size={24} className="text-emerald-500/50" />
                All caught up! No pending decisions.
              </div>
            )}
          </div>
        </div>

        {/* Waiting On */}
        <div className="factory-card p-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
            <Clock size={16} className="text-amber-400" /> Waiting On ({waitingOn.length})
          </h2>
          <div className="space-y-3">
            {waitingOn.map(item => (
              <div key={item.id} className="p-3 rounded-lg bg-[var(--factory-surface)]">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-sm text-white font-medium">{item.title}</div>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    item.agent_status === 'blocked' ? 'bg-red-500/20 text-red-300' :
                    item.deadline && new Date(item.deadline) < new Date() ? 'bg-amber-500/20 text-amber-300' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {item.agent_status === 'blocked' ? 'Blocked' : item.deadline && new Date(item.deadline) < new Date() ? 'Overdue' : 'In Progress'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{item.assignee_name || 'Unassigned'} · {item.app_name}</span>
                  {item.deadline && <span>Due: {formatDate(item.deadline)}</span>}
                </div>
              </div>
            ))}
            {waitingOn.length === 0 && (
              <div className="text-center py-4 text-gray-600 text-sm flex flex-col items-center gap-2">
                <CheckCircle2 size={24} className="text-emerald-500/50" />
                Not waiting on anyone!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Note + Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Note */}
        <div className="factory-card p-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
            <FileText size={16} className="text-purple-400" /> Quick Note
          </h2>
          <textarea
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Write a note... (Cmd+Enter to save)"
            className="w-full h-32 p-3 rounded-lg bg-[var(--factory-surface)] border border-[var(--factory-border)] text-sm text-white placeholder-gray-600 focus:border-[var(--factory-accent)] focus:outline-none resize-none"
          />
          <div className="flex justify-end mt-2">
            <button
              onClick={saveNote}
              className="px-4 py-1.5 text-xs bg-purple-500/20 text-purple-300 rounded hover:bg-purple-500/30 transition-colors"
            >
              Save Note
            </button>
          </div>
        </div>

        {/* Upcoming */}
        <div className="factory-card p-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
            <Calendar size={16} className="text-blue-400" /> Upcoming
          </h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-[var(--factory-surface)]">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Calendar size={16} className="text-blue-400" />
              </div>
              <div>
                <div className="text-sm text-white">EAS Build for Held</div>
                <div className="text-xs text-gray-500">Tomorrow · Needs RC products configured</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-[var(--factory-surface)]">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <AlertCircle size={16} className="text-amber-400" />
              </div>
              <div>
                <div className="text-sm text-white">Apple Developer Account</div>
                <div className="text-xs text-gray-500">This week · Blocks iOS submissions</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-[var(--factory-surface)]">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 size={16} className="text-emerald-400" />
              </div>
              <div>
                <div className="text-sm text-white">Cherry 30-day Metrics Report</div>
                <div className="text-xs text-gray-500">Next week · Downloads, revenue, retention</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
