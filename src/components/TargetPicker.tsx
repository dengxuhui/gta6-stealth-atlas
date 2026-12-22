import React, { memo, useEffect, useRef, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { selectCurrent, useAtlasStore } from '../store/useAtlasStore';
import { useI18n } from '../i18n';
import {
  CATEGORIES,
  type BlueprintZone,
  type LocationCategory,
  type TacticalLocation,
} from '../types/tactical';
import { parseSafe, stripParens } from '../lib/text';
import { floorBounds } from '../lib/mapGeometry';
import { DuskScene } from './DuskScene';
import { LanguageSelect } from './LanguageSelect';

const THUMB_FILL: Record<BlueprintZone['kind'], string> = {
  indoor: '#c7b88d',
  restricted: '#a38a63',
  outdoor: '#565d6e',
  road: '#393e4c',
  water: '#23808f',
  grass: '#557049',
};

/** 用真实平面图当缩略图：靠轮廓就能认出是哪栋楼 */
const PlanThumb: React.FC<{ loc: TacticalLocation }> = memo(({ loc }) => {
  const floor = loc.floors[0];
  const b = floorBounds(floor);
  return (
    <svg
      viewBox={`${b.x1} ${b.y1} ${b.x2 - b.x1} ${b.y2 - b.y1}`}
      className="h-14 w-20 shrink-0"
      aria-hidden
    >
      {floor.zones.map((z) => (
        <rect
          key={z.id}
          x={z.x}
          y={z.y}
          width={z.w}
          height={z.h}
          fill={THUMB_FILL[z.kind]}
          stroke="#15131b"
          strokeWidth={14}
        />
      ))}
    </svg>
  );
});

/** 帮派据点按帮派归类；店铺、银行和搜索结果数量少又分散，直接平铺 */
function groupTargets(list: TacticalLocation[], gangOf?: (l: TacticalLocation) => string): [string, TacticalLocation[]][] {
  if (!gangOf) return list.length ? [['', list]] : [];
  const groups = new Map<string, TacticalLocation[]>();
  for (const l of list) {
    const name = gangOf(l);
    groups.set(name, [...(groups.get(name) ?? []), l]);
  }
  return [...groups];
}

export const TargetPicker: React.FC = () => {
  const state = useAtlasStore();
  const { locations, completedIds, selectLocation, setPickerOpen } = state;
  const { lang, ui, name, region } = useI18n();
  const placeName = (l: TacticalLocation) => region(l).split(/\s*[·，]\s*/)[0];
  const gangName = (l: TacticalLocation) => {
    if (l.faction.startsWith('独立犯罪团伙')) return ui.independents;
    return lang === 'zh' ? (l.faction.match(/（(.+)）/)?.[1] ?? l.faction) : stripParens(l.faction);
  };
  const { loc: current } = selectCurrent(state);
  const [cat, setCat] = useState<LocationCategory>(current.category);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // 触屏上自动聚焦会弹出键盘挡住列表，只在有鼠标的设备上做
    if (window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus();
  }, []);

  const q = query.trim().toLowerCase();
  const hits = locations.filter((l) =>
    q
      ? [l.name.zh, l.name.en, l.faction, l.region].some((t) => t.toLowerCase().includes(q))
      : l.category === cat
  );
  const doneIn = (c: LocationCategory) =>
    locations.filter((l) => l.category === c && completedIds.includes(l.id)).length;

  return (
    <div
      role="dialog"
      aria-label={ui.pickTarget}
      className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-ink"
    >
      <div className="relative h-36 overflow-hidden sm:h-48">
        <DuskScene className="absolute inset-0 h-full w-full" />
        <div className="relative mx-auto flex h-full max-w-6xl items-start justify-between px-4 pt-5 sm:pt-9 lg:px-6">
          <h1 className="font-display text-5xl leading-none text-white sm:text-7xl">{ui.pickTitle}</h1>
          <div className="flex shrink-0 gap-2">
            <LanguageSelect className="h-11 rounded-md bg-ink text-bone hover:bg-panel" />
            <button
              onClick={() => setPickerOpen(false)}
              aria-label={ui.backTo(name(current))}
              className="flex size-11 items-center justify-center rounded-md bg-ink text-bone hover:bg-panel"
            >
              <X className="size-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-10 border-b-2 border-line bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:px-6">
          <label className="relative block lg:w-72 lg:shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-mute" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.search}
              className="h-12 w-full rounded-md bg-panel pl-10 pr-3 text-base font-bold text-bone outline-2 outline-transparent placeholder:font-normal placeholder:text-mute focus:outline-go"
            />
          </label>
          <div className="-mx-4 flex gap-1 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:px-0">
            {CATEGORIES.map((c) => {
              const active = !q && c === cat;
              return (
                <button
                  key={c}
                  onClick={() => {
                    setCat(c);
                    setQuery('');
                  }}
                  aria-pressed={active}
                  className={`h-12 shrink-0 whitespace-nowrap rounded-md px-3.5 text-base font-black ${
                    active ? 'bg-bone text-ink' : 'text-mute hover:bg-panel hover:text-bone'
                  }`}
                >
                  {ui.category[c]}{' '}
                  <span className="font-num text-lg font-bold">
                    {doneIn(c)}/{locations.filter((l) => l.category === c).length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 lg:px-6">
        {hits.length === 0 && (
          <p className="py-16 text-lg text-mute">
            {ui.noHits(query.trim())}
          </p>
        )}
        {groupTargets(hits, !q && cat === 'gang_hideout' ? gangName : undefined).map(([gang, list]) => (
          <section key={gang} className="pt-7">
            {gang && <h2 className="mb-2 text-xl font-black text-go">{gang}</h2>}
            <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((l) => {
                const done = completedIds.includes(l.id);
                const code = parseSafe(l.safeCode)?.code;
                return (
                  <li key={l.id} className="border-t-2 border-panel">
                    <button
                      onClick={() => selectLocation(l.id)}
                      className="group flex w-full items-center gap-3 py-3 text-left"
                    >
                      <span className={`relative ${done ? 'opacity-45' : ''}`}>
                        <PlanThumb loc={l} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`line-clamp-2 text-lg font-black leading-tight group-hover:text-go ${
                            done ? 'text-mute' : 'text-bone'
                          }`}
                        >
                          {name(l)}
                        </span>
                        {lang === 'zh' && (
                          <span className="mt-0.5 block truncate text-sm text-mute">{stripParens(l.name.en)}</span>
                        )}
                        <span className="block text-sm text-mute">
                          {placeName(l)}
                          <span className="ml-2 text-go" aria-label={ui.difficulty(l.difficulty)}>
                            {'★'.repeat(l.difficulty)}
                          </span>
                          {code && <span className="ml-2 font-bold text-take">{code}</span>}
                        </span>
                      </span>
                      {done && (
                        <Check className="size-7 shrink-0 text-take" strokeWidth={3.5} aria-label={ui.isCleared} />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};
