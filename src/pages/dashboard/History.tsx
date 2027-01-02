import { queries } from "@/constants/landing-data";
import { PageHeader } from "@/components/dashboard/PageHeader";

const runs = [
  {
    ...queries[0],
    db: "Production",
    at: "Today, 10:42",
    result: "Succeeded · 5 rows · 84 ms",
    failed: false,
  },
  {
    ...queries[1],
    db: "Analytics",
    at: "Today, 10:15",
    result: "Succeeded · 6 rows · 132 ms",
    failed: false,
  },
  {
    ...queries[3],
    db: "Store",
    at: "Yesterday, 16:08",
    result: 'Failed · column "region" does not exist',
    failed: true,
  },
];

export default function History() {
  return (
    <div className="mx-auto max-w-4xl p-4 md:p-8">
      <PageHeader title="Query History" text="Open a query to see its SQL." />
      <div className="divide-y divide-border rounded-lg border border-border">
        {runs.map((r) => (
          <details key={r.at} className="p-4">
            <summary className="cursor-pointer text-sm">
              <span className="font-medium">{r.q}</span>
              <span className="mt-1 block text-muted-foreground">
                {r.db} · {r.at}
              </span>
              <span
                className={`block ${r.failed ? "text-destructive" : "text-muted-foreground"}`}
              >
                {r.result}
              </span>
            </summary>
            <pre className="mt-3 overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
              {r.sql}
            </pre>
          </details>
        ))}
      </div>
    </div>
  );
}
