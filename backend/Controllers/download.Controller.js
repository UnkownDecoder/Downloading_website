import { downloadFile } from "../Service/download.Service.js";

/** Shorts URL → normal watch URL */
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

export const downloadMedia = async (req, res) => {
  try {
    let { url, formatId, title, ext } = req.query;

    if (!url || typeof url !== "string" || url.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "URL is required",
      });
    }

    if (!formatId || typeof formatId !== "string" || formatId.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Format ID is required",
      });
    }

    url = normalizeYoutubeUrl(url);

    const safeTitle =
      typeof title === "string" && title.trim() ? title.trim() : undefined;
    const safeExt =
      typeof ext === "string" && /^[a-z0-9]+$/i.test(ext.trim())
        ? ext.trim().toLowerCase()
        : undefined;

    await downloadFile(url, formatId.trim(), res, {
      title: safeTitle,
      ext: safeExt,
    });
  } catch (error) {
    console.error("Error occurred while downloading media:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: error.message || "download failed",
      });
    }
  }
};