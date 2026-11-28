import { Video } from "../types/video";

const videos: Video[] = [
  {
    id: "video-001",
    filename: "sample.mp4",
    status: "COMPLETED",
    createdAt: new Date()
  },
  {
    id: "video-002",
    filename: "demo.mp4",
    status: "PROCESSING",
    createdAt: new Date()
  }
];

export const getAllVideos = () => {
  return videos;
};