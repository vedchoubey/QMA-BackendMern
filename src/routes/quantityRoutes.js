const {Router} = require("express");
const compareFeetValues = require("../controllers/quantityController");

const router = Router();

router.post("/compare", compareFeetValues);

module.exports = router;