import path from "path";
import cors from "cors";
import express from "express";
import { createWriteStream } from "fs";
import { mkdir, readdir, rename, rm } from "fs/promises";

const app = express();
const PORT = 4000;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/directory{/*pathname}", async (req, res) => {
  const { pathname = [] } = req.params;
  // console.log(pathname);
  try {
    const fullFilePath = path.join(import.meta.dirname, "public", ...pathname);

    const items = await readdir(fullFilePath, {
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

app.post("/directory{/*pathname}", async (req, res) => {
  const { pathname = [] } = req.params;
  const { newDirectoryName } = req.body;

  try {
    const fullFilePath = path.join(
      import.meta.dirname,
      "public",
      ...pathname,
      newDirectoryName,
    );
    
    await mkdir(fullFilePath);
    res.json({ message: "Directory Created Successfully" });
  } catch (error) {
    console.error("Error creating directory:", error.message);
    res.status(500).json({ error: "Unable to read directory" });
  }
});

app.get("/files/*filepath", (req, res) => {
  const { filepath } = req.params;

  const fullFilePath = path.join(import.meta.dirname, "public", ...filepath);

  if (req.query.action === "download") {
    res.set("Content-Disposition", "attachment");
  }
  res.sendFile(fullFilePath);
});

app.delete("/files{/*filepath}", async (req, res) => {
  const { filepath = "" } = req.params;
  const { filename } = req.body;
  console.log(filepath);

  const filePath = path.join(
    import.meta.dirname,
    "public",
    ...filepath,
    filename,
  );

  try {
    await rm(filePath, { recursive: true });
    res.send({ message: "File Deleted Successfully." });
  } catch (error) {
    console.log("Error : ", error.message);
    res.end("Error Occured");
  }
});

app.patch("/edit-file{/*filepath}", async (req, res) => {
  const { oldFileName = "", newFileName = "" } = req.body;
  const { filepath = "" } = req.params;

  const oldFilePath = path.join(
    import.meta.dirname,
    "public",
    ...filepath,
    oldFileName,
  );

  const newFilePath = path.join(
    import.meta.dirname,
    "public",
    ...filepath,
    newFileName,
  );

  try {
    await rename(oldFilePath, newFilePath);
    res.send("File Edited Successfully");
  } catch (error) {
    console.error(error.message);
  }
});

app.post("/upload-file{/*filepath}", async (req, res) => {
  const { filename } = req.headers;
  const { filepath = "" } = req.params;

  const newFilePath = path.join(
    import.meta.dirname,
    "public",
    ...filepath,
    filename,
  );

  try {
    const writeStream = createWriteStream(newFilePath);
    req.pipe(writeStream);

    res.send({ message: "File Uploaded Successfully" });
  } catch (error) {
    console.error(error.message);
  }
});

app.listen(PORT, () => console.log(`Server listen to port : ${PORT}`));
