"use client";
// The contact form, the site's one dynamic surface: posts to the site's own
// Worker (/api/_site/contact), which keeps the message in D1 and answers
// whether it was stored. The status line below the fields carries the result.
import { useState, type FormEvent } from "react";
import type { UiStrings } from "@/lib/ui-strings";

export function ContactForm({ t, pagePath }: { t: UiStrings; pagePath: string }) {
  const [status, setStatus] = useState<{ ok?: boolean; msg: string }>({ msg: "" });
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!email || !message) {
      setStatus({ ok: false, msg: t.formStatusInvalid });
      return;
    }
    setBusy(true);
    setStatus({ msg: t.formSubmitting });
    try {
      const res = await fetch("/api/_site/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message, page_path: pagePath }),
      });
      if (res.ok) {
        setStatus({ ok: true, msg: t.formStatusSent });
        form.reset();
      } else {
        setStatus({ ok: false, msg: t.formStatusError });
      }
    } catch {
      setStatus({ ok: false, msg: t.formStatusError });
    }
    setBusy(false);
  }

  return (
    <form
      id="contact-form"
      className="contact-form"
      data-shipsite-contact
      aria-label={t.formRegionLabel}
      onSubmit={onSubmit}
      noValidate
    >
      <div className="field">
        <label htmlFor="cf-email">{t.formEmailLabel}</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={t.formEmailPlaceholder}
        />
      </div>
      <div className="field">
        <label htmlFor="cf-message">{t.formMessageLabel}</label>
        <textarea
          id="cf-message"
          name="message"
          required
          placeholder={t.formMessagePlaceholder}
        />
      </div>
      <button className="btn btn-primary" type="submit" aria-busy={busy || undefined} disabled={busy}>
        {busy ? t.formSubmitting : t.formSubmit}
      </button>
      <p
        className="form-status"
        data-shipsite-status
        role="status"
        aria-live="polite"
        data-ok={status.ok === undefined ? undefined : String(status.ok)}
      >
        {status.msg}
      </p>
    </form>
  );
}
