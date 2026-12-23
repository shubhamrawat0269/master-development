import express from "express";
import path from "path";
import { rename } from "fs/promises";

const router = express.Router();

router.patch("/{*filepath}", async (req, res) => {
  const { oldFileName = "", newFileName = "" } = req.body;
  const { filepath = [] } = req.params;

  const oldFilePath = path.join(
    import.meta.dirname,
    "..",
    "public",
    ...filepath,
    oldFileName,
  );

  const newFilePath = path.join(
    import.meta.dirname,
    "..",
    "public",
    ...filepath,
    newFileName,
  );

  try {
    await rename(oldFilePath, newFilePath);
    res.send("File Edited Successfully");
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Unable to edit file");
  }
});

export default router;
