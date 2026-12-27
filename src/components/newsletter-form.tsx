"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const id = useId();
  const dark = variant === "dark";
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const value = email.trim().toLowerCase();

    if (!value) {
      setError("Please enter your email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(value) || value.length > 200) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = "Newsletter subscription — BAJUDAH AFRICA";
    const body = `Hello BAJUDAH AFRICA,\n\nPlease add this email address to your newsletter list:\n${value}\n\nThank you.`;
    const url = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setMailtoUrl(url);
    window.location.href = url;
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="Your email address"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError(null);
              setMailtoUrl(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : `${id}-consent`}
            className={cn(
              "h-14 min-w-0 w-full flex-1 rounded-full border px-5 text-base outline-none transition-colors placeholder:text-navy/40 focus:border-gold focus:ring-2 focus:ring-gold/30 sm:px-6",
              dark
                ? "border-white/20 bg-white/5 text-white placeholder:text-white/40"
                : "border-line bg-white text-navy",
              error && "border-red-500"
            )}
          />
          <button
            type="submit"
            className="group inline-flex h-14 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-6 text-base font-medium leading-none text-navy transition-all duration-200 hover:bg-gold-soft active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-auto sm:px-7"
          >
            Subscribe
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        <p
          id={`${id}-consent`}
          className={cn(
            "mt-3 text-xs leading-relaxed",
            dark ? "text-white/50" : "text-muted"
          )}
        >
          By subscribing, you agree to receive occasional updates from BAJUDAH
          AFRICA. You can ask us to remove your email at any time.
        </p>

        {error && (
          <p
            id={`${id}-error`}
            role="alert"
            className="mt-2 text-xs font-medium text-red-600"
          >
            {error}
          </p>
        )}

        {mailtoUrl && (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              "mt-3 flex items-start gap-2.5 rounded-[12px] border px-4 py-3 text-xs leading-relaxed",
              dark
                ? "border-gold/30 bg-white/5 text-white/80"
                : "border-teal/20 bg-mist text-navy"
            )}
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
              aria-hidden="true"
            />
            <span>
              Your email app should open with a subscription request. Send it
              to complete your subscription. You can also email{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="font-medium underline underline-offset-2"
              >
                {COMPANY.email}
              </a>
              .
            </span>
          </div>
        )}
      </form>
    </div>
  );
}
