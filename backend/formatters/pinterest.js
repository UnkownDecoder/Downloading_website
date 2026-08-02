import { buildCommonResponse } from "./common.js";

export function formatPinterest(info) {
  const data = buildCommonResponse(info, "pinterest");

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

    data.type = "idea-pin";

  } else if (
    ["jpg", "jpeg", "png", "webp"].includes(info.ext)
  ) {

    data.type = "image";

  } else if (
    info.ext === "gif"
  ) {

    data.type = "gif";

  } else {

    data.type = "video";

  }

  /* -------------------------------- */
  /* Statistics                       */
  /* -------------------------------- */

  data.viewCount = info.view_count || 0;

  data.likeCount = info.like_count || 0;

  data.commentCount = info.comment_count || 0;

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
  /* Board                            */
  /* -------------------------------- */

  data.board =
    info.channel ||
    "";

  /* -------------------------------- */
  /* Multiple Media                   */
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
    info.extractor_key || "Pinterest";

  return data;
}