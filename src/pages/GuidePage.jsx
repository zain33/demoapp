import React, { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { buildBreadcrumb, buildFAQSchema, buildServiceSchema } from "../data/schema";
import { scrollToQuote } from "../components/QuoteForm";
import { trackEvent } from "../lib/analytics";
import "./GuidePage.css";

const SITE = "https://qllmsoft.com";

/**
 * Template for the buyer-intent landing pages and guides from the
 * competitor-gap plan. Each page is a plain data object in
 * src/data/guidePages.jsx, so copy can change without touching layout.
 * The inline quote form is added by App.js above the footer.
 */
function Section({ section }) {
  const { id, heading, kicker, body, list, steps, table, cards, callout, note } = section;
  return (
    <section className="gp-section" id={id} aria-labelledby={`${id}-h`}>
      {kicker && <p className="gp-kicker">{kicker}</p>}
      <h2 id={`${id}-h`}>{heading}</h2>
      {body && body.map((p, i) => <p key={i}>{p}</p>)}

      {list && (
        <ul className="gp-list">
          {list.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}

      {steps && (
        <ol className="gp-steps">
          {steps.map((s, i) => (
            <li key={i}>
              <span className="gp-steps__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      )}

      {cards && (
        <div className="gp-cards">
          {cards.map((c, i) => (
            <article key={i} className={`gp-card ${c.highlight ? "gp-card--hl" : ""}`}>
              {c.tag && <span className="gp-card__tag">{c.tag}</span>}
              <h3>{c.title}</h3>
              {c.price && <p className="gp-card__price">{c.price}</p>}
              <p>{c.body}</p>
              {c.points && (
                <ul>
                  {c.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      )}

      {table && (
        <div className="gp-table-wrap">
          <table className="gp-table">
            {table.caption && <caption>{table.caption}</caption>}
            <thead>
              <tr>
                {table.headers.map((h) => (
                  <th key={h} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) =>
                    j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {callout && <aside className="gp-callout">{callout}</aside>}
      {note && <p className="gp-note">{note}</p>}
    </section>
  );
}

function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="gp-section gp-faq" aria-labelledby="gp-faq-h">
      <h2 id="gp-faq-h">Questions buyers ask us</h2>
      {items.map((item, i) => (
        <div key={item.q} className={`gp-faq__item ${open === i ? "is-open" : ""}`}>
          <h3>
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>{item.q}</span>
              <span aria-hidden="true">{open === i ? "−" : "+"}</span>
            </button>
          </h3>
          {/* Answers stay in the DOM so the prerendered HTML carries them. */}
          <div className="gp-faq__a" hidden={open !== i}>
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default function GuidePage({ page }) {
  const url = `${SITE}${page.path}`;
  const schemas = [
    buildBreadcrumb([
      { name: "Home", url: `${SITE}/` },
      ...(page.parent ? [{ name: page.parent.name, url: `${SITE}${page.parent.path}` }] : []),
      { name: page.breadcrumb, url },
    ]),
    {
      "@context": "https://schema.org",
      "@type": page.kind === "guide" ? "Article" : "WebPage",
      "@id": `${url}#page`,
      url,
      headline: page.h1,
      name: page.title,
      description: page.description,
      inLanguage: "en",
      datePublished: page.published,
      dateModified: page.updated,
      isPartOf: { "@id": `${SITE}/#website` },
      publisher: { "@id": `${SITE}/#organization` },
      ...(page.kind === "guide" && { author: { "@id": `${SITE}/#organization` } }),
    },
  ];
  if (page.service) {
    schemas.push(
      buildServiceSchema({
        id: `${url}#service`,
        name: page.service,
        description: page.description,
        url,
      })
    );
  }
  if (page.faqs?.length) schemas.push(buildFAQSchema(page.faqs));
  if (page.extraSchema) schemas.push(...page.extraSchema);

  const onPrimary = (event) => {
    if (scrollToQuote()) {
      event.preventDefault();
      trackEvent("form_cta_click", { cta_location: "guide_hero" });
    }
  };

  return (
    <>
      <SEO
        title={page.title}
        description={page.description}
        url={url}
        image={`${SITE}/images/qllmsoft-web-desktop-mobile-app-logo-hd.jpg`}
        type={page.kind === "guide" ? "article" : "website"}
        schema={schemas}
      />
      <main className="gp-page" id="main-content">
        <header className="gp-hero">
          <div className="gp-wrap">
            <nav className="gp-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              {page.parent && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link to={page.parent.path}>{page.parent.name}</Link>
                </>
              )}
              <span aria-hidden="true">/</span>
              <span aria-current="page">{page.breadcrumb}</span>
            </nav>
            <p className="gp-eyebrow">{page.eyebrow}</p>
            <h1>{page.h1}</h1>
            <p className="gp-lede">{page.lede}</p>
            {page.heroPoints && (
              <ul className="gp-hero__points">
                {page.heroPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
            <div className="gp-hero__ctas">
              {page.ctaHref ? (
                <a href={page.ctaHref} className="gp-btn" target="_blank" rel="noopener noreferrer" data-cta-location="guide_hero">
                  {page.cta}
                </a>
              ) : (
                <a href="/contact#quote" className="gp-btn" onClick={onPrimary}>
                  {page.cta || "Get a free estimate"}
                </a>
              )}
              {page.secondaryCta && (
                <Link to={page.secondaryCta.to} className="gp-btn gp-btn--ghost">
                  {page.secondaryCta.label}
                </Link>
              )}
            </div>
            <p className="gp-updated">
              {page.kind === "guide" ? "Written by the QllmSoft team. " : ""}
              Last reviewed {page.updatedLabel}.
            </p>
          </div>
        </header>

        <div className="gp-wrap gp-layout">
          <article className="gp-body">
            {page.summary && (
              <aside className="gp-summary" aria-label="In short">
                <p className="gp-summary__label">In short</p>
                <p>{page.summary}</p>
              </aside>
            )}
            {page.sections.map((s) => (
              <Section key={s.id} section={s} />
            ))}
            {page.faqs?.length > 0 && <Faq items={page.faqs} />}
            {page.sources && (
              <section className="gp-section gp-sources" aria-labelledby="gp-src-h">
                <h2 id="gp-src-h">Sources and further reading</h2>
                <ul>
                  {page.sources.map(([href, label]) => (
                    <li key={href}>
                      <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>

          <aside className="gp-aside" aria-label="On this page and related pages">
            <div className="gp-aside__box">
              <p className="gp-aside__title">On this page</p>
              <ol>
                {page.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.short || s.heading}</a>
                  </li>
                ))}
              </ol>
            </div>
            {page.related && (
              <div className="gp-aside__box">
                <p className="gp-aside__title">Related</p>
                <ul>
                  {page.related.map(([to, label]) => (
                    <li key={to}>
                      <Link to={to}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </main>
    </>
  );
}
