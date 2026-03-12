import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Phone, Video, MoreVertical } from "lucide-react";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import TypingIndicator from "./TypingIndicator";

const ChatWindow = ({ conversation, messages, currentUserId, onSendMessage, onBack }) => {
  const messagesEndRef = useRef(null);
  const [isTyping, setIsTyping] = useState(false);

  // Simulated typing
  useEffect(() => {
    setIsTyping(false);

    const startTyping = () => {
      setIsTyping(true);
      const stopTimeout = setTimeout(() => setIsTyping(false), 3000);
      return stopTimeout;
    };

    const initialTimeout = setTimeout(() => {
      const stopTimeout = startTyping();
      return () => clearTimeout(stopTimeout);
    }, 2000);

    const interval = setInterval(() => {
      startTyping();
    }, 12000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
      setIsTyping(false);
    };
  }, [conversation?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!conversation) return null;

  const username = conversation.username || "User";
  const initials = username
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 py-3 border-b glass border-border/30">
        {onBack && (
          <button
            onClick={onBack}
            className="p-1.5 rounded-lg hover:bg-chat-hover transition-colors text-muted-foreground lg:hidden"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        <div className="relative">
          <div className="flex items-center justify-center w-10 h-10 text-sm font-semibold rounded-full bg-primary/10 text-primary">
            {initials}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-foreground">{username}</h3>

          {isTyping ? (
            <span className="flex items-center gap-1 text-xs text-primary">
              typing
              <span className="flex gap-0.5">
                <span className="w-1 h-1 rounded-full bg-primary animate-bounce [animation-delay:0ms]" />
                <span className="w-1 h-1 rounded-full bg-primary animate-bounce [animation-delay:150ms]" />
                <span className="w-1 h-1 rounded-full bg-primary animate-bounce [animation-delay:300ms]" />
              </span>
            </span>
          ) : (
            <p className="text-xs text-muted-foreground">Offline</p>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button className="p-2 transition-colors rounded-lg hover:bg-chat-hover text-muted-foreground">
            <Phone className="w-5 h-5" />
          </button>

          <button className="p-2 transition-colors rounded-lg hover:bg-chat-hover text-muted-foreground">
            <Video className="w-5 h-5" />
          </button>

          <button className="p-2 transition-colors rounded-lg hover:bg-chat-hover text-muted-foreground">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 px-4 py-4 overflow-y-auto scrollbar-thin">
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            isSent={msg.senderId === currentUserId}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <MessageInput onSend={onSendMessage} />
    </div>
  );
};

export default ChatWindow;