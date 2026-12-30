import path from "path";
import express from "express";
import { mkdir } from "fs/promises";
import filesDB from "../filesDB.json" with { type: "json" };
import folderDB from "../folderDB.json" with { type: "json" };

const router = express.Router();

router.get("{/*id}", async (req, res) => {
  const { id } = req.params;

  if (!id) {
    const rootDirectory = folderDB[0];
    const files = rootDirectory.files.map((fileId) => {
      return filesDB.find((file) => file.id === fileId);
    });
    res.json({ ...rootDirectory, files });
  } else {
    const folderData = folderDB.find((file) => file.id === id[0]);
    res.json(folderData);
  }
});

router.post("{/*pathname}", async (req, res) => {
  const { pathname = [] } = req.params;
  const { newDirectoryName } = req.body;

  try {
    const fullFilePath = path.join(
      import.meta.dirname,
      "..",
      "public",
      ...pathname,
      newDirectoryName,
    );

    await mkdir(fullFilePath);

    res.json({ message: "Directory Created Successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Unable to create directory" });
  }
});

export default router;
