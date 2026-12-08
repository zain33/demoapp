import React from 'react';
import SEO from "../components/SEO";
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import blogPostsData from '../data/blogPostsData';
import redirects from '../data/redirects.json';
import './Blog.css';
import { schemaOrganization } from "../data/schema";
import heroVideo from "../assets/herovdTrim .mp4";
import ParticleField from "../components/ParticleField";

/* Blog Card */
const BlogCardItem = ({ slug, post, priority }) => {
  return (
    <article className="blog-card">
      <div className="blog-card-image">
        <img
          src={post.image}
          alt={post.title}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
        />
        <span className="blog-card-category">{post.category}</span>
      </div>

      <div className="blog-card-content">
        <div className="blog-card-meta">
          <span className="blog-card-date">
            <Calendar size={14} />
            {post.date}
          </span>
        </div>

        <h3 className="blog-card-title">
          <Link to={`/blog/${slug}`}>{post.title}</Link>
        </h3>

        <p className="blog-card-description">{post.description}</p>

        <Link to={`/blog/${slug}`} className="blog-card-link">
          Read More <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
};
const orgSchema = schemaOrganization;
const REDIRECTED_POSTS = new Set([
  "outsource-software-development-to-pakistan",
  "ai-powered-software-solutions",
  "education-software-development-pakistan",
  "hire-angular-developers-pakistan",
  // Posts merged into service pages (src/data/redirects.json, SEO plan P2)
  ...redirects.merges
    .filter((m) => m.enabled && m.from.startsWith("/blog/"))
    .map((m) => m.from.slice(6)),
]);

const Blog = () => {
  const blogPosts = Object.entries(blogPostsData)
    .filter(([slug]) => !REDIRECTED_POSTS.has(slug))
    .sort(([, a], [, b]) => new Date(b.date) - new Date(a.date));

  return (
    <>
    
   <SEO
    title="Software Development Blog: .NET, AI, APIs & Costs | QllmSoft"
    description="Software development guides on .NET, APIs, AI document search, mobile apps and project costs, written by the QllmSoft engineers who build them."
    url="https://qllmsoft.com/blog"
    image="https://qllmsoft.com/og-blog.jpg"
    schema={{
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "QllmSoft Technical Insights",
      "url": "https://qllmsoft.com/blog",
      "publisher": {
        "@type": "Organization",
        "name": "QllmSoft",
        "url": "https://qllmsoft.com"
      }
    }}
  />

    <main className="blog-page">
      {/* Hero Section */}
      <section className="blog-hero">
        <video
          className="blog-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="blog-hero-grid" aria-hidden="true" />
        <ParticleField
          palette="dark"
          density={8000}
          className="blog-hero-particles"
        />
        <div className="container">
          <h1>Software development insights for practical business decisions</h1>
          <p>
            Explore practical, real world advice on how to plan, buy, build, and improve software without the guesswork. Every article links technical choices directly to delivery risk, operating costs, security, and the business results you actually care about.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section blog-grid-section">
        <div className="container">
          <div className="section-title">
            <h2>Latest Articles</h2>
            <p>Browse technical explainers, implementation guides, and Pakistan-focused software advice.</p>
          </div>

          <div className="blog-grid">
            {blogPosts.map(([slug, post], index) => (
              <BlogCardItem
                key={slug}
                slug={slug}
                post={post}
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section newsletter-section bg-light">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h2>Subscribe to Our Newsletter</h2>
              <p>
                Get the latest articles, tips, and industry insights delivered
                straight to your inbox.
              </p>
            </div>

            <form
              className="newsletter-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email address"
                className="newsletter-input"
                required
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Need Expert Software Development?</h2>
            <p>Let us help you build innovative solutions for your business</p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
    </>
  );
};

export default Blog;
