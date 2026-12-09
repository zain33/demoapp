import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { trackEvent } from "../lib/analytics";
import { WORKING_HOURS, whatsappLink } from "../data/leadConfig";
import { scrollToQuote } from "./QuoteForm";
import "./StickyContact.css";

/**
 * One floating button with two choices: WhatsApp (Gulf, UK and EU visitors
 * use it a lot) and the quote form (US buyers usually prefer a form).
 * The WhatsApp message names the page the visitor was reading.
 */
export default function StickyContact() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (event.type === "keydown" && event.key !== "Escape") return;
      if (event.type === "pointerdown" && rootRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const toggle = () => {
    setOpen((was) => {
      if (!was) trackEvent("cta_open", { cta_location: "sticky" });
      return !was;
    });
  };

  const onWhatsApp = (event) => {
    const page = (document.title || "").split("|")[0].trim() || "your website";
    const message = `Hi QllmSoft, I found you on the "${page}" page and I would like to discuss a project.`;
    event.currentTarget.href = whatsappLink(message);
    trackEvent("whatsapp_click", { cta_location: "sticky" });
  };

  const onEstimate = (event) => {
    event.preventDefault();
    setOpen(false);
    trackEvent("form_cta_click", { cta_location: "sticky" });
    if (!scrollToQuote()) navigate("/contact#quote");
  };

  return (
    <div className="qs-sticky" ref={rootRef}>
      <div id="qs-sticky-menu" className="qs-sticky__menu" hidden={!open}>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onWhatsApp}
          data-tracked="true"
          className="qs-sticky__option qs-sticky__option--wa"
        >
          <span className="qs-sticky__label">WhatsApp us</span>
          <small>Replies within working hours ({WORKING_HOURS.shortDays}, PKT)</small>
        </a>
        <a href="/contact#quote" onClick={onEstimate} className="qs-sticky__option">
          <span className="qs-sticky__label">Get a free estimate</span>
          <small>{WORKING_HOURS.reply}</small>
        </a>
      </div>
      <button
        type="button"
        className="qs-sticky__btn"
        aria-expanded={open}
        aria-controls="qs-sticky-menu"
        onClick={toggle}
      >
        <i className="fab fa-whatsapp" aria-hidden="true" />
        <span>{open ? "Close" : "Talk to us"}</span>
      </button>
    </div>
  );
}
