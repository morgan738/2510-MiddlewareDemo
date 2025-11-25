const express = require("express");
const app = express.Router();
const { numbers } = require("../data");

app.get("/", (req, res, next) => {
  res.send(numbers);
});
app.get("/:id", (req, res, next) => {
  const { id } = req.params;
  if (!numbers[id]) {
    res.send("Does not exist");
  }
  res.send(numbers[+id]);
});

// actual path --> POST /api/numbers/
app.post("/", (req, res, next) => {
  numbers.push(+req.body.numbers);
  res.send(+req.body.numbers);
});

module.exports = app;
