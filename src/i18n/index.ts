import { useMemo } from 'react';
import { create } from 'zustand';
import type { TacticalLocation } from '../types/tactical';
import { outsideParens, stripParens } from '../lib/text';
import { UI, type Ui } from './ui';

export type Lang = keyof typeof UI;
export type LangPref = Lang | 'system';
type Dict = Record<string, string>;

/** 加一种语言：在 ui.ts 加界面文案，在 content/ 加正文词典，再登记到这里 */
export const LANGS: Record<Lang, { label: string; html: string; content?: () => Promise<{ default: Dict }> }> = {
  zh: { label: '简体中文', html: 'zh-CN' },
  en: { label: 'English', html: 'en', content: () => import('./content/en.json') },
};

const STORAGE_KEY = 'gta6_atlas_lang_v1';

const isLang = (x: unknown): x is Lang => typeof x === 'string' && Object.hasOwn(LANGS, x);

/** 按系统语言的优先顺序挑第一个支持的；一个都不支持时用英文 */
function systemLang(): Lang {
  for (const tag of navigator.languages) {
    const base = tag.toLowerCase().split('-')[0];
    if (isLang(base)) return base;
  }
  return 'en';
}

function loadPref(): LangPref {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isLang(saved) ? saved : 'system';
  } catch {
    return 'system';
  }
}

interface LangState {
  /** 用户的选择；system = 跟随系统 */
  pref: LangPref;
  /** 实际显示的语言 */
  lang: Lang;
  /** 攻略正文词典，以中文原文为键；中文不需要 */
  dict: Dict;
}

export const useLangStore = create<LangState>(() => ({ pref: 'system', lang: 'zh', dict: {} }));

let latest = 0;

/** 词典下载完才一起切换，不会出现半中半英的瞬间 */
async function apply(pref: LangPref) {
  const turn = ++latest;
  const lang = pref === 'system' ? systemLang() : pref;
  let dict: Dict = {};
  try {
    dict = (await LANGS[lang].content?.())?.default ?? {};
  } catch {
    // 词典没下载下来：界面照常切换，正文先显示中文原文
  }
  if (turn !== latest) return;
  useLangStore.setState({ pref, lang, dict });
  document.documentElement.lang = LANGS[lang].html;
  document.title = UI[lang].docTitle;
}

export function setLanguage(pref: LangPref) {
  try {
    if (pref === 'system') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, pref);
  } catch {
    // 隐私模式下存不了就算了，不影响当次使用
  }
  return apply(pref);
}

export function initLanguage() {
  window.addEventListener('languagechange', () => {
    if (useLangStore.getState().pref === 'system') void apply('system');
  });
  return apply(loadPref());
}

export interface I18n {
  lang: Lang;
  ui: Ui;
  /** 翻译攻略正文；还没翻译的显示中文原文 */
  t: (source: string) => string;
  name: (loc: TacticalLocation) => string;
  /** 地区。原始数据写作「Port Gellhorn（格尔霍恩港）」，两种语言各取一边 */
  region: (loc: TacticalLocation) => string;
  /** 帮派或店铺类型，不带补充说明 */
  faction: (loc: TacticalLocation) => string;
}

export function useI18n(): I18n {
  const { lang, dict } = useLangStore();
  return useMemo(() => {
    const t = (source: string) => dict[source] ?? source;
    return {
      lang,
      ui: UI[lang],
      t,
      name: (loc) => (lang === 'zh' ? loc.name.zh : stripParens(loc.name.en)),
      region: (loc) =>
        lang === 'zh' ? (loc.region.match(/（(.+)）/)?.[1] ?? loc.region) : outsideParens(loc.region),
      faction: (loc) => t(stripParens(loc.faction)),
    };
  }, [lang, dict]);
}
