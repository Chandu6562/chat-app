const TypingIndicator = ({ username }) => {
  return (
    <div className="flex items-center gap-1.5 px-4 py-1.5 text-xs text-muted-foreground">
      <span className="italic">{username} is typing</span>
      <span className="flex gap-0.5">
        <span className="w-1 h-1 rounded-full bg-muted-foreground animate-bounce [animation-delay:0ms]" />
        <span className="w-1 h-1 rounded-full bg-muted-foreground animate-bounce [animation-delay:150ms]" />
        <span className="w-1 h-1 rounded-full bg-muted-foreground animate-bounce [animation-delay:300ms]" />
      </span>
    </div>
  );
};

export default TypingIndicator;
