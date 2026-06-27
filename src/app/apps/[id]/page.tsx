'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, AlertTriangle, Clock, Plus, User, MessageSquare, Play, Pause } from 'lucide-react';

const STAGES = ['ideation', 'validation', 'design', 'build', 'launch', 'market', 'analyze', 'iterate'];

function getStageLabel(stage: string) {
  if (stage === 'iterate') return 'Iterate/Scale';
  return stage.charAt(0).toUpperCase() + stage.slice(1);
}

function getStageColor(stage: string, currentStage: string, stages: string[]): number {
  return stages.indexOf(stage);
}

export default async function AppDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/apps/?id=${id}`).then(r => r.json()).then(data => {
      setData({
        app: data || null,
        tasks: Array.isArray(data?.tasks) ? data.tasks : [],
      });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading production line...</div>;
  }

  const { app, tasks } = data;
  if (!app) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">App not found</div>;
  }
  const currentStageIdx = STAGES.indexOf(app.stage);
  const tasksInCurrentStage = tasks.filter((t: any) => t.stage === app.stage);

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link href="/" className="p-2 rounded-lg bg-[var(--factory-card)] border border-[var(--factory-border)] hover:border-[var(--factory-accent)] transition-colors">
          <ArrowLeft size={18} className="text-gray-400" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-white">{app.name}</h1>
          <p className="text-sm text-gray-500">Production Line — {app.category || 'General'}</p>
        </div>
      </div>

      {/* Pipeline */}
      <div className="factory-card p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4">Pipeline Progress</h2>
        <div className="flex items-center gap-1 overflow-x-auto pb-2">
          {STAGES.map((stage, idx) => {
            const isActive = stage === app.stage;
            const isComplete = idx < currentStageIdx;
            const isFuture = idx > currentStageIdx;
            return (
              <div key={stage} className="flex items-center">
                <div className={`flex flex-col items-center min-w-[80px] ${isActive ? 'scale-105' : ''} transition-transform`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    isComplete ? 'bg-emerald-500 text-white' :
                    isActive ? 'bg-blue-500 text-white ring-2 ring-blue-300 ring-offset-2 ring-offset-[var(--factory-bg)]' :
                    'bg-[var(--factory-border)] text-gray-500'
                  }`}>
                    {isComplete ? '✓' : idx + 1}
                  </div>
                  <span className={`text-xs mt-1 ${isActive ? 'text-blue-400 font-medium' : isComplete ? 'text-emerald-400' : 'text-gray-600'}`}>
                    {getStageLabel(stage)}
                  </span>
                </div>
                {idx < STAGES.length - 1 && (
                  <div className={`w-6 h-0.5 ${isComplete ? 'bg-emerald-500' : 'bg-[var(--factory-border)]'} -mt-4`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Stage Tasks */}
      <div className="factory-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-300">
            Current Stage: {getStageLabel(app.stage)} ({tasksInCurrentStage.length} tasks)
          </h2>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-xs bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors flex items-center gap-1">
              <Plus size={14} /> Add Task
            </button>
            <button className="px-3 py-1.5 text-xs bg-emerald-500/20 text-emerald-300 rounded-lg hover:bg-emerald-500/30 transition-colors flex items-center gap-1">
              <Play size={14} /> Advance Stage
            </button>
            <button className="px-3 py-1.5 text-xs bg-red-500/20 text-red-300 rounded-lg hover:bg-red-500/30 transition-colors flex items-center gap-1">
              <Pause size={14} /> Block Line
            </button>
          </div>
        </div>
        <div className="space-y-2">
          {tasksInCurrentStage.length === 0 ? (
            <div className="text-center py-8 text-gray-600 text-sm">No tasks in this stage</div>
          ) : (
            tasksInCurrentStage.map((task: any) => (
              <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg bg-[var(--factory-surface)] hover:bg-[var(--factory-border)]/50 transition-colors cursor-pointer">
                <div className={`w-2 h-2 rounded-full ${
                  task.status === 'done' ? 'bg-emerald-500' :
                  task.status === 'in_progress' ? 'bg-blue-500' :
                  task.status === 'blocked' ? 'bg-red-500' :
                  'bg-gray-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white font-medium">{task.title}</div>
                  <div className="text-xs text-gray-500 truncate">{task.description}</div>
                </div>
                {task.assignee_name && (
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <span>{task.assignee_avatar}</span>
                    <span>{task.assignee_name}</span>
                  </div>
                )}
                {task.status === 'in_progress' && (
                  <div className="w-16 h-1.5 bg-[var(--factory-border)] rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${task.progress}%` }} />
                  </div>
                )}
                <span className={`text-xs px-2 py-0.5 rounded ${
                  task.priority === 'high' ? 'bg-red-500/20 text-red-300' :
                  task.priority === 'medium' ? 'bg-amber-500/20 text-amber-300' :
                  'bg-gray-500/20 text-gray-400'
                }`}>{task.priority}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* All Tasks */}
      <div className="factory-card p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4">All Tasks ({tasks.length})</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 border-b border-[var(--factory-border)]">
                <th className="pb-2 pr-3">Task</th>
                <th className="pb-2 pr-3">Stage</th>
                <th className="pb-2 pr-3">Assignee</th>
                <th className="pb-2 pr-3">Status</th>
                <th className="pb-2">Progress</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task: any) => (
                <tr key={task.id} className="border-b border-[var(--factory-border)]/30 hover:bg-[var(--factory-surface)]/50 cursor-pointer">
                  <td className="py-2 pr-3 text-white">{task.title}</td>
                  <td className="py-2 pr-3 text-xs text-gray-400">{getStageLabel(task.stage)}</td>
                  <td className="py-2 pr-3 text-xs text-gray-400">{task.assignee_name || '—'}</td>
                  <td className="py-2 pr-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      task.status === 'done' ? 'bg-emerald-500/20 text-emerald-300' :
                      task.status === 'in_progress' ? 'bg-blue-500/20 text-blue-300' :
                      task.status === 'blocked' ? 'bg-red-500/20 text-red-300' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>{task.status}</span>
                  </td>
                  <td className="py-2">
                    <div className="w-12 h-1 bg-[var(--factory-border)] rounded-full overflow-hidden">
                      <div className="h-full bg-[var(--factory-accent)] rounded-full" style={{ width: `${task.progress}%` }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Metrics */}
      <div className="factory-card p-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4">Metrics</h2>
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-3 rounded-lg bg-[var(--factory-surface)]">
            <div className="text-xl font-bold text-white">{(app.metrics as any)?.downloads || 0}</div>
            <div className="text-xs text-gray-500">Downloads</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-[var(--factory-surface)]">
            <div className="text-xl font-bold text-white">${(app.metrics as any)?.revenue || 0}</div>
            <div className="text-xs text-gray-500">Revenue</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-[var(--factory-surface)]">
            <div className="text-xl font-bold text-white">{(app.metrics as any)?.content_per_week || 0}</div>
            <div className="text-xs text-gray-500">Content/wk</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-[var(--factory-surface)]">
            <div className="text-xl font-bold text-white">{(app.accounts as any)?.length || 0}</div>
            <div className="text-xs text-gray-500">Accounts</div>
          </div>
        </div>
      </div>
    </div>
  );
}
