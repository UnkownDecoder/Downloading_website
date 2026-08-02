import {
  ALLOWED_QUALITIES,
  AUDIO_FORMAT,
} from "../utils/constants.js";

import {
  formatDuration,
  formatViews,
  formatUploadDate,
  formatFileSize,
  qualityLabel,
} from "../utils/helper.js";

/** H.264? */
function isH264(format) {
  const v = (format.vcodec || "").toLowerCase();
  return v.includes("avc1") || v.includes("h264") || v.startsWith("avc");
}

/** AAC / mp4a audio? */
function isAac(format) {
  const a = (format.acodec || "").toLowerCase();
  return a.includes("mp4a") || a.includes("aac");
}

/**
 * Portrait / Shorts: quality = short side (1920x1080 → 1080)
 * Landscape: normal height
 */
function effectiveHeight(f) {
  const h = f.height || 0;
  const w = f.width || 0;
  if (!h && !w) return 0;
  if (w && h && w < h) return w;
  return h;
}

/**
 * Best audio for merge — prefer AAC/m4a so Windows can play.
 */
function getBestAudio(formats = []) {
  const audioOnly = formats
    .filter(
      (f) =>
        f.acodec &&
        f.acodec !== "none" &&
        (!f.vcodec || f.vcodec === "none")
    )
    .sort((a, b) => (b.abr || b.tbr || 0) - (a.abr || a.tbr || 0));

  return (
    audioOnly.find((a) => a.ext === "m4a") ||
    audioOnly.find((a) => {
      const c = (a.acodec || "").toLowerCase();
      return c.includes("mp4a") || c.includes("aac");
    }) ||
    null
  );
}

/**
 * Video formats — progressive H.264 first, else video-only + AAC.
 * Shorts / VP9 fallback jab H.264 na mile.
 */
export function buildVideoFormats(formats = []) {
  if (!Array.isArray(formats)) return [];

  const bestAudio = getBestAudio(formats);
  const byHeight = new Map();

  // 1) Progressive mp4 (already video + audio)
  const progressive = formats.filter(
    (f) =>
      f.vcodec &&
      f.vcodec !== "none" &&
      f.acodec &&
      f.acodec !== "none" &&
      f.ext === "mp4" &&
      effectiveHeight(f) &&
      ALLOWED_QUALITIES.includes(effectiveHeight(f))
  );

  for (const f of progressive) {
    const h = effectiveHeight(f);
    const score = (isH264(f) ? 1000 : 0) + (f.tbr || 0);
    const existing = byHeight.get(h);
    if (!existing || score > existing.score) {
      byHeight.set(h, {
        formatId: String(f.format_id),
        height: h,
        ext: "mp4",
        filesize: f.filesize || f.filesize_approx,
        score,
      });
    }
  }

  // 2) Video-only + best AAC audio
  const videoOnly = formats
    .filter(
      (f) =>
        f.vcodec &&
        f.vcodec !== "none" &&
        (!f.acodec || f.acodec === "none") &&
        effectiveHeight(f) &&
        ALLOWED_QUALITIES.includes(effectiveHeight(f))
    )
    .sort((a, b) => {
      const ha = isH264(a) ? 1 : 0;
      const hb = isH264(b) ? 1 : 0;
      if (hb !== ha) return hb - ha;
      return (b.tbr || 0) - (a.tbr || 0);
    });

  for (const f of videoOnly) {
    const h = effectiveHeight(f);
    if (byHeight.has(h)) continue;
    if (!bestAudio) continue;

    const preferH264 = isH264(f);

    // Non-H264 (VP9/AV1) tabhi allow jab is height pe abhi kuch nahi
    // → Shorts pe formats empty na ho
    if (!preferH264 && byHeight.has(h)) continue;

    const videoSize = f.filesize || f.filesize_approx || 0;
    const audioSize = bestAudio.filesize || bestAudio.filesize_approx || 0;
    const useExt = preferH264 ? "mp4" : f.ext === "webm" ? "webm" : "mkv";

    byHeight.set(h, {
      formatId: `${f.format_id}+${bestAudio.format_id}`,
      height: h,
      ext: useExt,
      filesize:
        videoSize && audioSize
          ? videoSize + audioSize
          : videoSize || audioSize || null,
      score: (preferH264 ? 500 : 100) + (f.tbr || 0),
    });
  }

  return Array.from(byHeight.values())
    .sort((a, b) => b.height - a.height)
    .map((item) => ({
      formatId: item.formatId,
      quality: qualityLabel(item.height),
      ext: item.ext,
      size: formatFileSize(item.filesize),
      download: "#",
    }));
}

export function buildAudioFormats() {
  return [AUDIO_FORMAT];
}

export function buildCommonResponse(info, platform) {
  return {
    id: info.id,
    platform,
    title: info.title || "Untitled",
    thumbnail: info.thumbnail || "",
    uploader:
      info.uploader ||
      info.channel ||
      info.creator ||
      info.artist ||
      "Unknown",
    duration: formatDuration(info.duration),
    views: formatViews(info.view_count),
    uploadDate: formatUploadDate(info.upload_date),
    webpageUrl: info.webpage_url,
    description: info.description || "",
    formats: [...buildVideoFormats(info.formats), ...buildAudioFormats()],
  };
}