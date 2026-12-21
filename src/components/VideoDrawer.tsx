import React from 'react';
import { ExternalLink, Video, X } from 'lucide-react';
import { useAtlasStore } from '../store/useAtlasStore';

export const VideoDrawer: React.FC = () => {
  const {
    locations,
    selectedLocationId,
    selectedRouteId,
    videoDrawerOpen,
    videoTimestampSec,
    closeVideo,
  } = useAtlasStore();

  if (!videoDrawerOpen) return null;

  const location = locations.find((l) => l.id === selectedLocationId);
  const route = location?.routes.find((r) => r.id === selectedRouteId);
  const src = route?.sourceVideo;

  const embedUrl = src
    ? src.platform === 'bilibili'
      ? `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(src.videoId)}&t=${videoTimestampSec}&danmaku=0&autoplay=1`
      : `https://www.youtube.com/embed/${encodeURIComponent(src.videoId)}?start=${videoTimestampSec}&autoplay=1`
    : null;

  return (
    <div className="fixed bottom-4 left-4 z-50 w-[360px] sm:w-[460px] bg-[#0b0f18]/96 border border-white/20 shadow-2xl overflow-hidden backdrop-blur-md">
      <div className="h-0.5 w-full vice-gradient-bar" />
      <div className="px-3.5 py-2.5 bg-[#121827] border-b border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Video className="w-4 h-4 text-[#ff2e93] shrink-0" />
          <span className="text-xs font-bold text-white truncate">
            {src ? `${src.title} (${videoTimestampSec}s)` : '实录视频联动'}
          </span>
        </div>
        <button
          onClick={closeVideo}
          className="p-1 text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {embedUrl ? (
        <div className="aspect-video bg-black">
          <iframe
            key={embedUrl}
            src={embedUrl}
            className="w-full h-full border-0"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="p-5 text-xs text-slate-300 space-y-2">
          <p>该路线暂未关联实录视频片段。</p>
        </div>
      )}

      {src && (
        <div className="px-3.5 py-2 bg-[#0d121d] border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
          <span className="truncate">原作者：{src.author}</span>
          <a
            href={src.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-[#2de2e6] hover:text-white shrink-0 font-semibold"
          >
            前往原视频
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}
    </div>
  );
};
