import { useState } from "react";
import {
  Database,
  History,
  Menu,
  MessageSquare,
  Plus,
  Settings,
} from "lucide-react";
import { NavLink, Outlet, useNavigate, useOutletContext } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { databases } from "@/constants/landing-data";
import { Logo } from "@/components/landing/shared";
import { ThemeToggle } from "@/components/landing/ThemeToggle";

export type Db = {
  id: string;
  name: string;
  type: string;
  host: string;
  last: string;
};
export type Chat = {
  id: number;
  db: string;
  messages: { q: string; pending?: boolean }[];
};
type Ctx = {
  dbs: Db[];
  setDbs: (next: Db[]) => void;
  chat: Chat;
  setDb: (id: string) => void;
  send: (q: string) => void;
};
export const useDashboard = () => useOutletContext<Ctx>();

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
const nav = [
  ["/dashboard/", "Chat", MessageSquare],
  ["/dashboard/databases", "Databases", Database],
  ["/dashboard/history", "Query History", History],
  ["/dashboard/settings", "Settings", Settings],
] as const;
const item = (active: boolean) =>
  `flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm ${active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"}`;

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
  const [open, setOpen] = useState(false);
  const chat = chats.find((c) => c.id === activeId) ?? chats[0];
  const update = (id: number, fn: (c: Chat) => Chat) =>
    setChats((all) => all.map((c) => (c.id === id ? fn(c) : c)));

  const openChat = (id: number) => {
    setActiveId(id);
    setOpen(false);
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

  const sidebar = (
    <div className="flex h-full flex-col gap-4 p-3">
      <Logo href="/dashboard" />
      <Button variant="outline" onClick={newChat}>
        <Plus />
        New chat
      </Button>
      <nav aria-label="Dashboard" className="space-y-1">
        {nav.map(([to, label, Icon]) => (
          <NavLink
            key={to}
            to={to}
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) => item(isActive)}
          >
            <Icon className="size-4" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="min-h-0 flex-1 space-y-1 overflow-y-auto border-t border-border pt-3">
        <p className="px-2 text-xs font-medium">Conversations</p>
        {chats.map((c) => (
          <button
            key={c.id}
            onClick={() => openChat(c.id)}
            className={item(c.id === chat.id)}
          >
            <span className="truncate">{c.messages[0]?.q ?? "New chat"}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-border pt-2 text-sm">
        <span>John Doe</span>
        <ThemeToggle />
      </div>
    </div>
  );
  const context: Ctx = {
    dbs,
    setDbs,
    chat,
    send,
    setDb: (db) => update(chat.id, (c) => ({ ...c, db })),
  };

  return (
    <div className="flex h-dvh bg-background text-foreground">
      <aside className="hidden w-64 shrink-0 border-r border-border bg-muted/40 md:block">
        {sidebar}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-2 border-b border-border p-2 md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-72 p-0"
              aria-describedby={undefined}
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              {sidebar}
            </SheetContent>
          </Sheet>
          <Logo href="/dashboard" />
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto">
          <Outlet context={context} />
        </main>
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{text}</p>
      </div>
      {action}
    </div>
  );
}
