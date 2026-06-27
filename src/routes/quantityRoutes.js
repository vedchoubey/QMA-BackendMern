const { Router } = require("express");
const {compareFeetValues, compareInchesValues,} = require("../controllers/quantityController");

const router = Router();

// UC1 — Feet route
router.post("/compare", compareFeetValues);

// UC2 — Inches route
router.post("/compare-inches", compareInchesValues);

module.exports = router;