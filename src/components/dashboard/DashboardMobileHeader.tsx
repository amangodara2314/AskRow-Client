import type { ReactNode } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/landing/shared";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sidebar: ReactNode;
};

export function DashboardMobileHeader({
  open,
  onOpenChange,
  sidebar,
}: Props) {
  return (
    <header className="flex items-center gap-2 border-b border-border p-2 md:hidden">
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="left"
          className="w-72 p-0"
          aria-describedby={undefined}
        >
          <SheetTitle className="sr-only">Menu</SheetTitle>
          {sidebar}
        </SheetContent>
      </Sheet>
      <Logo href="/dashboard" />
    </header>
  );
}
