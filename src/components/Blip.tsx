import React from 'react';
import {
  ACTION_META,
  TONE_COLOR,
  type PoiType,
  type StepActionType,
} from '../types/tactical';

export type Glyph =
  | 'enter'
  | 'walk'
  | 'key'
  | 'stairs'
  | 'crosshair'
  | 'knife'
  | 'whistle'
  | 'camera'
  | 'alarm'
  | 'safe'
  | 'gun'
  | 'gem'
  | 'bag'
  | 'car'
  | 'bin'
  | 'guard';

const INK = '#15131b';

/** 24 单位网格内的图形，全部实心粗笔画：缩到 20px 也要认得出 */
const GLYPHS: Record<Glyph, React.ReactNode> = {
  enter: <path d="M-7 0H2M-2 -5L3.5 0L-2 5M6.5 -6V6" />,
  walk: <path d="M-6.5 0H5M0 -5.5L5.5 0L0 5.5" />,
  key: (
    <>
      <circle cx={-3.4} cy={0} r={3.1} />
      <path d="M-0.3 0H7M4 0V3.4M6.8 0V3" />
    </>
  ),
  stairs: <path d="M-7 6H-3V2H1V-2H5V-6H7.5" />,
  crosshair: (
    <>
      <circle r={4.4} />
      <path d="M0 -7.6V-3M0 7.6V3M-7.6 0H-3M7.6 0H3" />
    </>
  ),
  knife: (
    <>
      <path d="M-1.5 1.5L6.5 -6.5V-1L1 4Z" fill={INK} />
      <path d="M-3.6 -0.6L0.6 3.6M-2.2 2.2L-6.2 6.2" />
    </>
  ),
  whistle: <path d="M-5.5 -2.5V2.5M-1.5 -5A7 7 0 0 1 -1.5 5M2.6 -7A10 10 0 0 1 2.6 7" />,
  camera: (
    <>
      <path d="M-7 -4.5L4 -2.5L3 2.5L-7.5 0.5Z" fill={INK} />
      <path d="M-3 2V6.5H-7M6.8 -1V1.6" />
    </>
  ),
  alarm: (
    <>
      <path d="M-5 4V-0.5A5 5 0 0 1 5 -0.5V4Z" fill={INK} />
      <path d="M-7 6H7M0 -7.8V-6" />
    </>
  ),
  safe: (
    <>
      <rect x={-6.5} y={-6} width={13} height={11} rx={1} />
      <circle r={2.2} cy={-0.5} />
      <path d="M-4 5V7M4 5V7" />
    </>
  ),
  gun: <path d="M-7 -4H6.5V-0.5H1L-0.5 1.5H-2.2L-3.4 6H-6.8L-5.4 -0.5H-7Z" fill={INK} strokeWidth={1} />,
  gem: (
    <>
      <path d="M-4 -5H4L7.2 -1L0 6.5L-7.2 -1Z" />
      <path d="M-7 -1H7M-2.4 -1L0 6L2.4 -1" strokeWidth={1.3} />
    </>
  ),
  bag: (
    <>
      <path d="M-7 -2H7L6 6H-6Z" fill={INK} />
      <path d="M-3 -2V-3.4A3 3 0 0 1 3 -3.4V-2" />
    </>
  ),
  car: (
    <>
      <path d="M-7.5 3.5V-0.5L-5.6 -1L-3.8 -5H3.8L5.6 -1L7.5 -0.5V3.5Z" fill={INK} strokeWidth={1} />
      <path d="M-5.2 3.5V6M5.2 3.5V6" strokeWidth={2.6} />
    </>
  ),
  bin: (
    <>
      <path d="M-5 -2.5H5L4.2 6.5H-4.2Z" fill={INK} />
      <path d="M-6.5 -5H6.5" />
    </>
  ),
  guard: (
    <>
      <circle cy={-3} r={3} fill={INK} />
      <path d="M-6 6.5C-6 1.5 6 1.5 6 6.5Z" fill={INK} />
    </>
  ),
};

export const POI_GLYPH: Record<PoiType, Glyph> = {
  entry: 'enter',
  entry_lockpick: 'key',
  stairs: 'stairs',
  body_hide: 'bin',
  camera: 'camera',
  security_panel: 'alarm',
  safe: 'safe',
  loot_weapon: 'gun',
  loot_valuable: 'gem',
  vehicle_extract: 'car',
};

const ACTION_GLYPH: Record<StepActionType, Glyph> = {
  entry: 'enter',
  move: 'walk',
  melee_kill: 'knife',
  silenced_kill: 'crosshair',
  whistle_lure: 'whistle',
  disable_security: 'alarm',
  loot: 'bag',
  crack_safe: 'safe',
  extract: 'car',
};

/** SVG 内使用：实心圆 + 深色图形，r 为屏幕像素半径 */
export const BlipMark: React.FC<{ glyph: Glyph; color: string; r: number }> = ({ glyph, color, r }) => (
  <g transform={`scale(${r / 12})`}>
    <circle r={13.6} fill={INK} />
    <circle r={12} fill={color} />
    <g fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      {GLYPHS[glyph]}
    </g>
  </g>
);

/** HTML 内使用 */
const Blip: React.FC<{ glyph: Glyph; color: string; size: number }> = ({ glyph, color, size }) => (
  <svg width={size} height={size} viewBox="-14 -14 28 28" className="shrink-0" aria-hidden>
    <BlipMark glyph={glyph} color={color} r={12} />
  </svg>
);

/** onGo：放在黄色按钮上时，黄色图标改用白底，否则会融进按钮里 */
export const ActionBlip: React.FC<{ action: StepActionType; size: number; onGo?: boolean }> = ({
  action,
  size,
  onGo,
}) => {
  const { tone } = ACTION_META[action];
  return (
    <Blip
      glyph={ACTION_GLYPH[action]}
      color={onGo && tone === 'go' ? '#ffffff' : TONE_COLOR[tone]}
      size={size}
    />
  );
};

/** 玩家自己：GTA 雷达上的白色箭头，默认朝右 */
export const PlayerArrow: React.FC<{ r: number; deg: number }> = ({ r, deg }) => (
  <g transform={`rotate(${deg}) scale(${r / 12})`}>
    <path
      d="M13 0L-9 -9.5L-4.5 0L-9 9.5Z"
      fill="#ffffff"
      stroke={INK}
      strokeWidth={3}
      strokeLinejoin="round"
      paintOrder="stroke"
    />
  </g>
);

/** 有实机截图：一张小照片，和监控摄像头的图标区分开 */
export const PhotoMark: React.FC<{ r: number }> = ({ r }) => (
  <g transform={`scale(${r / 12})`}>
    <rect x={-13} y={-10.5} width={26} height={21} rx={4} fill={INK} />
    <rect x={-11} y={-8.5} width={22} height={17} rx={2.5} fill="#f6f0e4" />
    <circle cx={5.5} cy={-3.5} r={2} fill={INK} />
    <path d="M-9 6L-3.5 -2.5L0.5 3L3 0.5L8.5 6Z" fill={INK} />
  </g>
);
