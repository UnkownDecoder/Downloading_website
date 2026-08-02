import express from "express";
import cors from "cors";

import healthRoutes from "./Routes/health.Routes.js";
import infoRoutes from "./Routes/info.Routes.js";
import mediaRoutes from "./Routes/media.Routes.js";
import downloadRoutes from "./Routes/download.Routes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/health", healthRoutes);
app.use("/api/info", infoRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/download", downloadRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});