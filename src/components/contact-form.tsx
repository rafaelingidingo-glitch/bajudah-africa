"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { buttonBase, buttonStyles } from "@/components/action-link";
import { COMPANY, QUANTITY_UNITS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type FormType = "quote" | "general";

type Fields = {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  mineral: string;
  quantity: string;
  quantityUnit: string;
  subject: string;
  message: string;
};

type FieldKey = keyof Fields;
type Errors = Partial<Record<FieldKey, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD_IDS: Record<FieldKey, string> = {
  fullName: "enquiry-fullName",
  companyName: "enquiry-companyName",
  email: "enquiry-email",
  phone: "enquiry-phone",
  country: "enquiry-country",
  mineral: "enquiry-mineral",
  quantity: "enquiry-quantity",
  quantityUnit: "enquiry-quantityUnit",
  subject: "enquiry-subject",
  message: "enquiry-message",
};

function makeFields(mineral: string): Fields {
  return {
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    country: "",
    mineral,
    quantity: "",
    quantityUnit: "kg",
    subject: "",
    message: "",
  };
}

export function ContactForm({
  minerals,
  initialType = "quote",
  initialMineral = "gold",
}: {
  minerals: { slug: string; name: string }[];
  initialType?: FormType;
  initialMineral?: string;
}) {
  const allowedMineral =
    initialMineral === "multiple" ||
    minerals.some((mineral) => mineral.slug === initialMineral)
      ? initialMineral
      : "gold";

  const [type, setType] = useState<FormType>(initialType);
  const [fields, setFields] = useState<Fields>(() => makeFields(allowedMineral));
  const [errors, setErrors] = useState<Errors>({});
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);

  // Quote links open this page with ?type=quote and #quote. Bring the form into view.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (window.location.hash === "#quote" || params.get("type") === "quote") {
      const scrollToForm = () => {
        const section = document.getElementById("quote");
        if (!section) return;
        const top = section.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
      };
      scrollToForm();
      // Next.js resets scroll to the top on navigation; repeat after it settles.
      const timers = [
        window.setTimeout(scrollToForm, 250),
        window.setTimeout(scrollToForm, 650),
      ];
      return () => timers.forEach((timer) => window.clearTimeout(timer));
    }
  }, []);

  function update(
    key: FieldKey
  ) {
    return (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      const value = event.target.value;
      setFields((current) => ({ ...current, [key]: value }));
      setErrors((current) => {
        if (!current[key]) return current;
        const next = { ...current };
        delete next[key];
        return next;
      });
      setMailtoUrl(null);
    };
  }

  function switchType(next: FormType) {
    if (next === type) return;
    setType(next);
    setErrors({});
    setMailtoUrl(null);
  }

  const mineralLabel =
    fields.mineral === "multiple"
      ? "Multiple minerals"
      : minerals.find((mineral) => mineral.slug === fields.mineral)?.name ??
        fields.mineral;

  const unitLabel =
    QUANTITY_UNITS.find((unit) => unit.value === fields.quantityUnit)
      ?.label ?? fields.quantityUnit;

  function validate(): Errors {
    const next: Errors = {};
    const email = fields.email.trim();

    if (fields.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!EMAIL_PATTERN.test(email)) {
      next.email = "Please enter a valid email address.";
    }

    if (type === "quote") {
      if (fields.companyName.trim().length < 2) {
        next.companyName = "Please enter your company name.";
      }
      if (fields.country.trim().length < 2) {
        next.country = "Please enter your country.";
      }
      if (!fields.mineral) {
        next.mineral = "Please select a mineral.";
      }
      if (!fields.quantity.trim()) {
        next.quantity = "Please enter the required quantity.";
      }
      if (!fields.quantityUnit) {
        next.quantityUnit = "Please select a unit.";
      }
    } else {
      if (fields.subject.trim().length < 2) {
        next.subject = "Please enter a subject.";
      }
      if (fields.message.trim().length < 10) {
        next.message = "Please enter a message of at least 10 characters.";
      }
    }

    return next;
  }

  function focusFirstError(nextErrors: Errors) {
    const order: FieldKey[] =
      type === "quote"
        ? [
            "fullName",
            "companyName",
            "email",
            "phone",
            "country",
            "mineral",
            "quantity",
            "quantityUnit",
            "message",
          ]
        : ["fullName", "companyName", "email", "phone", "subject", "message"];
    const firstKey = order.find((key) => nextErrors[key]);
    if (!firstKey) return;
    requestAnimationFrame(() => {
      document.getElementById(FIELD_IDS[firstKey])?.focus();
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMailtoUrl(null);
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    const lines: string[] = [];
    const subject =
      type === "quote"
        ? `Quote request — ${mineralLabel} — ${fields.fullName.trim()}`
        : `Website enquiry — ${fields.subject.trim()} — ${fields.fullName.trim()}`;

    lines.push("Hello BAJUDAH AFRICA,", "");

    if (type === "quote") {
      lines.push("I would like to request a quote.", "");
      lines.push(`Full name: ${fields.fullName.trim()}`);
      lines.push(`Company: ${fields.companyName.trim()}`);
      lines.push(`Email: ${fields.email.trim()}`);
      if (fields.phone.trim()) lines.push(`Phone: ${fields.phone.trim()}`);
      lines.push(`Country: ${fields.country.trim()}`);
      lines.push(`Mineral: ${mineralLabel}`);
      lines.push(`Quantity: ${fields.quantity.trim()} ${unitLabel}`);
      if (fields.message.trim()) {
        lines.push("", "Additional requirements:", fields.message.trim());
      }
    } else {
      lines.push(`Full name: ${fields.fullName.trim()}`);
      if (fields.companyName.trim()) {
        lines.push(`Company: ${fields.companyName.trim()}`);
      }
      lines.push(`Email: ${fields.email.trim()}`);
      if (fields.phone.trim()) lines.push(`Phone: ${fields.phone.trim()}`);
      lines.push(`Subject: ${fields.subject.trim()}`);
      lines.push("", "Message:", fields.message.trim());
    }

    lines.push("", "Thank you.");

    const url = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    setMailtoUrl(url);
    window.location.href = url;
  }

  const inputClass = (key: FieldKey) =>
    cn(
      "h-12 w-full rounded-[10px] border border-line bg-white px-4 text-sm text-navy outline-none transition-colors placeholder:text-navy/40 focus:border-gold focus:ring-2 focus:ring-gold/25",
      errors[key] && "border-red-500 focus:border-red-500 focus:ring-red-500/20"
    );

  const textareaClass = (key: FieldKey) =>
    cn(
      "min-h-[140px] w-full resize-y rounded-[10px] border border-line bg-white px-4 py-3 text-sm leading-relaxed text-navy outline-none transition-colors placeholder:text-navy/40 focus:border-gold focus:ring-2 focus:ring-gold/25",
      errors[key] && "border-red-500 focus:border-red-500 focus:ring-red-500/20"
    );

  const labelClass = "mb-2 block text-sm font-medium text-navy";

  function errorFor(key: FieldKey) {
    return errors[key] ? (
      <p
        id={`${FIELD_IDS[key]}-error`}
        role="alert"
        className="mt-1.5 text-xs font-medium text-red-600"
      >
        {errors[key]}
      </p>
    ) : null;
  }

  return (
    <div className="rounded-[18px] border border-line bg-white p-5 sm:p-8">
      <div
        role="group"
        aria-label="Enquiry type"
        className="inline-flex w-full rounded-full border border-line bg-mist p-1 sm:w-auto"
      >
        <button
          type="button"
          aria-pressed={type === "quote"}
          onClick={() => switchType("quote")}
          className={cn(
            "min-h-10 flex-1 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:flex-none",
            type === "quote"
              ? "bg-navy text-white shadow-sm"
              : "text-muted hover:text-navy"
          )}
        >
          Quote request
        </button>
        <button
          type="button"
          aria-pressed={type === "general"}
          onClick={() => switchType("general")}
          className={cn(
            "min-h-10 flex-1 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:flex-none",
            type === "general"
              ? "bg-navy text-white shadow-sm"
              : "text-muted hover:text-navy"
          )}
        >
          General enquiry
        </button>
      </div>

      <h2 className="mt-6 text-[clamp(1.5rem,2.4vw,1.9rem)] font-semibold leading-tight tracking-[-0.02em] text-navy">
        {type === "quote" ? "Request a quote." : "Send a general enquiry."}
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-[1.7] text-muted">
        {type === "quote"
          ? "Tell us which mineral, quantity and unit you need. We will follow up to discuss your requirements and next steps."
          : "Ask a question or tell us about a requirement. Include as much detail as helps us understand your enquiry."}
      </p>

      {mailtoUrl && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-start gap-3 rounded-[12px] border border-teal/20 bg-mist p-4 text-sm leading-relaxed text-navy"
        >
          <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
          <div>
            <p className="font-medium">
              Your email app should open with your enquiry ready to send.
            </p>
            <p className="mt-1 text-muted">
              Send the email to complete your request. If nothing opens, email{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="font-medium text-teal underline underline-offset-2"
              >
                {COMPANY.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="font-medium text-teal underline underline-offset-2"
              >
                {COMPANY.phone}
              </a>
              .
            </p>
            <a
              href={mailtoUrl}
              className="mt-2 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-teal underline underline-offset-2"
            >
              Open email again
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6">
        <p className="mb-5 text-xs text-muted">
          Fields marked <span aria-hidden="true">*</span>
          <span className="sr-only">with an asterisk</span> are required.
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={FIELD_IDS.fullName} className={labelClass}>
              Full name <span className="text-gold">*</span>
            </label>
            <input
              id={FIELD_IDS.fullName}
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fields.fullName}
              onChange={update("fullName")}
              aria-invalid={errors.fullName ? true : undefined}
              aria-describedby={
                errors.fullName ? `${FIELD_IDS.fullName}-error` : undefined
              }
              className={inputClass("fullName")}
              placeholder="Your full name"
            />
            {errorFor("fullName")}
          </div>

          <div>
            <label htmlFor={FIELD_IDS.companyName} className={labelClass}>
              Company name{" "}
              {type === "quote" ? (
                <span className="text-gold">*</span>
              ) : (
                <span className="font-normal text-muted">(optional)</span>
              )}
            </label>
            <input
              id={FIELD_IDS.companyName}
              name="companyName"
              type="text"
              autoComplete="organization"
              required={type === "quote"}
              value={fields.companyName}
              onChange={update("companyName")}
              aria-invalid={errors.companyName ? true : undefined}
              aria-describedby={
                errors.companyName ? `${FIELD_IDS.companyName}-error` : undefined
              }
              className={inputClass("companyName")}
              placeholder="Your company"
            />
            {errorFor("companyName")}
          </div>

          <div>
            <label htmlFor={FIELD_IDS.email} className={labelClass}>
              Email address <span className="text-gold">*</span>
            </label>
            <input
              id={FIELD_IDS.email}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={fields.email}
              onChange={update("email")}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={
                errors.email ? `${FIELD_IDS.email}-error` : undefined
              }
              className={inputClass("email")}
              placeholder="you@company.com"
            />
            {errorFor("email")}
          </div>

          <div>
            <label htmlFor={FIELD_IDS.phone} className={labelClass}>
              Phone number{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id={FIELD_IDS.phone}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={fields.phone}
              onChange={update("phone")}
              className={inputClass("phone")}
              placeholder="+00 000 000 000"
            />
          </div>

          {type === "quote" ? (
            <>
              <div>
                <label htmlFor={FIELD_IDS.country} className={labelClass}>
                  Country <span className="text-gold">*</span>
                </label>
                <input
                  id={FIELD_IDS.country}
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  required
                  value={fields.country}
                  onChange={update("country")}
                  aria-invalid={errors.country ? true : undefined}
                  aria-describedby={
                    errors.country ? `${FIELD_IDS.country}-error` : undefined
                  }
                  className={inputClass("country")}
                  placeholder="Destination country"
                />
                {errorFor("country")}
              </div>

              <div>
                <label htmlFor={FIELD_IDS.mineral} className={labelClass}>
                  Mineral of interest <span className="text-gold">*</span>
                </label>
                <select
                  id={FIELD_IDS.mineral}
                  name="mineral"
                  required
                  value={fields.mineral}
                  onChange={update("mineral")}
                  aria-invalid={errors.mineral ? true : undefined}
                  className={cn(inputClass("mineral"), "appearance-none pr-10")}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%230F1C38' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 14px center",
                  }}
                >
                  {minerals.map((mineral) => (
                    <option key={mineral.slug} value={mineral.slug}>
                      {mineral.name}
                    </option>
                  ))}
                  <option value="multiple">
                    Multiple minerals / general enquiry
                  </option>
                </select>
                {errorFor("mineral")}
              </div>

              <div>
                <label htmlFor={FIELD_IDS.quantity} className={labelClass}>
                  Required quantity <span className="text-gold">*</span>
                </label>
                <input
                  id={FIELD_IDS.quantity}
                  name="quantity"
                  type="text"
                  inputMode="decimal"
                  required
                  value={fields.quantity}
                  onChange={update("quantity")}
                  aria-invalid={errors.quantity ? true : undefined}
                  aria-describedby={
                    errors.quantity ? `${FIELD_IDS.quantity}-error` : undefined
                  }
                  className={inputClass("quantity")}
                  placeholder="e.g. 500"
                />
                {errorFor("quantity")}
              </div>

              <div>
                <label htmlFor={FIELD_IDS.quantityUnit} className={labelClass}>
                  Quantity unit <span className="text-gold">*</span>
                </label>
                <select
                  id={FIELD_IDS.quantityUnit}
                  name="quantityUnit"
                  required
                  value={fields.quantityUnit}
                  onChange={update("quantityUnit")}
                  aria-invalid={errors.quantityUnit ? true : undefined}
                  className={cn(inputClass("quantityUnit"), "appearance-none pr-10")}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%230F1C38' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 14px center",
                  }}
                >
                  {QUANTITY_UNITS.map((unit) => (
                    <option key={unit.value} value={unit.value}>
                      {unit.label}
                    </option>
                  ))}
                </select>
                {errorFor("quantityUnit")}
              </div>
            </>
          ) : (
            <div className="sm:col-span-2">
              <label htmlFor={FIELD_IDS.subject} className={labelClass}>
                Subject <span className="text-gold">*</span>
              </label>
              <input
                id={FIELD_IDS.subject}
                name="subject"
                type="text"
                required
                value={fields.subject}
                onChange={update("subject")}
                aria-invalid={errors.subject ? true : undefined}
                aria-describedby={
                  errors.subject ? `${FIELD_IDS.subject}-error` : undefined
                }
                className={inputClass("subject")}
                placeholder="How can we help?"
              />
              {errorFor("subject")}
            </div>
          )}

          <div className="sm:col-span-2">
            <label htmlFor={FIELD_IDS.message} className={labelClass}>
              {type === "quote" ? (
                <>
                  Additional requirements{" "}
                  <span className="font-normal text-muted">(optional)</span>
                </>
              ) : (
                <>
                  Message <span className="text-gold">*</span>
                </>
              )}
            </label>
            <textarea
              id={FIELD_IDS.message}
              name="message"
              rows={5}
              required={type === "general"}
              value={fields.message}
              onChange={update("message")}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={
                errors.message ? `${FIELD_IDS.message}-error` : undefined
              }
              className={textareaClass("message")}
              placeholder={
                type === "quote"
                  ? "Specifications, timing, destination port or anything else we should know."
                  : "Write your message here."
              }
            />
            {errorFor("message")}
          </div>
        </div>

        <div className="mt-7">
          <button
            type="submit"
            className={cn(buttonBase, buttonStyles.primary, "w-full sm:w-auto")}
          >
            {type === "quote" ? "Prepare quote request" : "Prepare message"}
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </form>
    </div>
  );
}
