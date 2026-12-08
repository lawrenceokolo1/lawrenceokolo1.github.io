import { useState } from "react";
import { LINKS, PARTNERS } from "./content.js";

const encode = (form) => new URLSearchParams(new FormData(form)).toString();

/** Posts to Netlify Forms; the matching hidden form lives in index.html so Netlify detects it at deploy. */
export default function PartnerForm({ interest, onInterest }) {
  const [status, setStatus] = useState("idle");

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode(e.currentTarget),
    })
      .then((res) => setStatus(res.ok ? "sent" : "error"))
      .catch(() => setStatus("error"));
  };

  if (status === "sent") {
    return <p id="partner-form" className="pform__done">Thank you. I&apos;ll be in touch shortly.</p>;
  }

  return (
    <form
      id="partner-form"
      name="partner"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      className="pform"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value="partner" />
      <input type="hidden" name="subject" value="New partner enquiry from lawrenceokolo.com (%{submissionId})" />
      <p hidden><label>Leave blank <input name="bot-field" /></label></p>
      <label>
        Name*
        <input name="name" required placeholder="Your name" autoComplete="name" />
      </label>
      <label>
        Email*
        <input name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
      </label>
      <label>
        Organization*
        <input name="organization" required placeholder="Hospital, company, or university" autoComplete="organization" />
      </label>
      <label>
        I am*
        <select name="interest" required value={interest} onChange={(e) => onInterest(e.target.value)}>
          <option value="" disabled>Choose one</option>
          {PARTNERS.map((p) => <option key={p.who}>{p.who}</option>)}
        </select>
      </label>
      <label className="pform__wide">
        What would you like to build together?
        <textarea name="message" rows={4} placeholder="A pilot at your facility, an integration, a research idea, a talk..." />
      </label>
      <div className="pform__wide pform__actions">
        <button type="submit" className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Start the conversation"}
        </button>
        {status === "error" && (
          <p className="pform__error">
            Something went wrong. Email me at <a href={`mailto:${LINKS.vasiEmail}`}>{LINKS.vasiEmail}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
