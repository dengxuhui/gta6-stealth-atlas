import type { FloorData } from '../types/tactical';

export type Pt = [number, number];

export interface Bounds {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** 镜头：看向 (cx, cy)，k = 每个地图单位占多少屏幕像素 */
export interface Camera {
  cx: number;
  cy: number;
  k: number;
}

export function boundsOf(points: Pt[]): Bounds {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  return { x1: Math.min(...xs), y1: Math.min(...ys), x2: Math.max(...xs), y2: Math.max(...ys) };
}

export function floorBounds(floor: FloorData): Bounds {
  return boundsOf(
    floor.zones.flatMap((z): Pt[] => [
      [z.x, z.y],
      [z.x + z.w, z.y + z.h],
    ])
  );
}

/** 让 bounds 完整落在视口里，四周留出给标签和控件的像素边距 */
export function fitCamera(
  b: Bounds,
  view: { w: number; h: number },
  pad: { x: number; y: number },
  maxK: number
): Camera {
  const kx = Math.max(40, view.w - pad.x * 2) / Math.max(1, b.x2 - b.x1);
  const ky = Math.max(40, view.h - pad.y * 2) / Math.max(1, b.y2 - b.y1);
  return { cx: (b.x1 + b.x2) / 2, cy: (b.y1 + b.y2) / 2, k: Math.min(kx, ky, maxK) };
}

/** 把镜头推回平面图范围内，别让屏幕空出一大片黑边 */
export function clampCamera(c: Camera, b: Bounds, view: { w: number; h: number }, marginPx: number): Camera {
  const axis = (v: number, lo: number, hi: number, viewPx: number) => {
    const half = viewPx / 2 / c.k;
    const m = marginPx / c.k;
    if (hi - lo + m * 2 <= half * 2) return (lo + hi) / 2;
    return Math.max(lo - m + half, Math.min(hi + m - half, v));
  };
  return { ...c, cx: axis(c.cx, b.x1, b.x2, view.w), cy: axis(c.cy, b.y1, b.y2, view.h) };
}

export function dist(a: Pt, b: Pt): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

export function pathLength(path: Pt[]): number {
  let d = 0;
  for (let i = 1; i < path.length; i++) d += dist(path[i - 1], path[i]);
  return d;
}

/** 沿折线等距取点，带行进方向（度） */
export function sampleAlong(
  path: Pt[],
  spacing: number,
  inset: number
): { x: number; y: number; deg: number }[] {
  const total = pathLength(path);
  const usable = total - inset * 2;
  if (usable <= 0) return [];
  const count = Math.max(1, Math.floor(usable / spacing));
  const gap = usable / count;
  const out: { x: number; y: number; deg: number }[] = [];
  let seg = 1;
  let walked = 0;
  for (let n = 0; n < count; n++) {
    const at = inset + gap * (n + 0.5);
    while (seg < path.length - 1 && walked + dist(path[seg - 1], path[seg]) < at) {
      walked += dist(path[seg - 1], path[seg]);
      seg++;
    }
    const a = path[seg - 1];
    const b = path[seg];
    const t = (at - walked) / Math.max(0.001, dist(a, b));
    out.push({
      x: a[0] + (b[0] - a[0]) * t,
      y: a[1] + (b[1] - a[1]) * t,
      deg: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI,
    });
  }
  return out;
}

export function distToPath(p: Pt, path: Pt[]): number {
  let best = Infinity;
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]];
    const len2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2;
    const t = len2
      ? Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / len2))
      : 0;
    best = Math.min(best, dist(p, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]));
  }
  return best;
}

export function sectorPath(cx: number, cy: number, r: number, facing: number, fov: number): string {
  const a = ((facing - fov / 2) * Math.PI) / 180;
  const b = ((facing + fov / 2) * Math.PI) / 180;
  const p = (t: number) => `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
  return `M ${cx} ${cy} L ${p(a)} A ${r} ${r} 0 ${fov > 180 ? 1 : 0} 1 ${p(b)} Z`;
}

/* ---------- 标签避让 ---------- */

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface LabelRequest {
  id: string;
  x: number;
  y: number;
  /** 标记自身半径，标签贴着它外侧放 */
  r: number;
  text: string;
  size: number;
  /** 必须显示：找不到空位也放在冲突最小处；否则宁可省略，也不盖住路线和标记 */
  must: boolean;
}

export interface PlacedLabel extends Rect {
  id: string;
  text: string;
  size: number;
}

export function textWidth(text: string, size: number): number {
  let w = 0;
  for (const ch of text) w += ch.charCodeAt(0) > 0x2e80 ? 1 : ch === ' ' ? 0.3 : 0.6;
  return w * size;
}

/** 按显示宽度截断：max 以汉字宽度计，拉丁字母约占 0.6 */
export function clipWidth(text: string, max: number): string {
  if (textWidth(text, 1) <= max) return text;
  let out = '';
  for (const ch of text) {
    if (textWidth(out + ch, 1) > max - 0.6) break;
    out += ch;
  }
  // 拉丁文字不在单词中间断开，也不留下悬空的连接词
  if (/[\w'’]$/.test(out) && /^[\w'’]/.test(text.slice(out.length))) out = out.replace(/(\s)\S+$/, '$1');
  out = out.replace(/(?:\s+(?:and|or|of|by|in|on|to|the|with|from|behind))?\s*$/i, '');
  // 停在逗号处，前半句本身就完整
  return /,$/.test(out) ? out.slice(0, -1) : `${out.replace(/[\s+&/-]+$/, '')}…`;
}

function overlap(a: Rect, b: Rect): number {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return w > 0 && h > 0 ? w * h : 0;
}

/**
 * 贪心放置：按传入顺序（重要的在前）给每个标签挑冲突最小的方位。
 * hard = 其它标记，尽量不盖；soft = 路线采样点，盖住只是略微扣分。
 */
export function placeLabels(
  requests: LabelRequest[],
  hard: Rect[],
  soft: Pt[],
  view: { w: number; h: number }
): PlacedLabel[] {
  const taken = [...hard];
  const placed: PlacedLabel[] = [];
  for (const q of requests) {
    if (q.x < -20 || q.y < -20 || q.x > view.w + 20 || q.y > view.h + 20) continue;
    const w = textWidth(q.text, q.size) + 16;
    const h = q.size + 10;
    const g = q.r + 5;
    const candidates: Pt[] = [
      [q.x - w / 2, q.y - g - h],
      [q.x - w / 2, q.y + g],
      [q.x + g, q.y - h / 2],
      [q.x - g - w, q.y - h / 2],
      [q.x + g * 0.6, q.y - g * 0.7 - h],
      [q.x - g * 0.6 - w, q.y - g * 0.7 - h],
      [q.x + g * 0.6, q.y + g * 0.7],
      [q.x - g * 0.6 - w, q.y + g * 0.7],
      // 四周都挤时，隔开一行再找
      [q.x - w / 2, q.y - g - h * 2.1],
      [q.x - w / 2, q.y + g + h * 1.1],
      [q.x + g, q.y - g - h * 2.1],
      [q.x + g, q.y + g + h * 1.1],
      [q.x - g - w, q.y - g - h * 2.1],
      [q.x - g - w, q.y + g + h * 1.1],
    ];
    let best: Rect | undefined;
    let bestScore = Infinity;
    candidates.forEach(([cx, cy], i) => {
      // 重要标签贴边时推回视口内，不让字被切掉
      const x = q.must ? Math.max(6, Math.min(view.w - w - 6, cx)) : cx;
      const y = q.must ? Math.max(6, Math.min(view.h - h - 6, cy)) : cy;
      const box = { x, y, w, h };
      const outside = x < 4 || y < 4 || x + w > view.w - 4 || y + h > view.h - 4;
      const hits = taken.reduce((s, r) => s + overlap(box, r), 0);
      if (!q.must && (outside || hits > 12)) return;
      const onRoute = soft.filter(
        ([px, py]) => px > x - 4 && px < x + w + 4 && py > y - 4 && py < y + h + 4
      ).length;
      if (!q.must && onRoute > 1) return;
      const score = hits * 4 + onRoute * 26 + i * 3;
      if (score < bestScore) {
        bestScore = score;
        best = box;
      }
    });
    if (!best) continue;
    taken.push(best);
    placed.push({ ...best, id: q.id, text: q.text, size: q.size });
  }
  return placed;
}
