import type { Tone } from '../types/tactical';

/** 去掉括号补充说明，留下一眼能读完的主干 */
export function stripParens(text: string): string {
  return text.replace(/\s*[（(][^）)]*[）)]/g, '').trim() || text;
}

/** 把「主干（补充）」拆成两段，便于主次分级显示 */
export function splitNote(text: string): { main: string; note?: string } {
  const m = text.match(/^([^（(]+)[（(](.+)[）)]$/);
  return m ? { main: m[1].trim(), note: m[2].trim() } : { main: text };
}

const FLOOR_NAMES: Record<string, string> = {
  b1: '地下',
  '1f': '1 楼',
  '2f': '2 楼',
  '3f': '3 楼',
  roof: '屋顶',
};

const FLOOR_ORDER = ['b1', '1f', '2f', '3f', 'roof'];

export function floorName(id: string): string {
  return FLOOR_NAMES[id] ?? id.toUpperCase();
}

/** 「在 1 楼」「上到屋顶」：数字前留空格，汉字前不留 */
export function withFloor(prefix: string, id: string): string {
  const name = floorName(id);
  return /^\d/.test(name) ? `${prefix} ${name}` : prefix + name;
}

export function floorRank(id: string): number {
  const i = FLOOR_ORDER.indexOf(id);
  return i === -1 ? 1 : i;
}

/** 「#5」这样的编号在地图、标题和提示里保持一致 */
export function enemyNumber(label: string): string | undefined {
  return label.match(/#(\d+)/)?.[1];
}

export interface SafeInfo {
  /** 固定四位密码；随机密码时为空 */
  code?: string;
  /** 去哪找密码，或密码的适用条件 */
  hint?: string;
}

export function parseSafe(raw?: string): SafeInfo | undefined {
  if (!raw) return undefined;
  const code = raw.match(/^\d{4}/)?.[0];
  const hint = raw.match(/[（(](.+)[）)]/)?.[1];
  return { code, hint };
}

/** 标签写明不用密码、直接撬开的保险箱 */
export const isUncoded = (label: string) => /免密|无密码|无需密码|直接撬/.test(label);

/** 这一步是找到写着密码的纸条，而不是输入密码 */
export const findsCode = (text: string, code: string) =>
  !text.includes('输入') && new RegExp(`${code}\\s*(?:密码)?(?:纸条|线索)|(?:纸条|线索)[（(\\s]*${code}`).test(text);

export function splitSentences(tip: string): string[] {
  return tip
    .split(/[。；]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export interface TextRun {
  text: string;
  tone?: Tone;
}

/** 「货车 #1」「Snap Gun #2」不是守卫编号，不染红 */
const ENEMY_REF = /(?<![车门柜n]\s*)#\d+(?:\s*[~～-]\s*#?\d+)?/;

const HEADLINE_RULES: [Tone, RegExp][] = [
  ['danger', ENEMY_REF],
  ['danger', /守卫犬|护卫犬|守卫|哨兵|头目|保安|敌人|残敌|看守|巡逻|监控|摄像头|警报|目击者|店员|经理/],
  ['take', /保险箱|保险柜|现金柜|金库|现金|现钞|钞票|珠宝|腕表|手枪|霰弹枪|步枪|发射器|项链|展柜|抽屉|货品|物资/],
  ['go', /后门|侧门|正门|前门|暗门|铁门|后双开门|双开门|卷帘门|员工门|服务门|天窗|屋顶|天台|女儿墙|围栏|铁丝网|后巷|暗巷|楼梯/],
  ['leave', /撤离|脱身|驶离|撤走|游走/],
];

const TIP_RULES: [Tone, RegExp][] = [
  ['danger', /(?:绝对不要|千万不要|切勿|不要|避免|严禁|切忌)[^，,。；）)]*/],
  ['danger', ENEMY_REF],
];

function tokenize(text: string, rules: [Tone, RegExp][]): TextRun[] {
  const master = new RegExp(rules.map(([, re]) => `(${re.source})`).join('|'), 'g');
  const runs: TextRun[] = [];
  let last = 0;
  for (const m of text.matchAll(master)) {
    if (m.index > last) runs.push({ text: text.slice(last, m.index) });
    const which = m.slice(1).findIndex((g) => g !== undefined);
    runs.push({ text: m[0], tone: rules[which][0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) runs.push({ text: text.slice(last) });
  return runs;
}

export function headlineRuns(title: string): TextRun[] {
  return tokenize(title, HEADLINE_RULES);
}

export function tipRuns(tip: string, code?: string): TextRun[] {
  return tokenize(tip, code ? [...TIP_RULES, ['take', new RegExp(code)]] : TIP_RULES);
}

export function formatClock(sec: number): string {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

export function formatDuration(sec: number): string {
  return sec < 60 ? `${sec} 秒` : `约 ${Math.round(sec / 60)} 分钟`;
}
