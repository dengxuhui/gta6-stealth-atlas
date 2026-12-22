import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { sectorPath } from '../lib/mapGeometry';
import { TONE_COLOR } from '../types/tactical';
import { BlipMark, PlayerArrow } from './Blip';

const INK = '#15131b';

/** 图例直接用地图上的标记本身，不用「红点」「绿点」这类文字转述 */
const ITEMS = [
  { key: 'legendYou', mark: <PlayerArrow r={8.5} deg={0} /> },
  {
    key: 'legendRoute',
    mark: (
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-8 0H8" stroke={INK} strokeWidth={9} />
        <path d="M-8 0H8" stroke={TONE_COLOR.go} strokeWidth={6} />
        <path d="M-1.5 -2L1 0L-1.5 2" stroke={INK} strokeWidth={1.5} />
      </g>
    ),
  },
  {
    key: 'legendThreat',
    mark: (
      <g transform="translate(-4 0)">
        <path d={sectorPath(0, 0, 16, 0, 80)} fill={TONE_COLOR.danger} fillOpacity={0.45} />
        <BlipMark glyph="guard" color={TONE_COLOR.danger} r={7} />
      </g>
    ),
  },
  { key: 'legendLoot', mark: <BlipMark glyph="safe" color={TONE_COLOR.take} r={9} /> },
  { key: 'legendExit', mark: <BlipMark glyph="car" color={TONE_COLOR.leave} r={9} /> },
  {
    key: 'legendLocked',
    mark: (
      <g strokeWidth={5}>
        <path d="M-11 0H11" stroke="#6d6579" />
        <path d="M-5.5 0H5.5" stroke="#ff9d47" />
      </g>
    ),
  },
] as const;

const Items: React.FC<{ className: string }> = ({ className }) => {
  const { ui } = useI18n();
  return (
    <ul className={className}>
      {ITEMS.map(({ key, mark }) => (
        <li key={key} className="flex items-center gap-1.5 whitespace-nowrap text-sm font-bold text-bone">
          <svg width={24} height={22} viewBox="-12 -11 24 22" className="shrink-0" aria-hidden>
            {mark}
          </svg>
          {ui[key]}
        </li>
      ))}
    </ul>
  );
};

/** 地图图例。底部控件条放得下就常驻一行；放不下收成按钮，点开浮在地图上 */
export const MapLegend: React.FC<{ inline: boolean }> = ({ inline }) => {
  const { ui } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (inline) {
    return <Items className="pointer-events-none! flex items-center gap-x-3 rounded-md bg-void/85 px-3" />;
  }
  return (
    <div ref={ref} className="relative flex">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`whitespace-nowrap rounded-md px-3 text-sm font-black lg:text-base ${
          open ? 'bg-bone text-ink' : 'bg-panel text-bone hover:bg-line'
        }`}
      >
        {ui.legend}
      </button>
      {open && (
        <Items className="absolute bottom-full right-0 mb-1.5 grid grid-cols-[auto_auto] gap-x-5 gap-y-2.5 rounded-md bg-ink p-3.5 shadow-2xl" />
      )}
    </div>
  );
};
