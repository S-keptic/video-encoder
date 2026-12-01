
import { Request, Response } from "express";
import fs from "node:fs/promises";
import { addVideoJob } from "../services/videoJobService.js";

export const uploadVideo = async (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({
      message: "No video file uploaded"
    });
  }

  const idempotencyKey = req.get("Idempotency-Key");

  if (!idempotencyKey) {
    await fs.rm(req.file.path, { force: true });

    return res.status(400).json({
      message: "Idempotency-Key header is required"
    });
  }

  try {
    const { jobId, isDuplicate } = await addVideoJob(
      req.file.path,
      idempotencyKey
    );

    if (isDuplicate) {
      // Remove the newly uploaded duplicate file.
      await fs.rm(req.file.path, { force: true });
    }

    return res.status(isDuplicate ? 200 : 202).json({
      message: isDuplicate
        ? "Existing video processing job returned"
        : "Video uploaded and queued for processing",
      originalFilename: req.file.originalname,
      jobId,
      isDuplicate
    });

  } catch (error) {
    console.error("Failed to queue video:", error);

    return res.status(500).json({
      message: "Failed to queue video for processing"
    });
  }
};
