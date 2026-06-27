'use client';

import { useEffect, useState } from 'react';
import { Bot, Plus, Play, PauseCircle, MessageSquare, ExternalLink } from 'lucide-react';
import { safeArray } from '@/lib/safe';

interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: string;
  current_task?: string;
  capacity_active: number;
  capacity_max: number;
  stats_completed: number;
  stats_failed: number;
  apps: string[];
}

function getStatusLabel(status: string) {
  const labels: Record<string, string> = {
    working: 'Working',
    idle: 'Available',
    blocked: 'Blocked',
    meeting: 'In Meeting',
  };
  return labels[status] || status;
}

export default function AgentRoster() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/agents').then(r => r.json()).then(data => {
      setAgents(safeArray<Agent>(data));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading workers...</div>;

  const activeWorkers = agents.filter(a => a.status !== 'idle');
  const idleWorkers = agents.filter(a => a.status === 'idle');

  return (
    <div className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Bot size={24} className="text-purple-400" /> Worker Stations
          </h1>
          <p className="text-sm text-gray-500 mt-1">{agents.length} workers registered · {activeWorkers.length} active</p>
        </div>
        <button className="px-4 py-2 bg-[var(--factory-accent)] text-white rounded-lg text-sm hover:bg-blue-600 transition-colors flex items-center gap-2">
          <Plus size={16} /> Hire Worker
        </button>
      </div>

      {/* Active Workers */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Active Workers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeWorkers.map(agent => (
            <div key={agent.id} className="factory-card p-5 animate-fade-in">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{agent.avatar}</span>
                  <div>
                    <div className="text-white font-medium">{agent.name}</div>
                    <div className="text-xs text-gray-500">{agent.role}</div>
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs ${
                  agent.status === 'working' ? 'bg-blue-500/20 text-blue-300' :
                  agent.status === 'blocked' ? 'bg-red-500/20 text-red-300' :
                  'bg-purple-500/20 text-purple-300'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    agent.status === 'working' ? 'bg-blue-400 animate-pulse' :
                    agent.status === 'blocked' ? 'bg-red-400' :
                    'bg-purple-400'
                  }`} />
                  {getStatusLabel(agent.status)}
                </div>
              </div>

              {agent.status === 'working' && (
                <div className="mb-3">
                  <div className="text-xs text-gray-400 mb-1">Current Work:</div>
                  <div className="text-sm text-white">{agent.current_task || 'Working on task...'}</div>
                </div>
              )}

              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                <span>Capacity: {agent.capacity_active}/{agent.capacity_max}</span>
                <span>Completed: {agent.stats_completed}</span>
              </div>

              {/* Capacity bar */}
              <div className="w-full h-1 bg-[var(--factory-border)] rounded-full overflow-hidden mb-4">
                <div
                  className="h-full bg-[var(--factory-accent)] rounded-full transition-all"
                  style={{ width: `${(agent.capacity_active / agent.capacity_max) * 100}%` }}
                />
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-1.5 text-xs bg-blue-500/20 text-blue-300 rounded hover:bg-blue-500/30 transition-colors flex items-center justify-center gap-1">
                  <Plus size={12} /> Assign
                </button>
                <button className="flex-1 py-1.5 text-xs bg-[var(--factory-surface)] text-gray-300 rounded hover:bg-[var(--factory-border)] transition-colors flex items-center justify-center gap-1">
                  <MessageSquare size={12} /> Message
                </button>
                {agent.status === 'blocked' && (
                  <button className="flex-1 py-1.5 text-xs bg-emerald-500/20 text-emerald-300 rounded hover:bg-emerald-500/30 transition-colors flex items-center justify-center gap-1">
                    <Play size={12} /> Unblock
                  </button>
                )}
              </div>

              {/* Apps tags */}
              <div className="flex gap-1 mt-3 flex-wrap">
                {agent.apps.map(app => (
                  <span key={app} className="text-xs px-2 py-0.5 rounded bg-[var(--factory-surface)] text-gray-400">
                    {app}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Idle Workers */}
      {idleWorkers.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Idle Workers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {idleWorkers.map(agent => (
              <div key={agent.id} className="factory-card p-5 opacity-75 animate-fade-in">
                <div className="flex items-center gap-3">
                  <span className="text-3xl grayscale">{agent.avatar}</span>
                  <div className="flex-1">
                    <div className="text-white font-medium">{agent.name}</div>
                    <div className="text-xs text-gray-500">{agent.role} · Available</div>
                  </div>
                  <button className="px-3 py-1.5 text-xs bg-blue-500/20 text-blue-300 rounded hover:bg-blue-500/30 transition-colors">
                    Assign Task
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
