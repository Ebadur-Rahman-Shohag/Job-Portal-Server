const express = require("express");
const cors = require("cors");
require("dotenv").config();
const jobsRoute = require("./routes/jobsRoute");
const connectDB = require("./db/connectDB");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes

app.use("/jobs", jobsRoute);

const port = process.env.PORT || 5000;

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URL);
        console.log("Database connected");
        app.listen(port, () => console.log(`Server started on port ${port}`));
    } catch (error) {
        console.log(error);
    }
};

start();
