const ChatItem = ({ conversation, isActive, onClick }) => {
  if (!conversation) return null;

  const username = conversation.username || "User";

  // Generate initials
  const initials = username
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const lastMessage = conversation.lastMessage || "Start chatting";

  // Format timestamp safely
  let timestamp = "";

  if (conversation.lastMessageTime) {
    const date = conversation.lastMessageTime.toDate
      ? conversation.lastMessageTime.toDate()
      : new Date(conversation.lastMessageTime.seconds * 1000);

    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");

    timestamp = `${hours}:${minutes}`;
  }

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-left
      ${
        isActive
          ? "glass-subtle bg-chat-active/60"
          : "hover:glass-subtle hover:bg-chat-hover/40"
      }`}
    >
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <div className="flex items-center justify-center w-12 h-12 text-sm font-semibold rounded-full bg-primary/10 text-primary">
          {initials}
        </div>

        {conversation.online && (
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-chat-sidebar" />
        )}
      </div>

      {/* User Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold truncate text-foreground">
            {username}
          </span>

          <span className="flex-shrink-0 ml-2 text-xs text-chat-timestamp">
            {timestamp}
          </span>
        </div>

        <p className="text-sm text-muted-foreground truncate mt-0.5">
          {lastMessage}
        </p>
      </div>

      {/* Unread */}
      {conversation.unread > 0 && (
        <span className="flex items-center justify-center flex-shrink-0 w-5 h-5 text-xs font-medium rounded-full bg-primary text-primary-foreground">
          {conversation.unread}
        </span>
      )}
    </button>
  );
};

export default ChatItem;