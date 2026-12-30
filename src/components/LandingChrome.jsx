import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/qllmsoft-web-desktop-mobile-app-logo.webp";
import { CONTACT_EMAIL, CONTACT_PHONE } from "../data/leadConfig";
import "./LandingChrome.css";

/**
 * Campaign landing pages use this slim header and footer instead of the site
 * menu, so the form is the only next step. Text and button per page.
 */
export const LANDING_PAGES = {
  "/inventory-management-software-uae": { cta: "Send my stock sheet", location: "uae_header" },
};

export function LandingHeader({ page }) {
  return (
    <header className="lp-header">
      <div className="lp-header__bar">
        <Link to="/" aria-label="QllmSoft home">
          <img src={logo} alt="QllmSoft" />
        </Link>
        <Link to="/contact#quote" className="lp-header__cta" data-quote-link data-cta-location={page.location}>
          {page.cta}
        </Link>
      </div>
    </header>
  );
}

export function LandingFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-footer__inner">
        <p>
          QllmSoft, Lalamusa, Punjab, Pakistan. <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>,{" "}
          <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{CONTACT_PHONE}</a>
        </p>
        <p>
          <Link to="/about">About us</Link>
          <Link to="/privacy-policy">Privacy policy</Link>
          <Link to="/terms-of-services">Terms</Link>
        </p>
      </div>
    </footer>
  );
}
