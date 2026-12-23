import express from "express";
import path from "path";
import { rm } from "fs/promises";

const router = express.Router();

router.get("/*filepath", (req, res) => {
  const { filepath } = req.params;

  const fullFilePath = path.join(
    import.meta.dirname,
    "..",
    "public",
    ...filepath,
  );

  if (req.query.action === "download") {
    res.set("Content-Disposition", "attachment");
  }

  res.sendFile(fullFilePath);
});

router.delete("/{*filepath}", async (req, res) => {
  const { filepath = [] } = req.params;
  const { filename } = req.body;

  const filePath = path.join(
    import.meta.dirname,
    "..",
    "public",
    ...filepath,
    filename,
  );

  try {
    await rm(filePath, { recursive: true });

    res.json({ message: "File Deleted Successfully." });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Unable to delete file" });
  }
});

export default router;
