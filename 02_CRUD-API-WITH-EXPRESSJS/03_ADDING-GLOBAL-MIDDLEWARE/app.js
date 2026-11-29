import express from "express";
const PORT = 8082;
const app = express();

app.use((req, res, next) => {
  console.log("Middleware globally run");
  next();
});

app.get("/", (req, res) => {
  res.send("Home Route");
});

app.get("/about", (req, res) => {
  res.send("About Route");
});

app.listen(PORT, () => console.log(`Server running : ${PORT}`));
