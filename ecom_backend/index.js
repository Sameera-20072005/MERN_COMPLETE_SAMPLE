const express=require("express");
const ProductRoute = require("./routes/ProductRoute")
const dotenv = require("dotenv");
const connectdb = require("./config/db");
const app=express();
connectdb();
dotenv.config();
app.use(express.json())
const cors = require("cors");
app.use(cors());

app.use("/first",ProductRoute)
const PORT = process.env.PORT||5000;
app.listen( PORT , () => {
    console.log(`Server is running on the ${PORT}`);
})

