import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors({
    origin: (origin, callback) => {
        if (!origin ||
            origin === "http://localhost:5173" ||
            origin === "http://127.0.0.1:5173") {
            callback(null, true);
            return;
        }

        callback(new Error("Origin not allowed by CORS"));
    }
}));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Day 9 AI Chatbot Backend is running!");
});

app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});