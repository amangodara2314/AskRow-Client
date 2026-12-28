import { Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Playground } from "./Playground";
import { CTA } from "./shared";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-8 pt-8 md:pt-16">
      <p className="text-xs xl:hidden block font-medium tracking-widest text-primary">
        AI-POWERED DATABASE INTELLIGENCE
      </p>
      <div className="mt-5 grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col justify-between">
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Stop writing SQL. Start asking questions.
          </h1>
          <p className="text-xs hidden xl:block font-medium tracking-widest text-primary">
            AI-POWERED DATABASE INTELLIGENCE
          </p>
        </div>
        <div>
          <p className="text-muted-foreground md:text-lg">
            Connect your databases, ask questions in plain English, and let AI
            turn them into SQL queries and clear answers.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <CTA />
            <Button asChild size="lg" variant="outline">
              <a href="#product">Explore the Product</a>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Connect PostgreSQL and MySQL databases.
          </p>
        </div>
      </div>

      <div className="mt-14 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-700">
        <Playground autoRun />
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section className="border-t border-border bg-muted/30 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          Built for people who work with data.
        </p>
        <ul className="flex gap-8">
          {["PostgreSQL", "MySQL"].map((db) => (
            <li key={db} className="flex items-center gap-2 font-semibold">
              <Database className="size-4" />
              {db}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
