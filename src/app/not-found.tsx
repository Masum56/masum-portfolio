import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center py-20">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          404 / Page Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base text-text-secondary">
          The page or case study you requested may have moved or has not been published yet.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-accent-solid px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-solid-hover"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
