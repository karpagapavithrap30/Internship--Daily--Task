require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// Database
connectDB();

// Routes
app.get("/", (req, res) => {
    res.send("Authentication API is running");
});

app.use("/api/auth", authRoutes);

app.use("/api/temp", require("./routes/temp"), require("./middleware/aiLimiter"));

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});