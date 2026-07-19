require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentroutes");

const app = express();
app.use(cors());
connectDB();
app.use(express.json());
app.use("/students",studentRoutes);


const PORT =process.env.PORT || 5000;

app.get("/",(req,res) => {
    res.send("Backend is running...");
});

app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
})