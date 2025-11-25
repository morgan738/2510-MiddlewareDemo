const express = require("express");
const app = express();
const morgan = require("morgan");

app.use(morgan("dev"));
app.use(express.json());

/* app.use((req, res, next) => {
  console.log(`${req.method} - ${req.originalUrl}`);
  next();
}); */

app.use("/api", require("./Api"));

app.get("/", (req, res, next) => {
  res.send("Hello world");
});

app.use("/{*path}", (req, res, next) => {
  res.status(404).send("Invalid route");
});

app.use((err, req, res, next) => {
  res.status(500).send("Sorry something went wrong");
});

const init = () => {
  const PORT = 3000;
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
};

init();
