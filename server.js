const app = require("./src/app");
const connectDB = require("./src/config/db");
const dotenv = require("dotenv");


//load env
dotenv.config();

//connect database
connectDB();

//PORT
const PORT = process.env.PORT || 4000;

//start server
app.listen(PORT,() => {
    console.log(`server is running on port ${PORT}`);
})