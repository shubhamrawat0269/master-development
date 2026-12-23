import cors from "cors";
import express from "express";

import directoryRouter from "./routes/directory.routes.js";
import fileRouter from "./routes/file.routes.js";
import editFileRouter from "./routes/edit-file.routes.js";
import uploadRouter from "./routes/upload.routes.js";

const app = express();
const PORT = 4000;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/directory", directoryRouter);
app.use("/files", fileRouter);
app.use("/edit-file", editFileRouter);
app.use("/upload-file", uploadRouter);

app.listen(PORT, () => console.log(`Server listen to port : ${PORT}`));
