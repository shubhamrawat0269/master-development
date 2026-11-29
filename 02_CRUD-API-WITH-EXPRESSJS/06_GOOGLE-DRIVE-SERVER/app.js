import express from "express";

const app = express();
const PORT = 8082;

app.get("/", (req, res) => {
  res.send("HOME ROUTE");
});

app.listen(PORT, () => console.log(`Server listen to port : ${PORT}`));
