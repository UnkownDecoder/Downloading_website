import { buildCommonResponse } from "./common.js";

export function formatTikTok(info) {
  const data = buildCommonResponse(info, "tiktok");

  /* -------------------------------- */
  /* Best Thumbnail                   */
  /* -------------------------------- */

  if (Array.isArray(info.thumbnails) && info.thumbnails.length) {
    data.thumbnail =
      info.thumbnails[info.thumbnails.length - 1].url ||
      data.thumbnail;
  }

  /* -------------------------------- */
  /* Author                           */
  /* -------------------------------- */

  data.uploader =
    info.uploader ||
    info.creator ||
    info.channel ||
    "Unknown";

  /* -------------------------------- */
  /* Detect Media Type                */
  /* -------------------------------- */

  if (info._type === "playlist") {

    data.type = "slideshow";

  } else if (
    ["jpg", "jpeg", "png", "webp"].includes(info.ext)
  ) {

    data.type = "image";

  } else if (
    info.webpage_url?.includes("/story/")
  ) {

    data.type = "story";

  } else {

    data.type = "video";

  }

  /* -------------------------------- */
  /* Statistics                       */
  /* -------------------------------- */

  data.likeCount =
    info.like_count || 0;

  data.commentCount =
    info.comment_count || 0;

  data.shareCount =
    info.repost_count || 0;

  data.viewCount =
    info.view_count || 0;

  /* -------------------------------- */
  /* Caption                          */
  /* -------------------------------- */

  data.caption =
    info.description ||
    info.title ||
    "";

  /* -------------------------------- */
  /* Music                            */
  /* -------------------------------- */

  data.music =
    info.track ||
    info.artist ||
    "";

  /* -------------------------------- */
  /* Hashtags                         */
  /* -------------------------------- */

  data.tags =
    info.tags || [];

  /* -------------------------------- */
  /* Slideshow Images                 */
  /* -------------------------------- */

  data.mediaCount =
    Array.isArray(info.entries)
      ? info.entries.length
      : 1;

  data.entries =
    info.entries || [];

  /* -------------------------------- */
  /* Verified                         */
  /* -------------------------------- */

  data.verified =
    info.channel_is_verified || false;

  /* -------------------------------- */
  /* HD                               */
  /* -------------------------------- */

  data.hd =
    info.width >= 1080 ||
    info.height >= 1080;

  /* -------------------------------- */
  /* Watermark (Future Download)      */
  /* -------------------------------- */

  data.watermark = false;

  /* -------------------------------- */
  /* Duration                         */
  /* -------------------------------- */

  data.durationSeconds =
    info.duration || 0;

  /* -------------------------------- */
  /* Original URL                     */
  /* -------------------------------- */

  data.webpageUrl =
    info.webpage_url;

  /* -------------------------------- */
  /* Extractor                        */
  /* -------------------------------- */

  data.extractor =
    info.extractor_key || "TikTok";

  return data;
}