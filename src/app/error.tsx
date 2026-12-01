"use client";

import * as React from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-20 text-center">
      <p className="font-heading text-sm font-bold uppercase tracking-widest text-danger">
        Something went wrong
      </p>
      <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground">
        Unexpected application error
      </h1>
      <p className="mt-3 max-w-md text-base text-muted">
        Please try refreshing the page. If this persists, contact Vouchly support.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button type="button" variant="gradient" onClick={() => reset()}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Try again
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Return home</Link>
        </Button>
      </div>
    </div>
  );
}
