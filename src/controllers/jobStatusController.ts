
import { Request, Response } from "express";
import { getVideoJobStatus } from "../services/jobStatusService.js";

export const getJobStatus = async (req: Request, res: Response) => {
  try {
    const jobId = req.params.jobId;

    // Validate the route parameter
    if (typeof jobId !== "string") {
      return res.status(400).json({
        message: "Invalid job ID"
      });
    }

    // Retrieve job status from BullMQ
    const jobStatus = await getVideoJobStatus(jobId);

    if (!jobStatus) {
      return res.status(404).json({
        message: "Video processing job not found"
      });
    }

    return res.status(200).json(jobStatus);

  } catch (error) {
    console.error("Failed to retrieve job status:", error);

    return res.status(500).json({
      message: "Failed to retrieve job status"
    });
  }
};
