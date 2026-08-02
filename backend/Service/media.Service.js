import youtubedl from "../utils/ytDlp.js";
import { detectPlatform } from "../utils/helper.js";
import { YTDLP_OPTIONS } from "../utils/constants.js";

import { formatYouTube } from "../formatters/youtube.js";
import { formatInstagram } from "../formatters/instagram.js";
import { formatFacebook } from "../formatters/facebook.js";
import { formatTwitter } from "../formatters/twitter.js";
import { formatReddit } from "../formatters/reddit.js";
import { formatPinterest } from "../formatters/pinterest.js";
import { formatTikTok } from "../formatters/tiktok.js";

function normalizeYoutubeUrl(url) {
  try {
    const u = new URL(url.trim());
    if (u.pathname.includes("/shorts/")) {
      const id = u.pathname.split("/shorts/")[1]?.split(/[/?#]/)[0];
      if (id) return `https://www.youtube.com/watch?v=${id}`;
    }
    return url.trim();
  } catch {
    return url.trim();
  }
}

export const fetchMediaInfo = async (url) => {
  try {
    url = normalizeYoutubeUrl(url);

    const info = await youtubedl(url, YTDLP_OPTIONS);
    const platform = detectPlatform(info);

    switch (platform) {
      case "youtube":
        return formatYouTube(info);
      case "instagram":
        return formatInstagram(info);
      case "facebook":
        return formatFacebook(info);
      case "twitter":
        return formatTwitter(info);
      case "reddit":
        return formatReddit(info);
      case "pinterest":
        return formatPinterest(info);
      case "tiktok":
        return formatTikTok(info);
      default:
        return {
          id: info.id,
          platform: "unknown",
          title: info.title,
          thumbnail: info.thumbnail,
          uploader: info.uploader,
          duration: info.duration,
          views: info.view_count,
          uploadDate: info.upload_date,
          webpageUrl: info.webpage_url,
          formats: [],
        };
    }
  } catch (error) {
    console.error("Media Service Error :", error);
    throw new Error(
      error.stderr ||
        error.message ||
        "Failed to fetch media information."
    );
  }
};