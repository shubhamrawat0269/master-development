import path from "path";
import express from "express";
import { mkdir, writeFile } from "fs/promises";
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
    const directories = rootDirectory.directories.map((dId) => {
      return folderDB.find((file) => file.id === dId);
    });
    res.json({ ...rootDirectory, files, directories });
  } else {
    const folderData = folderDB.find((file) => file.id === id[0]);
    res.json(folderData);
  }
});

router.post("{/*parentDirId}", async (req, res) => {
  const parentDirId = req.params.parentDirId || folderDB[0].id;
  const { dirname } = req.headers;
  const id = crypto.randomUUID();

  const parentDir = folderDB.find((dir) => dir.id === parentDirId);
  parentDir.directories.push(id);

  folderDB.push({
    id,
    name: dirname,
    parentDirId,
    files: [],
    folder: [],
  });

  try {
    await writeFile("./folderDB.json", JSON.stringify(folderDB));
    res.status(201).json({ message: "Directory Created Successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Unable to create directory" });
  }
});

export default router;
