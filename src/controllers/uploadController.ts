import { Request, Response } from "express";
import { encodeVideo } from "../services/encoderService.js";

export const uploadVideo = async (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({
      message: "No video file uploaded"
    });
  }

  try {
    const encodedFiles = await encodeVideo(req.file.path);

    return res.status(201).json({
      message: "Video uploaded and encoded successfully",
      originalFilename: req.file.originalname,
      uploadedPath: req.file.path,
      encodedFiles
    });
  } catch (error) {
    console.error("Video encoding failed:", error);

    return res.status(500).json({
      message: "Video encoding failed"
    });
  }
};