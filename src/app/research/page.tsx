'use client';

import { useEffect, useState } from 'react';
import { FlaskConical, Play, Eye, Plus, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { safeArray } from '@/lib/safe';

interface ResearchReport {
  id: string;
  title: string;
  niche: string;
  status: string;
  urgency: number;
  tam: number;
  gaps_found: number;
  score: number | null;
  promoted_to: string | null;
  created_at: string;
  completed_at?: string;
}

function formatTAM(tam: number) {
  if (tam >= 1000000) return `$${(tam / 1000000).toFixed(1)}M`;
  if (tam >= 1000) return `$${(tam / 1000).toFixed(0)}K`;
  return `$${tam}`;
}

function getUrgencyColor(urgency: number) {
  if (urgency >= 4.0) return 'text-red-400';
  if (urgency >= 3.0) return 'text-amber-400';
  return 'text-green-400';
}

export default function ResearchLab() {
  const [reports, setReports] = useState<ResearchReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/research').then(r => r.json()).then(data => {
      setReports(safeArray<ResearchReport>(data));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading research lab...</div>;

  const queued = reports.filter(r => r.status === 'queued');
  const validating = reports.filter(r => r.status === 'validating');
  const complete = reports.filter(r => r.status === 'complete');

  return (
    <div className="min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <FlaskConical size={24} className="text-purple-400" /> Research Lab
          </h1>
          <p className="text-sm text-gray-500 mt-1">Market gap analysis and concept validation</p>
        </div>
        <button className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-lg text-sm hover:bg-purple-500/30 transition-colors flex items-center gap-2">
          <Plus size={16} /> New Research Query
        </button>
      </div>

      {/* Conveyor Belt - Blueprints */}
      <div className="factory-card p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4">Market Gap Blueprints</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {queued.map(report => (
            <div key={report.id} className="p-4 rounded-lg bg-[var(--factory-surface)] border border-[var(--factory-border)] hover:border-purple-500/50 transition-all animate-fade-in">
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">{report.niche}</span>
                <span className={`text-xs font-bold ${getUrgencyColor(report.urgency)}`}>{report.urgency}/5</span>
              </div>
              <h3 className="text-sm font-medium text-white mb-3">{report.title}</h3>
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-400 mb-4">
                <div>TAM: {formatTAM(report.tam)}</div>
                <div>Gaps: {report.gaps_found}</div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-1.5 text-xs bg-purple-500/20 text-purple-300 rounded hover:bg-purple-500/30 transition-colors flex items-center justify-center gap-1">
                  <Play size={12} /> Validate
                </button>
                <button className="py-1.5 px-2 text-xs bg-[var(--factory-card)] text-gray-400 rounded hover:text-white transition-colors">
                  <Eye size={12} />
                </button>
              </div>
            </div>
          ))}
          {queued.length === 0 && (
            <div className="col-span-full text-center py-6 text-gray-600 text-sm">
              No blueprints queued. Run a market scan to find gaps.
            </div>
          )}
        </div>
      </div>

      {/* Validation In Progress */}
      {validating.length > 0 && (
        <div className="factory-card p-6 mb-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4">Validation In Progress</h2>
          <div className="space-y-3">
            {validating.map(report => (
              <div key={report.id} className="p-4 rounded-lg bg-[var(--factory-surface)] border border-blue-500/30 animate-fade-in">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">{report.title}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">Validating</span>
                  </div>
                  <span className="text-xs text-gray-500">~8 min ETA</span>
                </div>
                <div className="w-full h-2 bg-[var(--factory-border)] rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full animate-pulse" style={{ width: '60%' }} />
                </div>
                <div className="flex gap-2 mt-2 text-xs text-gray-500">
                  <span>Step 3/5: Review mining</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Reports */}
      <div className="factory-card p-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4">Completed Reports ({complete.length})</h2>
        <div className="space-y-3">
          {complete.map(report => (
            <div key={report.id} className="flex items-center gap-4 p-4 rounded-lg bg-[var(--factory-surface)] hover:bg-[var(--factory-border)]/50 transition-colors">
              <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-white font-medium">{report.title}</span>
                  {report.promoted_to && (
                    <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 flex items-center gap-1">
                      <ArrowRight size={10} /> Promoted
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {report.niche} · {report.gaps_found} gaps · TAM {formatTAM(report.tam)}
                </div>
              </div>
              {report.score !== null && (
                <div className="text-center">
                  <div className={`text-xl font-bold ${report.score >= 8 ? 'text-emerald-400' : report.score >= 6 ? 'text-amber-400' : 'text-gray-400'}`}>
                    {report.score}
                  </div>
                  <div className="text-xs text-gray-600">/10</div>
                </div>
              )}
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-xs bg-[var(--factory-card)] text-gray-300 rounded hover:bg-[var(--factory-border)] transition-colors">
                  View
                </button>
                {!report.promoted_to && (
                  <button className="px-3 py-1.5 text-xs bg-emerald-500/20 text-emerald-300 rounded hover:bg-emerald-500/30 transition-colors">
                    Promote
                  </button>
                )}
              </div>
            </div>
          ))}
          {complete.length === 0 && (
            <div className="text-center py-6 text-gray-600 text-sm">
              No completed reports yet. Validate a blueprint to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
