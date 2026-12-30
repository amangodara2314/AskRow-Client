import { useState, type FormEvent } from "react";
import { ArrowUp, Check, Download, Loader2 } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { queries, type Query } from "@/constants/landing-data";
import { Bars, exportCsv } from "@/components/landing/Playground";
import { useDashboard } from "@/layouts/DashboardLayout";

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
  const { dbs, chat, setDb, send } = useDashboard();
  const [text, setText] = useState("");
  const connected = dbs.some((d) => d.id === chat.db);
  const busy = chat.messages.some((m) => m.pending);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim() || busy || !connected) return;
    send(text.trim());
    setText("");
  };
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-2">
        <Select
          value={connected ? chat.db : ""}
          onValueChange={setDb}
          disabled={chat.messages.length > 0}
        >
          <SelectTrigger className="w-full sm:w-72" aria-label="Database">
            <SelectValue placeholder="Select a database" />
          </SelectTrigger>
          <SelectContent>
            {dbs.map((d) => (
              <SelectItem key={d.id} value={d.id}>
                {d.name} ({d.type})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {!connected && (
          <Link to="/dashboard/databases" className="text-sm underline">
            {chat.messages.length
              ? "This database was removed"
              : "Choose or add a database"}
          </Link>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto max-w-3xl space-y-6" aria-live="polite">
          {!chat.messages.length && (
            <div className="pt-10 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">
                What do you want to know?
              </h1>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {queries.map((x) => (
                  <Button
                    key={x.q}
                    variant="outline"
                    disabled={!connected}
                    className="h-auto whitespace-normal py-3 text-left"
                    onClick={() => send(x.q)}
                  >
                    {x.q}
                  </Button>
                ))}
              </div>
            </div>
          )}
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
                    Design preview: only the sample questions have answers.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <form
        onSubmit={submit}
        className="mx-auto flex w-full max-w-3xl gap-2 p-4"
      >
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask a question about your data"
          aria-label="Question"
          disabled={!connected}
        />
        <Button
          type="submit"
          size="icon"
          aria-label="Send"
          disabled={!text.trim() || busy || !connected}
        >
          <ArrowUp />
        </Button>
      </form>
    </div>
  );
}
