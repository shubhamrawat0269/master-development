import express from "express";

const app = express();
const PORT = 4000;

app.use(express.static("public"));

app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "http://127.0.0.1:5500");
  next();
});

app.get("/api", (req, res) => {
  res.json({ message: "GET REQUEST" });
});
app.post("/api", (req, res) => {
  res.json({ message: "POST REQUEST" });
});

app.listen(PORT, () => console.log(`Server listen to port ${PORT}`));
