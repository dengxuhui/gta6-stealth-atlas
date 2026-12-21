import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LocationSidebar } from './components/LocationSidebar';
import { TacticalMapViewer } from './components/TacticalMapViewer';
import { StepPanel } from './components/StepPanel';
import { VideoDrawer } from './components/VideoDrawer';

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="h-screen w-screen bg-[#0b0f18] text-slate-100 flex flex-col overflow-hidden">
      {/* Vice City Sunset Accent Bar */}
      <div className="h-0.5 w-full vice-gradient-bar shrink-0 z-40" />

      {/* GTA 6 Pause Menu Top Header */}
      <header className="h-14 px-4 bg-[#0d121d]/95 border-b border-white/10 flex items-center justify-between gap-4 shrink-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-1.5 rounded-sm bg-white/5 border border-white/15 text-slate-200 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          {/* GTA VI Emblem */}
          <div className="flex items-center gap-2.5">
            <div className="px-2 py-0.5 rounded-xs bg-gradient-to-br from-[#ff2e93] via-[#ff7b54] to-[#ffcb47] text-[#0b0f18] font-gta-display text-xl leading-none tracking-wider shadow-md shadow-[#ff2e93]/25">
              VI
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-gta-display text-xl sm:text-2xl leading-none text-white tracking-wider">
                  LEONIDA STEALTH ATLAS
                </h1>
                <span className="hidden sm:inline text-[10px] font-gta-hud uppercase tracking-widest px-1.5 py-0.5 bg-[#ff2e93]/20 text-[#ff85c0] border border-[#ff2e93]/40">
                  1:1 实录小地图复原
                </span>
              </div>
              <p className="hidden sm:block text-[10px] text-slate-400 tracking-wide">
                GTA 6 潜行战术地图 · 帮派作业点 / 银行差事 / 珠宝店 · 视频实录校验
              </p>
            </div>
          </div>
        </div>

        {/* GTA Pause Menu Style Status Strip */}
        <div className="hidden md:flex items-center gap-5 text-xs font-gta-hud uppercase tracking-widest">
          <span className="text-white border-b-2 border-[#ff2e93] pb-1">MAP</span>
          <span className="text-slate-400">STEALTH BRIEF</span>
          <span className="text-slate-400">VIDEO SYNC</span>
          <span className="text-[11px] font-sans normal-case tracking-normal text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1">
            <kbd className="text-white font-mono">←</kbd> /{' '}
            <kbd className="text-white font-mono">→</kbd> 切步 ·{' '}
            <kbd className="text-white font-mono">Space</kbd> 自动演示
          </span>
        </div>
      </header>

      {/* Workspace Body */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block h-full">
          <LocationSidebar />
        </div>

        {/* Mobile Drawer Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-14 z-40 flex lg:hidden">
            <LocationSidebar onSelectClose={() => setMobileMenuOpen(false)} />
            <div
              className="flex-1 bg-black/65 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col lg:flex-row h-full overflow-hidden">
          <TacticalMapViewer />
          <StepPanel />
        </main>
      </div>

      {/* Floating Video Timestamp Sync Drawer */}
      <VideoDrawer />
    </div>
  );
}

export default App;
