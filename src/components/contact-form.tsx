"use client";

/** Confidential board diagnostic form: validated client-side, posts JSON to
 *  /api/contact, degrades to a native POST when JS is unavailable.
 *  Indicative size and timetable are optional; identity, category, sector,
 *  description and the privacy consent are required. No file uploads. */
import { useState } from "react";
import Link from "next/link";
import {
  CONSENT_LABEL,
  CONFIRMATION,
  CONTACT_METHODS,
  INDUSTRIES,
  NEXT_STEPS,
  PRIVACY_NOTICE,
  TIMETABLES,
  TRANSACTION_TYPES,
  VALUE_RANGES,
} from "../content/engage-data";

const REQUIRED: Array<[string, string]> = [
  ["name", "your name"],
  ["email", "a corporate email"],
  ["organisation", "the organisation"],
  ["position", "the position"],
  ["country", "the country"],
  ["transaction_type", "the transaction category"],
  ["industry", "the sector"],
  ["description", "a brief description of the situation"],
];

function Chevron() {
  return (
    <svg className="select-chevron" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function ContactFormSection() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    for (const [name, message] of REQUIRED) {
      const value = String(data.get(name) ?? "").trim();
      if (!value) next[name] = `Please add ${message}.`;
    }
    const email = String(data.get("email") ?? "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      next["email"] = "Please use a valid corporate email address.";
    }
    if (!data.get("consent")) {
      next["consent"] = "Please confirm you have read the privacy statement before sending.";
    }
    setErrors(next);
    setServerError(null);
    if (Object.keys(next).length > 0) {
      const first = form.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    setSending(true);
    try {
      const payload: Record<string, string> = {};
      for (const [key, value] of data.entries()) {
        if (typeof value === "string") payload[key] = value.slice(0, 4000);
      }
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSent(true);
    } catch {
      setServerError(
        "The submission could not be sent. Please try again, or write through the contact route on the legal page."
      );
    } finally {
      setSending(false);
    }
  }

  const err = (name: string) =>
    errors[name] ? (
      <p className="field-error" id={`${name}-error`} role="alert">
        {errors[name]}
      </p>
    ) : null;

  return (
    <section className="section" id="enquiry-form">
      <div className="container">
        <div className="grid engage-grid">
          {sent ? (
            <div className="confirm-panel" role="status">
              <p className="confirm-title">{CONFIRMATION.title}</p>
              <p className="confirm-body">{CONFIRMATION.body}</p>
              <ol className="next-steps next-steps--panel">
                {NEXT_STEPS.map((s, i) => (
                  <li key={i}>
                    <span className="num">{String(i + 1).padStart(2, "0")}</span>
                    <p>{s}</p>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <form
              className="engage-form"
              id="contact-form"
              method="post"
              action="/api/contact"
              onSubmit={onSubmit}
              noValidate
            >
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
                  {err("name")}
                </div>
                <div className="field">
                  <label htmlFor="email">Corporate email</label>
                  <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
                  {err("email")}
                </div>
                <div className="field">
                  <label htmlFor="organisation">Organisation</label>
                  <input id="organisation" name="organisation" type="text" autoComplete="organization" required aria-invalid={!!errors.organisation} aria-describedby={errors.organisation ? "organisation-error" : undefined} />
                  {err("organisation")}
                </div>
                <div className="field">
                  <label htmlFor="position">Position</label>
                  <input id="position" name="position" type="text" autoComplete="organization-title" required aria-invalid={!!errors.position} aria-describedby={errors.position ? "position-error" : undefined} />
                  {err("position")}
                </div>
                <div className="field">
                  <label htmlFor="country">Country</label>
                  <input id="country" name="country" type="text" autoComplete="country-name" required aria-invalid={!!errors.country} aria-describedby={errors.country ? "country-error" : undefined} />
                  {err("country")}
                </div>
                <div className="field field--select">
                  <label htmlFor="transaction_type">Transaction category</label>
                  <select id="transaction_type" name="transaction_type" defaultValue="" required aria-invalid={!!errors.transaction_type} aria-describedby={errors.transaction_type ? "transaction_type-error" : undefined}>
                    <option value="" disabled>
                      Select
                    </option>
                    {TRANSACTION_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <Chevron />
                  {err("transaction_type")}
                </div>
                <div className="field field--select">
                  <label htmlFor="industry">Sector</label>
                  <select id="industry" name="industry" defaultValue="" required aria-invalid={!!errors.industry} aria-describedby={errors.industry ? "industry-error" : undefined}>
                    <option value="" disabled>
                      Select
                    </option>
                    {INDUSTRIES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <Chevron />
                  {err("industry")}
                </div>
                <div className="field field--select">
                  <label htmlFor="value_range">
                    Indicative transaction size <span className="optional">optional</span>
                  </label>
                  <select id="value_range" name="value_range" defaultValue="">
                    <option value="">Select</option>
                    {VALUE_RANGES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <Chevron />
                </div>
                <div className="field field--select">
                  <label htmlFor="timetable">
                    Expected timetable <span className="optional">optional</span>
                  </label>
                  <select id="timetable" name="timetable" defaultValue="">
                    <option value="">Select</option>
                    {TIMETABLES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <Chevron />
                </div>
                <div className="field field--select">
                  <label htmlFor="contact_method">Preferred contact method</label>
                  <select id="contact_method" name="contact_method" defaultValue="Email">
                    {CONTACT_METHODS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <Chevron />
                </div>
                <div className="field field--wide">
                  <label htmlFor="description">Brief description of the situation</label>
                  <textarea id="description" name="description" rows={5} required aria-invalid={!!errors.description} aria-describedby={errors.description ? "description-error" : undefined}></textarea>
                  {err("description")}
                </div>
                <div className="field field--wide field--consent">
                  <div className="consent-row">
                    <input id="consent" name="consent" type="checkbox" required aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} />
                    <label htmlFor="consent">{CONSENT_LABEL}</label>
                  </div>
                  {err("consent")}
                </div>
              </div>
              {/* honeypot: humans never see or fill this */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="form-foot">
                <button className="btn" type="submit" disabled={sending}>
                  {sending ? "Sending…" : "Send the enquiry"}
                </button>
                <p className="form-note">Sent to a principal directly. No mailing lists, no forwarding, no file uploads.</p>
              </div>
              {serverError ? (
                <p className="form-status" role="alert">
                  {serverError}
                </p>
              ) : null}
            </form>
          )}
          <aside className="engage-aside reveal">
            <h2>What happens next.</h2>
            <ol className="next-steps">
              {NEXT_STEPS.map((s, i) => (
                <li key={i}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <p>{s}</p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
        <div className="privacy-block reveal">
          <p className="privacy-head">Privacy and confidentiality</p>
          <p className="privacy-text">{PRIVACY_NOTICE}</p>
          <p className="privacy-text">
            Data handling, conflicts and scope are set out on the{" "}
            <Link href="/legal#privacy">legal, privacy and terms</Link> page and the{" "}
            <Link href="/confidentiality">confidentiality, conflicts and scope</Link> page.
          </p>
        </div>
      </div>
    </section>
  );
}
