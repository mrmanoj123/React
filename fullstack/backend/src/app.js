const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/api/hello", (req, res) => {
    res.send("Hello from ProjectHub Backend!");
});

module.exports = app;