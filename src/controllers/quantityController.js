const { compareFeet, compareInches } = require("../services/comparisionService");

// UC1 — Feet controller (same as before)
const compareFeetValues = async (req, res) => {
  try {
    const { value1, value2 } = req.body;

    if (value1 === undefined || value2 === undefined) {
      return res.status(400).json({
        success: false,
        message: "value1 aur value2 dono required hain",
      });
    }

    if (typeof value1 !== "number" || typeof value2 !== "number") {
      return res.status(400).json({
        success: false,
        message: "value1 aur value2 dono numbers hone chahiye",
      });
    }

    const result = await compareFeet(value1, value2);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// UC2 — Inches controller (same logic, alag service call)
const compareInchesValues = async (req, res) => {
  try {
    const { value1, value2 } = req.body;

    if (value1 === undefined || value2 === undefined) {
      return res.status(400).json({
        success: false,
        message: "value1 aur value2 dono required hain",
      });
    }

    if (typeof value1 !== "number" || typeof value2 !== "number") {
      return res.status(400).json({
        success: false,
        message: "value1 aur value2 dono numbers hone chahiye",
      });
    }

    const result = await compareInches(value1, value2);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = { compareFeetValues, compareInchesValues };