import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("text-accent", className)}
      fill="none"
      aria-hidden="true"
    >
      <rect x="7.5" y="5.5" width="17" height="21" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M11 11h10M11 15.5h10M11 20h7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}
