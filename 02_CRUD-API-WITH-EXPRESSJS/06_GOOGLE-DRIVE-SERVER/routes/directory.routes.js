import path from "path";
import express from "express";
import { mkdir } from "fs/promises";
import folderDB from "../folderDB.json" with { type: "json" };

const router = express.Router();

router.get("{/*dirname}", async (req, res) => {
  const { dirname } = req.params;

  try {
    if (!dirname) {
      res.status(200).json(folderDB[0]);
    } else {
      console.log(folderDB[0]);
      res.status(500).json({ message: "Given Directory Serving" });
    }
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Unable to read directory" });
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
