export type VideoStatus =
  | "UPLOADING"
  | "UPLOADED"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED";
  
export interface Video {
    id: string;
    filename: string;
    status: VideoStatus;
    createdAt: Date;
} 