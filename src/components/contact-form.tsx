"use client";

import { useRef, useState, type FormEvent } from "react";
import { useI18n } from "@/i18n/i18n-provider";

type Service = "look" | "cat" | "other";
type Status = { kind: "idle" | "sending" } | { kind: "done"; text: string; ok: boolean };

/**
 * Request form. The single "Send request" button posts to the Worker at /api/contact
 * (worker/index.ts), which emails MABE through Resend.
 */
export function ContactForm() {
  const { m } = useI18n();
  const f = m.contact.form;
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const values = () => {
    const d = new FormData(formRef.current ?? undefined);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    return {
      name: get("name"),
      phone: get("phone"),
      brand: get("brand"),
      service: get("service") as Service,
      qty: get("qty"),
      date: get("date"),
      message: get("message"),
      website: get("website"),
    };
  };

  const done = (ok: boolean, text: string) => setStatus({ kind: "done", ok, text });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values()),
      });
      if (!res.ok) throw new Error(String(res.status));
      formRef.current?.reset();
      done(true, f.sent);
    } catch {
      done(false, f.sendFailed);
    }
  };

  const sending = status.kind === "sending";

  return (
    <form ref={formRef} className="req-form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-name">{f.name}</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" maxLength={100} required />
        </div>
        <div className="field">
          <label htmlFor="cf-phone">{f.phone}</label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} required />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-brand">
            {f.brand} <span className="opt">({f.optional})</span>
          </label>
          <input id="cf-brand" name="brand" type="text" autoComplete="organization" maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="cf-service">{f.service}</label>
          <select id="cf-service" name="service" defaultValue="look">
            <option value="look">{f.serviceLook}</option>
            <option value="cat">{f.serviceCat}</option>
            <option value="other">{f.serviceOther}</option>
          </select>
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-qty">
            {f.qty} <span className="opt">({f.optional})</span>
          </label>
          <input id="cf-qty" name="qty" type="number" min="1" max="99999" inputMode="numeric" />
        </div>
        <div className="field">
          <label htmlFor="cf-date">
            {f.date} <span className="opt">({f.optional})</span>
          </label>
          <input id="cf-date" name="date" type="date" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-message">
          {f.message} <span className="opt">({f.optional})</span>
        </label>
        <textarea id="cf-message" name="message" placeholder={f.messagePh} maxLength={3000} />
      </div>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input className="hp" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-actions">
        <button className="btn" type="submit" disabled={sending}>
          {sending ? f.sending : f.send}
        </button>
      </div>
      <p className={status.kind === "done" && !status.ok ? "copy-note err" : "copy-note"} role="status" aria-live="polite">
        {status.kind === "sending" ? f.sending : status.kind === "done" ? status.text : ""}
      </p>
    </form>
  );
}
