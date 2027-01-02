"use client";

import * as React from "react";
import { BASE_PATH, FORM_ENDPOINT, FOUNDER_EMAIL } from "@/lib/site";

/**
 * The demo request form — the one conversion on the site.
 *
 * Three things govern its shape, and all three are deliberate.
 *
 * 1. IT IS NOT A "CONTACT US" BOX. Nobody buys this without a meeting, so the
 *    form's job is to book one and to arrive knowing enough to walk into it
 *    prepared: which masjid, who is asking and in what capacity, which half of
 *    the system they care about, how big the madrasah is, and when they would
 *    switch. Every field below either changes what you demo or changes when you
 *    follow up. A field that did neither has been left off.
 *
 * 2. IT WORKS WITH JAVASCRIPT OFF. The <form> carries a real action and method,
 *    so a submit without JS still goes somewhere. JS only upgrades it to submit
 *    in place and show the reply inline.
 *
 * 3. NO CAPTCHA. reCAPTCHA is a Google tracker and would need a cookie banner,
 *    which CLAUDE.md rules out. Spam is held off with a honeypot field and
 *    whatever filtering the endpoint does, which at this volume is plenty.
 *
 * Deliberately NOT asked: anything about a child. A committee member filling in
 * a public web form must never be invited to type a pupil's name, so the free
 * text box says so explicitly.
 */

type Status = "idle" | "sending" | "sent" | "error";

const ROLES = [
  "Trustee or committee member",
  "Imam",
  "Madrasah head or secretary",
  "Teacher",
  "Something else",
];

/** Which half they are actually shopping for — it decides the price and the demo. */
const INTEREST = [
  "The madrasah — registers, fees, families",
  "The congregation — app, screens, giving",
  "Both, on one system",
  "Not sure yet",
];

/** Ranges rather than a number: less to think about, and nothing to get wrong. */
const SIZES = ["Under 50", "50–150", "150–300", "300–600", "Over 600", "No madrasah"];

/**
 * Madrasahs change systems between terms, not mid-year, so this field is the
 * pipeline date rather than a politeness.
 */
const TIMING = [
  "As soon as it can be arranged",
  "Before the next term",
  "Next academic year",
  "Just looking for now",
];

/** Field name -> the label used in the email body, in the order you want to read it. */
const SUMMARY_ORDER: ReadonlyArray<readonly [string, string]> = [
  ["masjid", "Masjid"],
  ["town", "Town"],
  ["name", "Contact"],
  ["role", "Role"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["interest", "Interested in"],
  ["pupils", "Pupils"],
  ["timing", "Timing"],
  ["message", "Notes"],
];

/** The body of the fallback email, as a human would want to read it. */
function summarise(data: FormData): string {
  const lines = SUMMARY_ORDER.map(([key, label]) => {
    const value = String(data.get(key) ?? "").trim();
    return value ? `${label}: ${value}` : null;
  }).filter(Boolean);
  return lines.join("\n");
}

export function DemoRequestForm({ idPrefix = "dr" }: { idPrefix?: string }) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState<string>("");
  /* What the visitor typed, kept so the confirmation can hand it back. The
     confirmation `return`s before the form, so React unmounts the fields and
     their values go with them - which is why this cannot be read back off the
     DOM afterwards. See `.cform__carbon` in globals.css. */
  const [carbon, setCarbon] = React.useState<string>("");

  /* No endpoint chosen yet, so a submit has to go to the visitor's own mail
     client. Kept as the form's real `action` too, so this is also what happens
     with JS off. */
  const mailtoAction = `mailto:${FOUNDER_EMAIL}?subject=${encodeURIComponent(
    "MasjidOne demo request",
  )}`;
  const action = FORM_ENDPOINT || mailtoAction;
  const id = (suffix: string) => `${idPrefix}-${suffix}`;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const data = new FormData(form);

    /* A bot filled the hidden field. Swallow it silently — telling it it failed
       only teaches it what to do differently next time. */
    if (String(data.get("_gotcha") ?? "")) {
      event.preventDefault();
      setStatus("sent");
      return;
    }

    if (!FORM_ENDPOINT) {
      /* Let the browser hand it to the mail client, but prefill a readable body
         first so the whole request is carried rather than an empty message.
         Kept well under the ~2,000 character ceiling some mail clients impose. */
      event.preventDefault();
      const body = summarise(data).slice(0, 1400);
      setCarbon(body);
      window.location.href = `${mailtoAction}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }

    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
      setError(
        "That did not send. Please email us directly and we will pick it up from there.",
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="cform__done" role="status">
        {/* THE HEADING MUST NOT CLAIM DELIVERY ON THE MAILTO PATH, and it did
            until 2 January 2027. It read "that has reached us" whatever the
            route, while the paragraph under it correctly said the opposite —
            so a visitor who skimmed the heading closed the tab believing an
            enquiry had been sent that was still sitting unsent in a mail
            client, or nowhere at all where no client opened. Losing an
            enquiry is bad; telling somebody it arrived when it did not is
            the failure this file already calls the worst available outcome.
            Keep the two branches saying different things. */}
        <p className="cform__donehead">
          {FORM_ENDPOINT
            ? "Thank you — that has reached us."
            : "Almost there — one step left."}
        </p>
        <p>
          {FORM_ENDPOINT ? (
            <>
              We reply to every request within one working day, from a person
              rather than an autoresponder.
            </>
          ) : (
            <>
              Your email client should have opened with the details filled
              in. Nothing reaches us until you press send there. If nothing
              opened, copy what you wrote below into an email to{" "}
              <a href={mailtoAction}>{FOUNDER_EMAIL}</a> — it is all still
              here, and that beats typing it out again.
            </>
          )}
        </p>
        {/* THE ANSWERS, HANDED BACK. Until 2 January 2027 the sentence above
            said they were "still in the form behind this message", and they
            were not: this branch returns INSTEAD of the form, so React had
            already unmounted every field and destroyed what was typed. A
            visitor whose mail client never opened - anyone on webmail with no
            handler registered - was told to write in instead, went looking
            for their answers, and found nothing. Same failure as the heading
            this file already warns about, except it breaks the one path left
            for recovering the enquiry.
            Keep this block and that sentence in step: if either stops
            rendering, the other becomes a lie. */}
        {!FORM_ENDPOINT && carbon ? (
          <textarea
            className="cform__carbon"
            readOnly
            rows={Math.min(12, carbon.split("\n").length + 1)}
            value={carbon}
            aria-label="Your enquiry, ready to copy into an email"
            onFocus={(e) => e.currentTarget.select()}
          />
        ) : null}
      </div>
    );
  }

  return (
    <form
      className="cform"
      action={action}
      method="POST"
      onSubmit={onSubmit}
      noValidate={false}
    >
      {/* WITHOUT JAVASCRIPT THIS FORM CANNOT SEND, AND IT NOW SAYS SO.

          It used to be left to the action and method above, on the stated
          reasoning that a real `action` plus `method="POST"` means the form
          "works with JavaScript disabled". That is not true and has not been
          for years: Chrome removed support for submitting a form to a
          `mailto:` action, and the browsers that still do it handle the body
          inconsistently. What actually happened with scripting off was the
          worst of the options -- the button appeared to work, the mail client
          opened with a subject and nothing else, and every answer the visitor
          had typed was silently dropped. A committee would have had no way to
          know their enquiry never left.

          So the honest thing is to say it up front, with the address and what
          to put in it. The action stays: it is what the scripted path hands to
          the mail client, and it is why `form-action` in lib/security-policy.ts
          names `mailto:` and the Worker origin. Do not narrow that to 'self'. */}
      <noscript>
        <p className="cform__noscript">
          This form needs JavaScript to send. With it switched off, please
          email <a href={`mailto:${FOUNDER_EMAIL}`}>{FOUNDER_EMAIL}</a> instead
          and tell us the masjid&rsquo;s name and town, your own name and role,
          and roughly how many pupils the madrasah has. We reply within one
          working day.
        </p>
      </noscript>
      {/* Named _gotcha because that is the convention most form endpoints already
          recognise and drop server-side. Hidden from sight and from assistive
          technology, so only a bot ever fills it. */}
      <p className="cform__pot" aria-hidden="true">
        <label htmlFor={id("gotcha")}>Leave this field empty</label>
        <input id={id("gotcha")} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </p>

      <input type="hidden" name="_subject" value="MasjidOne demo request" />

      <div className="cform__grid">
        <p className="cform__field">
          <label htmlFor={id("masjid")}>
            Masjid <abbr title="required">*</abbr>
          </label>
          <input id={id("masjid")} name="masjid" type="text" required
            autoComplete="organization" placeholder="Your masjid&apos;s name" />
        </p>

        <p className="cform__field">
          <label htmlFor={id("town")}>
            Town or city <abbr title="required">*</abbr>
          </label>
          <input id={id("town")} name="town" type="text" required
            autoComplete="address-level2" placeholder="Bolton" />
        </p>

        <p className="cform__field">
          <label htmlFor={id("name")}>
            Your name <abbr title="required">*</abbr>
          </label>
          <input id={id("name")} name="name" type="text" required autoComplete="name" />
        </p>

        <p className="cform__field">
          <label htmlFor={id("role")}>Your role <span className="cform__opt">optional</span></label>
          <select id={id("role")} name="role" defaultValue="">
            <option value="">Prefer not to say</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </p>

        <p className="cform__field">
          <label htmlFor={id("email")}>
            Email <abbr title="required">*</abbr>
          </label>
          <input id={id("email")} name="email" type="email" required
            autoComplete="email" inputMode="email" />
        </p>

        <p className="cform__field">
          <label htmlFor={id("phone")}>Phone <span className="cform__opt">optional</span></label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel"
            inputMode="tel" />
          <span className="cform__hint">If you would rather we rang.</span>
        </p>

        <p className="cform__field cform__field--wide">
          <label htmlFor={id("interest")}>What are you looking at? <span className="cform__opt">optional</span></label>
          <select id={id("interest")} name="interest" defaultValue="">
            <option value="">Prefer not to say</option>
            {INTEREST.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </p>

        <p className="cform__field">
          <label htmlFor={id("pupils")}>Roughly how many pupils? <span className="cform__opt">optional</span></label>
          <select id={id("pupils")} name="pupils" defaultValue="">
            <option value="">Prefer not to say</option>
            {SIZES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <span className="cform__hint">
            We ask because the plan follows a size band, and because it tells us
            how much setting up involves. There is no per-pupil charge.
          </span>
        </p>

        <p className="cform__field">
          <label htmlFor={id("timing")}>When would you want to start? <span className="cform__opt">optional</span></label>
          <select id={id("timing")} name="timing" defaultValue="">
            <option value="">Prefer not to say</option>
            {TIMING.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </p>

        <p className="cform__field cform__field--wide">
          <label htmlFor={id("message")}>Anything else we should know? <span className="cform__opt">optional</span></label>
          <textarea id={id("message")} name="message" rows={4}
            placeholder="What you run now, what is not working, who needs to be in the meeting." />
          <span className="cform__hint">
            Please do not include any pupil&rsquo;s details here — this is an
            ordinary web form and it is not the place for a child&rsquo;s record.
          </span>
        </p>
      </div>

      {status === "error" ? (
        <p className="cform__error" role="alert">
          {error} <a href={mailtoAction}>{FOUNDER_EMAIL}</a>
        </p>
      ) : null}

      <div className="cform__actions">
        {/* The label MUST be wrapped in .btn__t. The .btn fill is a ::before
            circle that scales up on hover; without the span the label has no
            stacking context, so the fill paints over it and the button reads
            blank at the exact moment somebody is about to press it. */}
        <button className="btn" type="submit" disabled={status === "sending"}>
          <span className="btn__t">
            {status === "sending" ? "Sending…" : "Request a demo"}
          </span>
        </button>
        <p className="cform__legal">
          We use what you send here to arrange and prepare for a demonstration,
          and for nothing else. No mailing list, and your details are not passed
          on. See the <a href={`${BASE_PATH}/privacy/`}>privacy notice</a>.
        </p>
      </div>
    </form>
  );
}
