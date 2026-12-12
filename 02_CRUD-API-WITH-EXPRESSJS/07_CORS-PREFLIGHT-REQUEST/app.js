import express from "express";

const app = express();
const PORT = 4000;

app.use(express.static("public"));

app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Headers", "*");
  res.set("Access-Control-Allow-Methods", "*");

  next();
});

app.get("/api", (req, res) => {
  res.json({ message: "GET REQUEST" });
});

app.post("/api", (req, res) => {
  res.json({ message: "POST REQUEST" });
});

app.put("/api", (req, res) => {
  res.json({ message: "PUT REQUEST" });
});

app.delete("/api", (req, res) => {
  res.json({ message: "DELETE REQUEST" });
});

app.listen(PORT, () => console.log(`Server listen to port ${PORT}`));
