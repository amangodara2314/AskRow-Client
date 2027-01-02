import { useRef, useState } from "react";
import { Check, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { queries, type Query } from "@/constants/landing-data";
import { Bars, exportCsv } from "@/components/landing/Playground";
import { useDashboardContext } from "@/hooks/dashboard/useDashboardContext";
import { ChatComposer } from "@/components/dashboard/ChatComposer";

// Generic starters that make sense for any schema
const starters = [
  [
    "Explore schema",
    "What tables are in this database and how are they related?",
  ],
  ["Count records", "How many records does each table have?"],
  ["Recent activity", "Show the most recently added records."],
];

function Answer({ query }: { query: Query }) {
  return (
    <div className="space-y-3">
      <p>{query.answer}</p>
      <div className="overflow-hidden rounded-lg border border-border">
        <p className="flex flex-wrap justify-between gap-2 border-b border-border bg-muted/50 px-3 py-2 text-xs">
          <span className="font-medium">Generated SQL</span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Check className="size-3 text-primary" />
            {query.rows.length} rows in 84 ms
          </span>
        </p>
        <pre
          tabIndex={0}
          className="overflow-x-auto p-3 font-mono text-xs leading-5"
        >
          {query.sql}
        </pre>
      </div>
      <Tabs
        defaultValue="table"
        className="rounded-lg border border-border p-3"
      >
        <div className="flex justify-between gap-2">
          <TabsList>
            <TabsTrigger value="table">Table</TabsTrigger>
            <TabsTrigger value="chart">Chart</TabsTrigger>
          </TabsList>
          <Button variant="ghost" size="sm" onClick={() => exportCsv(query)}>
            <Download />
            Export CSV
          </Button>
        </div>
        <TabsContent value="table">
          <table className="w-full text-sm tabular-nums">
            <thead className="text-muted-foreground">
              <tr>
                <th className="py-2 text-left font-medium">{query.head[0]}</th>
                <th className="text-right font-medium">{query.head[1]}</th>
              </tr>
            </thead>
            <tbody>
              {query.rows.map(([l, v]) => (
                <tr key={l} className="border-t border-border">
                  <td className="py-2">{l}</td>
                  <td className="text-right">{v.toLocaleString("en-US")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TabsContent>
        <TabsContent value="chart" className="pt-3">
          <Bars rows={query.rows} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function Chat() {
  const { dbs, chat, setDb, send } = useDashboardContext();
  const [text, setText] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const empty = !chat.messages.length;
  const connected = dbs.some((d) => d.id === chat.db);
  const busy = chat.messages.some((m) => m.pending);
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const submit = () => {
    if (!text.trim() || busy || !connected) return;
    send(text.trim());
    setText("");
  };
  const composer = (
    <ChatComposer
      dbs={dbs}
      dbId={chat.db}
      locked={!empty}
      busy={busy}
      value={text}
      inputRef={input}
      onDbChange={setDb}
      onChange={setText}
      onSend={submit}
    />
  );

  return (
    <div className="flex h-full flex-col">
      <header className="border-b border-border px-4 py-3">
        <h1 className="truncate text-sm font-medium">
          {chat.messages[0]?.q ?? "New chat"}
        </h1>
      </header>
      {empty ? (
        <div className="flex min-h-0 flex-1 overflow-y-auto px-4 py-8">
          <div className="m-auto w-full max-w-2xl text-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500">
            <h2 className="text-balance text-3xl font-semibold tracking-tight">
              {greeting}, John
              <br />
              What can I <span className="text-primary">find for you?</span>
            </h2>
            <div className="mt-8">{composer}</div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {starters.map(([label, prompt]) => (
                <Button
                  key={label}
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  disabled={!connected}
                  onClick={() => {
                    setText(prompt);
                    input.current?.focus();
                  }}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
            <div className="mx-auto max-w-3xl space-y-6" aria-live="polite">
              {chat.messages.map((m, i) => {
                const query = queries.find((x) => x.q === m.q);
                return (
                  <div key={`${chat.id}-${i}`} className="space-y-4">
                    <p className="ml-auto w-fit max-w-md rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground">
                      {m.q}
                    </p>
                    {m.pending ? (
                      <p className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="size-4 motion-safe:animate-spin" />
                        Generating and running SQL…
                      </p>
                    ) : query ? (
                      <Answer query={query} />
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        Design preview: open a sample conversation to see the
                        answer layout.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mx-auto w-full max-w-3xl p-4">{composer}</div>
        </>
      )}
    </div>
  );
}
