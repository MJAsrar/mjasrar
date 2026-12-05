"use client";

import { type FormEvent, startTransition, useActionState, useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { sendBrief, type BriefState } from "@/lib/brief";

const initial: BriefState = { status: "idle", message: "" };

// The home page's short brief: what to automate, a name, and one way to reply.
// The reply field takes a WhatsApp number or an email and is sorted before sending.
export default function HeroBrief() {
  const [state, action, pending] = useActionState(sendBrief, initial);

  useEffect(() => {
    if (state.status === "sent") trackEvent("Brief sent", "generate_lead", { from: "home-hero" });
  }, [state]);

  if (state.status === "sent") {
    return (
      <div className="st-form st-form-sent" role="status">
        <span className="pill pill-ok">
          <i aria-hidden="true" />
          Received
        </span>
        <p>
          <b>Thanks, it’s with us.</b> One of the three of us will reply within one working day, on WhatsApp or by
          email, whichever you gave.
        </p>
      </div>
    );
  }

  // Submitted by hand rather than through the form's action, so a failed send
  // keeps everything the visitor typed instead of clearing the form.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const reply = String(fd.get("reply") ?? "").trim();
    fd.set(reply.includes("@") ? "email" : "phone", reply);
    startTransition(() => action(fd));
  };

  return (
    <form className="st-form" onSubmit={submit} aria-describedby="brief-note">
      <input type="hidden" name="source" value="home-hero" />
      <div className="hp" aria-hidden="true">
        <label htmlFor="hb-website">Website</label>
        <input id="hb-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="sf-q" htmlFor="hb-details">
        What should your business answer automatically?
      </label>
      <textarea
        id="hb-details"
        name="details"
        required
        maxLength={1200}
        rows={2}
        placeholder="e.g. order and delivery questions on WhatsApp, in Arabic and English, after 8 pm"
      />
      <div className="sf-row">
        <div className="sf-field">
          <label htmlFor="hb-name">Your name</label>
          <input id="hb-name" name="name" autoComplete="name" required maxLength={120} />
        </div>
        <div className="sf-field">
          <label htmlFor="hb-reply">WhatsApp or email</label>
          <input id="hb-reply" name="reply" autoComplete="email" required maxLength={200} />
        </div>
        <button type="submit" className="st-btn" disabled={pending}>
          {pending ? "Sending…" : "Send the brief"}
        </button>
      </div>
      {state.status === "error" ? (
        <p className="sf-note sf-error" role="alert" id="brief-note">
          {state.message}
        </p>
      ) : (
        <p className="sf-note" id="brief-note">
          We reply within one working day. A person reads every brief.
        </p>
      )}
    </form>
  );
}
