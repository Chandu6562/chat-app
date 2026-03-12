import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle, Search, LogOut, User, Moon, Sun } from "lucide-react";
import ChatList from "./ChatList";

const Sidebar = ({
  conversations,
  activeConversation,
  onSelectConversation,
  onLogout
}) => {

  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const navigate = useNavigate();

  // Toggle dark mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Filter conversations safely
  const filtered = conversations.filter((conv) => {

    if (!search) return true;

    const username = conv.username || "";
    const lastMessage = conv.lastMessage || "";

    return (
      username.toLowerCase().includes(search.toLowerCase()) ||
      lastMessage.toLowerCase().includes(search.toLowerCase())
    );

  });

  return (
    <div className="flex flex-col h-full overflow-hidden rounded-none glass-strong lg:rounded-2xl">

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-border/30">

        <div className="flex items-center gap-2">
          <MessageCircle className="w-7 h-7 text-primary" />
          <h1 className="text-xl font-bold text-foreground">Chatly</h1>
        </div>

        <div className="flex items-center gap-1">

          {/* Dark Mode */}
          <button
            onClick={() => setDark(!dark)}
            className="p-2 transition-colors rounded-lg hover:bg-chat-hover text-muted-foreground hover:text-foreground"
            title={dark ? "Light mode" : "Dark mode"}
          >
            {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Profile */}
          <button
            onClick={() => navigate("/profile")}
            className="p-2 transition-colors rounded-lg hover:bg-chat-hover text-muted-foreground hover:text-foreground"
            title="Profile"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Logout */}
          <button
            onClick={onLogout}
            className="p-2 transition-colors rounded-lg hover:bg-chat-hover text-muted-foreground hover:text-foreground"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>

        </div>
      </div>

      {/* Search */}
      <div className="px-3 py-3">

        <div className="relative">

          <Search className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />

          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-subtle text-foreground placeholder:text-muted-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />

        </div>

      </div>

      {/* Chat List */}
      <ChatList
        conversations={filtered}
        activeConversation={activeConversation}
        onSelectConversation={onSelectConversation}
      />

    </div>
  );
};

export default Sidebar;