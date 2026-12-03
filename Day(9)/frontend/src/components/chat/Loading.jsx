
import { Bot } from "lucide-react";

const Loading = () => {
    return (
        <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center">
                <Bot size={20} className="text-white" />
            </div>

            <div className="bg-[#252733] rounded-2xl px-5 py-4 flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]"></span>
            </div>
        </div>
    );
};

export default Loading;
