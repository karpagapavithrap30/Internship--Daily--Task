import "dotenv/config";
import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;

console.log(
    apiKey ? "Groq API key loaded successfully" : "Groq API key missing"
);

const groq = apiKey ? new Groq({ apiKey }) : null;

export default groq;