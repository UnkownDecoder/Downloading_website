import { getInfo } from "../Service/info.Service.js";

export const getPlatformInfo = async (req, res) => {
  try {
    const { url } = req.body;

    // URL Validation
    if (!url || url.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "URL is required",
      });
    }

    // Service Call
    const result = await getInfo(url);

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("Info Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};