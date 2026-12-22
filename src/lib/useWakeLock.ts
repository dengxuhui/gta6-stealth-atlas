import { useEffect } from 'react';

/** 行动中保持屏幕常亮：手里拿着手柄时，没法腾手去点亮手机 */
export function useWakeLock(active: boolean) {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | undefined;
    let cancelled = false;
    const acquire = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const next = await navigator.wakeLock.request('screen');
        if (cancelled) void next.release();
        else lock = next;
      } catch {
        // 低电量模式等情况下系统会拒绝，忽略即可
      }
    };
    void acquire();
    // 切到别的 App 时系统会自动释放，回来要重新申请
    document.addEventListener('visibilitychange', acquire);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', acquire);
      void lock?.release();
    };
  }, [active]);
}
