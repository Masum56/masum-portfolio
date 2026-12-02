import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Mail, Phone, Share2 } from "lucide-react";
import { navigationItems, personalBrand, socialLinks } from "@/data/portfolio";

function SocialIcon({ id }: { id: "linkedin" | "github" | "behance" | "x" }) {
  if (id === "github") {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  if (id === "x") {
    return <Share2 className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  return <Globe className="h-3.5 w-3.5" aria-hidden="true" />;
}

export function Footer() {
  const activeSocials = socialLinks.filter(
    (item): item is { id: typeof item.id; label: string; url: string } =>
      Boolean(item.url && item.url.trim().length > 0)
  );

  return (
    <footer className="bg-bg py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-border-subtle pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/#home"
              className="font-display text-2xl font-bold tracking-tight text-text-primary"
            >
              MASUM<span className="text-accent">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-secondary">
              {personalBrand.primaryHeadline} {personalBrand.supportingHeadline}
            </p>
            <p className="mt-3 text-xs text-text-secondary">
              {personalBrand.fullName} · {personalBrand.location}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-xs font-semibold tracking-[0.16em] text-text-primary uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/${item.href}`}
                    className="text-text-secondary transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-xs font-semibold tracking-[0.16em] text-text-primary uppercase">
              Connect
            </h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <a
                href={`mailto:${personalBrand.email}`}
                className="flex items-center gap-2 text-text-secondary transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{personalBrand.email}</span>
              </a>
              <a
                href={`tel:${personalBrand.phone}`}
                className="flex items-center gap-2 text-text-secondary transition-colors hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{personalBrand.phone}</span>
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${personalBrand.email}`}
                aria-label="Send email to Masum"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${personalBrand.phone}`}
                aria-label="Call Masum"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              {activeSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-secondary px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <SocialIcon id={social.id} />
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>

            {activeSocials.length === 0 ? (
              <p className="mt-3 text-xs text-text-secondary/80">
                Add optional social URLs via{" "}
                <code className="rounded bg-card px-1 py-0.5">NEXT_PUBLIC_LINKEDIN_URL</code>,{" "}
                <code className="rounded bg-card px-1 py-0.5">NEXT_PUBLIC_GITHUB_URL</code>,{" "}
                <code className="rounded bg-card px-1 py-0.5">NEXT_PUBLIC_BEHANCE_URL</code>, or{" "}
                <code className="rounded bg-card px-1 py-0.5">NEXT_PUBLIC_X_URL</code>.
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-text-secondary sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {personalBrand.fullName}. All rights reserved.
          </p>
          <p>
            Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
