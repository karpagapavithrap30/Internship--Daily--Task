
import { useState } from "react";
import { Send } from "lucide-react";
import { useChat } from "../../context/ChatContext";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";

const ChatInput = () => {
    const [input, setInput] = useState("");
    const { sendMessage, loading } = useChat();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!input.trim() || loading) return;

        sendMessage(input);
        setInput("");
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto p-4">
            <div className="flex items-end gap-3 bg-[#252733] border border-gray-700 rounded-2xl p-3">
                <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask anything..."
                    className="min-h-12.5 max-h-40 resize-none border-0 bg-transparent text-white focus-visible:ring-0"
                    maxLength={4000}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            e.currentTarget.form?.requestSubmit();
                        }
                    }}
                />

                <Button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                    <Send size={18} />
                </Button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-2">
                Press Enter to send • Shift + Enter for a new line
            </p>
        </form>
    );
};

export default ChatInput;
