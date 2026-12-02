"use client";

import * as React from "react";
import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[65vh] items-center justify-center py-20">
      <div className="mx-auto max-w-lg px-4 text-center sm:px-6">
        <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          Unexpected Error
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold text-text-primary sm:text-4xl">
          Something went wrong.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
          An unexpected rendering error occurred. You can retry loading this view or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-lg bg-accent-solid px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-solid-hover cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-lg border border-border-strong bg-bg-secondary px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:border-accent"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}
