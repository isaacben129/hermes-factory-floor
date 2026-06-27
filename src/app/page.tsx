'use client';

import { useEffect, useState } from 'react';
import { Activity, Bot, BarChart3, Clock, AlertTriangle, CheckCircle2, Pause, Plus } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: string;
  current_task?: string;
  capacity_active: number;
  capacity_max: number;
}

interface App {
  id: string;
  name: string;
  stage: string;
  health: string;
  active_tasks?: number;
  completed_tasks?: number;
  metrics?: any;
}

interface Activity {
  id: number;
  type: string;
  message: string;
  timestamp: string;
}

const STAGES = ['ideation', 'validation', 'design', 'build', 'launch', 'market', 'analyze', 'iterate'];

function safeArray(val: any): any[] {
  if (Array.isArray(val)) return val;
  return [];
}

function getStageLabel(stage: string) {
  if (!stage) return 'Unknown';
  return stage.charAt(0).toUpperCase() + stage.slice(1);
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

function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    working: 'bg-blue-500',
    idle: 'bg-gray-500',
    blocked: 'bg-red-500',
    meeting: 'bg-purple-500',
  };
  return <span className={`w-2 h-2 rounded-full inline-block ${colors[status] || colors.idle}`} />;
}

export default function FactoryOverview() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [apps, setApps] = useState<App[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [stats, setStats] = useState({ activeTasks: 0, completedToday: 0, onlineAgents: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/overview')
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(data => {
        setAgents(safeArray(data.agents));
        setApps(safeArray(data.apps));
        setActivities(safeArray(data.activity));
        setStats(data.stats || { activeTasks: 0, completedToday: 0, onlineAgents: 0 });
        setLoading(false);
        setError(null);
      })
      .catch((err) => {
        console.error('Overview fetch failed:', err);
        setError(err.message || 'Failed to load dashboard data');
        setLoading(false);
        // Keep empty state - page still renders
      });
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading factory...</div>;
  }

  return (
    <div className="flex h-screen">
      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
              🏭 Hermes Factory Floor
            </h1>
            <p className="text-gray-500 text-sm mt-1">Your app studio operations center</p>
          </div>
          <div className="flex items-center gap-3">
            {error && (
              <span className="text-xs text-amber-400 bg-amber-500/10 px-2 py-1 rounded">
                ⚠ {error}
              </span>
            )}
            <button className="p-2 rounded-lg bg-[var(--factory-card)] border border-[var(--factory-border)] hover:border-[var(--factory-accent)] transition-colors">
              <AlertTriangle size={18} className="text-amber-500" />
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {/* Production Lines */}
          <div className="factory-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 size={18} className="text-blue-400" />
              <h2 className="text-sm font-semibold text-gray-300">Production Lines</h2>
            </div>
            <div className="space-y-3">
              {apps.length === 0 && (
                <p className="text-xs text-gray-600">No apps in pipeline yet.</p>
              )}
              {apps.map(app => {
                const totalTasks = (app.active_tasks || 0) + (app.completed_tasks || 0);
                const progress = totalTasks > 0 ? ((app.completed_tasks || 0) / totalTasks) * 100 : 0;
                return (
                  <div key={app.id} className="group cursor-pointer animate-fade-in">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <HealthDot health={app.health} />
                        <span className="text-sm font-medium text-white group-hover:text-[var(--factory-accent)] transition-colors">
                          {app.name}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">{getStageLabel(app.stage)}</span>
                    </div>
                    <div className="w-full h-1.5 bg-[var(--factory-border)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--factory-accent)] rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-gray-600">{app.active_tasks || 0} active tasks</span>
                      <span className="text-xs text-gray-600">{app.completed_tasks || 0} completed</span>
                    </div>
                  </div>
                );
              })}
              {apps.length < 5 && (
                <button className="w-full py-2 border border-dashed border-[var(--factory-border)] rounded-lg text-xs text-gray-500 hover:border-[var(--factory-accent)] hover:text-[var(--factory-accent)] transition-colors flex items-center justify-center gap-1">
                  <Plus size={14} /> New Production Line
                </button>
              )}
            </div>
          </div>

          {/* Worker Status */}
          <div className="factory-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Bot size={18} className="text-purple-400" />
              <h2 className="text-sm font-semibold text-gray-300">Workers Online</h2>
              <span className="text-xs text-gray-600 ml-auto">{agents.filter(a => a.status !== 'idle').length}/{agents.length}</span>
            </div>
            <div className="space-y-3">
              {agents.length === 0 && (
                <p className="text-xs text-gray-600">No agents hired yet.</p>
              )}
              {agents.map(agent => (
                <div key={agent.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--factory-surface)] transition-colors cursor-pointer">
                  <span className="text-2xl">{agent.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">{agent.name}</span>
                      <StatusDot status={agent.status} />
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {agent.status === 'working' ? agent.current_task || 'Working...' : agent.status === 'blocked' ? 'Blocked' : 'Available'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">{agent.capacity_active}/{agent.capacity_max}</div>
                  </div>
                </div>
              ))}
              <button className="w-full py-2 border border-dashed border-[var(--factory-border)] rounded-lg text-xs text-gray-500 hover:border-[var(--factory-accent)] hover:text-[var(--factory-accent)] transition-colors flex items-center justify-center gap-1">
                <Plus size={14} /> Hire Worker
              </button>
            </div>
          </div>
        </div>

        {/* Portfolio Health */}
        <div className="factory-card p-5 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={18} className="text-emerald-400" />
            <h2 className="text-sm font-semibold text-gray-300">Portfolio Health</h2>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-500">
                {apps.filter(a => a.health === 'green').length}
              </div>
              <div className="text-xs text-gray-500">Healthy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-500">
                {apps.filter(a => a.health === 'amber').length}
              </div>
              <div className="text-xs text-gray-500">Watch</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-500">
                {apps.filter(a => a.health === 'grey').length}
              </div>
              <div className="text-xs text-gray-500">Pending</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">
                ${apps.reduce((sum, a) => sum + ((a.metrics as any)?.revenue || 0), 0)}
              </div>
              <div className="text-xs text-gray-500">Revenue</div>
            </div>
          </div>
        </div>

        {/* Pipeline Overview Table */}
        <div className="factory-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={18} className="text-blue-400" />
            <h2 className="text-sm font-semibold text-gray-300">Pipeline Overview</h2>
          </div>
          {apps.length === 0 ? (
            <p className="text-sm text-gray-500">No apps in pipeline. Create one to get started.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-gray-500 border-b border-[var(--factory-border)]">
                    <th className="pb-3 pr-4">App</th>
                    <th className="pb-3 pr-4">Stage</th>
                    <th className="pb-3 pr-4">Progress</th>
                    <th className="pb-3 pr-4">Tasks</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {apps.map(app => {
                    const totalTasks = (app.active_tasks || 0) + (app.completed_tasks || 0);
                    const progress = totalTasks > 0 ? ((app.completed_tasks || 0) / totalTasks) * 100 : 0;
                    return (
                      <tr key={app.id} className="border-b border-[var(--factory-border)]/50 hover:bg-[var(--factory-surface)]/50 cursor-pointer transition-colors">
                        <td className="py-3 pr-4 font-medium text-white">{app.name}</td>
                        <td className="py-3 pr-4">
                          <span className="px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-300">
                            {getStageLabel(app.stage)}
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          <div className="w-24 h-1.5 bg-[var(--factory-border)] rounded-full overflow-hidden">
                            <div className="h-full bg-[var(--factory-accent)] rounded-full" style={{ width: `${progress}%` }} />
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-gray-400">{app.active_tasks || 0} active</td>
                        <td className="py-3">
                          <div className="flex items-center gap-1.5">
                            <HealthDot health={app.health} />
                            <span className="text-xs capitalize text-gray-400">{app.health}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar - Activity Feed */}
      <div className="w-80 border-l border-[var(--factory-border)] p-4 overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
            <Activity size={16} /> Activity Feed
          </h3>
          <button className="text-xs text-gray-500 hover:text-[var(--factory-accent)]">Filter</button>
        </div>
        <div className="space-y-3">
          {activities.length === 0 && (
            <p className="text-xs text-gray-600">No recent activity.</p>
          )}
          {activities.map(event => (
            <div key={event.id} className="animate-fade-in">
              <div className="flex items-start gap-2">
                <div className="mt-0.5">
                  {event.type?.includes('complete') && <CheckCircle2 size={14} className="text-emerald-500" />}
                  {event.type?.includes('blocked') && <AlertTriangle size={14} className="text-red-500" />}
                  {event.type?.includes('created') && <Plus size={14} className="text-blue-500" />}
                  {event.type?.includes('scheduled') && <Clock size={14} className="text-amber-500" />}
                  {event.type?.includes('progress') && <Activity size={14} className="text-purple-500" />}
                  {!event.type && <div className="w-3.5 h-3.5 rounded-full bg-gray-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-300 leading-relaxed">{event.message}</p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    {event.timestamp ? new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
