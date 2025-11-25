const express = require("express");
const app = express.Router();

app.use("/words", require("./words"));
app.use("/numbers", require("./numbers"));

module.exports = app;
