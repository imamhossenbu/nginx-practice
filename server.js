const express = require("express");
const path = require("path");

const app = express();
const port = 3000;

const replicaApp = process.env.APP_NAME;

app.get("/health", (req, res) => {
  res.json({
    app: replicaApp,
    status: "ok",
  });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`${replicaApp} app is listening on port ${port}`);
});
