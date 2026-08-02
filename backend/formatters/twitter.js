import { buildCommonResponse } from "./common.js";

export function formatTwitter(info) {
  const data = buildCommonResponse(info, "twitter");

  /* -------------------------------- */
  /* Best Thumbnail                   */
  /* -------------------------------- */

  if (Array.isArray(info.thumbnails) && info.thumbnails.length) {
    data.thumbnail =
      info.thumbnails.at(-1)?.url || data.thumbnail;
  }

  /* -------------------------------- */
  /* Author                           */
  /* -------------------------------- */

  data.uploader =
    info.uploader ||
    info.channel ||
    info.creator ||
    info.uploader_id ||
    "Unknown";

  /* -------------------------------- */
  /* Detect Media Type                */
  /* -------------------------------- */

  if (info._type === "playlist") {

    data.type = "gallery";

  } else if (
    info.ext === "gif" ||
    info.webpage_url?.includes("/gif/")
  ) {

    data.type = "gif";

  } else if (
    info.ext === "jpg" ||
    info.ext === "png" ||
    info.ext === "jpeg"
  ) {

    data.type = "image";

  } else {

    data.type = "video";

  }

  /* -------------------------------- */
  /* Statistics                       */
  /* -------------------------------- */

  data.likeCount = info.like_count || 0;
  data.retweetCount = info.repost_count || 0;
  data.replyCount = info.comment_count || 0;
  data.viewCount = info.view_count || 0;

  /* -------------------------------- */
  /* Tweet Text                       */
  /* -------------------------------- */

  data.caption =
    info.description ||
    info.title ||
    "";

  /* -------------------------------- */
  /* Hashtags                         */
  /* -------------------------------- */

  data.tags = info.tags || [];

  /* -------------------------------- */
  /* Gallery                          */
  /* -------------------------------- */

  data.mediaCount = Array.isArray(info.entries)
    ? info.entries.length
    : 1;

  data.entries = info.entries || [];

  /* -------------------------------- */
  /* HD                               */
  /* -------------------------------- */

  data.hd =
    info.width >= 1080 ||
    info.height >= 1080;

  /* -------------------------------- */
  /* Sensitive                        */
  /* -------------------------------- */

  data.possiblySensitive =
    info.age_limit > 0;

  /* -------------------------------- */
  /* Duration                         */
  /* -------------------------------- */

  data.durationSeconds =
    info.duration || 0;

  /* -------------------------------- */
  /* URL                              */
  /* -------------------------------- */

  data.webpageUrl =
    info.webpage_url;

  /* -------------------------------- */
  /* Extractor                        */
  /* -------------------------------- */

  data.extractor =
    info.extractor_key || "Twitter";

  return data;
}