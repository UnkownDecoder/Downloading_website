import { buildCommonResponse } from "./common.js";

export function formatYouTube(info) {
  const data = buildCommonResponse(info, "youtube");

  // Best Thumbnail
  if (Array.isArray(info.thumbnails) && info.thumbnails.length) {
    data.thumbnail = info.thumbnails.at(-1)?.url || data.thumbnail;
  }

  // Channel
  data.uploader =
    info.channel ||
    info.uploader ||
    info.uploader_id ||
    "Unknown";

  data.channelId = info.channel_id || "";
  data.channelUrl = info.channel_url || "";

  // Statistics
  data.likeCount = info.like_count || 0;
  data.commentCount = info.comment_count || 0;
  data.viewCount = info.view_count || 0;

  // Video Type
  data.live = info.is_live || false;
  data.wasLive = info.was_live || false;
  data.upcoming = info.live_status === "is_upcoming";

  // Shorts Detection
  data.isShort =
    info.webpage_url?.includes("/shorts/") ||
    (info.duration && info.duration <= 60);

  // Playlist
  data.inPlaylist = !!info.playlist;
  data.playlist = info.playlist || null;
  data.playlistIndex = info.playlist_index || null;

  // Chapters
  data.chapters = info.chapters || [];

  // Captions
  data.subtitles = info.subtitles || {};
  data.autoCaptions = info.automatic_captions || {};

  // Metadata
  data.tags = info.tags || [];
  data.categories = info.categories || [];
  data.language = info.language || "";
  data.license = info.license || "";

  // Availability
  data.ageLimit = info.age_limit || 0;
  data.availability = info.availability || "public";

  // Extra
  data.durationSeconds = info.duration || 0;
  data.type = info._type || "video";
  data.extractor = info.extractor_key || "YouTube";

  return data;
}