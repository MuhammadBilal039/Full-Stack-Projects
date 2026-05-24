const express = require("express");
const notesRouter = require("./routes/note.routes");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/v1/notes", notesRouter);

module.exports = app;
