import express from "express";
import { writeFile } from "fs/promises";

import filesDB from "../filesDB.json" with { type: "json" };
const router = express.Router();

router.patch("/:fileId", async (req, res) => {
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

export default router;
