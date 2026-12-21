import { useEffect, useState } from 'react';
import { TacticalMapViewer } from './components/TacticalMapViewer';
import { LocationSidebar } from './components/LocationSidebar';
import { StepPanel } from './components/StepPanel';
import { VideoDrawer } from './components/VideoDrawer';

export function App() {
  const [pickerOpen, setPickerOpen] = useState(false);

  // Cmd/Ctrl+K opens location picker; Esc closes it
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPickerOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setPickerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#141a26] text-slate-100 select-none">
      {/* Subtle 2px Vice City sunset top hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] vice-gradient-bar z-50 pointer-events-none" />

      {/* 100vw x 100vh Full-Bleed Interactive GTA 6 Radar Canvas */}
      <TacticalMapViewer
        pickerOpen={pickerOpen}
        onTogglePicker={() => setPickerOpen((v) => !v)}
      />

      {/* Floating Location & Category Command Drawer (on-demand) */}
      {pickerOpen && <LocationSidebar onClose={() => setPickerOpen(false)} />}

      {/* Bottom-Center Floating Mission Objective & Timeline Dock */}
      <StepPanel />

      {/* Floating Picture-in-Picture Video Drawer */}
      <VideoDrawer />
    </div>
  );
}

export default App;
