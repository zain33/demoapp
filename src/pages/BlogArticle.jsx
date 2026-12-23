import React from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Calendar, ArrowLeft, User, Tag } from "lucide-react";
import blogPostsData from "../data/blogPostsData";
import "./BlogArticle.css";
import SEO from "../components/SEO";
import {
  authorsData,
  DEFAULT_AUTHOR,
  articleAuthorSchema,
} from "../data/authorsData";
import { ArticleServiceLink } from "../components/RelatedReading";
import redirects from "../data/redirects.json";
import { CONTACT_EMAIL, CONTACT_PHONE } from "../data/leadConfig";
import { buildFAQSchema } from "../data/schema";

const MERGED = Object.fromEntries(
  redirects.merges.filter((m) => m.enabled).map((m) => [m.from, m.to])
);

/* Keep people's names on one line in the hero, so a title such as
   "QllmSoft Founder Zain Ul Abedin at ..." never breaks as "Zain Ul / Abedin"
   on a phone. Covers every author name; add other names here if needed. */
const UNBREAKABLE_NAMES = Object.values(authorsData).map((a) => a.name);
const NAME_PATTERN = new RegExp(
  `(${UNBREAKABLE_NAMES.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`
);
const keepNamesTogether = (text) =>
  typeof text === "string"
    ? text.split(NAME_PATTERN).map((part, i) =>
        UNBREAKABLE_NAMES.includes(part) ? (
          <span key={i} className="no-break">{part}</span>
        ) : (
          part
        )
      )
    : text;

const SectionListItem = ({ text }) => <li>{text}</li>;

const SectionParagraph = ({ text }) => {
  const isWorkflow =
    typeof text === "string" &&
    text.includes("Plan → Code → Test → Build → Deploy → Monitor");

  if (!isWorkflow) {
    return <p>{text}</p>;
  }

  const steps = text.split("→").map((s) => s.trim());

  return (
    <div className="workflow-inline">
      {steps.map((step) => (
        <span key={step} className="workflow-chip">
          {step}
        </span>
      ))}
    </div>
  );
};

const BlogSection = ({ heading, paragraphs, list, html, table, detailedList }) => (
  <div className="blog-article-section">
    {heading && <h2>{heading}</h2>}

    {html && <div dangerouslySetInnerHTML={{ __html: html }} />}

    {!html && (
      <>
        {paragraphs &&
          paragraphs.map((p, i) => <SectionParagraph key={i} text={p} />)}

        {detailedList && (
          <div className="detailed-blog-list">
            {detailedList.map((item, itemIdx) => (
              <div key={itemIdx} className="detailed-blog-card">
                <h3 className="detailed-blog-card__name">{item.name}</h3>
                <p className="detailed-blog-card__hub">
                  HUB: {item.hub}
                </p>
                <p className="detailed-blog-card__specialties">
                  <strong>Specialties:</strong> {item.specialties}
                </p>
                <p className="detailed-blog-card__insight">
                  "{item.insight}"
                </p>
              </div>
            ))}
          </div>
        )}

        {list && (
          <ul className="blog-article-list">
            {list.map((item, i) => (
              <SectionListItem key={i} text={item} />
            ))}
          </ul>
        )}
      </>
    )}

    {table && (
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              {table.headers.map((header, i) => (
                <th key={i}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);

// Sidebar call to action written per topic, so 30+ posts do not repeat one line.
const SIDEBAR_CTA = {
  Development: ["Have a build in mind?", "Tell us what it needs to do and get a rough cost and timeline within one business day."],
  eCommerce: ["Outgrowing your store?", "Tell us where it hurts and we will say whether to optimise, extend or rebuild."],
  Outsourcing: ["Thinking about an offshore team?", "Tell us the role or project and we will reply with rates, availability and a plan."],
  "Hiring Guide": ["Need a developer you can trust?", "Tell us the role and we will introduce a vetted engineer and a paid trial plan."],
  Hiring: ["Need a developer you can trust?", "Tell us the role and we will introduce a vetted engineer and a paid trial plan."],
  "Document Management": ["Drowning in shared drives?", "See how QllmDocs or a custom document workflow would fit the way your team files and finds things."],
  "Pricing Guide": ["Want a number for your project?", "Describe it in a few lines and get an estimate, not a sales call."],
  "Mobile Development": ["Planning an app?", "Share the idea and we will send a realistic cost and timeline for the first release."],
  "Education Tech": ["Running a school or EdTech product?", "Tell us which workflow costs your staff the most time and we will suggest where to start."],
  "AI & Innovation": ["Considering AI for a real workflow?", "Tell us the problem and the data you have, and we will suggest a small pilot."],
  "Healthcare AI": ["Considering AI for your practice?", "Tell us the workflow and the safeguards you need, and we will suggest a small, safe pilot."],
  "Legacy Modernization": ["Stuck on an old system?", "Tell us what it runs on and we will outline a safe path off it, one phase at a time."],
};
const sidebarCta = (category) => {
  const [title, text] = SIDEBAR_CTA[category] || ["Working on something similar?", "Tell us about it and get a free estimate within one business day."];
  return { title, text };
};

const BlogArticle = () => {
  const { slug } = useParams();
  const post = blogPostsData[slug];

  // Posts merged into a service page (the server sends a 301; this covers
  // in-app navigation and stale links).
  const mergedInto = MERGED[`/blog/${slug}`];
  if (mergedInto) {
    return <Navigate to={mergedInto} replace />;
  }

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const SITE = "https://qllmsoft.com";
  const abs = (src) =>
    !src ? undefined : /^(https?:|data:)/.test(src) ? src : `${SITE}${src}`;

  const authorSlug = post.author || DEFAULT_AUTHOR;
  const author = authorsData[authorSlug] || authorsData[DEFAULT_AUTHOR];

  // Posts with a visible `faqs` list generate their FAQ schema from it, so the
  // markup can never drift from what readers see.
  const schemas = (post.schemas || [])
    .filter((s) => !(post.faqs?.length && s["@type"] === "FAQPage"))
    .map((s) =>
      ["Article", "TechArticle"].includes(s["@type"])
        ? {
            ...s,
            headline: post.title,
            description: post.description,
            author: articleAuthorSchema(authorSlug),
            image: [abs(post.image), abs(post.secondaryImage)].filter(Boolean),
            ...(post.updatedISO && { dateModified: post.updatedISO }),
            ...(post.summary && { abstract: post.summary }),
          }
        : s
    );
  if (post.faqs?.length) schemas.push(buildFAQSchema(post.faqs));

  const sections = post.sections || [];

  return (
    <main
      className={`blog-article-page${
        slug === "role-based-vs-policy-based-authorization-asp-net-core"
          ? " blog-article-page--role-policy"
          : ""
      }`}
    >
      <SEO
        title={post.seoTitle || post.title}
        description={post.description}
        url={post.canonicalUrl}
        image={abs(post.image)}
        schema={schemas[0]}
        type="article"
        robots={post.noindex ? "noindex, follow" : undefined}
      />

      {schemas.slice(1).map((additionalSchema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(additionalSchema)}
        </script>
      ))}

      {/* Hero Section */}
      <section className="blog-article-hero">
        <div className="container">
          <Link to="/blog" className="back-to-blog">
            <ArrowLeft size={18} />
            Back to Blog
          </Link>
          <div className="blog-article-meta">
            <span className="blog-article-category">
              <Tag size={14} />
              {post.category}
            </span>
            <span className="blog-article-date">
              <Calendar size={14} />
              {post.date}
              {post.dateModified && post.dateModified !== post.date && (
                <> · Updated {post.dateModified}</>
              )}
            </span>
            <span className="blog-article-author">
              <User size={14} />
              <Link to={`/author/${author.slug}`} rel="author">
                {author.name}
              </Link>
            </span>
          </div>
          <h1>{keepNamesTogether(post.title)}</h1>
          <p className="blog-article-description">{keepNamesTogether(post.description)}</p>
        </div>
      </section>

      {/* Article Content */}
      <section className="blog-article-content">
        <div className="container">
          <div className="blog-article-layout">
            {/* Main Content */}
            <article className="blog-article-main">
              {(post.summary || post.keyTakeaways) && (
                <aside className="blog-short-answer" aria-label="The short answer">
                  <p className="blog-short-answer__label">The short answer</p>
                  {post.summary && <p>{post.summary}</p>}
                  {post.keyTakeaways && (
                    <ul>
                      {post.keyTakeaways.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                </aside>
              )}
              {sections[0] && <BlogSection {...sections[0]} />}

              {/* SECOND IMAGE */}
              {post.secondaryImage && (
                <figure className="blog-inline-editorial-image">
                  <img
                    src={post.secondaryImage}
                    alt={post.secondaryImageMeta?.alt || post.title}
                    loading="lazy"
                    className="blog-inline-editorial-image__img"
                  />

                  {post.secondaryImageMeta?.caption && (
                    <figcaption className="editorial-caption">
                      {post.secondaryImageMeta.caption}
                    </figcaption>
                  )}
                </figure>
              )}

              {sections.slice(1).map((section, index) => (
                <BlogSection key={index} {...section} />
              ))}

              {post.faqs?.length > 0 && (
                <section id="faq" className="blog-article-section blog-faq" aria-labelledby="blog-faq-heading">
                  <h2 id="blog-faq-heading">Frequently asked questions</h2>
                  {post.faqs.map((f) => (
                    <div key={f.q} className="blog-faq__item">
                      <h3>{f.q}</h3>
                      <p>{f.a}</p>
                    </div>
                  ))}
                </section>
              )}

              <ArticleServiceLink slug={slug} />

              {/* Author box */}
              <aside className="author-box">
                <img
                  src={author.image}
                  alt={author.name}
                  width="72"
                  height="72"
                  loading="lazy"
                />
                <div>
                  <p className="author-box__label">Written by</p>
                  <h3>
                    <Link to={`/author/${author.slug}`} rel="author">
                      {author.name}
                    </Link>
                  </h3>
                  <p className="author-box__title">{author.jobTitle}, QllmSoft</p>
                  <p>{author.bio}</p>
                </div>
              </aside>
            </article>

            {/* Sidebar */}
            <aside className="blog-article-sidebar">
              <div className="sidebar-image">
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>

              <div className="sidebar-cta">
                <h3>{sidebarCta(post.category).title}</h3>
                <p>{sidebarCta(post.category).text}</p>
                <Link to="/contact" className="btn btn-primary">
                  Get a free estimate
                </Link>
              </div>

              <div className="sidebar-contact">
                <h4>Quick Contact</h4>
                <p>
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </p>
                <p>
                  <strong>WhatsApp:</strong>{" "}
                  <a href={`https://wa.me/${CONTACT_PHONE.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                    {CONTACT_PHONE}
                  </a>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="blog-article-cta">
        <div className="container">
          <h2>Need Expert Software Development?</h2>
          <p>
            Partner with QllmSoft for reliable, scalable, and innovative
            solutions.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Get a free estimate
          </Link>
        </div>
      </section>
    </main>
  );
};

export default BlogArticle;