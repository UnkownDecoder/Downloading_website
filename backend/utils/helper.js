// Format Duration (Seconds -> HH:MM:SS / MM:SS)
export function formatDuration(seconds) {
  if (!seconds) return "Unknown";

  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  return `${mins}:${String(secs).padStart(2, "0")}`;
}

// Format Views
export function formatViews(views) {
  if (!views) return "0";

  if (views >= 1_000_000_000)
    return (views / 1_000_000_000).toFixed(1) + "B";

  if (views >= 1_000_000)
    return (views / 1_000_000).toFixed(1) + "M";

  if (views >= 1_000)
    return (views / 1_000).toFixed(1) + "K";

  return String(views);
}

// Format Upload Date (20260708 -> 08 Jul 2026)
export function formatUploadDate(date) {
  if (!date) return "Unknown";

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return `${date.slice(6, 8)} ${
    months[parseInt(date.slice(4, 6)) - 1]
  } ${date.slice(0, 4)}`;
}

// File Size
export function formatFileSize(bytes) {
  if (!bytes) return "Unknown";

  const mb = bytes / (1024 * 1024);

  if (mb < 1024) {
    return `${mb.toFixed(1)} MB`;
  }

  return `${(mb / 1024).toFixed(2)} GB`;
}

// Quality Label
export function qualityLabel(height) {
  switch (height) {
    case 2160:
      return "4K Ultra HD";

    case 1440:
      return "2K Quad HD";

    case 1080:
      return "1080p Full HD";

    case 720:
      return "720p HD";

    case 480:
      return "480p SD";

    default:
      return `${height}p`;
  }
}

// Remove Duplicate Qualities
export function removeDuplicateQualities(formats) {
  return formats.filter(
    (item, index, self) =>
      index ===
      self.findIndex(
        (f) =>
          f.height === item.height &&
          f.ext === item.ext
      )
  );
}

// Platform Detection
export function detectPlatform(info) {
  const extractor = (
    info.extractor_key ||
    info.extractor ||
    ""
  ).toLowerCase();

  if (extractor.includes("youtube")) return "youtube";
  if (extractor.includes("instagram")) return "instagram";
  if (extractor.includes("facebook")) return "facebook";
  if (extractor.includes("twitter")) return "twitter";
  if (extractor.includes("x")) return "twitter";
  if (extractor.includes("reddit")) return "reddit";
  if (extractor.includes("pinterest")) return "pinterest";
  if (extractor.includes("tiktok")) return "tiktok";

  return "unknown";
}