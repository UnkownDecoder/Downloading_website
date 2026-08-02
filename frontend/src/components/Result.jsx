import React, { useState, useEffect, useMemo } from "react";
import {
  Download,
  User,
  Eye,
  Clock3,
  Calendar,
  Play,
  Music,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

/**
 * Native browser download via hidden iframe.
 * - No fetch / blob / RAM buffer
 * - Chrome download bar real progress dikhata hai
 * - Backend JSON error aaye toh sirf iframe mein load hota hai, page nahi toot'ta
 */
const triggerDownload = (params) => {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v != null && v !== "") qs.set(k, String(v));
  });

  const iframe = document.createElement("iframe");
  iframe.style.display = "none";
  iframe.src = `${API_BASE}/download?${qs.toString()}`;
  document.body.appendChild(iframe);

  setTimeout(() => {
    try {
      document.body.removeChild(iframe);
    } catch (_) {}
  }, 60_000);
};

export default function Result({ data }) {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  // Video vs audio alag — MP3 list mein double na dikhe
  const { videoFormats, audioFormats } = useMemo(() => {
    const list = Array.isArray(data?.formats) ? data.formats : [];
    const video = [];
    const audio = [];

    for (const item of list) {
      const id = String(item.formatId || "").toLowerCase();
      const ext = String(item.ext || "").toLowerCase();
      const isAudio =
        id === "mp3" ||
        ext === "mp3" ||
        ext === "m4a" ||
        (item.quality || "").toLowerCase().includes("audio");

      if (isAudio) audio.push(item);
      else video.push(item);
    }

    // highest quality pe BEST badge
    if (video.length > 0) {
      video[0] = { ...video[0], isBest: true };
    }

    return { videoFormats: video, audioFormats: audio };
  }, [data?.formats]);

  if (!data) return null;

  const handleDownload = (item) => {
    triggerDownload({
      url: data.webpageUrl,
      formatId: item.formatId,
      title: data.title,
      ext: item.ext || "mp4",
    });
    setToast(item.quality || item.formatId || "Download");
  };

  const handleAudio = (item) => {
    // list se specific audio, warna default mp3
    const formatId = item?.formatId || "mp3";
    const ext = item?.ext || "mp3";
    triggerDownload({
      url: data.webpageUrl,
      formatId,
      title: data.title,
      ext,
    });
    setToast(item?.quality || "MP3 Audio");
  };
  
  return (
    <div className="w-full max-w-4xl mx-auto mt-8 space-y-6">
      {/* Toast — click acknowledgement only (no real progress; browser owns that) */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2 rounded-lg bg-violet-600 text-white text-sm shadow-lg">
          Starting download: {toast}
        </div>
      )}

      {/* Meta card */}
      <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800">
        {data.thumbnail && (
          <img
            src={data.thumbnail}
            alt={data.title}
            className="w-full sm:w-48 h-28 object-cover rounded-xl shrink-0"
          />
        )}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            {data.platform && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 uppercase tracking-wide">
                {data.platform}
              </span>
            )}
          </div>
          <h2 className="text-lg font-semibold text-white line-clamp-2">
            {data.title}
          </h2>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400">
            {data.uploader && (
              <span className="inline-flex items-center gap-1">
                <User size={12} /> {data.uploader}
              </span>
            )}
            {data.views != null && (
              <span className="inline-flex items-center gap-1">
                <Eye size={12} /> {formatViews(data.views)}
              </span>
            )}
            {data.duration != null && (
              <span className="inline-flex items-center gap-1">
                <Clock3 size={12} /> {formatDuration(data.duration)}
              </span>
            )}
            {data.uploadDate && (
              <span className="inline-flex items-center gap-1">
                <Calendar size={12} /> {data.uploadDate}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Video formats */}
      {Array.isArray(data.formats) && data.formats.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-zinc-300 flex items-center gap-2">
            <Play size={14} /> Video
          </h3>
          <div className="grid gap-2">
            {data.formats.map((item) => (
              <button
                key={item.formatId}
                type="button"
                onClick={() => handleDownload(item)}
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 hover:bg-zinc-800/80 transition-colors text-left group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-sm font-medium text-white">
                    {item.quality || item.formatId}
                  </span>
                  {item.ext && (
                    <span className="text-xs text-zinc-500 uppercase">
                      {item.ext}
                    </span>
                  )}
                  {item.size && (
                    <span className="text-xs text-zinc-500">{item.size}</span>
                  )}
                  {item.isBest && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-fuchsia-500/20 text-fuchsia-300">
                      BEST
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm text-violet-400 group-hover:text-violet-300 shrink-0">
                  <Download size={16} />
                  Download
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Audio */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-zinc-300 flex items-center gap-2">
          <Music size={14} /> Audio
        </h3>
        <button
          type="button"
          onClick={handleAudio}
          className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 hover:bg-zinc-800/80 transition-colors text-left group"
        >
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-white">MP3</span>
            <span className="text-xs text-zinc-500">Best audio</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm text-violet-400 group-hover:text-violet-300">
            <Download size={16} />
            Download
          </span>
        </button>
      </div>
    </div>
  );
}