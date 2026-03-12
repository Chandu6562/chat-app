import ChatItem from "./ChatItem";

const ChatList = ({ conversations, activeConversation, onSelectConversation }) => {
  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin px-2 py-1 space-y-1">
      {conversations.map((conv) => (
        <ChatItem
          key={conv.id}
          conversation={conv}
          isActive={activeConversation === conv.id}
          onClick={() => onSelectConversation(conv.id)}
        />
      ))}
    </div>
  );
};

export default ChatList;
