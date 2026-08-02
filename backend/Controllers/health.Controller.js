export const healthCheck = (req, res) => {

    res.status(200).json({
        success: true,
        project: "ZenX Downloader",
        message: "Backend is running successfully 🚀"
    });

};