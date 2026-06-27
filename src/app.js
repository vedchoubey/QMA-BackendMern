const express = require("express");
const quantityRoutes = require("./routes/quantityRoutes");

const app = express();

app.use(express.json());

app.get("/",(req,res) => {
    res.send("hii,server is running")
})

app.use("/api/quantity", quantityRoutes);



module.exports = app;