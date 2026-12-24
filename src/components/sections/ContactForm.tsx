"use client";

import { useState } from "react";
import { profile } from "@/content/profile";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" autoComplete="name" required placeholder="Your name" />
        </div>
        <div className="field">
          <label htmlFor="email">Your email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Message &amp; project scope</label>
        <textarea
          id="message"
          name="message"
          rows={7}
          required
          placeholder="Tell me about your idea, timeline and what you need built…"
        />
      </div>

      <div className="form-footer">
        <button className="btn btn-primary liquid-red" type="submit">
          <span className="btn-label">Send message</span>
        </button>
        <p className="form-help" role="status" aria-live="polite">
          {sent
            ? "Your email client should open with the message ready to send."
            : "Opens your email client with the message filled in."}
        </p>
      </div>
    </form>
  );
}
