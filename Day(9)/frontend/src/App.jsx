
import { ChatProvider } from "./context/ChatContext";
import Sidebar from "./components/layout/Sidebar";
import ChatWindow from "./components/chat/ChatWindow";

function App() {
    return (
        <ChatProvider>
            <div className="flex h-screen overflow-hidden">
                <Sidebar />
                <ChatWindow />
            </div>
        </ChatProvider>
    );
}

export default App;
