"use client";

import { useRef, useState, type FormEvent } from "react";
import { useI18n } from "@/i18n/i18n-provider";
import { EMAIL, MAIN_ZALO } from "@/data/contact";
import { copyText } from "./clipboard";

type Service = "look" | "cat" | "other";

/**
 * Request form with no server: it writes the message, then hands it to the visitor's own email app
 * or Zalo (or the clipboard). Nothing is stored or sent by the site itself.
 */
export function ContactForm() {
  const { m } = useI18n();
  const f = m.contact.form;
  const formRef = useRef<HTMLFormElement>(null);
  const [note, setNote] = useState("");

  const message = (): string => {
    const d = new FormData(formRef.current ?? undefined);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const service = { look: f.serviceLook, cat: f.serviceCat, other: f.serviceOther }[get("service") as Service] ?? "";
    const rows: [string, string][] = [
      [f.name, get("name")],
      [f.phone, get("phone")],
      [f.brand, get("brand")],
      [f.service, service],
      [f.qty, get("qty")],
      [f.date, get("date")],
      [f.message, get("message")],
    ];
    return [f.greeting, ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");
  };

  // Browser validation (required fields) runs first; the actions below only fire on a valid form.
  const valid = () => formRef.current?.reportValidity() ?? false;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setNote("");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(message())}`;
  };

  const copy = async (done: string) => {
    setNote((await copyText(message())) ? done : f.copyFailed);
  };

  const zalo = async () => {
    if (!valid()) return;
    await copy(f.zaloCopied);
    window.open(MAIN_ZALO, "_blank", "noopener");
  };

  return (
    <form ref={formRef} className="req-form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-name">{f.name}</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="cf-phone">{f.phone}</label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" required />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-brand">
            {f.brand} <span className="opt">({f.optional})</span>
          </label>
          <input id="cf-brand" name="brand" type="text" autoComplete="organization" />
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
          <input id="cf-qty" name="qty" type="number" min="1" inputMode="numeric" />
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
        <textarea id="cf-message" name="message" placeholder={f.messagePh} />
      </div>
      <div className="form-actions">
        <button className="btn" type="submit">
          {f.sendEmail}
        </button>
        <button className="btn zalo" type="button" onClick={zalo}>
          {f.sendZalo}
        </button>
        <button
          className="btn line"
          type="button"
          onClick={() => {
            if (valid()) copy(f.copied);
          }}
        >
          {f.copyText}
        </button>
      </div>
      <p className="copy-note" role="status" aria-live="polite">
        {note}
      </p>
    </form>
  );
}
