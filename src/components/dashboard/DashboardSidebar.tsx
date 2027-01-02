import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/landing/shared";
import { ThemeToggle } from "@/components/landing/ThemeToggle";
import type { Chat } from "@/types/dashboard.types";
import { ConversationList } from "./ConversationList";
import { DashboardNavigation } from "./DashboardNavigation";

type Props = {
  chats: Chat[];
  activeChatId: number;
  onNewChat: () => void;
  onSelectChat: (id: number) => void;
  onNavigate: () => void;
};

export function DashboardSidebar({
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
  onNavigate,
}: Props) {
  return (
    <div className="flex h-full flex-col gap-4 p-3">
      <Logo href="/dashboard" />
      <Button variant="outline" onClick={onNewChat}>
        <Plus />
        New chat
      </Button>
      <DashboardNavigation onNavigate={onNavigate} />
      <ConversationList
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={onSelectChat}
      />
      <div className="flex items-center justify-between border-t border-border pt-2 text-sm">
        <span>John Doe</span>
        <ThemeToggle />
      </div>
    </div>
  );
}
