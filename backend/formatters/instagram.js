import { buildCommonResponse } from "./common.js";

export function formatInstagram(info) {
  const data = buildCommonResponse(info, "instagram");

  // Best Thumbnail
  if (Array.isArray(info.thumbnails) && info.thumbnails.length > 0) {
    data.thumbnail =
      info.thumbnails[info.thumbnails.length - 1].url || data.thumbnail;
  }

  // Author
  data.uploader =
    info.uploader ||
    info.channel ||
    info.creator ||
    "Unknown";

  // Post Type
  if (info._type === "playlist") {
    data.type = "carousel";
  } else if (
    info.webpage_url?.includes("/reel/") ||
    info.webpage_url?.includes("/reels/")
  ) {
    data.type = "reel";
  } else {
    data.type = "post";
  }

  // Statistics
  data.likeCount = info.like_count || 0;
  data.commentCount = info.comment_count || 0;
  data.viewCount = info.view_count || 0;

  // Caption
  data.caption =
    info.description ||
    info.title ||
    "";

  // Hashtags
  data.tags = info.tags || [];

  // Music
  data.music =
    info.track ||
    info.artist ||
    "";

  // Media Count (Carousel)
  data.mediaCount = Array.isArray(info.entries)
    ? info.entries.length
    : 1;

  // Verified
  data.verified = info.channel_is_verified || false;

  // Privacy
  data.isPrivate =
    info.availability === "private";

  // Duration
  data.durationSeconds = info.duration || 0;

  // HD
  data.hd =
    info.width >= 1080 ||
    info.height >= 1080;

  // Original URL
  data.webpageUrl = info.webpage_url;

  return data;
}