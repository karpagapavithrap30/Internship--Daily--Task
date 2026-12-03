const express = require("express");
const gemini = require("../config/gemini");

const router = express.Router();

// GET route
router.get("/text", (req, res) => {
    res.send("Hello from AI text generation route");
});

// POST route
router.post("/summarize", async (req, res) => {
    try {
        const { text } = req.body;

        // Check text
        if (!text) {
            return res.status(400).json({
                message: "Text is required"
            });
        }

        // Send text to Gemini AI
        const response = await gemini.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Summarize the task in 2 sentences: ${text}`,
        });

        

       const result = response.trim();
       console.log(result);

       const summary = text.slice(0, 100);
       console.log(summary);

        // Get AI response
        res.status(200).json({
            message: "Summary generated successfully",
            summary: response.text
        });

    } catch (error) {
        res.status(500).json({
            message: "AI summarization failed",
            error: error.message
        });
    }
});

module.exports = router;