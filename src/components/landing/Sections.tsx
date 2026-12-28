import { ArrowDown, Check, Database, MessageSquare, Plug, Table2, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Section } from "./shared";

const before = ["You need SQL expertise.", "Repeat questions mean repeat manual work.", "Unfamiliar schemas take time to understand.", "Access often depends on a technical team."];
const after = ["Ask in plain English.", "Follow up in the same conversation.", "AskRow reads your schema for context.", "Explore data yourself and review the SQL."];

export function ProblemSolution() {
  return (
    <Section title="Stop translating every question into SQL.">
      <div className="grid overflow-hidden rounded-xl border border-border md:grid-cols-2">
        {[{ name: "The usual way", items: before, Icon: X }, { name: "With AskRow", items: after, Icon: Check }].map(({ name, items, Icon }, n) => (
          <div key={name} className={`p-6 md:p-10 ${n ? "bg-card" : "bg-muted/40 text-muted-foreground"}`}>
            <h3 className="font-semibold text-foreground">{name}</h3>
            <ul className="mt-6 space-y-4">
              {items.map((t) => <li key={t} className="flex gap-3"><Icon className={`mt-1 size-4 shrink-0 ${n ? "text-primary" : ""}`} />{t}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

const steps = [
  { Icon: Plug, title: "Connect your database", text: "Connect your PostgreSQL or MySQL database." },
  { Icon: Database, title: "Choose your database", text: "Start a conversation and pick which connection to query." },
  { Icon: MessageSquare, title: "Ask in plain English", text: "Ask naturally, without writing SQL by hand." },
  { Icon: Table2, title: "Get your answer", text: "AskRow generates SQL, runs the query, and explains the results." },
];

export function HowItWorks() {
  return (
    <Section id="how" title="From question to insight in seconds.">
      <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
        {steps.map(({ Icon, title, text }, i) => (
          <li key={title} className="relative border-l border-border pl-6 md:border-l-0 md:border-t md:pl-0 md:pt-8">
            <span className="absolute -left-4 top-0 flex size-8 items-center justify-center rounded-md border border-border bg-background text-sm font-medium md:-top-4 md:left-0">{i + 1}</span>
            <Icon className="size-5 text-primary" />
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const chip = "rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs";
const features = [
  { title: "Natural language to SQL", text: "Turn everyday questions into SQL queries.", span: "md:col-span-4",
    visual: <div className="space-y-2"><p className={chip}>“How many orders shipped today?”</p><ArrowDown className="size-4 text-muted-foreground" /><p className={`${chip} text-primary`}>SELECT COUNT(*) FROM orders WHERE shipped_at::date = CURRENT_DATE;</p></div> },
  { title: "Schema awareness", text: "The AI works from your tables and relationships.", span: "md:col-span-2",
    visual: <ul className="border-l border-primary pl-3 font-mono text-xs leading-6"><li>orders.id</li><li>└ order_items.order_id</li><li>orders.customer_id</li><li>└ customers.id</li></ul> },
  { title: "PostgreSQL and MySQL", text: "Work with either supported database.", span: "md:col-span-2",
    visual: <div className="flex flex-wrap gap-2"><span className={chip}>PostgreSQL</span><span className={chip}>MySQL</span></div> },
  { title: "Context-aware generation", text: "Your question and schema shape each query.", span: "md:col-span-4",
    visual: <div className="flex flex-wrap items-center gap-2"><span className={chip}>Question</span>+<span className={chip}>Schema</span>=<span className={`${chip} border-primary`}>SQL</span></div> },
  { title: "Query validation", text: "Generated queries are validated before execution.", span: "md:col-span-3",
    visual: <ol className="flex flex-wrap gap-2 text-sm">{["Generate", "Validate", "Execute"].map((s) => <li key={s} className={`${chip} flex gap-2`}><Check className="size-3.5 text-primary" />{s}</li>)}</ol> },
  { title: "Conversational exploration", text: "Keep asking as new questions come up.", span: "md:col-span-3",
    visual: <div className="space-y-2 text-sm"><p className="ml-auto w-fit rounded-lg bg-primary px-3 py-1.5 text-primary-foreground">Revenue last month?</p><p className="w-fit rounded-lg bg-muted px-3 py-1.5">Now split it by country.</p></div> },
];

export function Features() {
  return (
    <Section id="features" title="Everything you need to talk to your data.">
      <div className="grid gap-4 md:grid-cols-6">
        {features.map((f) => (
          <Card key={f.title} className={`justify-between gap-8 p-6 shadow-none transition-colors hover:border-primary/50 ${f.span} flex flex-col`}>
            <div aria-hidden="true">{f.visual}</div>
            <div><h3 className="font-semibold">{f.title}</h3><p className="mt-1 text-sm text-muted-foreground">{f.text}</p></div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

const safety = [
  ["Database-aware handling", "Queries are generated with your database structure as context."],
  ["Validation before execution", "Generated SQL is checked before it runs."],
  ["A visible workflow", "You can see the SQL behind each answer."],
];

export function SecuritySection() {
  return (
    <Section title="Your database deserves a thoughtful approach to security." intro="AskRow is designed with database safety and responsible query execution in mind.">
      <ol className="mb-10 flex flex-wrap gap-2">{["Question", "Schema context", "SQL generation", "Validation", "Execution", "Results"].map((s, i) => <li key={s} className="rounded-md border border-border bg-card px-3 py-2 text-sm">{i + 1}. {s}</li>)}</ol>
      <dl className="divide-y divide-border border-y border-border">
        {safety.map(([t, d]) => <div key={t} className="grid gap-2 py-5 md:grid-cols-2"><dt className="font-medium">{t}</dt><dd className="text-muted-foreground">{d}</dd></div>)}
      </dl>
    </Section>
  );
}

const useCases = [["Developers", "Explore schemas and generate SQL without switching tools."], ["Data analysts", "Review results, chart them and export CSV."], ["Startup founders", "Answer business questions without writing each query."], ["Product managers", "Explore product and user data on your own."]];

export function UseCases() {
  return (
    <Section id="use-cases" title="Built for everyone who works with data.">
      <div className="grid gap-x-12 md:grid-cols-2">{useCases.map(([t, d]) => <div key={t} className="border-t border-border py-6"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p></div>)}</div>
    </Section>
  );
}
