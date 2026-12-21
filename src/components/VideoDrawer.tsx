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
    <div className="fixed bottom-4 left-4 z-50 w-[360px] sm:w-[440px] bg-slate-950/95 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md">
      <div className="px-3.5 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Video className="w-4 h-4 text-pink-400 shrink-0" />
          <span className="text-xs font-bold text-slate-100 truncate">
            {src ? `${src.title} (${videoTimestampSec}s)` : '视频时间戳联动演示'}
          </span>
        </div>
        <button
          onClick={closeVideo}
          className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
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
          <p>该路线尚未绑定实录视频 BV 号或 YouTube ID。</p>
          <p className="text-slate-400">
            你可以点击右上角进入 <strong className="text-cyan-300">Route Studio 标注台</strong>，填入你收集的 B站 BV 号或 YouTube 视频 ID，即可实现每一步骤按秒自动跳转。
          </p>
        </div>
      )}

      {src && (
        <div className="px-3.5 py-2 bg-slate-900/80 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span className="truncate">原作者：{src.author}</span>
          <a
            href={src.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-cyan-300 hover:text-cyan-200 shrink-0"
          >
            前往原视频
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}
    </div>
  );
};
