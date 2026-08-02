import express from "express";
import { healthCheck } from "../Controllers/health.Controller.js";

const router = express.Router();

router.get("/", healthCheck);

export default router;