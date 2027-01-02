import express from "express";
import { writeFile } from "fs/promises";
import filesDB from "../filesDB.json" with { type: "json" };
import folderDB from "../folderDB.json" with { type: "json" };

const router = express.Router();

router.get("{/*id}", (req, res) => {
  const id = req.params.id?.[0] ?? folderDB[0]?.id;
  const directoryData = folderDB.find((directory) => directory.id === id);

  const files = directoryData.files?.map((fileId) =>
    filesDB.find((file) => file.id === fileId),
  );

  const directories = directoryData.directories?.map((directoryId) =>
    folderDB.find((folder) => folder.id === directoryId),
  );

  return res.json({ ...directoryData, files, directories });
});

router.post("{/*parentDirId}", async (req, res) => {
  const parentDirId = req.params.parentDirId?.[0] ?? folderDB[0]?.id;
  const { dirname } = req.headers;
  const id = crypto.randomUUID();

  const parentDir = folderDB.find((dir) => dir.id === parentDirId);
  parentDir.directories.push(id);

  folderDB.push({
    id,
    name: dirname,
    parentDirId,
    files: [],
    directories: [],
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
