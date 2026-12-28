import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { databases, queries } from "../../constants/landing-data";
import { Bars } from "./Playground";
import { Section } from "./shared";

const row =
  "flex flex-wrap items-center justify-between gap-2 border-b border-border py-3 last:border-0";
const code = "overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs";

function Conversations() {
  const [i, setI] = useState(0);
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
      <div>
        {queries.map((x, n) => (
          <button
            key={x.q}
            aria-pressed={n === i}
            onClick={() => setI(n)}
            className={`block w-full rounded-md p-2 text-left text-sm ${n === i ? "bg-accent" : "text-muted-foreground"}`}
          >
            {x.q}
          </button>
        ))}
      </div>
      <div className="min-w-0 space-y-3">
        <p className="text-xs text-muted-foreground">
          Database: Production (PostgreSQL)
        </p>
        <p className="font-medium">{queries[i].q}</p>
        <p>{queries[i].answer}</p>
        <pre className={code}>{queries[i].sql}</pre>
      </div>
    </div>
  );
}

const history = queries.map((x, i) => ({
  ...x,
  db: databases[i % 3].name,
  at: ["10:42", "10:15", "09:58", "09:30"][i],
  ms: [84, 132, 61, 97][i],
}));

function Visuals() {
  const { rows } = queries[1];
  return (
    <div className="grid gap-8 md:grid-cols-3">
      <Bars rows={rows} />
      <svg
        viewBox="0 0 100 60"
        role="img"
        aria-label="Line chart of monthly revenue"
        className="h-40 w-full"
      >
        <motion.polyline
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          points={rows
            .map((r, i) => `${5 + i * 18},${60 - r[1] / 1400}`)
            .join(" ")}
          className="fill-none stroke-primary"
          strokeWidth="1.5"
        />
      </svg>
      <svg
        viewBox="0 0 42 42"
        role="img"
        aria-label="Pie chart: PostgreSQL 70 percent, MySQL 30 percent of sample queries"
        className="mx-auto h-40 -rotate-90"
      >
        <circle
          cx="21"
          cy="21"
          r="10"
          pathLength="100"
          strokeWidth="20"
          className="fill-none stroke-primary/30"
        />
        <circle
          cx="21"
          cy="21"
          r="10"
          pathLength="100"
          strokeWidth="20"
          strokeDasharray="70 30"
          className="fill-none stroke-primary"
        />
      </svg>
    </div>
  );
}

const tabs: [string, ReactNode][] = [
  [
    "Databases",
    <div>
      {databases.map((d) => (
        <div key={d.id} className={row}>
          <span className="font-medium">{d.name}</span>
          <span className="text-sm text-muted-foreground">{d.type}</span>
          <span className="text-sm text-primary">Connected</span>
          <span className="text-sm text-muted-foreground">
            Last connected {d.last}
          </span>
        </div>
      ))}
      <Button asChild size="sm" className="mt-3">
        <a href="/signup">Add Database</a>
      </Button>
    </div>,
  ],
  ["Conversations", <Conversations />],
  [
    "Query History",
    <div>
      {history.map((h) => (
        <details key={h.q} className="border-b border-border py-3">
          <summary className="cursor-pointer text-sm">
            {h.q}
            <span className="block text-muted-foreground">
              {h.db}, today {h.at}, succeeded in {h.ms} ms
            </span>
          </summary>
          <pre className={`${code} mt-2`}>{h.sql}</pre>
        </details>
      ))}
    </div>,
  ],
  [
    "Saved Queries",
    <div className="grid gap-4 md:grid-cols-2">
      {[
        "Top products",
        "Monthly revenue",
        "Repeat customers",
        "Regional sales",
      ].map((name, i) => (
        <details
          key={name}
          className="min-w-0 rounded-lg border border-border p-4"
        >
          <summary className="cursor-pointer font-medium">
            {name}
            <span className="block text-xs text-muted-foreground">
              {databases[i % 3].name}
            </span>
          </summary>
          <pre className={`${code} mt-2`}>{queries[i].sql}</pre>
        </details>
      ))}
    </div>,
  ],
  ["Visualization", <Visuals />],
];

export function ProductShowcase() {
  return (
    <Section
      id="product"
      title="One workspace. Every database. Endless questions."
      intro="Manage data sources, revisit conversations and queries, and turn records into charts."
    >
      <Tabs defaultValue="Databases">
        <TabsList className="h-auto flex-wrap">
          {tabs.map(([name]) => (
            <TabsTrigger key={name} value={name}>
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map(([name, panel]) => (
          <TabsContent key={name} value={name}>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="min-h-80 rounded-xl border border-border bg-card p-4 md:p-6"
            >
              {panel}
            </motion.div>
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  );
}
