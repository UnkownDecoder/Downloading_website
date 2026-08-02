import express from "express";
import { downloadMedia } from "../Controllers/download.Controller.js";

const router = express.Router();
router.get("/", downloadMedia);
export default router;