import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { AuthPageContent } from "@/components/auth/AuthPageContent";

type Props = {
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
};

export function AuthLayout({ title, subtitle, children }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grid min-h-dvh bg-background text-foreground lg:grid-cols-2">
        <AuthBrandPanel />
        <main className="flex min-w-0 flex-col p-5">
          <AuthHeader />
          <AuthPageContent title={title} subtitle={subtitle}>
            {children}
          </AuthPageContent>
        </main>
      </div>
    </MotionConfig>
  );
}
