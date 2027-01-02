import type { Chat } from "@/types/dashboard.types";
import { dashboardItemClassName } from "@/utils/dashboard-classes";

type Props = {
  chats: Chat[];
  activeChatId: number;
  onSelectChat: (id: number) => void;
};

export function ConversationList({
  chats,
  activeChatId,
  onSelectChat,
}: Props) {
  return (
    <div className="min-h-0 flex-1 space-y-1 overflow-y-auto border-t border-border pt-3">
      <p className="px-2 text-xs font-medium">Conversations</p>
      {chats.map((chat) => (
        <button
          key={chat.id}
          onClick={() => onSelectChat(chat.id)}
          className={dashboardItemClassName(chat.id === activeChatId)}
        >
          <span className="truncate">
            {chat.messages[0]?.q ?? "New chat"}
          </span>
        </button>
      ))}
    </div>
  );
}
