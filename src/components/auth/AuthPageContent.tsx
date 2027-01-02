import type { ReactNode } from "react";
import { motion } from "motion/react";

type Props = {
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
};

export function AuthPageContent({ title, subtitle, children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="m-auto w-full max-w-sm py-10"
    >
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mb-8 mt-2 text-sm text-muted-foreground">{subtitle}</p>
      {children}
    </motion.div>
  );
}
