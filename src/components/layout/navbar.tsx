import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { templateNav } from "@/data/template";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { PrimaryButton } from "@/components/ui/buttons";
import { cn } from "@/lib/utils";
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const { theme, toggleTheme } = useTheme();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    templateNav.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="fixed inset-x-0 top-5 z-40 px-4">
      <nav
        aria-label="Primary"
        className="glass-panel mx-auto flex max-w-5xl items-center gap-2 rounded-full px-3 py-2 shadow-editorial"
      >
        <a
          href="#home"
          className="mr-auto flex min-h-11 items-center px-3 font-display text-2xl font-bold"
        >
          ZS<span className="text-primary">.</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {templateNav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "location" : undefined}
                className={cn(
                  "relative block px-4 py-3 text-xs",
                  active === link.href
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
                {active === link.href && (
                  <span className="absolute bottom-1 left-1/2 h-1 w-1 rounded-full bg-primary" />
                )}
              </a>
            </li>
          ))}
        </ul>
        <Button
          variant="ghost"
          size="icon"
          className="min-h-11 min-w-11 rounded-full"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun /> : <Moon />}
        </Button>
        <PrimaryButton href="#contact" className="hidden sm:inline-flex">
          Let’s talk <ArrowUpRight className="size-4" />
        </PrimaryButton>
        <Button
          variant="ghost"
          size="icon"
          className="min-h-11 min-w-11 rounded-full lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </nav>
      {open && (
        <div
          id="mobile-nav"
          className="glass-panel mx-auto mt-3 max-w-5xl rounded-lg p-4 lg:hidden"
        >
          {templateNav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-border px-3 py-3 text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
