import multer from "multer";
import path from "node:path";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_req, file, callback) => {
    const uniqueName = `${Date.now()}-${path.extname(file.originalname)}`;
    callback(null, uniqueName);
  }
});

const upload = multer({ storage });

export default upload;