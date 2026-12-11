import express from "express";
import cors from 'cors'

const app = express();
const PORT = 4000;

app.use(express.static("public"));
// app.use(cors());

app.use((req, res, next) => {
  // const allowedOrigin = ["http://127.0.0.1:5500", "http://localhost:5500"];

  // if (allowedOrigin.includes(req.headers.origin)) {
  //   res.set("Access-Control-Allow-Origin", req.headers.origin);
  // }
  
  res.set("Access-Control-Allow-Origin", "*");
  next();
});

app.get("/api", (req, res) => {
  res.json({ message: "Hello World GET" });
});

app.post("/api", (req, res) => {
  res.json({ message: "Hello World POST" });
});

app.delete("/api", (req, res) => {
  res.json({ message: "Hello World DELETE" });
});

app.listen(PORT, () => console.log("Server listen on port ", PORT));
