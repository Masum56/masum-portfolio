import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

type RateRecord = {
  timestamps: number[];
};

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimitStore = new Map<string, RateRecord>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const record = rateLimitStore.get(ip) ?? { timestamps: [] };
  const recent = record.timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    rateLimitStore.set(ip, { timestamps: recent });
    return { limited: true, retryAfterSec };
  }

  recent.push(now);
  rateLimitStore.set(ip, { timestamps: recent });
  return { limited: false, retryAfterSec: 0 };
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  const limitStatus = isRateLimited(clientIp);
  if (limitStatus.limited) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: "Too many messages sent recently. Please wait a few minutes or email directly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limitStatus.retryAfterSec) },
      }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", message: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam protection
  const honeypot = sanitizeText(body.website, 120);
  if (honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, code: "SPAM_DETECTED", message: "Submission rejected." },
      { status: 400 }
    );
  }

  const name = sanitizeText(body.name, 100);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const subject = sanitizeText(body.subject, 160);
  const message = sanitizeText(body.message, 3000);

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR", message: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR", message: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 3) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR", message: "Please enter a subject (at least 3 characters)." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR", message: "Please write a message (at least 10 characters)." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "masum4main@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  if (!resendApiKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Contact form email delivery is not configured yet (missing RESEND_API_KEY). Add RESEND_API_KEY in .env.local or Vercel Environment Variables, or click Send Email to contact masum4main@gmail.com directly.",
      },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject}`,
      text: [
        `New portfolio contact submission`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message:
            "Email service rejected the delivery request. Verify your Resend domain/API key or send an email directly to masum4main@gmail.com.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you. Your message has been sent successfully.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        message:
          "Unable to reach the email delivery service right now. Please try again or email masum4main@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
