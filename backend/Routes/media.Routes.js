import express from "express";
import { getMediaInfo } from "../Controllers/media.Controller.js";

const router = express.Router();

router.post("/", getMediaInfo);

export default router;