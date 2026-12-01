import express from "express";

const app = express();
const PORT = 4000;

app.use(express.static("public"));

app.get("/api", (req, res) => {
  res.json({ message: "GET REQUEST" });
});
app.post("/api", (req, res) => {
  res.json({ message: "POST REQUEST" });
});

app.listen(PORT, () => console.log(`Server listen to port ${PORT}`));
