import React, { useEffect } from 'react';
import SEO from "../components/SEO";
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { companyInfo } from '../data/mock';
import './Contact.css';
import heroVideo from "../assets/herovdTrim .mp4";
import ParticleField from "../components/ParticleField";
import QuoteForm from "../components/QuoteForm";
import { WORKING_HOURS, BOOKING_URL, BOOKING_LENGTH, whatsappLink } from "../data/leadConfig";

const Contact = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('active');
              }
            });
          },
          { threshold: 0.15 }
        );
    
        reveals.forEach((el) => observer.observe(el));
    
        return () => {
          reveals.forEach((el) => observer.unobserve(el));
        };
      }, []);



  useEffect(() => {
  const els = document.querySelectorAll(".cost-calculator-page .reveal");

  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("active"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  els.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}, []);

  return (
    <>
    <SEO
  title="Contact QllmSoft | Get a Free Software Project Estimate"
  description="Tell us what you want to build and get a rough cost and timeline within 1 business day. WhatsApp, email or the short form. NDA on request."
  url="https://qllmsoft.com/contact"
  image="https://qllmsoft.com/images/qllmsoft-web-desktop-mobile-app-logo-hd.jpg"
  schema={{
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "url": "https://qllmsoft.com/contact",
    "name": "Contact QllmSoft",
    "mainEntity": {
      "@type": "Organization",
      "@id": "https://qllmsoft.com/#organization",
      "name": "QllmSoft",
      "url": "https://qllmsoft.com",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "email": companyInfo.email,
        "telephone": "+923348229288",
        "availableLanguage": ["English", "Urdu"],
        "hoursAvailable": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
          "opens": "09:00",
          "closes": "18:00"
        }
      }
    }
  }}
/>
    <main className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero reveal">
        <video
          className="contact-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="contact-hero-grid" aria-hidden="true" />
        <ParticleField
          palette="dark"
          density={8000}
          className="contact-hero-particles"
        />
        <div className="container">
          <span className="contact-hero-eyebrow">Let’s talk about your project</span>
          <h1>Contact QllmSoft</h1>
          <p>
            Tell us what is slowing the business down, what you need to launch,
            or which system needs replacing. Within one business day you get a
            reply from a person, with questions or a rough cost and timeline.
          </p>
        </div>
      </section>

      <QuoteForm
        service="Contact page"
        heading="Tell us about your project"
        intro="Four quick fields. You get a reply within 1 business day with questions or a rough cost and timeline. No sales call needed, and we will sign your NDA first if you prefer."
      />

      {/* Contact Content */}
      <section className="section contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info">
              <h2 className="contact-info-title">Other ways to reach us</h2>
              <p className="contact-info-subtitle">
                Prefer to talk first? WhatsApp is the fastest route during our working
                day. Email works any time; we answer it the next working morning.
              </p>

              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <MapPin size={22} />
                  </div>
                  <div className="contact-item-content">
                    <h4>Our Location</h4>
                    <p>{companyInfo.address}</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Phone size={22} />
                  </div>
                  <div className="contact-item-content">
                    <h4>WhatsApp or phone</h4>
                    <a href={whatsappLink("Hi QllmSoft, I would like to discuss a project.")} target="_blank" rel="noopener noreferrer" data-cta-location="contact_details">
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Mail size={22} />
                  </div>
                  <div className="contact-item-content">
                    <h4>Email Address</h4>
                    <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
                    <p>Also reaches us: <a href={`mailto:${companyInfo.altEmail}`}>{companyInfo.altEmail}</a></p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Clock size={22} />
                  </div>
                  <div className="contact-item-content">
                    <h4>Working Hours</h4>
                    <p>{WORKING_HOURS.days}, {WORKING_HOURS.local}</p>
                    <p>{WORKING_HOURS.overlap}</p>
                    {BOOKING_URL && (
                      <p>
                        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a {BOOKING_LENGTH} discovery call</a>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Map (moved here when the old form was replaced by the quote form above) */}
            <div className="contact-form-wrapper">
              <h2 className="form-title">Where we are</h2>
              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3363.7797506848396!2d73.95391807621754!3d32.68940817369274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f9aa6cb3e73f7%3A0x7eb6c67a38fde1f7!2sCamping%20Ground%20lalamusa!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                  width="100%"
                  height="380"
                  style={{ border: 0, borderRadius: '8px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="QllmSoft Location"
                ></iframe>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
    </>
  );
};

export default Contact;
