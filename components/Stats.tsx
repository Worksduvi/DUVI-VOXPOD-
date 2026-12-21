import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Download, Trash2 } from 'lucide-react';
import { HistoryItem } from '../types';
import { Translations } from '../services/i18n';

interface StatsProps {
  history: HistoryItem[];
  onClearHistory: () => void;
  t: Translations;
  onHaptic: () => void;
}

const Stats: React.FC<StatsProps> = ({ history, onClearHistory, t, onHaptic }) => {
  const { totalMins, totalWords, voxCount, podCount, chartData } = useMemo(() => {
    const words = history.reduce((acc, h) => acc + (h.words || 0), 0);
    const secs = history.reduce((acc, h) => acc + (h.durationSec || 0), 0);
    const mins = Math.round(secs / 60);
    const vCount = history.filter((h) => h.type === 'vox').length;
    const pCount = history.filter((h) => h.type === 'podcast').length;

    const dayBuckets = new Map<string, number>();
    const today = new Date();
    const keys: string[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      keys.push(key);
      dayBuckets.set(key, 0);
    }
    history.forEach((item) => {
      const key = new Date(item.timestamp).toISOString().slice(0, 10);
      if (dayBuckets.has(key)) {
        dayBuckets.set(key, (dayBuckets.get(key) || 0) + Math.max(1, Math.round(item.durationSec / 60)));
      }
    });

    const data = keys.map((k) => {
      const d = new Date(`${k}T12:00:00`);
      return {
        day: d.toLocaleDateString(undefined, { weekday: 'short' }),
        mins: dayBuckets.get(k) || 0,
      };
    });

    return { totalMins: mins, totalWords: words, voxCount: vCount, podCount: pCount, chartData: data };
  }, [history]);

  const handleExportCsv = () => {
    onHaptic();
    if (history.length === 0) return;
    const header = 'id,date,type,words,durationSec,provider,model,preview';
    const rows = history.map((h) => {
      const safeText = `"${(h.text || '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
      return [
        h.id,
        new Date(h.timestamp).toISOString(),
        h.type,
        h.words,
        h.durationSec,
        h.provider || '',
        h.model || '',
        safeText,
      ].join(',');
    });
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `duvi-voxpod-stats-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const maxIdx = useMemo(() => {
    let best = -1;
    let bestVal = 0;
    chartData.forEach((d, idx) => {
      if (d.mins > bestVal) {
        bestVal = d.mins;
        best = idx;
      }
    });
    return best;
  }, [chartData]);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-panel p-6 rounded-3xl">
          <p className="text-[11px] font-black uppercase tracking-widest studio-muted mb-1">
            {t.statsTotalTime}
          </p>
          <h3 className="text-3xl font-black studio-accent-text tabular-nums">
            {totalMins} {t.statsMinutes}
          </h3>
        </div>
        <div className="glass-panel p-6 rounded-3xl">
          <p className="text-[11px] font-black uppercase tracking-widest studio-muted mb-1">
            {t.statsTotalWords}
          </p>
          <h3 className="text-3xl font-black text-emerald-400 tabular-nums">
            {totalWords.toLocaleString()}
          </h3>
        </div>
        <div className="glass-panel p-6 rounded-3xl">
          <p className="text-[11px] font-black uppercase tracking-widest studio-muted mb-1">
            {t.statsTotalItems}
          </p>
          <h3 className="text-3xl font-black text-amber-400 tabular-nums">
            {history.length}
          </h3>
        </div>
      </div>

      <div className="glass-panel p-6 sm:p-8 rounded-[2.5rem] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-sm font-black uppercase tracking-widest">{t.statsWeeklyTitle}</h4>
          {history.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl studio-soft text-xs font-bold"
              >
                <Download size={14} />
                <span>{t.statsExportCsv}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onHaptic();
                  onClearHistory();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-400 hover:underline"
              >
                <Trash2 size={14} />
                <span>{t.statsClearHistory}</span>
              </button>
            </div>
          )}
        </div>

        {history.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="studio-soft rounded-2xl p-4 space-y-2">
              <div className="flex justify-between text-xs font-bold tabular-nums">
                <span className="studio-muted">{t.statsVoxCount}</span>
                <span className="studio-accent-text">{voxCount}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full studio-accent-bg"
                  style={{ width: `${Math.round((voxCount / history.length) * 100)}%` }}
                />
              </div>
            </div>
            <div className="studio-soft rounded-2xl p-4 space-y-2">
              <div className="flex justify-between text-xs font-bold tabular-nums">
                <span className="studio-muted">{t.statsPodCount}</span>
                <span className="text-emerald-400">{podCount}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-emerald-500"
                  style={{ width: `${Math.round((podCount / history.length) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {history.length === 0 ? (
          <div className="py-12 text-center text-xs studio-muted">{t.statsEmpty}</div>
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} stroke="#94a3b8" />
                <YAxis hide />
                <Tooltip
                  cursor={{ fill: 'rgba(148,163,184,0.12)' }}
                  contentStyle={{
                    background: '#0f172a',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '12px',
                    color: '#f8fafc',
                  }}
                />
                <Bar dataKey="mins" radius={[6, 6, 0, 0]}>
                  {chartData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={index === maxIdx ? '#6366f1' : 'rgba(99, 102, 241, 0.45)'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stats;