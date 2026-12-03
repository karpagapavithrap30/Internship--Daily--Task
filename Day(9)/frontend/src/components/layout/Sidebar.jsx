
import { MessageSquare, Plus, Trash2, Bot } from "lucide-react";
import { useChat } from "../../context/ChatContext";

const Sidebar = () => {
    const {
        conversations,
        activeConversationId,
        clearChat,
        startNewChat,
        selectConversation
    } = useChat();

    return (
        <aside className="w-64 h-screen bg-[#171923] border-r border-gray-800 p-4 flex flex-col">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8 px-2">
                <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
                    <Bot className="text-white" size={24} />
                </div>

                <h1 className="text-xl font-bold text-white">
                    ChatSphere
                </h1>
            </div>

            {/* New Chat */}
            <button
                onClick={startNewChat}
                className="flex items-center gap-3 w-full p-3 rounded-lg border border-gray-700 text-white hover:bg-gray-800 transition"
            >
                <Plus size={20} />
                New Chat
            </button>

            {/* Chat History */}
            <div className="mt-8 flex-1 overflow-y-auto">
                <p className="text-xs uppercase text-gray-500 font-semibold mb-3 px-2">
                    Recent
                </p>

                {conversations.length > 0 ? (
                    <div className="space-y-1">
                        {conversations.map((conversation) => (
                            <button
                                key={conversation.id}
                                type="button"
                                onClick={() => selectConversation(conversation.id)}
                                aria-current={conversation.id === activeConversationId ? "page" : undefined}
                                title={conversation.title}
                                className={`flex items-center gap-3 w-full p-3 rounded-lg text-left text-sm transition ${
                                    conversation.id === activeConversationId
                                        ? "bg-gray-800 text-white"
                                        : "text-gray-400 hover:bg-gray-800 hover:text-white"
                                }`}
                            >
                                <MessageSquare size={18} className="shrink-0" />
                                <span className="truncate">{conversation.title}</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <p className="px-3 text-sm text-gray-500">
                        Your chats will appear here.
                    </p>
                )}
            </div>

            {/* Clear Chat */}
            <div className="mt-auto">
                <button
                    onClick={clearChat}
                    className="flex items-center gap-3 w-full p-3 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition"
                >
                    <Trash2 size={18} />
                    Clear Conversation
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
