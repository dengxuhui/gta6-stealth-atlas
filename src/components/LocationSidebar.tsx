import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Lock, Search, X } from 'lucide-react';
import { useAtlasStore } from '../store/useAtlasStore';
import { CATEGORY_META, type LocationCategory } from '../types/tactical';

const CATEGORIES: LocationCategory[] = [
  'gang_hideout',
  'payday_loan',
  'jewelry_store',
  'small_bank',
  'major_bank',
];

export const LocationSidebar: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { locations, selectedLocationId, completedIds, selectLocation } = useAtlasStore();
  const [activeCat, setActiveCat] = useState<LocationCategory>('gang_hideout');
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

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
    <div
      className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs flex items-start justify-start p-4 pt-16 sm:pl-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[380px] max-h-[calc(100vh-5.5rem)] bg-[#0c111c]/95 border border-white/15 backdrop-blur-xl shadow-2xl shadow-black/70 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[2px] w-full vice-gradient-bar shrink-0" />

        {/* Header + Search */}
        <div className="p-3.5 border-b border-white/10 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-gta-display text-lg tracking-wider text-white">
              LEONIDA TARGETS · 选择据点
            </span>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索据点、帮派或区域..."
              className="w-full bg-white/5 border border-white/10 pl-8 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#ff2e93]"
            />
          </div>
        </div>

        {/* Horizontal Category Chips */}
        <div className="px-3 py-2 border-b border-white/10 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const meta = CATEGORY_META[cat];
            const liveCount = locations.filter((l) => l.category === cat).length;
            const active = cat === activeCat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`px-2.5 py-1 text-[11px] font-bold transition cursor-pointer flex items-center gap-1.5 border ${
                  active
                    ? 'bg-[#ff2e93] text-white border-[#ff2e93]'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                <span>{meta.label}</span>
                <span className="font-mono text-[10px] opacity-80">
                  {liveCount}/{meta.totalCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Location List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filtered.length > 0 ? (
            filtered.map((loc) => {
              const active = loc.id === selectedLocationId;
              const done = completedIds.includes(loc.id);
              return (
                <button
                  key={loc.id}
                  onClick={() => {
                    selectLocation(loc.id);
                    onClose();
                  }}
                  className={`w-full text-left p-3 border-l-2 transition cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#ff2e93]/25 to-white/5 border-[#ff2e93]'
                      : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.08] hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white">{loc.name.zh}</span>
                    <div className="flex items-center gap-1.5">
                      {loc.safeCode && (
                        <span className="font-mono text-[10px] px-1.5 py-0.5 bg-[#5ec768]/15 text-[#5ec768] border border-[#5ec768]/40">
                          {loc.safeCode}
                        </span>
                      )}
                      {done && <CheckCircle2 className="w-4 h-4 text-[#5ec768]" />}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px] text-slate-400">
                    <span className="font-gta-hud uppercase tracking-wider">{loc.name.en}</span>
                    <span className="text-[#ffcb47] tracking-wider">
                      {'★'.repeat(loc.difficulty)}
                    </span>
                  </div>
                  <div className="mt-1.5 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>{loc.region.split('（')[0]}</span>
                    <span className="text-[#2de2e6]">{loc.routes.length} 套实录路线</span>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="p-6 text-center space-y-2">
              <Lock className="w-5 h-5 text-slate-500 mx-auto" />
              <div className="text-xs font-bold text-slate-200">
                {CATEGORY_META[activeCat].label}（共 {CATEGORY_META[activeCat].totalCount} 处）
              </div>
              <p className="text-[11px] text-slate-400">
                当前优先用视频采集管线 1:1 复原「帮派作业点」，本类别将在后续批次陆续加入。
              </p>
            </div>
          )}
        </div>

        {/* Footer Progress */}
        <div className="px-3.5 py-2.5 border-t border-white/10 bg-black/40 flex items-center justify-between text-[11px] text-slate-400">
          <span>快捷键 ⌘K 随时切换据点</span>
          <span className="font-mono text-[#5ec768] font-bold">
            已清剿 {completedIds.length}/{locations.length}
          </span>
        </div>
      </div>
    </div>
  );
};
