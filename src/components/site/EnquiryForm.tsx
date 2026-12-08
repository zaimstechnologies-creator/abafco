"use client";

import type { Shared } from "@/content/types";
import { h, Over } from "./ui";
import "./pages.css";

/** Contact form: on send, WhatsApp opens to the office number with the enquiry already written */
export function EnquiryForm({ to, t }: { to: string; t: Shared }) {
  const e = t.enquiry;
  const send = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const lines = [`*${e.heading}*`, "", `${e.name}: ${v("name")}`];
    if (v("company")) lines.push(`${t.company}: ${v("company")}`);
    lines.push(`${t.email}: ${v("email")}`, "", `${e.summary}:`, v("summary"));
    window.open(`https://wa.me/${to.replace(/\D/g, "")}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  };

  return (
    <div className="pg-enq">
      <div className="pg-enq-intro on-dark" data-fx="">
        <Over>{e.over}</Over>
        <h2 className="t-h2">{h(e.title)}</h2>
        <p>{e.body}</p>
        <span className="pg-enq-to" dir="ltr">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.2z" />
          </svg>
          {to}
        </span>
      </div>
      <form className="pg-enq-form" onSubmit={send} data-fx="">
        <label>
          <span>{e.name}</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          <span>{t.company}</span>
          <input name="company" autoComplete="organization" />
        </label>
        <label className="full">
          <span>{t.email}</span>
          <input name="email" type="email" required autoComplete="email" dir="ltr" />
        </label>
        <label className="full">
          <span>{e.summary}</span>
          <textarea name="summary" required rows={5} />
        </label>
        <button type="submit" className="btn btn-primary full">
          {e.send}
        </button>
      </form>
    </div>
  );
}
