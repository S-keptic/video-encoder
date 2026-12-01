
import { createHash } from "node:crypto";
import { videoQueue } from "../queues/videoQueue.js";

export const addVideoJob = async (
  videoPath: string,
  idempotencyKey: string
) => {
  // Generate a deterministic BullMQ job ID from the key.
  const jobId = createHash("sha256")
    .update(idempotencyKey)
    .digest("hex");

  // Add the job using its deterministic ID.
  await videoQueue.add(
    "encode-video",
    {
      videoPath
    },
    {
      jobId,
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 5000
      },
      removeOnComplete: false,
      removeOnFail: false
    }
  );

  // Retrieve the actual stored job.
  const storedJob = await videoQueue.getJob(jobId);

  if (!storedJob) {
    throw new Error("Failed to retrieve queued video job");
  }

  // A different video path means this key already created a job.
  const isDuplicate = storedJob.data.videoPath !== videoPath;

  return {
    jobId: storedJob.id,
    isDuplicate
  };
};
