'use client';

import { useEffect, useState } from 'react';
import { FlaskConical, Plus, Eye, Clock, CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';
import { safeArray } from '@/lib/safe';

interface ArchiveItem {
  id: string;
  title?: string;
  niche?: string;
  status?: string;
  score?: number;
  source?: string;
  type?: string;
  description?: string;
  url?: string;
  date?: string;
  [key: string]: any;
}

export default function ResearchLab() {
  const [archive, setArchive] = useState<ArchiveItem[]>([]);
  const [synthesis, setSynthesis] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/research').then(r => r.json()).then(data => {
      setArchive(safeArray<ArchiveItem>(data?.archive));
      setSynthesis(data?.synthesis || null);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading research lab...</div>;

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

      {/* Synthesis */}
      {synthesis && (
        <div className="factory-card p-6 mb-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-3">Latest Synthesis</h2>
          <pre className="text-xs text-gray-400 whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto">
            {synthesis}
          </pre>
        </div>
      )}

      {/* Archive */}
      <div className="factory-card p-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4">Research Archive ({archive.length})</h2>
        {archive.length === 0 ? (
          <div className="text-center py-8 text-gray-600 text-sm">
            <AlertCircle size={24} className="mx-auto mb-2 text-gray-700" />
            No research data yet. The Research Pipeline Bridge runs weekly on Mondays at 13:00.
          </div>
        ) : (
          <div className="space-y-3">
            {archive.map((item, i) => (
              <div key={item.id || i} className="flex items-center gap-4 p-4 rounded-lg bg-[var(--factory-surface)] hover:bg-[var(--factory-border)]/50 transition-colors">
                {item.status === 'complete' ? (
                  <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                ) : (
                  <Clock size={20} className="text-amber-500 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white font-medium">{item.title || item.niche || item.id}</div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {item.niche && <span>{item.niche} · </span>}
                    {item.source && <span>{item.source} · </span>}
                    {item.date && <span>{new Date(item.date).toLocaleDateString()}</span>}
                  </div>
                  {item.description && (
                    <div className="text-xs text-gray-400 mt-1 truncate">{item.description}</div>
                  )}
                </div>
                {item.score !== null && item.score !== undefined && (
                  <div className="text-center">
                    <div className={`text-xl font-bold ${item.score >= 8 ? 'text-emerald-400' : item.score >= 6 ? 'text-amber-400' : 'text-gray-400'}`}>
                      {item.score}
                    </div>
                    <div className="text-xs text-gray-600">/10</div>
                  </div>
                )}
                <span className={`text-xs px-2 py-1 rounded capitalize ${
                  item.status === 'complete' ? 'bg-emerald-500/20 text-emerald-300' :
                  item.status === 'queued' ? 'bg-amber-500/20 text-amber-300' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {item.status || item.type || 'unknown'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
