import { fetchMediaInfo } from "../Service/media.Service.js";

export const getMediaInfo = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || url.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "URL is required",
      });
    }

    const data = await fetchMediaInfo(url);

    return res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {
    console.error("Media Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};