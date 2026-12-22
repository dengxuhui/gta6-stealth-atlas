import React from 'react';
import { Languages } from 'lucide-react';
import { LANGS, setLanguage, useI18n, useLangStore, type Lang, type LangPref } from '../i18n';

/** 图标上盖一层透明的原生下拉框：手机上弹系统选择器，键盘和读屏也能用 */
export const LanguageSelect: React.FC<{ className?: string }> = ({ className = '' }) => {
  const pref = useLangStore((s) => s.pref);
  const { ui } = useI18n();
  return (
    <label
      title={ui.language}
      className={`relative flex w-11 shrink-0 items-center justify-center has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-bone ${className}`}
    >
      <Languages className="size-5" aria-hidden />
      <select
        value={pref}
        onChange={(e) => {
          void setLanguage(e.target.value as LangPref);
          // 松开焦点，之后按空格和方向键仍然是换步
          e.target.blur();
        }}
        aria-label={ui.language}
        className="absolute inset-0 cursor-pointer appearance-none bg-panel text-base text-bone opacity-0"
      >
        <option value="system">{ui.followSystem}</option>
        {(Object.keys(LANGS) as Lang[]).map((l) => (
          <option key={l} value={l}>
            {LANGS[l].label}
          </option>
        ))}
      </select>
    </label>
  );
};
