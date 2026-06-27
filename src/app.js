const express = require("express");
const quantityRoutes = require("./routes/quantityRoutes");

const app = express();

app.use(express.json());



app.use("/api/quantity", quantityRoutes)

module.exports = app;