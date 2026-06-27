const { Schema, model } = require("mongoose");

const MeasurementSchema = new Schema(
  {
    value1: {
      type: Number,
      required: true,
    },
    value2: {
      type: Number,
      required: true,
    },
    unit: {
      type: String,
      enum: ["feet", "inches"],   // UC2 mein "inches" add kiya
      required: true,
    },
    isEqual: {
      type: Boolean,
      required: true,
    },
  },
  { timestamps: true }
);

const MeasurementModel = model("Measurement", MeasurementSchema);

module.exports = MeasurementModel;