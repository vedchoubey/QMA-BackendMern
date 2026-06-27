const FeetModel = require("../models/Feet");

const compareValues = async (value1,value2) => {
    const isEqual = value1 === value2;

    const result = await FeetModel.create({
        value1,
        value2,
        isEqual
    })
    return result;
} ;

 module.exports = compareValues;