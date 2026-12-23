import express from "express";
import path from "path";
import { createWriteStream } from "fs";

const router = express.Router();

router.post("/{*filepath}", (req, res) => {
  const { filename } = req.headers;
  const { filepath = [] } = req.params;

  const newFilePath = path.join(
    import.meta.dirname,
    "..",
    "public",
    ...filepath,
    filename,
  );

  const writeStream = createWriteStream(newFilePath);

  req.pipe(writeStream);

  writeStream.on("finish", () => {
    res.json({ message: "File Uploaded Successfully" });
  });

  writeStream.on("error", (error) => {
    console.error(error.message);
    res.status(500).json({ error: "Unable to upload file" });
  });
});

export default router;
