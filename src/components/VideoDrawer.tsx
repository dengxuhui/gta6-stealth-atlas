import React from 'react';
import { X } from 'lucide-react';
import { useI18n } from '../i18n';
import { selectCurrent, useAtlasStore } from '../store/useAtlasStore';

/** 实录小窗：盖在地图上，不挡文字指令和下一步按钮 */
export const VideoDrawer: React.FC = () => {
  const state = useAtlasStore();
  const { ui } = useI18n();
  const { videoAt, videoSource, closeVideo } = state;
  const src = videoSource ?? selectCurrent(state).route.sourceVideo;
  if (videoAt === null || !src) return null;

  const id = encodeURIComponent(src.videoId);
  const embedUrl =
    src.platform === 'bilibili'
      ? `https://player.bilibili.com/player.html?bvid=${id}&t=${videoAt}&danmaku=0&autoplay=1`
      : `https://www.youtube.com/embed/${id}?start=${videoAt}&autoplay=1`;

  return (
    <div className="absolute inset-x-0 top-0 z-20 bg-ink shadow-2xl sm:inset-x-auto sm:left-4 sm:top-4 sm:w-[min(560px,calc(100%-2rem))] sm:overflow-hidden sm:rounded-md">
      <div className="flex items-center justify-between gap-3 pl-3">
        <a
          href={src.url}
          target="_blank"
          rel="noreferrer"
          className="truncate text-sm font-bold text-mute underline underline-offset-4 hover:text-bone"
        >
          {ui.originalBy(src.author)}
        </a>
        <button
          onClick={closeVideo}
          aria-label={ui.closeVideo}
          className="flex size-11 shrink-0 items-center justify-center text-bone hover:bg-panel"
        >
          <X className="size-6" />
        </button>
      </div>
      <iframe
        key={embedUrl}
        src={embedUrl}
        title={src.title}
        className="block aspect-video w-full border-0 bg-black"
        allow="autoplay; fullscreen"
        allowFullScreen
      />
    </div>
  );
};
