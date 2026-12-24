import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';

const STORAGE_KEY = 'gta6_atlas_panel_w_v1';
/** 右侧面板最窄 / 最宽（px）；再宽也不能超过窗口的 62% */
const MIN_W = 18 * 16;
const MAX_W = 44 * 16;
const MAX_VW = 0.62;
const KEY_STEP = 24;

const clampWidth = (w: number, min: number, max: number) => Math.min(max, Math.max(min, w));

/** 面板宽度随窗口收窄，别把地图挤没 */
function panelBounds(vw: number): { min: number; max: number } {
  const max = Math.max(MIN_W, Math.min(MAX_W, vw * MAX_VW));
  return { min: Math.min(MIN_W, max), max };
}

/** 没设置过宽度时的默认值，和 index.css 里的 --panel-w 保持一致 */
function defaultPanelWidth(vw: number) {
  return clampWidth(vw * 0.31, 19 * 16, 27 * 16);
}

function loadWidth(): number | null {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    return typeof raw === 'number' && Number.isFinite(raw) && raw > 0 ? raw : null;
  } catch {
    return null;
  }
}

function saveWidth(w: number | null) {
  try {
    if (w == null) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(w));
  } catch {
    // 隐私模式下存不了就算了，不影响当次使用
  }
}

/**
 * 右侧面板左边缘的分隔条：左右拖动调整宽度，双击恢复默认，
 * 键盘聚焦后 ←/→ 微调（按住 Shift 大步调）。
 * 宽度写到 :root 的 --panel-w，.guide-layout 的右栏跟着变，面板内容自己重排。
 */
export const PanelResizer: React.FC = () => {
  const { ui } = useI18n();
  const [stored, setStored] = useState<number | null>(loadWidth);
  const [vw, setVw] = useState(() => window.innerWidth);
  const [dragging, setDragging] = useState(false);
  /** 拖动时记下面板右边缘的屏幕位置，宽度 = 右边缘 - 指针 x */
  const drag = useRef<{ right: number; last: number } | null>(null);

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const bounds = panelBounds(vw);
  const width = stored == null ? null : clampWidth(stored, bounds.min, bounds.max);
  const value = width ?? defaultPanelWidth(vw);

  useEffect(() => {
    const root = document.documentElement;
    if (width == null) root.style.removeProperty('--panel-w');
    else root.style.setProperty('--panel-w', `${width}px`);
  }, [width]);

  // 卸载（比如热更新）时把残留的覆盖值清掉
  useEffect(
    () => () => {
      document.documentElement.style.removeProperty('--panel-w');
    },
    []
  );

  const commit = useCallback((next: number | null) => {
    if (next == null) {
      setStored(null);
      saveWidth(null);
      return;
    }
    const b = panelBounds(window.innerWidth);
    const w = Math.round(clampWidth(next, b.min, b.max));
    setStored(w);
    saveWidth(w);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const panel = e.currentTarget.parentElement;
    if (!panel) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const right = panel.getBoundingClientRect().right;
    drag.current = { right, last: value };
    setDragging(true);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const b = panelBounds(window.innerWidth);
    const next = Math.round(clampWidth(drag.current.right - e.clientX, b.min, b.max));
    drag.current.last = next;
    setStored(next);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const next = drag.current.last;
    drag.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
    commit(next);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const b = panelBounds(window.innerWidth);
    const step = e.shiftKey ? KEY_STEP * 4 : KEY_STEP;
    // 分隔条往左 = 右栏变宽
    commit(clampWidth(value + (e.key === 'ArrowLeft' ? step : -step), b.min, b.max));
  };

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={ui.resizePanel}
      aria-valuemin={Math.round(bounds.min)}
      aria-valuemax={Math.round(bounds.max)}
      aria-valuenow={Math.round(value)}
      tabIndex={0}
      title={ui.resizeHint}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={onKeyDown}
      onDoubleClick={() => commit(null)}
      className="panel-resizer group absolute inset-y-0 left-0 z-30 w-3 -translate-x-1/2 cursor-col-resize touch-none select-none focus-visible:outline-none"
    >
      {/* 整条竖线：悬停 / 拖动 / 聚焦时才亮 */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 transition-colors ${
          dragging ? 'bg-go' : 'bg-transparent group-hover:bg-go/70 group-focus-visible:bg-go/70'
        }`}
      />
      {/* 中间的握把 */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-1/2 top-1/2 h-12 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors ${
          dragging
            ? 'bg-go'
            : 'bg-line group-hover:bg-go group-focus-visible:bg-go group-active:bg-go'
        }`}
      />
    </div>
  );
};
