
import { Worker } from "bullmq";
import fs from "node:fs/promises";
import { encodeVideo } from "../services/encoderService.js";

const videoWorker = new Worker(
  "video-processing",
  async (job) => {
    console.log(`Processing video job: ${job.id}`);

    const { videoPath } = job.data;

    const encodedFiles = await encodeVideo(videoPath);

    // Encoding succeeded. Remove the original uploaded video.
    await fs.rm(videoPath, { force: true });

    console.log(`Job ${job.id} completed`, encodedFiles);

    return encodedFiles;
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379
    }
  }
);

videoWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed successfully`);
});

videoWorker.on("failed", async (job, error) => {
  console.error(`Job ${job?.id} failed:`, error.message);

  if (job && job.attemptsMade >= (job.opts.attempts ?? 1)) {
    const { videoPath } = job.data;

    try {
      await fs.rm(videoPath, { force: true });
      console.log(`Original upload cleaned up for job ${job.id}`);
    } catch (cleanupError) {
      console.error("Failed to clean up original upload:", cleanupError);
    }
  }
});
