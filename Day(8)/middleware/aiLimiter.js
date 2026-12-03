import rateLimit from "express-rate-limit";

const aiLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 5, // Limit each IP to 5 requests per windowMs
    message: "Too many requests from this IP, please try again after a minute"
});

module.exports = aiLimiter;