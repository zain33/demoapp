import React, { useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";
import { Link } from "react-router-dom";
import { trackEvent } from "../lib/analytics";
import {
  CONTACT_EMAIL,
  RISK_REDUCERS,
  TRUST_POINTS,
  WORKING_HOURS,
  BOOKING_URL,
  BOOKING_LENGTH,
  whatsappLink,
} from "../data/leadConfig";
import "./QuoteForm.css";

// Same EmailJS service and template as the original /contact form, so leads
// land in the inbox that already receives them.
const EMAILJS_PUBLIC_KEY = "fFEjcHdxdndYaVwBf";
const EMAILJS_SERVICE = "service_jtdcbef";
const EMAILJS_TEMPLATE = "template_k0moa34";

const BUDGETS = [
  "Under $2,000",
  "$2,000 to $10,000",
  "$10,000 to $30,000",
  "$30,000+",
];

/** Scroll to the inline form if this page has one. Returns false otherwise. */
export function scrollToQuote() {
  const section = document.getElementById("quote");
  if (!section) return false;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  const first = section.querySelector("input[name='name']");
  if (first) window.setTimeout(() => first.focus({ preventScroll: true }), 450);
  return true;
}

/**
 * While the form is on the page, buttons in the page body that point to
 * /contact ("Request a Proposal", "Get Free Consultation" and so on) scroll
 * to this form instead of loading another page. The /contact href stays in
 * the HTML, so crawlers and visitors without JavaScript still reach a form.
 * Menu and footer navigation links keep their normal behaviour.
 */
function useContactLinksScrollHere() {
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest && event.target.closest("a[href]");
      if (!link || link.target === "_blank") return;

      const url = new URL(link.href, window.location.href);
      const isContact = url.origin === window.location.origin && url.pathname === "/contact";
      const isQuoteHash = url.hash === "#quote" && url.pathname === window.location.pathname;
      if (!isContact && !isQuoteHash) return;

      const optedIn = link.hasAttribute("data-quote-link");
      const inPageBody = Boolean(link.closest("main")) && !link.closest("nav");
      if (!optedIn && !inPageBody && !isQuoteHash) return;

      if (scrollToQuote()) {
        event.preventDefault();
        trackEvent("form_cta_click", {
          cta_location: link.dataset.ctaLocation || "inline",
          cta_text: (link.textContent || "").trim().slice(0, 60),
        });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
}

export default function QuoteForm({
  service = "General inquiry",
  heading = "Get a free estimate for your project",
  intro = "Tell us what you need. A real person replies within 1 business day with questions or a rough cost and timeline. No sales call needed.",
  showTrust = true,
  borderless = false,
  // Landing-page options. The defaults keep every other page unchanged.
  eyebrow = "Free project estimate",
  messageLabel = "What do you want to build?",
  messagePlaceholder = "e.g. Move our .NET 8 API to .NET 10, or replace the spreadsheet we use to track stock",
  submitLabel = "Send my project details",
  defaultCountry = "",
  hours,
  risks = RISK_REDUCERS,
  extraFields = [],
  leadEvent,
  sideLink, // replaces the calculator and checklist links
  doneText = "Your project details are on their way to our inbox.",
  doneIntro = "Zain or a project lead will reply within 1 business day with questions or a rough estimate. Need it sooner? Message us on WhatsApp.",
  doneWhatsApp,
  doneEmail,
}) {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const formRef = useRef(null);
  const doneRef = useRef(null);
  useContactLinksScrollHere();

  // On phones the short thank-you box replaces the tall form, so the page shrinks and
  // the message ends up above the screen. Bring it into view and move focus to it.
  useEffect(() => {
    if (status !== "done" || !doneRef.current) return;
    doneRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    doneRef.current.focus({ preventScroll: true });
  }, [status]);

  async function onSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (data.website) {
      setStatus("done"); // honeypot: bots see success, nothing is sent
      return;
    }
    setStatus("sending");

    const lines = [
      `Service: ${service}`,
      `Page: ${window.location.href}`,
      `Budget: ${data.budget || "Not sure yet"}`,
      `Country: ${data.country || "Not given"}`,
      ...extraFields.map((f) => `${f.label}: ${data[f.name] || "Not given"}`),
      "",
      data.message,
    ];

    try {
      const result = await emailjs.send(
        EMAILJS_SERVICE,
        EMAILJS_TEMPLATE,
        {
          from_name: data.name,
          user_email: data.email,
          user_phone_no: "N/A",
          user_company: data.country || "N/A",
          subject: `New lead: ${service} (${data.country || "country n/a"})`,
          message: lines.join("\n"),
        },
        EMAILJS_PUBLIC_KEY
      );
      if (result.status !== 200) throw new Error(result.text);
      setStatus("done");
      trackEvent("generate_lead", {
        form_service: service,
        budget: data.budget || "not_sure",
        country: data.country || "",
      });
      if (leadEvent) {
        trackEvent(leadEvent, Object.fromEntries(extraFields.map((f) => [f.name, data[f.name] || "not_given"])));
      }
    } catch (error) {
      console.error("Quote form error", error);
      setStatus("error");
    }
  }

  return (
    <section
      id="quote"
      className={`qs-quote${borderless ? " qs-quote--borderless" : ""}`}
      aria-labelledby="qs-quote-heading"
    >
      <div className="qs-quote__inner">
        <div className="qs-quote__pitch">
          <p className="qs-quote__eyebrow">{eyebrow}</p>
          <h2 id="qs-quote-heading">{status === "done" ? "Thanks, we have your request" : heading}</h2>
          <p className="qs-quote__intro">
            {status === "done"
              ? doneIntro
              : intro}
          </p>

          {showTrust && (
            <>
              <ul className="qs-quote__trust" aria-label="Why clients hire QllmSoft">
                {TRUST_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="qs-quote__risks">
                {risks.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.body}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <p className="qs-quote__hours">
            {hours || `${WORKING_HOURS.days}, ${WORKING_HOURS.local}. ${WORKING_HOURS.zones} ${WORKING_HOURS.reply}.`}
          </p>
          {sideLink ? (
            <p className="qs-quote__magnets">
              {sideLink.label}{" "}
              <a href={sideLink.href} target="_blank" rel="noopener noreferrer" data-cta-location={sideLink.location}>
                {sideLink.cta}
              </a>
              .
            </p>
          ) : (
          <p className="qs-quote__magnets">
            Not ready to talk yet? Price your idea with the{" "}
            <Link to="/software-development-cost-calculator">software cost calculator</Link> or plan it with the{" "}
            <Link to="/software-project-requirements-checklist">requirements checklist</Link>.
          </p>
          )}
        </div>

        <div className="qs-quote__card">
          {status === "done" ? (
            <div className="qs-quote__done" role="status" ref={doneRef} tabIndex={-1}>
              <p>{doneText}</p>
              <a
                className="qs-quote__wa"
                href={whatsappLink(doneWhatsApp || `Hi QllmSoft, I just sent a project request about ${service}.`)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="quote_form_success"
              >
                {doneWhatsApp ? "Send it on WhatsApp" : "Continue on WhatsApp"}
              </a>
              {doneEmail && (
                <a className="qs-quote__mail" href={doneEmail} data-cta-location="quote_form_success">
                  Send it by email
                </a>
              )}
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} className="qs-quote__form">
              <input
                type="text"
                name="website"
                className="qs-quote__hp"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <label>
                Name
                <input name="name" required autoComplete="name" />
              </label>
              <label>
                Work email
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label className="qs-quote__wide">
                {messageLabel}
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder={messagePlaceholder}
                />
              </label>
              {extraFields.map((f) => (
                <label key={f.name}>
                  {f.label} <span>(optional)</span>
                  <select name={f.name} defaultValue="">
                    <option value="">Choose one</option>
                    {f.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
              ))}
              <label>
                Budget <span>(optional)</span>
                <select name="budget" defaultValue="">
                  <option value="">Not sure yet</option>
                  {BUDGETS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </label>
              <label>
                Country <span>(optional)</span>
                <input name="country" autoComplete="country-name" defaultValue={defaultCountry} />
              </label>
              <button type="submit" className="qs-quote__submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : submitLabel}
              </button>
              {status === "error" && (
                <p role="alert" className="qs-quote__error">
                  Something went wrong on our side. Email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or{" "}
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    WhatsApp us
                  </a>
                  .
                </p>
              )}
              <p className="qs-quote__note">
                We reply from a real person, never share your details, and are happy to sign your NDA first.
                {BOOKING_URL && (
                  <>
                    {" "}Prefer to talk?{" "}
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      Book a {BOOKING_LENGTH} call
                    </a>
                    .
                  </>
                )}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
