import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

export const links = [
  ["Product", "#product"],
  ["How It Works", "#how"],
  ["Features", "#features"],
  ["Use Cases", "#use-cases"],
  ["FAQ", "#faq"],
] as const;

export function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2 font-semibold tracking-tight text-foreground"
    >
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <rect
          x="2"
          y="3"
          width="20"
          height="4"
          rx="1"
          className="fill-muted-foreground/40"
        />
        <path d="M2 10h14l5 2-5 2H2z" className="fill-primary" />
        <rect
          x="2"
          y="17"
          width="20"
          height="4"
          rx="1"
          className="fill-muted-foreground/40"
        />
      </svg>
      AskRow
    </Link>
  );
}

export function CTA({
  label = "Get Started",
  size = "lg",
}: {
  label?: string;
  size?: "sm" | "lg";
}) {
  return (
    <Button asChild size={size}>
      <Link to="/signup">{label}</Link>
    </Button>
  );
}

export function Section({
  id,
  title,
  intro,
  children,
}: {
  id?: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-16 border-t border-border py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-xl text-muted-foreground">{intro}</p>
        )}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 md:mt-14"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
