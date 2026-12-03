
import { useEffect, useRef } from "react";
import { useChat } from "../../context/ChatContext";
import Message from "./Message";
import Loading from "./Loading";
import ChatInput from "./ChatInput";

const ChatWindow = () => {
    const { messages, loading } = useChat();
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, loading]);

    return (
        <div className="flex flex-col h-screen flex-1 bg-[#0f1117]">
            {/* Header */}
            <header className="h-16 border-b border-gray-800 flex items-center px-6">
                <h1 className="text-white text-lg font-semibold">
                    ChatSphere AI
                </h1>
                <span className="ml-3 text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                    Online
                </span>
            </header>

            {/* Messages */}
            <main className="flex-1 overflow-y-auto px-4 py-6">
                <div className="max-w-4xl mx-auto">
                    {messages.length === 0 ? (
                        <div className="h-[60vh] flex flex-col items-center justify-center text-center">
                            <h2 className="text-3xl font-bold text-white mb-3">
                                How can I help you today?
                            </h2>
                            <p className="text-gray-400">
                                Ask me anything and let's get started.
                            </p>
                        </div>
                    ) : (
                        messages.map((message) => (
                            <Message
                                key={message.id}
                                message={message}
                            />
                        ))
                    )}

                    {loading && <Loading />}

                    <div ref={bottomRef} />
                </div>
            </main>

            {/* Input */}
            <footer className="border-t border-gray-800">
                <ChatInput />
            </footer>
        </div>
    );
};

export default ChatWindow;
