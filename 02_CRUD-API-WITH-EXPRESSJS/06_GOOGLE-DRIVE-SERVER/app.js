import cors from "cors";
import express from "express";
import { readdir } from "fs/promises";

const app = express();
const PORT = 4000;

app.use(cors());

// app.use(express.static("public"));
app.use((req, res, next) => {
  if (req.query.action === "download") {
    res.set("Content-Disposition", "attachment");
  }
  const render = express.static("public");
  render(req, res, next);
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
