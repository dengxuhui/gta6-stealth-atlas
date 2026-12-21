import React, { useState } from 'react';
import { CheckCircle2, Lock, Map, Search, Shield } from 'lucide-react';
import { useAtlasStore } from '../store/useAtlasStore';
import { CATEGORY_META, type LocationCategory } from '../types/tactical';

const CATEGORIES: LocationCategory[] = [
  'gang_hideout',
  'payday_loan',
  'jewelry_store',
  'small_bank',
  'major_bank',
];

export const LocationSidebar: React.FC<{ onSelectClose?: () => void }> = ({ onSelectClose }) => {
  const { locations, selectedLocationId, completedIds, selectLocation } = useAtlasStore();
  const [activeCat, setActiveCat] = useState<LocationCategory>('gang_hideout');
  const [query, setQuery] = useState('');

  const filtered = locations.filter((l) => {
    if (l.category !== activeCat) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      l.name.zh.toLowerCase().includes(q) ||
      l.name.en.toLowerCase().includes(q) ||
      l.faction.toLowerCase().includes(q) ||
      l.region.toLowerCase().includes(q)
    );
  });

  return (
    <aside className="w-72 h-full bg-slate-950 border-r border-slate-800/90 flex flex-col shrink-0">
      {/* Search */}
      <div className="p-3 border-b border-slate-800/90">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索据点名称 / 帮派 / 区域..."
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="p-2.5 border-b border-slate-800/90 space-y-1">
        {CATEGORIES.map((cat) => {
          const meta = CATEGORY_META[cat];
          const liveCount = locations.filter((l) => l.category === cat).length;
          const active = cat === activeCat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: meta.color }}
                />
                {meta.label}
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                {liveCount}/{meta.totalCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Location List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
        {filtered.length > 0 ? (
          filtered.map((loc) => {
            const active = loc.id === selectedLocationId;
            const done = completedIds.includes(loc.id);
            return (
              <button
                key={loc.id}
                onClick={() => {
                  selectLocation(loc.id);
                  onSelectClose?.();
                }}
                className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-cyan-950/35 border-cyan-400/60 shadow-sm'
                    : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-slate-100">{loc.name.zh}</span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                </div>
                <div className="text-[11px] text-slate-400 font-mono mt-0.5">{loc.name.en}</div>
                <div className="flex items-center justify-between mt-2 text-[10px] text-slate-400">
                  <span className="truncate">{loc.region.split('（')[0]}</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300 shrink-0">
                    {loc.routes.length} 种流派 · {loc.floors.length} 层
                  </span>
                </div>
              </button>
            );
          })
        ) : (
          <div className="p-4 rounded-xl bg-slate-900/40 border border-dashed border-slate-800 text-center space-y-2 mt-2">
            <Lock className="w-5 h-5 text-slate-600 mx-auto" />
            <div className="text-xs font-semibold text-slate-300">
              {CATEGORY_META[activeCat].label}（共 {CATEGORY_META[activeCat].totalCount} 处）
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              MVP 阶段优先攻坚「帮派作业点」全 40 处潜行路线，本类别将在 Phase 3 陆续开放。
            </p>
          </div>
        )}
      </div>

      {/* Footer Progress */}
      <div className="p-3 border-t border-slate-800/90 bg-slate-950 text-[11px] text-slate-400 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            已清剿进度
          </span>
          <span className="font-mono text-cyan-300 font-bold">
            {completedIds.length} / {locations.length} (MVP)
          </span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-slate-500">
          <Map className="w-3 h-3" />
          非官方粉丝战术图谱 · Cloudflare Pages
        </div>
      </div>
    </aside>
  );
};
