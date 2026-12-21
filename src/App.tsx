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
    <div className="relative h-screen w-screen overflow-hidden gta-map-bg text-slate-100 select-none flex flex-col">
      {/* Subtle 2px Vice City sunset top hairline */}
      <div className="h-[2px] w-full vice-gradient-bar shrink-0 z-50" />

      {/* Main Map Area (top HUD + unobstructed centered radar canvas) */}
      <div className="flex-1 min-h-0 flex flex-col relative">
        <TacticalMapViewer
          pickerOpen={pickerOpen}
          onTogglePicker={() => setPickerOpen((v) => !v)}
        />
      </div>

      {/* Bottom Floating-Style Mission Dock + Prep Loadout (zero overlap with map!) */}
      <StepPanel />

      {/* Floating Location & Category Command Drawer (on-demand) */}
      {pickerOpen && <LocationSidebar onClose={() => setPickerOpen(false)} />}

      {/* Floating Picture-in-Picture Video Drawer */}
      <VideoDrawer />
    </div>
  );
}

export default App;
