import express from "express";
import path from "path";
import { createWriteStream } from "fs";
import { rm, writeFile } from "fs/promises";
import filesDB from "../filesDB.json" with { type: "json" };
import folderDB from "../folderDB.json" with { type: "json" };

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
    res.set("Content-Disposition", `attachment; filename=${fileData.name}`);
  }

  res.sendFile(fullFilePath, (err) => {
    if (!res.headersSent) {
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
  const parentDirId = req.headers.parentdirid || folderDB[0].id;
  const id = crypto.randomUUID();
  const ext = path.extname(filename);

  const newFilePath = path.join(
    import.meta.dirname,
    "..",
    "public",
    `${id}${ext}`,
  );
  const writeStream = createWriteStream(newFilePath);
  filesDB.push({ id, name: filename, ext, parentDirId });

  const parentDirData = folderDB.find(
    (directoryData) => directoryData.id === parentDirId,
  );
  parentDirData.files.push(id);

  await writeFile("./filesDB.json", JSON.stringify(filesDB));
  await writeFile("./folderDB.json", JSON.stringify(folderDB));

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
  try {
    const fileDetail = filesDB.find((file) => file.id == fileId);
    const filterFileData = filesDB.filter((content) => content.id !== fileId);
    const rootDirectory = folderDB.find(
      (folder) => folder.id === fileDetail.parentDirId,
    );
    rootDirectory.files = rootDirectory.files.filter((id) => id !== fileId);

    const filePath = path.join(
      import.meta.dirname,
      "..",
      "public",
      `${fileDetail.id}${fileDetail.ext}`,
    );
    await writeFile("./filesDB.json", JSON.stringify(filterFileData));
    await writeFile("./folderDB.json", JSON.stringify(folderDB));

    await rm(filePath, { recursive: true });
    res.json({ message: "File Deleted Successfully." });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
});

export default router;
