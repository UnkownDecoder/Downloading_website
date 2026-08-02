/* =========================================
   Supported Platforms
========================================= */

export const SUPPORTED_PLATFORMS = [
  "youtube",
  "instagram",
  "facebook",
  "twitter",
  "reddit",
  "pinterest",
  "tiktok",
];

/* =========================================
   Allowed Video Qualities
========================================= */

export const ALLOWED_QUALITIES = [
  2160, // 4K
  1440, // 2K
  1080,
  720,
  480,
];

/* =========================================
   Quality Labels
========================================= */

export const QUALITY_LABELS = {
  2160: "4K Ultra HD",
  1440: "2K Quad HD",
  1080: "1080p Full HD",
  720: "720p HD",
  480: "480p SD",
};

/* =========================================
   Default Audio Format
========================================= */

export const AUDIO_FORMAT = {
  formatId: "mp3",
  quality: "MP3 Audio",
  ext: "MP3",
  size: "Best Quality",
  download: "#",
};

/* =========================================
   Default Thumbnail
========================================= */

export const DEFAULT_THUMBNAIL =
  "https://placehold.co/1280x720/0f172a/ffffff?text=ZenX";

/* =========================================
   Platform Icons
========================================= */

export const PLATFORM_ICONS = {
  youtube: "▶️",
  instagram: "📸",
  facebook: "📘",
  twitter: "🐦",
  reddit: "👽",
  pinterest: "📌",
  tiktok: "🎵",
  unknown: "🌐",
};

/* =========================================
   Platform Display Names
========================================= */

export const PLATFORM_NAMES = {
  youtube: "YouTube",
  instagram: "Instagram",
  facebook: "Facebook",
  twitter: "Twitter / X",
  reddit: "Reddit",
  pinterest: "Pinterest",
  tiktok: "TikTok",
  unknown: "Unknown",
};

/* =========================================
   Download Extensions
========================================= */

export const SUPPORTED_VIDEO_EXTENSIONS = [
  "mp4",
  "webm",
  "mkv",
];

export const SUPPORTED_AUDIO_EXTENSIONS = [
  "mp3",
  "m4a",
  "aac",
  "opus",
];

/* =========================================
   API Messages
========================================= */

export const API_MESSAGES = {
  INVALID_URL: "Please enter a valid URL.",
  UNSUPPORTED_PLATFORM: "Unsupported platform.",
  DOWNLOAD_FAILED: "Failed to download media.",
  FETCH_FAILED: "Failed to fetch media information.",
  SERVER_ERROR: "Internal server error.",
};

/* =========================================
   yt-dlp Default Options
========================================= */

export const YTDLP_OPTIONS = {
  dumpSingleJson: true,
  noWarnings: true,
  noCheckCertificates: true,
  preferFreeFormats: true,
  youtubeSkipDashManifest: true,
};

/* =========================================
   Download Limits
========================================= */

export const DOWNLOAD_LIMITS = {
  MAX_VIDEO_SIZE: 2 * 1024 * 1024 * 1024, // 2 GB
  MAX_AUDIO_SIZE: 500 * 1024 * 1024, // 500 MB
};

/* =========================================
   Result Card Colors (Future UI)
========================================= */

export const PLATFORM_COLORS = {
  youtube: "#FF0000",
  instagram: "#E1306C",
  facebook: "#1877F2",
  twitter: "#1DA1F2",
  reddit: "#FF4500",
  pinterest: "#E60023",
  tiktok: "#25F4EE",
};