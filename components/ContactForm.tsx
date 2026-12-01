"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "opened">("idle");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const message = [
      "Legal Help Office — Preliminary Enquiry",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Nature of matter: ${data.matter}`,
      `Brief outline: ${data.message}`
    ].join("\n");
    window.location.href = `https://wa.me/918866444222?text=${encodeURIComponent(message)}`;
    setState("opened");
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Your name<input name="name" required maxLength={100} /></label>
      <label>Email address<input name="email" type="email" required maxLength={160} /></label>
      <label>Nature of matter<input name="matter" required maxLength={160} /></label>
      <label>Brief outline<textarea name="message" rows={5} required maxLength={3000} /></label>
      <label className="consent">
        <input type="checkbox" required />
        I understand that this submission does not create an advocate-client relationship.
      </label>
      <button className="solid-link">Continue to WhatsApp ↗</button>
      {state === "opened" && <p role="status">Your enquiry has been prepared in WhatsApp. Please review and send it there.</p>}
      <p className="form-note">This form opens WhatsApp; your message is sent only when you press Send in WhatsApp.</p>
    </form>
  );
}
