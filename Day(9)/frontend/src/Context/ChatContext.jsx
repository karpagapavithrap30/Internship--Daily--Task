import { createContext, useContext, useEffect, useState } from "react";
import { sendMessageToAI } from "../Services/chatService";

const ChatContext = createContext();
const CHAT_STORAGE_KEY = "chatsphere-conversations";
const LEGACY_CHAT_STORAGE_KEY = "chatsphere-current-conversation";

const isValidMessages = (messages) =>
    Array.isArray(messages) &&
    messages.every((message) =>
        message &&
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string"
    );

const getConversationTitle = (messages) => {
    const firstMessage = messages.find(({ role }) => role === "user")?.content || "New chat";
    const firstLine = firstMessage.split(/\r?\n/)[0].trim();
    return firstLine.length > 36 ? `${firstLine.slice(0, 36)}...` : firstLine;
};

const loadChatState = () => {
    try {
        const savedState = localStorage.getItem(CHAT_STORAGE_KEY);
        if (savedState) {
            const parsedState = JSON.parse(savedState);
            const validConversations =
                Array.isArray(parsedState.conversations) &&
                parsedState.conversations.every((conversation) =>
                    conversation &&
                    typeof conversation.id === "string" &&
                    typeof conversation.title === "string" &&
                    typeof conversation.updatedAt === "number" &&
                    isValidMessages(conversation.messages)
                );

            if (validConversations) {
                const hasActiveConversation = parsedState.conversations.some(
                    ({ id }) => id === parsedState.activeConversationId
                );
                return {
                    conversations: parsedState.conversations,
                    activeConversationId: hasActiveConversation
                        ? parsedState.activeConversationId
                        : null
                };
            }

            console.error("Saved conversations have an invalid format.");
        }

        const legacyMessages = JSON.parse(
            localStorage.getItem(LEGACY_CHAT_STORAGE_KEY) || "[]"
        );
        if (isValidMessages(legacyMessages) && legacyMessages.length > 0) {
            const conversation = {
                id: `chat-${Date.now()}`,
                title: getConversationTitle(legacyMessages),
                messages: legacyMessages,
                updatedAt: Date.now()
            };
            return {
                conversations: [conversation],
                activeConversationId: conversation.id
            };
        }
    } catch (error) {
        console.error("Could not restore saved conversations:", error);
    }

    return { conversations: [], activeConversationId: null };
};

const createConversationId = () =>
    `chat-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const ChatProvider = ({ children }) => {
    const [chatState, setChatState] = useState(loadChatState);
    const [loading, setLoading] = useState(false);
    const { conversations, activeConversationId } = chatState;
    const activeConversation = conversations.find(
        ({ id }) => id === activeConversationId
    );
    const messages = activeConversation?.messages || [];

    useEffect(() => {
        try {
            localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatState));
        } catch (error) {
            console.error("Could not save conversations:", error);
        }
    }, [chatState]);

    const startNewChat = () => {
        setChatState((previous) => ({
            ...previous,
            activeConversationId: null
        }));
    };

    const selectConversation = (conversationId) => {
        setChatState((previous) => ({
            ...previous,
            activeConversationId: conversationId
        }));
    };

    const clearChat = () => {
        if (!activeConversationId) return;

        setChatState((previous) => ({
            ...previous,
            conversations: previous.conversations.map((conversation) =>
                conversation.id === activeConversationId
                    ? {
                        ...conversation,
                        title: "New chat",
                        messages: [],
                        updatedAt: Date.now()
                    }
                    : conversation
            )
        }));
    };

    const sendMessage = async (message) => {
        if (!message.trim() || loading) return;

        const conversationId = activeConversationId || createConversationId();
        const currentConversation = conversations.find(
            ({ id }) => id === conversationId
        );
        const previousMessages = currentConversation?.messages || [];
        const userMessage = {
            id: Date.now(),
            role: "user",
            content: message.trim()
        };
        const title = currentConversation?.messages.length
            ? currentConversation.title
            : getConversationTitle([userMessage]);

        setChatState((previous) => {
            const existing = previous.conversations.find(
                ({ id }) => id === conversationId
            );
            const updatedConversation = {
                id: conversationId,
                title,
                messages: [...(existing?.messages || []), userMessage],
                updatedAt: Date.now()
            };
            return {
                conversations: [
                    updatedConversation,
                    ...previous.conversations.filter(
                        ({ id }) => id !== conversationId
                    )
                ],
                activeConversationId: conversationId
            };
        });
        setLoading(true);

        try {
            const history = previousMessages
                .map(({ role, content }) => ({ role, content }))
                .slice(-20);
            const data = await sendMessageToAI(userMessage.content, history);
            const aiMessage = {
                id: Date.now() + 1,
                role: "assistant",
                content: data.reply
            };

            setChatState((previous) => ({
                ...previous,
                conversations: previous.conversations
                    .map((conversation) =>
                        conversation.id === conversationId
                            ? {
                                ...conversation,
                                messages: [...conversation.messages, aiMessage],
                                updatedAt: Date.now()
                            }
                            : conversation
                    )
                    .sort((a, b) => b.updatedAt - a.updatedAt)
            }));
        } catch (error) {
            const apiError = error.response?.data?.error;
            const networkError = error.code === "ERR_NETWORK"
                ? "Cannot reach the server. Make sure the backend is running on port 5000."
                : null;
            const errorMessage = {
                id: Date.now() + 2,
                role: "assistant",
                content: apiError || networkError ||
                    "Something went wrong. Please try again."
            };

            setChatState((previous) => ({
                ...previous,
                conversations: previous.conversations.map((conversation) =>
                    conversation.id === conversationId
                        ? {
                            ...conversation,
                            messages: [...conversation.messages, errorMessage],
                            updatedAt: Date.now()
                        }
                        : conversation
                )
            }));
        } finally {
            setLoading(false);
        }
    };

    return (
        <ChatContext.Provider
            value={{
                conversations,
                activeConversationId,
                messages,
                loading,
                sendMessage,
                clearChat,
                startNewChat,
                selectConversation
            }}
        >
            {children}
        </ChatContext.Provider>
    );
};

export const useChat = () => useContext(ChatContext);
