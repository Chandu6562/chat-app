import { useEffect, useState } from "react";
import { Check, CheckCheck } from "lucide-react";

const StatusTicks = ({ status }) => {
  if (!status) return null;

  if (status === "sent") return <Check className="w-3.5 h-3.5 text-white/70" />;
  if (status === "delivered") return <CheckCheck className="w-3.5 h-3.5 text-white/70" />;
  if (status === "read") return <CheckCheck className="w-3.5 h-3.5 text-sky-400" />;

  return null;
};

const MessageBubble = ({ message, isSent }) => {
  const [currentStatus, setCurrentStatus] = useState(message.status || "sent");
  const displayTime =
    message.time || new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  // Update local status whenever message.status prop changes
  useEffect(() => {
    setCurrentStatus(message.status || "sent");
  }, [message.status]);

  return (
    <div className={`flex ${isSent ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`max-w-[75%] md:max-w-[65%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed
          ${isSent
            ? "bg-chat-sent text-chat-sent-foreground rounded-br-md shadow-lg shadow-primary/20"
            : "glass-subtle text-chat-received-foreground rounded-bl-md"
          }`}
      >
        {/* Message Text */}
        <p>{message.text}</p>

        {/* Footer: Timestamp + Status */}
        <div className="flex items-center justify-end gap-1 mt-1">
          {/* Timestamp */}
          <p className={`text-[10px] ${isSent ? "text-chat-sent-foreground/70" : "text-chat-timestamp"}`}>
            {displayTime}
          </p>

          {/* Status Tick only for sent messages */}
          {isSent && <StatusTicks status={currentStatus} />}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;