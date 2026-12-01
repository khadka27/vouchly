import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function BrandLogo({
  href = "/",
  className,
  showWordmark = true,
}: {
  href?: string;
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center gap-2.5 font-heading font-bold tracking-tight text-foreground",
        className
      )}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary text-white shadow-sm">
        <ShieldCheck className="h-5 w-5" aria-hidden="true" />
      </span>
      {showWordmark && <span className="text-xl">Vouchly</span>}
    </Link>
  );
}
