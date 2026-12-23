import express from "express";
import path from "path";
import { mkdir, readdir } from "fs/promises";

const router = express.Router();

router.get("{/*pathname}", async (req, res) => {
  const { pathname = [] } = req.params;

  try {
    const fullFilePath = path.join(
      import.meta.dirname,
      "..",
      "public",
      ...pathname,
    );

    const items = await readdir(fullFilePath, {
      withFileTypes: true,
    });

    const formattedItems = items.map((item) => ({
      name: item.name,
      type: item.isDirectory() ? "directory" : "file",
    }));

    res.json(formattedItems);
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
