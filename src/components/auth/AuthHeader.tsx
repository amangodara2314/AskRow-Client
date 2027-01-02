import { ThemeToggle } from "@/components/landing/ThemeToggle";
import { Logo } from "@/components/landing/shared";

export function AuthHeader() {
  return (
    <div className="flex items-center justify-between lg:justify-end">
      <div className="lg:hidden">
        <Logo href="/" />
      </div>
      <ThemeToggle />
    </div>
  );
}
