import cors from "cors";
import express from "express";

import fileRouter from "./routes/file.routes.js";
import directoryRouter from "./routes/directory.routes.js";

const app = express();
const PORT = 4000;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/directory", directoryRouter);
app.use("/file", fileRouter);

app.listen(PORT, () => console.log(`Server listen to port : ${PORT}`));
