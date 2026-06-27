const {Schema, model} = require("mongoose");

const FeetSchema = new Schema(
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
            enum: ["feet"],
            default: "feet",
        },
        isEqual: {
            type: Boolean,
            required: true
        },
    },
    {timestamps: true}
);

const FeetModel = model("Feet",FeetSchema);

module.exports = FeetModel;