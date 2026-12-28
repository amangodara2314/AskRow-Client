import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "./ThemeToggle";
import { CTA, Logo, links } from "./shared";
import { Link } from "react-router";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
      >
        <Logo />
        <div className="hidden gap-8 md:flex">
          {links.map(([label, href]) => (
            <Link
              key={href}
              to={href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="ghost" size="sm">
            <a href="/login">Log In</a>
          </Button>
          <CTA size="sm" />
          <ThemeToggle />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent className="p-6" aria-describedby={undefined}>
            <SheetTitle>Menu</SheetTitle>
            <ThemeToggle />
            <div className="flex flex-col gap-1">
              {links.map(([label, href]) => (
                <SheetClose asChild key={href}>
                  <a href={href} className="rounded-md py-3 hover:text-primary">
                    {label}
                  </a>
                </SheetClose>
              ))}
              <Button asChild variant="outline" className="my-3">
                <a href="/login">Log In</a>
              </Button>
              <CTA />
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
