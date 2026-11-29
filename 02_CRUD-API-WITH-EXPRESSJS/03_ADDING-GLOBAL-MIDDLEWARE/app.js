import express from "express";
const PORT = 8082;
const app = express();

// level by level
// req.url{/login}  routeName{/login/123}

app.use("/login", (req, res, next) => {
  console.log("Middleware globally run 1");
  next();
});

app.use("/login/123", (req, res, next) => {
  console.log("Middleware globally run 2");
  next();
});

// req.url === routeName

app.get("/", (req, res) => {
  res.send("Home Route");
});

app.post("/login", (req, res) => {
  res.send("Login Route");
});

app.listen(PORT, () => console.log(`Server running : ${PORT}`));
