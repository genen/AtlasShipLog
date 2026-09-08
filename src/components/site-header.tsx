import { Link } from "@tanstack/react-router";
import { Mark } from "@/components/mark";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Manifest" },
  { to: "/workshop", label: "Source" },
  { to: "/install", label: "Install" },
] as const;

export function SiteHeader({ current }: { current: "/" | "/workshop" | "/install" }) {
  return (
    <header className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-3 md:px-8">
      <Link to="/" className="flex min-w-0 items-center gap-2 text-fg">
        <Mark className="size-6 shrink-0 md:size-7" />
        <span className="font-display text-base font-semibold tracking-wide uppercase md:text-lg">
          Atlas Ship Log
        </span>
      </Link>
      <nav className="flex items-center">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={cn(
              "rounded-sm px-2.5 py-2 text-sm transition-colors duration-[var(--motion-quick)] md:px-3",
              current === l.to ? "text-fg" : "text-muted hover:text-fg",
            )}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
