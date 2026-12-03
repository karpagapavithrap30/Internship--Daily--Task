
import express from "express";
import { rateLimit } from "express-rate-limit";
import groq from "../config/groq.js";

const router = express.Router();

// Rate limiting: maximum 10 requests in 15 minutes
const chatLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        error: "Too many requests. Please try again later."
    }
});

router.post("/chat", chatLimiter, async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        // Validate message
        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                error: "Message cannot be empty."
            });
        }

        if (message.length > 4000) {
            return res.status(400).json({
                success: false,
                error: "Message must not exceed 4000 characters."
            });
        }

        if (!Array.isArray(history) || history.length > 20 || history.some((entry) =>
            !entry ||
            !["user", "assistant"].includes(entry.role) ||
            typeof entry.content !== "string" ||
            !entry.content.trim() ||
            entry.content.length > 4000
        )) {
            return res.status(400).json({
                success: false,
                error: "Chat history must contain valid user and assistant messages."
            });
        }

        if (!groq) {
            return res.status(500).json({
                success: false,
                error: "Groq API key is missing."
            });
        }

        // Generate AI response using Groq
        const completion = await groq.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [
                {
                    role: "system",
                    content: "You are a friendly chatbot. Give short, simple and clear answers. Use easy English. Explain technical topics for beginners. Prefer 3 to 5 sentences. Use bullet points only when needed."
                },
                ...history.slice(-20),
                {
                    role: "user",
                    content: message.trim()
                }
            ]
        });

        const reply =
            completion.choices[0]?.message?.content ||
            "No response generated.";

        res.status(200).json({
            success: true,
            reply
        });

    } catch (error) {
        console.error("Groq API Error:", error.message);

        res.status(500).json({
            success: false,
            error: "Failed to generate AI response. Please try again."
        });
    }
});

export default router;
