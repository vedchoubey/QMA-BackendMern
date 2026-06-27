const MeasurementModel = require("../models/Measurement");

// UC1 — Feet comparison (same as before)
const compareFeet = async (value1, value2) => {
  const isEqual = value1 === value2;

  const result = await MeasurementModel.create({
    value1,
    value2,
    unit: "feet",
    isEqual,
  });

  return result;
};

// UC2 — Inches comparison (same logic, diff unit)
const compareInches = async (value1, value2) => {
  const isEqual = value1 === value2;

  const result = await MeasurementModel.create({
    value1,
    value2,
    unit: "inches",
    isEqual,
  });

  return result;
};

module.exports = { compareFeet, compareInches };