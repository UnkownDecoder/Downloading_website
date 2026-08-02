import { buildCommonResponse } from "./common.js";

export function formatFacebook(info) {
  const data = buildCommonResponse(info, "facebook");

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
    info.artist ||
    "Unknown";

  /* -------------------------------- */
  /* Detect Media Type                */
  /* -------------------------------- */

  if (info._type === "playlist") {

    data.type = "album";

  } else if (
    info.webpage_url?.includes("/reel/")
  ) {

    data.type = "reel";

  } else if (
    info.webpage_url?.includes("/watch/")
  ) {

    data.type = "watch";

  } else if (
    info.webpage_url?.includes("/stories/")
  ) {

    data.type = "story";

  } else {

    data.type = "video";

  }

  /* -------------------------------- */
  /* Statistics                       */
  /* -------------------------------- */

  data.likeCount = info.like_count || 0;
  data.commentCount = info.comment_count || 0;
  data.shareCount = info.repost_count || 0;
  data.viewCount = info.view_count || 0;

  /* -------------------------------- */
  /* Caption                          */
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
  /* Album Items                      */
  /* -------------------------------- */

  data.mediaCount = Array.isArray(info.entries)
    ? info.entries.length
    : 1;

  data.entries = info.entries || [];

  /* -------------------------------- */
  /* HD Detection                     */
  /* -------------------------------- */

  data.hd =
    info.width >= 1080 ||
    info.height >= 1080;

  /* -------------------------------- */
  /* Live                             */
  /* -------------------------------- */

  data.live = info.is_live || false;

  /* -------------------------------- */
  /* Privacy                          */
  /* -------------------------------- */

  data.isPrivate =
    info.availability === "private";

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
    info.extractor_key || "Facebook";

  return data;
}
