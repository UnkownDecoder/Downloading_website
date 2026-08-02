import express from "express";
import { getPlatformInfo } from "../Controllers/info.Controller.js";

const router = express.Router();

router.post("/", getPlatformInfo);

export default router;