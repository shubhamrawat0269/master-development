import express from "express";

const app = express();
const PORT = 4000;

app.use(express.static("public"));

app.get("/api", (req, res) => {
  res.json({ message: "Hello World GET" });
});

app.post("/api", (req, res) => {
  res.json({ message: "Hello World POST" });
});

app.listen(PORT, () => console.log("Server listen on port ", PORT));
