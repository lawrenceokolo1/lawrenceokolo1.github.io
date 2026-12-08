import { useState } from "react";
import { LINKS, PARTNERS, WEB3FORMS_KEY } from "./content.js";

/**
 * GitHub Pages has no form backend, so submissions go through Web3Forms, which emails them to the
 * address the access key was created with. `botcheck` is Web3Forms' honeypot field.
 */
export default function PartnerForm({ interest, onInterest }) {
  const [status, setStatus] = useState("idle");

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    // Plain FormData, as in Web3Forms' own snippet: a JSON body triggers a CORS preflight that the API rejects.
    const body = new FormData(e.currentTarget);
    body.append("access_key", WEB3FORMS_KEY);
    body.append("subject", `lawrenceokolo.com: ${body.get("interest")} enquiry from ${body.get("name")}`);
    body.append("from_name", "lawrenceokolo.com");
    fetch("https://api.web3forms.com/submit", { method: "POST", body })
      .then((res) => res.json())
      .then((res) => setStatus(res.success ? "sent" : "error"))
      .catch(() => setStatus("error"));
  };

  if (status === "sent") {
    return <p id="partner-form" className="pform__done">Thank you. I&apos;ll be in touch shortly.</p>;
  }

  return (
    <form id="partner-form" className="pform" onSubmit={onSubmit}>
      <input type="checkbox" name="botcheck" className="pform__trap" tabIndex={-1} autoComplete="off" />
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
