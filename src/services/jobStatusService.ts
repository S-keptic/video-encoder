import { videoQueue } from "../queues/videoQueue.js";

export const getVideoJobStatus = async (jobId: string) => {
  const job = await videoQueue.getJob(jobId);

  if (!job) {
    return null;
  }

  const state = await job.getState();

  return {
    jobId: job.id,
    state,
    progress: job.progress,
    result: job.returnvalue,
    failedReason: job.failedReason
  };
};