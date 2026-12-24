import express from "express";
import path from "path";
import { createWriteStream } from "fs";
import { rm, writeFile } from "fs/promises";
import filesDB from "../filesDB.json" with { type: "json" };

const router = express.Router();

router.get("/:fileId", (req, res) => {
  const { fileId } = req.params;
  const fileData = filesDB.find((file) => file.id === fileId);

  const fullFilePath = path.join(
    import.meta.dirname,
    "..",
    "public",
    `${fileData.id}${fileData.ext}`,
  );

  if (req.query.action === "download") {
    res.set("Content-Disposition", "attachment");
  }

  res.sendFile(fullFilePath, (err) => {
    if (err) {
      res.json({ message: "File Not Found" });
    }
  });
});

router.patch("/edit/:fileId", async (req, res) => {
  const { newFileName = "" } = req.body;
  const { fileId } = req.params;

  try {
    const fileData = filesDB.map((file) => {
      if (file.id === fileId) {
        file.name = newFileName;
      }
      return file;
    });
    await writeFile("./filesDB.json", JSON.stringify(fileData));
    res.send({ message: "File Edited Successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Unable to edit file");
  }
});

router.post("/upload/:filename", async (req, res) => {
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

router.delete("/:fileId", async (req, res) => {
  const { fileId } = req.params;
  // const fileId = path.parse(filename).name;
  try {
    const fileDetail = filesDB.find((file) => file.id == fileId);
    const filterData = filesDB.filter((content) => content.id !== fileId);
    const filePath = path.join(
      import.meta.dirname,
      "..",
      "public",
      `${fileDetail.id}${fileDetail.ext}`,
    );
    await writeFile("./filesDB.json", JSON.stringify(filterData));

    await rm(filePath, { recursive: true });
    res.json({ message: "File Deleted Successfully." });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
});

export default router;
