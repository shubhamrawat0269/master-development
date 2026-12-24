import express from "express";
import path from "path";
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

router.delete("/:filename", async (req, res) => {
  const { filename } = req.params;
  const fileId = path.parse(filename).name;
  try {
    const filterData = filesDB.filter((content) => content.id !== fileId);
    const filePath = path.join(import.meta.dirname, "..", "public", filename);
    await writeFile("./filesDB.json", JSON.stringify(filterData));

    await rm(filePath, { recursive: true });
    res.json({ message: "File Deleted Successfully." });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
});

export default router;
