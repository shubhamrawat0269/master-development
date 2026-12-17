import cors from "cors";
import express from "express";
import { createWriteStream } from "fs";
import { readdir, rename, rm } from "fs/promises";

const app = express();
const PORT = 4000;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/directory{/:dirname}", async (req, res) => {
  const { dirname } = req.params;

  try {
    const fullPath = `./public/${dirname ? dirname : ""}`;

    const items = await readdir(fullPath, {
      withFileTypes: true,
    });

    const formattedItems = items.map((item) => ({
      name: item.name,
      type: item.isDirectory() ? "directory" : "file",
    }));

    res.json(formattedItems);
  } catch (error) {
    console.error("Error reading directory:", error.message);
    res.status(500).json({ error: "Unable to read directory" });
  }
});

app.get("/files/:filename", (req, res) => {
  const { filename } = req.params;
  if (req.query.action === "download") {
    res.set("Content-Disposition", "attachment");
  }
  res.sendFile(`${import.meta.dirname}/public/${filename}`);
});

app.delete("/files/:filename", async (req, res) => {
  const { filename } = req.params;
  console.log(filename);
  try {
    await rm(`./public/${filename}`);
    res.send({ message: "File Deleted Successfully." });
  } catch (error) {
    console.log("Error : ", error.message);
    res.end("Error Occured");
  }
});

app.patch("/edit-file", async (req, res) => {
  const { oldFileName, newFileName } = req.body;
  try {
    await rename(`./public/${oldFileName}`, `./public/${newFileName}`);
    res.send("File Edited Successfully");
  } catch (error) {
    console.error(error.message);
  }
});

app.post("/upload-file", async (req, res) => {
  try {
    const writeStream = createWriteStream(`./public/${req.headers.filename}`);
    req.pipe(writeStream);

    res.send({ message: "File Uploaded Successfully" });
  } catch (error) {
    console.error(error.message);
  }
});

app.listen(PORT, () => console.log(`Server listen to port : ${PORT}`));
