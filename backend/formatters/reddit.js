import { buildCommonResponse } from "./common.js";

export function formatReddit(info) {
  const data = buildCommonResponse(info, "reddit");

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
    info.webpage_url?.includes(".gif")
  ) {

    data.type = "gif";

  } else if (
    ["jpg", "jpeg", "png", "webp"].includes(info.ext)
  ) {

    data.type = "image";

  } else {

    data.type = "video";

  }

  /* -------------------------------- */
  /* Statistics                       */
  /* -------------------------------- */

  data.upvotes = info.like_count || 0;

  data.commentCount = info.comment_count || 0;

  data.viewCount = info.view_count || 0;

  /* -------------------------------- */
  /* Caption                          */
  /* -------------------------------- */

  data.caption =
    info.description ||
    info.title ||
    "";

  /* -------------------------------- */
  /* Tags                             */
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
  /* Subreddit                        */
  /* -------------------------------- */

  data.subreddit =
    info.channel ||
    info.uploader ||
    "";

  /* -------------------------------- */
  /* NSFW                             */
  /* -------------------------------- */

  data.nsfw =
    info.age_limit > 0;

  /* -------------------------------- */
  /* Crosspost                        */
  /* -------------------------------- */

  data.crosspost =
    !!info.repost_count;

  /* -------------------------------- */
  /* HD                               */
  /* -------------------------------- */

  data.hd =
    info.width >= 1080 ||
    info.height >= 1080;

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
    info.extractor_key || "Reddit";

  return data;
}