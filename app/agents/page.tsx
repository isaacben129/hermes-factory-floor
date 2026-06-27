'use client';

import { useEffect, useState } from 'react';
import { Bot, Plus, Play, PauseCircle, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { safeArray } from '@/lib/safe';

interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: string;
  current_task?: string;
  capabilities: string[];
  apps: string[];
  schedule: string;
  lastRun: string | null;
  successRate: number | null;
}

function getStatusLabel(status: string) {
  const labels: Record<string, string> = {
    working: 'Running',
    idle: 'Idle',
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

  const activeWorkers = agents.filter(a => a.status === 'working');
  const idleWorkers = agents.filter(a => a.status === 'idle');

  return (
    <div className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Bot size={24} className="text-purple-400" /> Worker Stations
          </h1>
          <p className="text-sm text-gray-500 mt-1">{agents.length} agents registered · {activeWorkers.length} running · {idleWorkers.length} idle</p>
        </div>
        <button className="px-4 py-2 bg-[var(--factory-accent)] text-white rounded-lg text-sm hover:bg-blue-600 transition-colors flex items-center gap-2">
          <Plus size={16} /> New Agent
        </button>
      </div>

      {/* Active Workers */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Running Now</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeWorkers.length === 0 && (
            <div className="col-span-full text-center py-8 text-gray-600 text-sm">No agents currently running.</div>
          )}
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
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  {getStatusLabel(agent.status)}
                </div>
              </div>

              <div className="mb-3">
                <div className="text-xs text-gray-400 mb-1">Current:</div>
                <div className="text-sm text-white">{agent.current_task || 'Idle...'}</div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                <span>Schedule: {agent.schedule}</span>
                {agent.successRate !== null && (
                  <span className={agent.successRate >= 95 ? 'text-emerald-400' : 'text-amber-400'}>
                    {agent.successRate}% success
                  </span>
                )}
              </div>

              {agent.lastRun && (
                <div className="text-xs text-gray-600 mb-3">
                  Last run: {new Date(agent.lastRun).toLocaleString()}
                </div>
              )}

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
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Idle / Scheduled</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {idleWorkers.map(agent => (
              <div key={agent.id} className="factory-card p-5 opacity-75 animate-fade-in">
                <div className="flex items-center gap-3">
                  <span className="text-3xl grayscale">{agent.avatar}</span>
                  <div className="flex-1">
                    <div className="text-white font-medium">{agent.name}</div>
                    <div className="text-xs text-gray-500">{agent.role} · {getStatusLabel(agent.status)}</div>
                    <div className="text-xs text-gray-600 mt-1">Next: {agent.schedule}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
