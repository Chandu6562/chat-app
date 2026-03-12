import { useState, useRef } from "react";
import { Send, Smile, Paperclip } from "lucide-react";
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";

const MessageInput = ({ onSend }) => {
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const pickerRef = useRef(null);

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
    setShowEmoji(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEmojiSelect = (emoji) => {
    setText((prev) => prev + emoji.native);
  };

  return (
    <div className="relative flex items-center gap-2 px-4 py-3 glass border-t border-border/30">
      {showEmoji && (
        <div className="absolute bottom-16 left-4 z-50" ref={pickerRef}>
          <Picker
            data={data}
            onEmojiSelect={handleEmojiSelect}
            theme="auto"
            previewPosition="none"
            skinTonePosition="none"
          />
        </div>
      )}
      <button
        onClick={() => setShowEmoji((v) => !v)}
        className={`p-2 rounded-lg hover:bg-chat-hover transition-colors ${showEmoji ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
      >
        <Smile className="w-5 h-5" />
      </button>
      <button className="p-2 rounded-lg hover:bg-chat-hover transition-colors text-muted-foreground hover:text-foreground">
        <Paperclip className="w-5 h-5" />
      </button>
      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 px-4 py-2.5 rounded-xl glass-subtle text-foreground placeholder:text-muted-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all"
      />
      <button
        onClick={handleSend}
        disabled={!text.trim()}
        className="p-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        <Send className="w-5 h-5" />
      </button>
    </div>
  );
};

export default MessageInput;
