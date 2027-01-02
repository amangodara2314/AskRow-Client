import { useState } from "react";
import { Outlet, useNavigate } from "react-router";
import { databases } from "@/constants/landing-data";
import { DashboardMobileHeader } from "@/components/dashboard/DashboardMobileHeader";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import type {
  Chat,
  DashboardOutletContext,
  Db,
} from "@/types/dashboard.types";

const initialChats: Chat[] = [
  {
    id: 1,
    db: "prod",
    messages: [{ q: "What were our top 5 best-selling products last month?" }],
  },
  {
    id: 2,
    db: "analytics",
    messages: [{ q: "Show monthly revenue for the last six months." }],
  },
  {
    id: 3,
    db: "store",
    messages: [{ q: "Compare sales across different regions." }],
  },
];
export function DashboardLayout() {
  const navigate = useNavigate();
  const [dbs, setDbs] = useState<Db[]>(() =>
    databases.map((d) => ({
      ...d,
      host: `${d.id}.example.com:${d.type === "MySQL" ? 3306 : 5432}`,
    })),
  );
  const [chats, setChats] = useState(initialChats);
  const [activeId, setActiveId] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const chat = chats.find((c) => c.id === activeId) ?? chats[0];
  const update = (id: number, fn: (c: Chat) => Chat) =>
    setChats((all) => all.map((c) => (c.id === id ? fn(c) : c)));

  const openChat = (id: number) => {
    setActiveId(id);
    setMobileMenuOpen(false);
    navigate("/dashboard");
  };
  const newChat = () => {
    const empty = chats.find((c) => !c.messages.length);
    if (empty) return openChat(empty.id);
    const id = Date.now();
    setChats([{ id, db: dbs[0]?.id ?? "", messages: [] }, ...chats]);
    openChat(id);
  };
  const send = (q: string) => {
    const id = chat.id;
    const index = chat.messages.length;
    update(id, (c) => ({
      ...c,
      messages: [...c.messages, { q, pending: true }],
    }));
    setTimeout(
      () =>
        update(id, (c) => ({
          ...c,
          messages: c.messages.map((m, i) => (i === index ? { q } : m)),
        })),
      1200,
    );
  };

  const context: DashboardOutletContext = {
    dbs,
    setDbs,
    chat,
    send,
    setDb: (db) => update(chat.id, (c) => ({ ...c, db })),
  };
  const sidebar = (
    <DashboardSidebar
      chats={chats}
      activeChatId={chat.id}
      onNewChat={newChat}
      onSelectChat={openChat}
      onNavigate={() => setMobileMenuOpen(false)}
    />
  );

  return (
    <div className="flex h-dvh bg-background text-foreground">
      <aside className="hidden w-64 shrink-0 border-r border-border bg-muted/40 md:block">
        {sidebar}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardMobileHeader
          open={mobileMenuOpen}
          onOpenChange={setMobileMenuOpen}
          sidebar={sidebar}
        />
        <main className="min-h-0 flex-1 overflow-y-auto">
          <Outlet context={context} />
        </main>
      </div>
    </div>
  );
}
