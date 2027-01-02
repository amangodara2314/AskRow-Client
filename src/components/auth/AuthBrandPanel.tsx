import { motion, useReducedMotion } from "motion/react";
import { Logo } from "@/components/landing/shared";

export function AuthBrandPanel() {
  const reduce = useReducedMotion();
  return (
    <aside className="hidden flex-col justify-between border-r border-border bg-muted/40 p-12 lg:flex">
      <Logo />
      <div className="max-w-md">
        <h2 className="text-balance text-4xl font-semibold tracking-tight">
          Your data. Your questions. Instant answers.
        </h2>
        <p className="mt-4 text-muted-foreground">
          Explore your databases through natural language. Ask questions,
          generate SQL, and turn raw data into meaningful insights.
        </p>
        <div aria-hidden="true" className="mt-10">
          <div className="grid grid-cols-3 gap-3 text-center font-mono text-xs">
            {["PostgreSQL", "Analytics", "MySQL"].map((database) => (
              <span
                key={database}
                className="rounded-md border border-border bg-card py-2"
              >
                {database}
              </span>
            ))}
          </div>
          <svg viewBox="0 0 300 60" className="w-full fill-none stroke-primary">
            {[
              "M50 0C50 35 150 25 150 60",
              "M150 0V60",
              "M250 0C250 35 150 25 150 60",
            ].map((path, index) => (
              <motion.path
                key={path}
                d={path}
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: index * 0.2 }}
              />
            ))}
          </svg>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="rounded-lg border border-border bg-card p-4 font-mono text-xs leading-6"
          >
            <p className="text-muted-foreground">“Orders per region?”</p>
            <p>
              <span className="text-primary">SELECT</span> region, COUNT(*){" "}
              <span className="text-primary">FROM</span> orders{" "}
              <span className="text-primary">GROUP BY</span> region;
            </p>
          </motion.div>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Works with PostgreSQL and MySQL.
      </p>
    </aside>
  );
}
