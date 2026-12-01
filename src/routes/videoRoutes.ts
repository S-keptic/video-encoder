
import { Router } from "express";
import upload from "../middleware/uploadMiddleware.js";

import { uploadVideo } from "../controllers/uploadController.js";
import { getJobStatus } from "../controllers/jobStatusController.js";

const router = Router();

router.post("/upload", upload.single("video"), uploadVideo);

router.get("/jobs/:jobId", getJobStatus);

export default router;
