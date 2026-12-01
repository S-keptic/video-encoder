
import { spawn } from "node:child_process";
import path from "node:path";
import fs from "node:fs/promises";
import { encodingProfiles } from "../config/encodingProfiles.js";

export const encodeVideo = async (inputPath: string): Promise<string[]> => {
  const outputDirectory = "outputs";

  await fs.mkdir(outputDirectory, { recursive: true });

  const encodedFiles: string[] = [];

  try {
    for (const profile of encodingProfiles) {
      const outputPath = path.join(
        outputDirectory,
        `${path.parse(inputPath).name}-${profile.name}.mp4`
      );

      await new Promise<void>((resolve, reject) => {
        const ffmpeg = spawn("ffmpeg", [
          "-i", inputPath,
          "-vf", `scale=-2:${profile.height}`,
          "-c:v", "libx264",
          "-crf", "23",
          "-preset", "medium",
          "-c:a", "aac",
          outputPath
        ]);

        ffmpeg.stderr.on("data", (data: Buffer) => {
          console.log(data.toString());
        });

        ffmpeg.on("error", reject);

        ffmpeg.on("close", (code) => {
          if (code === 0) {
            resolve();
          } else {
            reject(new Error(`FFmpeg exited with code ${code}`));
          }
        });
      });

      encodedFiles.push(outputPath);
    }

    return encodedFiles;

  } catch (error) {
    // Remove outputs generated during this failed attempt.
    await Promise.all(
      encodedFiles.map((file) => fs.rm(file, { force: true }))
    );

    throw error;
  }
};
