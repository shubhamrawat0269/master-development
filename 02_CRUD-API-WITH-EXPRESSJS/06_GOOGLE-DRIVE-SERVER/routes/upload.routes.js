import express from "express";
import path from "path";
import { createWriteStream } from "fs";
import filesDB from "../filesDB.json" with { type: "json" };
import { writeFile } from "fs/promises";

const router = express.Router();

router.post("/:filename", async (req, res) => {
  const { filename } = req.params;
  const id = crypto.randomUUID();
  const ext = path.extname(filename);

  const newFilePath = path.join(
    import.meta.dirname,
    "..",
    "public",
    `${id}${ext}`,
  );
  const writeStream = createWriteStream(newFilePath);
  filesDB.push({ id, name: filename, ext });
  await writeFile("./filesDB.json", JSON.stringify(filesDB));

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
