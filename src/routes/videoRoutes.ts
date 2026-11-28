import { Router } from "express";
import upload from "../middleware/uploadMiddleware.js";
import { uploadVideo } from "../controllers/uploadController.js";

const router = Router();

router.post("/upload", upload.single("video"), uploadVideo);

export default router;