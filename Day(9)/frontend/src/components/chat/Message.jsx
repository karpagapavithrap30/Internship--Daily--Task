
import { Bot, User } from "lucide-react";

const Message = ({ message }) => {
    const isUser = message.role === "user";

    return (
        <div className={`flex gap-3 mb-6 ${isUser ? "justify-end" : "justify-start"}`}>
            {!isUser && (
                <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center shrink-0">
                    <Bot size={20} className="text-white" />
                </div>
            )}

            <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                    isUser
                        ? "bg-purple-600 text-white"
                        : "bg-[#252733] text-gray-100"
                }`}
            >
                <p className="text-sm whitespace-pre-wrap wrap-break-word">
                    {message.content}
                </p>
            </div>

            {isUser && (
                <div className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center shrink-0">
                    <User size={20} className="text-white" />
                </div>
            )}
        </div>
    );
};

export default Message;
