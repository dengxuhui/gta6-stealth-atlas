import { useEffect } from 'react';
import { GuideBar, GuidePanel } from './components/GuidePanel';
import { PanelResizer } from './components/PanelResizer';
import { ShotViewer } from './components/Shots';
import { TacticalMap } from './components/TacticalMap';
import { TargetPicker } from './components/TargetPicker';
import { VideoDrawer } from './components/VideoDrawer';
import { useWakeLock } from './lib/useWakeLock';
import { BRIEFING, PREVIEW_STEP_MS, selectCurrent, useAtlasStore } from './store/useAtlasStore';

function useKeyboard() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = useAtlasStore.getState();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        s.setPickerOpen(!s.pickerOpen);
        return;
      }
      if (e.key === 'Escape') {
        if (s.pickerOpen) s.setPickerOpen(false);
        else if (s.shotId) s.closeShot();
        else s.closeVideo();
        return;
      }
      if (s.pickerOpen || e.metaKey || e.ctrlKey || e.altKey || e.target instanceof HTMLSelectElement) return;
      // 分隔条自己处理方向键，别顺带翻了步骤
      if (e.target instanceof HTMLElement && e.target.closest('[role="separator"]')) return;
      if (e.key === 'ArrowRight') s.advance(1);
      else if (e.key === 'ArrowLeft') s.advance(-1);
      else if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        s.advance(1);
      } else if (e.key.toLowerCase() === 'm') s.setShowAll(!s.showAll);
    };
    // 鼠标点过的按钮会留住焦点，之后按空格会重复触发它而不是「下一步」
    const onClick = (e: MouseEvent) => {
      if (e.detail > 0 && document.activeElement instanceof HTMLButtonElement) document.activeElement.blur();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('click', onClick);
    };
  }, []);
}

/** 预演：逐步播放，播完回到简报 */
function usePreview() {
  const { isPlaying, currentStepIndex, goToStep, setPlaying } = useAtlasStore();
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      const { route } = selectCurrent(useAtlasStore.getState());
      if (currentStepIndex + 1 < route.steps.length) goToStep(currentStepIndex + 1);
      else {
        setPlaying(false);
        goToStep(BRIEFING);
      }
    }, PREVIEW_STEP_MS);
    return () => window.clearTimeout(timer);
  }, [isPlaying, currentStepIndex, goToStep, setPlaying]);
}

export function App() {
  const pickerOpen = useAtlasStore((s) => s.pickerOpen);
  const inAction = useAtlasStore((s) => s.currentStepIndex > BRIEFING && !s.pickerOpen);
  useKeyboard();
  usePreview();
  useWakeLock(inAction);

  return (
    <>
      <div className="guide-layout" inert={pickerOpen}>
        <div className="[grid-area:bar]">
          <GuideBar />
        </div>
        <div className="relative min-h-0 min-w-0 [grid-area:map]">
          <TacticalMap />
          <ShotViewer />
          <VideoDrawer />
        </div>
        <main className="relative min-h-0 min-w-0 [grid-area:panel]">
          <GuidePanel />
          <PanelResizer />
        </main>
      </div>
      {pickerOpen && <TargetPicker />}
    </>
  );
}

export default App;
