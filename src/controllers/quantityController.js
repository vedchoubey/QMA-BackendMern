const compareValues = require("../services/comparisionService");

const compareFeetValues = async(req,res) => {

    try{
        const{ value1, value2} = req.body;

        if(value1 === undefined || value2 ===undefined){
            return res.status(400).json({
                success: false,
                message: "value1 and value2 both are required",
            })
        }

        if(typeof value1 !== "number" || typeof value2 !== "number" ) {
            return res.status(400).json({
                success: false,
                message: "value1 and value2 should be number"
            })

        }

        const result = await compareValues(value1,value2);
        return res. status(200).json({
            success: true,
            data: result,
        })
    }

    catch(err){
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

module.exports = compareFeetValues;