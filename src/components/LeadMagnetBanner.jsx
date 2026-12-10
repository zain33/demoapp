import React from "react";
import { Link } from "react-router-dom";
import "./LeadMagnetBanner.css";

/**
 * Drop this into existing pages (Home, Services, About, blog posts) to
 * cross-promote a lead magnet without duplicating its full content.
 *
 * Usage:
 *   <LeadMagnetBanner variant="calculator" />
 *   <LeadMagnetBanner variant="checklist" />
 */
const MAGNETS = {
  calculator: {
    eyebrow: "Free Tool",
    title: "What Would Your Software Project Cost?",
    desc: "Answer a few questions and get an instant price range and typical timeline. No call required to see your range.",
    to: "/software-development-cost-calculator",
    cta: "Calculate My Project Cost",
  },
  checklist: {
    eyebrow: "Free Download",
    title: "The Requirements Checklist We Use Internally",
    desc: "15 questions worth answering before you brief any development team, so you don't pay for scope creep later.",
    to: "/software-project-requirements-checklist",
    cta: "Get the Checklist",
  },
};

const LeadMagnetBanner = ({ variant = "calculator" }) => {
  const magnet = MAGNETS[variant];
  if (!magnet) return null;

  return (
    <section className="lead-magnet-banner reveal" aria-label={magnet.title}>
      <div className="container">
        <div className="lmb-card">
          <div className="lmb-content">
            <span className="lmb-eyebrow">{magnet.eyebrow}</span>
            <h3>{magnet.title}</h3>
            <p>{magnet.desc}</p>
            <Link to={magnet.to} className="lmb-cta">
              {magnet.cta}
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="lmb-cta-arrow"
              >
                <path d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5" />
              </svg>
            </Link>
          </div>
          <div className={`lmb-visual lmb-visual-${variant}`} aria-hidden="true">
            <span className="lmb-orbit lmb-orbit-one" />
            <span className="lmb-orbit lmb-orbit-two" />
            <div className="lmb-glass-panel">
              <div className="lmb-panel-top">
                <span className="lmb-panel-mark" />
                <span className="lmb-panel-label">
                  {variant === "calculator" ? "Project snapshot" : "Project brief"}
                </span>
                <span className="lmb-panel-dots">•••</span>
              </div>
              <div className="lmb-panel-content">
                <span className="lmb-panel-caption">
                  {variant === "calculator" ? "A clearer starting point" : "Start with the right questions"}
                </span>
                <div className="lmb-panel-line lmb-panel-line-long" />
                <div className="lmb-panel-line lmb-panel-line-short" />
                <div className="lmb-panel-stats">
                  <span><i /> Scope</span>
                  <span><i /> Timeline</span>
                  <span><i /> Budget</span>
                </div>
              </div>
            </div>
            <span className="lmb-float-chip">
              <span className="lmb-chip-check">✓</span>
              {variant === "calculator" ? "Instant estimate" : "15 useful prompts"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnetBanner;
