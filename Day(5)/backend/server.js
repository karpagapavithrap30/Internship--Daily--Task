require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const mongoose = require("mongoose");

const userRoutes = require("./route/userRoute");
const logger = require("./middleware/logger");

const app = express();
const port = process.env.PORT || process.env.Port || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Backend server is running" });
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected");

        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });
    } catch (error) {
        console.error("Unable to start server:", error.message);
        process.exit(1);
    }
}

startServer();