import React, { useState } from 'react';
import { CheckCircle2, Lock, Search } from 'lucide-react';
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
    <aside className="w-72 h-full bg-[#0d121d] border-r border-white/10 flex flex-col shrink-0">
      {/* Search */}
      <div className="p-3 border-b border-white/10">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索据点 / 帮派 / 区域..."
            className="w-full bg-[#151c2c] border border-white/10 rounded-xs pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#ff2e93]"
          />
        </div>
      </div>

      {/* Category Filter List (GTA Pause Menu Style) */}
      <div className="p-2 border-b border-white/10 space-y-0.5">
        {CATEGORIES.map((cat) => {
          const meta = CATEGORY_META[cat];
          const liveCount = locations.filter((l) => l.category === cat).length;
          const active = cat === activeCat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold transition cursor-pointer border-l-2 ${
                active
                  ? 'bg-white/10 text-white border-[#ff2e93]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border-transparent'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: meta.color }} />
                {meta.label}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {liveCount}/{meta.totalCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Location List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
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
                className={`w-full text-left p-3 border-l-2 transition cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#ff2e93]/20 to-[#151c2c] border-[#ff2e93] shadow-md'
                    : 'bg-[#131926]/80 border-white/10 hover:bg-[#1a2234] hover:border-white/25'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-white">{loc.name.zh}</span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#5ec768] shrink-0" />}
                </div>
                <div className="text-[11px] text-slate-400 font-gta-hud uppercase tracking-wider mt-0.5">
                  {loc.name.en}
                </div>
                <div className="flex items-center justify-between mt-2 text-[10px] text-slate-400">
                  <span className="truncate">{loc.region.split('（')[0]}</span>
                  <span className="px-1.5 py-0.5 bg-black/40 border border-white/10 text-[#ffcb47] shrink-0">
                    {'★'.repeat(loc.difficulty)}
                  </span>
                </div>
              </button>
            );
          })
        ) : (
          <div className="p-4 bg-[#131926]/60 border border-dashed border-white/15 text-center space-y-2 mt-2">
            <Lock className="w-5 h-5 text-slate-500 mx-auto" />
            <div className="text-xs font-bold text-slate-200">
              {CATEGORY_META[activeCat].label}（共 {CATEGORY_META[activeCat].totalCount} 处）
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              当前优先按实录小地图 1:1 复原「帮派作业点」，该类别将在后续批次开放。
            </p>
          </div>
        )}
      </div>

      {/* Footer Progress */}
      <div className="p-3 border-t border-white/10 bg-[#090d16] text-[11px] text-slate-400 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="font-gta-hud uppercase tracking-wider text-slate-300">
            COMPLETION PROGRESS
          </span>
          <span className="font-mono text-[#5ec768] font-bold">
            {completedIds.length} / {locations.length}
          </span>
        </div>
        <div className="w-full h-1.5 bg-white/10 overflow-hidden">
          <div
            className="h-full vice-gradient-bar transition-all"
            style={{
              width: `${locations.length ? Math.round((completedIds.length / locations.length) * 100) : 0}%`,
            }}
          />
        </div>
      </div>
    </aside>
  );
};
