import express from "express";
import path from "path";
import { rm, writeFile } from "fs/promises";
import filesDB from "../filesDB.json" with { type: "json" };

const router = express.Router();

router.get("/:filename", (req, res) => {
  const { filename } = req.params;

  const fullFilePath = path.join(import.meta.dirname, "..", "public", filename);

  if (req.query.action === "download") {
    res.set("Content-Disposition", "attachment");
  }

  res.sendFile(fullFilePath);
});

router.delete("/:filename", async (req, res) => {
  const { filename } = req.params;
  const fileId = path.parse(filename).name;
  const filePath = path.join(import.meta.dirname, "..", "public", filename);

  try {
    const filterData = filesDB.filter((content) => content.id !== fileId);
    await writeFile("./filesDB.json", JSON.stringify(filterData));

    await rm(filePath, { recursive: true });
    res.json({ message: "File Deleted Successfully." });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Unable to delete file" });
  }
});

export default router;
