import cors from "cors";
import express from "express";
import { readdir, rm } from "fs/promises";

const app = express();
const PORT = 4000;

app.use(cors());

// app.use(express.static("public"));

// app.use((req, res, next) => {
//   if (req.query.action === "download") {
//     res.set("Content-Disposition", "attachment");
//   }
//   const render = express.static("public");
//   render(req, res, next);
// });

app.get("/:filename", (req, res) => {
  const { filename } = req.params;
  if (req.query.action === "download") {
    res.set("Content-Disposition", "attachment");
  }
  res.sendFile(`${import.meta.dirname}/public/${filename}`);
});

app.delete("/:filename", async (req, res) => {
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

app.get("/", async (req, res) => {
  try {
    const items = await readdir("./public");
    res.json(items);
  } catch (error) {
    console.error("Error reading directory:", error);
    res.status(500).json({ error: "Unable to read directory" });
  }
});

app.listen(PORT, () => console.log(`Server listen to port : ${PORT}`));
