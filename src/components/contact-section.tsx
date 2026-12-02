"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { contactContent, personalBrand } from "@/data/portfolio";
import { SectionHeader } from "@/components/section-header";
import { Reveal } from "@/components/motion-primitives";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
};

type SubmitStatus =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success"; text: string }
  | { type: "error"; text: string; isConfigMissing?: boolean };

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection() {
  const [form, setForm] = React.useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = React.useState<SubmitStatus>({ type: "idle" });

  const validate = (values: FormState) => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.subject.trim().length < 3) {
      nextErrors.subject = "Please add a short subject (at least 3 characters).";
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus({ type: "loading" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          type: "error",
          text:
            data.message ||
            "Unable to send message right now. Please use the Send Email button directly.",
          isConfigMissing: data.code === "EMAIL_NOT_CONFIGURED",
        });
        return;
      }

      setForm(INITIAL_FORM);
      setErrors({});
      setStatus({
        type: "success",
        text: data.message || "Your message has been delivered successfully.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting the form. Please try again or email directly.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-border-subtle bg-bg-secondary py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title={contactContent.heading}
          description={contactContent.description}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-border-subtle bg-card p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-text-primary">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Reach out directly via email or phone for digital marketing, creative design, or entry-level collaboration opportunities.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${personalBrand.email}`}
                  className="flex items-start gap-3.5 rounded-lg border border-border-subtle bg-bg-secondary p-4 transition-colors hover:border-accent/60"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium tracking-wider text-text-secondary uppercase">
                      Email
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-text-primary break-all">
                      {personalBrand.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${personalBrand.phone}`}
                  className="flex items-start gap-3.5 rounded-lg border border-border-subtle bg-bg-secondary p-4 transition-colors hover:border-accent/60"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium tracking-wider text-text-secondary uppercase">
                      Phone
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-text-primary">
                      {personalBrand.phone}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-lg border border-border-subtle bg-bg-secondary p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-secondary" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium tracking-wider text-text-secondary uppercase">
                      Location
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-text-primary">
                      {personalBrand.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-border-subtle pt-6">
                <a
                  href={`mailto:${personalBrand.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent-solid px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-solid-hover"
                >
                  <Mail className="h-4 w-4" />
                  Send Email
                </a>
                <a
                  href={`tel:${personalBrand.phone}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border-strong bg-bg-secondary px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <Phone className="h-4 w-4" />
                  Call Me
                </a>
              </div>
            </div>
          </Reveal>

          {/* Interactive Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-border-subtle bg-card p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-bold text-text-primary">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-text-secondary">
                All fields are validated before submission.
              </p>

              {/* Honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wider text-text-primary uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    className="mt-2 w-full rounded-lg border border-border-strong bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none"
                  />
                  {errors.name ? (
                    <p id="error-name" className="mt-1.5 text-xs text-red-500">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-wider text-text-primary uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    className="mt-2 w-full rounded-lg border border-border-strong bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none"
                  />
                  {errors.email ? (
                    <p id="error-email" className="mt-1.5 text-xs text-red-500">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold tracking-wider text-text-primary uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, collaboration, or opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "error-subject" : undefined}
                  className="mt-2 w-full rounded-lg border border-border-strong bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none"
                />
                {errors.subject ? (
                  <p id="error-subject" className="mt-1.5 text-xs text-red-500">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold tracking-wider text-text-primary uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share details about your idea, role, or how we can work together..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "error-message" : undefined}
                  className="mt-2 w-full resize-y rounded-lg border border-border-strong bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none"
                />
                {errors.message ? (
                  <p id="error-message" className="mt-1.5 text-xs text-red-500">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status.type === "success" ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-600 dark:text-emerald-400"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.text}</span>
                </div>
              ) : null}

              {status.type === "error" ? (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-sm text-amber-700 dark:text-amber-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <p>{status.text}</p>
                    {status.isConfigMissing ? (
                      <p className="mt-1.5 text-xs opacity-90">
                        Setup tip: Create a free Resend API key, add{" "}
                        <code className="rounded bg-black/10 px-1 py-0.5 dark:bg-white/10">
                          RESEND_API_KEY
                        </code>{" "}
                        to <code className="rounded bg-black/10 px-1 py-0.5 dark:bg-white/10">.env.local</code>, and restart the server.
                      </p>
                    ) : null}
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === "loading"}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-solid px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-solid-hover disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {status.type === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
                <span className="text-xs text-text-secondary">
                  Protected against spam
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
