import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function VerifiedBadge({
  label = "Verified customer",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300",
        className
      )}
      title="Email-confirmed customer submission"
    >
      <BadgeCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
