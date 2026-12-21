import { useState } from 'react';
import { Compass, Menu, PenTool, Radar, X } from 'lucide-react';
import { useAtlasStore } from './store/useAtlasStore';
import { LocationSidebar } from './components/LocationSidebar';
import { TacticalMapViewer } from './components/TacticalMapViewer';
import { StepPanel } from './components/StepPanel';
import { RouteStudio } from './components/RouteStudio';
import { VideoDrawer } from './components/VideoDrawer';

export function App() {
  const { mode, setMode } = useAtlasStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="h-screen w-screen bg-[#090d16] text-slate-100 flex flex-col overflow-hidden">
      {/* Top Navbar */}
      <header className="h-13 px-4 bg-slate-950 border-b border-slate-800/90 flex items-center justify-between gap-3 shrink-0 z-30">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Radar className="w-4.5 h-4.5 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-extrabold tracking-tight text-white">
                GTA 6 战术潜行路线图
              </h1>
              <span className="hidden sm:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                MVP v0.1
              </span>
            </div>
            <p className="hidden sm:block text-[10px] text-slate-400">
              Leonida Stealth Atlas · 俯视交互蓝图 · 分步潜行与多流派攻略
            </p>
          </div>
        </div>

        {/* Mode Switcher: Viewer vs Route Studio */}
        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1">
          <button
            onClick={() => setMode('viewer')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              mode === 'viewer'
                ? 'bg-cyan-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            战术地图阅读器
          </button>
          <button
            onClick={() => setMode('studio')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              mode === 'studio'
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            Route Studio 标注台
          </button>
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
          <div className="fixed inset-0 top-13 z-40 flex lg:hidden">
            <LocationSidebar onSelectClose={() => setMobileMenuOpen(false)} />
            <div
              className="flex-1 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
          </div>
        )}

        {/* Main Content Area */}
        {mode === 'viewer' ? (
          <main className="flex-1 flex flex-col lg:flex-row h-full overflow-hidden">
            <TacticalMapViewer />
            <StepPanel />
          </main>
        ) : (
          <RouteStudio />
        )}
      </div>

      {/* Floating Video Timestamp Sync Drawer */}
      <VideoDrawer />
    </div>
  );
}

export default App;
