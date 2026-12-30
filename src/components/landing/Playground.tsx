import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Database, Download, Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { databases, queries, type Query } from "../../constants/landing-data";

const steps = [
  "Understanding the question",
  "Analyzing schema",
  "Generating SQL",
  "Executing query",
];

export function Bars({ rows }: { rows: Query["rows"] }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <div className="flex h-40 items-end gap-2">
      {rows.map(([label, v], i) => (
        <div
          key={label}
          className="flex h-full min-w-0 flex-1 flex-col justify-end text-center text-xs"
        >
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: i * 0.08 }}
            style={{ height: `${(v / max) * 80}%` }}
            className="origin-bottom rounded-t-sm bg-primary"
            title={`${label}: ${v}`}
          />
          <span className="mt-1 truncate text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}

export function exportCsv({ head, rows }: Query) {
  const url = URL.createObjectURL(
    new Blob([[head, ...rows].map((r) => r.join(",")).join("\n")], {
      type: "text/csv",
    }),
  );
  Object.assign(document.createElement("a"), {
    href: url,
    download: "askrow-sample.csv",
  }).click();
  URL.revokeObjectURL(url);
}

export function Playground({ autoRun = false }: { autoRun?: boolean }) {
  const reduce = useReducedMotion();
  const [db, setDb] = useState("prod");
  const [query, setQuery] = useState(queries[0]);
  const [text, setText] = useState(queries[0].q);
  const [stage, setStage] = useState(autoRun ? (reduce ? 5 : 1) : 0);
  const [chars, setChars] = useState(reduce ? 9999 : 0);
  const [chart, setChart] = useState(true);
  const [unknown, setUnknown] = useState(false);

  useEffect(() => {
    if (stage === 0 || stage === 5) return;
    const typing = stage === 3 && chars < query.sql.length;
    const t = setTimeout(
      () => (typing ? setChars((c) => c + 4) : setStage((s) => s + 1)),
      typing ? 20 : 600,
    );
    return () => clearTimeout(t);
  }, [stage, chars, query]);

  const run = (value: string) => {
    setText(value);
    const found = queries.find((x) => x.q === value.trim());
    setUnknown(!found);
    if (!found) return setStage(0);
    setQuery(found);
    setChars(reduce ? 9999 : 0);
    setStage(reduce ? 5 : 1);
  };
  const reset = (id = db) => {
    setDb(id);
    setStage(0);
    setText("");
    setUnknown(false);
  };

  return (
    <div className="flex overflow-hidden rounded-xl border border-border bg-card text-left text-card-foreground shadow-2xl shadow-primary/10">
      <aside className="hidden w-52 shrink-0 space-y-1 border-r border-border bg-muted/40 p-3 text-xs md:block">
        <p className="pb-2 text-sm font-semibold">AskRow</p>
        <Button
          size="sm"
          variant="outline"
          className="w-full"
          onClick={() => reset()}
        >
          <Plus />
          New Chat
        </Button>
        <p className="pt-3 font-medium">Databases</p>
        {databases.map((d) => (
          <button
            key={d.id}
            onClick={() => reset(d.id)}
            aria-pressed={db === d.id}
            className={`flex w-full items-center gap-2 rounded-md p-1.5 text-left hover:bg-accent ${db === d.id ? "bg-accent" : ""}`}
          >
            <Database className="size-3.5" />
            <span className="flex-1">
              {d.name}
              <span className="block text-muted-foreground">{d.type}</span>
            </span>
            <span
              className="size-1.5 rounded-full bg-primary"
              title="Connected"
            />
          </button>
        ))}
        <p className="pt-3 font-medium">Conversations</p>
        {queries.slice(0, 3).map((x) => (
          <button
            key={x.q}
            onClick={() => run(x.q)}
            className="block w-full truncate py-1 text-left text-muted-foreground hover:text-foreground"
          >
            {x.q}
          </button>
        ))}
        <p className="border-t border-border pt-3 leading-6 text-muted-foreground">
          Saved Queries
          <br />
          Query History
          <br />
          Settings
        </p>
      </aside>
      <div className="min-w-0 flex-1 space-y-3 p-3 md:p-5">
        <Select value={db} onValueChange={reset}>
          <SelectTrigger
            className="w-full sm:w-72"
            aria-label="Database for this chat"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {databases.map((d) => (
              <SelectItem key={d.id} value={d.id}>
                {d.name} ({d.type})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex gap-2">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && run(text)}
            placeholder="Ask about your data"
            aria-label="Question"
          />
          <Button onClick={() => run(text)}>Ask</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {queries.map((x) => (
            <Button
              key={x.q}
              variant="secondary"
              size="sm"
              className="h-auto whitespace-normal py-1 text-left text-xs"
              onClick={() => run(x.q)}
            >
              {x.q}
            </Button>
          ))}
        </div>
        <div
          aria-live="polite"
          className="min-h-6 text-sm text-muted-foreground"
        >
          {unknown ? (
            "This demo answers only the sample questions."
          ) : stage === 5 ? (
            <span className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              {query.answer}
            </span>
          ) : (
            stage > 0 && (
              <span className="flex items-center gap-2">
                <Loader2 className="size-4 motion-safe:animate-spin" />
                {steps[stage - 1]}
              </span>
            )
          )}
        </div>
        {stage >= 3 && (
          <pre
            tabIndex={0}
            className="overflow-x-auto rounded-lg border border-border bg-muted/50 p-3 font-mono text-xs leading-5"
          >
            <code>{query.sql.slice(0, chars)}</code>
          </pre>
        )}
        {stage === 5 && (
          <div className="rounded-lg border border-border p-3">
            <div className="mb-3 flex justify-between">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setChart(!chart)}
              >
                {chart ? "View table" : "View chart"}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => exportCsv(query)}
              >
                <Download />
                Export CSV
              </Button>
            </div>
            {chart ? (
              <Bars key={query.q} rows={query.rows} />
            ) : (
              <table className="w-full text-sm tabular-nums">
                <thead>
                  <tr className="text-muted-foreground">
                    <th className="text-left font-medium">{query.head[0]}</th>
                    <th className="text-right font-medium">{query.head[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {query.rows.map(([l, v], i) => (
                    <motion.tr
                      key={l}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.08 }}
                      className="border-t border-border"
                    >
                      <td className="py-1.5">{l}</td>
                      <td className="text-right">
                        {v.toLocaleString("en-US")}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
        <p className="text-xs text-muted-foreground">
          Demo with sample data. No database is connected.
        </p>
      </div>
    </div>
  );
}
