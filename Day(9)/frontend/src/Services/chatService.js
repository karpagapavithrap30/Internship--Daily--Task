
import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
    timeout: 60000
});

export const sendMessageToAI = async (message, history = []) => {
    const response = await API.post("/api/ai/chat", {
        message,
        history
    });

    return response.data;
};
