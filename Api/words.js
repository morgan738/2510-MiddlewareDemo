const express = require("express");
const app = express.Router();
const { words } = require("../data");

app.get("/", (req, res, next) => {
  res.send(words);
});

app.get("/:id", (req, res, next) => {
  const { id } = req.params;
  if (!words[id]) {
    res.send("Does not exist");
  }
  res.send(words[+id]);
});

// actual path --> POST /api/words/
app.post("/", (req, res, next) => {
  words.push(req.body.words);
  res.send(req.body.words);
});

module.exports = app;
