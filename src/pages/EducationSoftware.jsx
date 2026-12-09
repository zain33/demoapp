/**
 * EducationSoftware.jsx
 * TARGET KEYWORDS:
 *  Primary:   education software development Pakistan
 *             school management software Pakistan
 *  Secondary: LMS development Pakistan, eLearning platform development Pakistan,
 *             student management system Pakistan, custom education app development Pakistan,
 *             online classes software Pakistan, education app development company Pakistan
 */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useInView } from "react-intersection-observer";
import "./IndustryPage.css";
import "animate.css";
import TestimonialSection from "../components/TestimonialSection";
import FounderNote from "../components/FounderNote";
import { schemaOrganization, FACTS } from "../data/schema";

const PAGE_URL = "https://qllmsoft.com/education-software-development-pakistan";
const OG_IMAGE =
  "https://qllmsoft.com/images/qllmsoft-web-desktop-mobile-app-logo-hd.jpg";

const IconBook = ({ s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);
const IconVideo = ({ s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polygon points="23 7 16 12 23 17 23 7" />
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
  </svg>
);
const IconBarChart = ({ s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
    <line x1="2" y1="20" x2="22" y2="20" />
  </svg>
);
const IconUsers = ({ s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const IconDollarSign = ({ s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);
const IconShield = ({ s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const IconCpu = ({ s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M15 2v2M9 2v2M2 9h2M2 15h2M22 9h-2M22 15h-2M15 22v-2M9 22v-2" />
  </svg>
);
const IconSmartphone = ({ s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);
const IconCheck = ({ s = 16 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const IconTrending = ({ s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);
const IconZap = ({ s = 24 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const orgSchema = schemaOrganization;
const schemaService = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Education Software Development & EdTech Engineering",
  name: "Custom Education Software Development Services",
  description:
    "QllmSoft engineers custom education software solutions and cloud native EdTech platforms. We build multi tenant school management hubs, custom LMS platforms, offline first eLearning mobile apps, and secure student analytics engines for global academic institutions and scaling startups.",
  provider: {
    "@type": "Organization",
    name: "QllmSoft",
    url: "https://qllmsoft.com",
  },
  areaServed: [
    "Pakistan",
    "United States",
    "United Kingdom",
    "UAE",
    "Saudi Arabia",
  ],
  url: PAGE_URL,
};
const schemaBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://qllmsoft.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://qllmsoft.com/services",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Education Software Development Pakistan",
      item: PAGE_URL,
    },
  ],
};
const FAQ_DATA = [
  {
    q: "What education software does QllmSoft build?",
    a: "School and campus management systems, custom learning management systems, virtual classroom tools, learning apps for students and parents, progress dashboards and fee management with online payments. Most clients start with one of these and connect the others later.",
  },
  {
    q: "How is custom education software different from an off-the-shelf product?",
    a: "A packaged product asks your institution to follow its workflow. A custom system follows yours: your grading scheme, your fee rules and discounts, your approval steps. You also own the code and the data, so there is no per-student licence that grows every year. The trade-off is a larger first investment, which is why we only recommend custom when a packaged tool genuinely does not fit.",
  },
  {
    q: "Can you build an LMS for a university or a large corporate training team?",
    a: "Yes. We design the LMS for the number of learners you expect at your busiest moment, not your average day, and load-test it before launch. Course builders, quizzes, gradebooks, certificates and SCORM, xAPI or LTI content are all standard parts of the build.",
  },
  {
    q: "Do your learning apps work on a poor internet connection?",
    a: "They are built offline-first. Lessons, assignments and attendance are stored on the phone and sync when the connection returns, and large videos can be downloaded on Wi-Fi in advance. Students on patchy mobile data can keep working instead of watching a loading spinner.",
  },
  {
    q: "How long does an education software project take?",
    a: "A focused first release, such as admissions with attendance or an LMS for one programme, usually takes around three to four months. A multi-campus system with fees, exams and apps is delivered in phases over a longer period. We plan releases around your academic calendar so nothing major changes during exams.",
  },
  {
    q: "Can the system connect to our existing ERP, accounting or payment tools?",
    a: "Yes. We connect to existing student systems, accounting software and payment providers such as JazzCash, Easypaisa, Stripe and PayPal through their APIs. Where an older system has no API, a scheduled, validated file import is often the safer route.",
  },
  {
    q: "How do you protect student data?",
    a: "Every user sees only what their role needs, data is encrypted in transit and at rest, and sensitive actions are written to an audit log. We design for the privacy rules your institution works under, such as GDPR in Europe or FERPA in the US, and document how the system supports them. Your institution remains responsible for its own legal compliance.",
  },
  {
    q: "How do you move our old records into the new system?",
    a: "We map each field from the old database or spreadsheets to the new system, clean duplicates and gaps with your staff, and run test imports until the counts and totals match. Only then do we schedule a cutover date, usually between terms, with the old system kept read-only as a fallback.",
  },
  {
    q: "What support do you provide after launch?",
    a: "Every launch includes a settling-in period where we fix issues quickly and tune performance as real users arrive. After that you can choose a monthly support plan, an hourly arrangement or a dedicated developer, depending on how much new work you expect each term.",
  },
  {
    q: "What is the difference between an LMS and a student information system?",
    a: "An LMS runs teaching: courses, assignments, quizzes and progress. A student information system holds the official record: admissions, attendance, results and fees. Most institutions need both, and the real value comes from connecting them so a student enrolled in one appears in the right courses in the other automatically.",
  },
  {
    q: "Should we use Moodle or build a custom LMS?",
    a: "Moodle is a good choice when your teaching needs are standard and someone can host and update it. A custom build makes sense when your fee rules, reporting, branding or the link to your student records are unusual enough that you would otherwise be maintaining a heavily modified Moodle.",
  },
  {
    q: "How do we get teachers to actually use the new system?",
    a: "Involve a few teachers while the requirements are written, keep everyday tasks such as marking attendance down to a few taps, train with their real classes rather than demo data, name a champion in each department, and retire the old paper or spreadsheet route once the new one is stable.",
  },
];

const schemaFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_DATA.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};
const schemaWebPage = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Custom Education Software Development Services',
  url: PAGE_URL,
  description: 'QllmSoft engineers custom education software solutions and cloud native EdTech platforms. We build multi tenant school management hubs, custom LMS platforms, offline first eLearning mobile apps, and secure student analytics engines for global academic institutions and scaling startups.',
  publisher: { '@type': 'Organization', name: 'QllmSoft' },
};

const FAQItem = ({ faq, index }) => {
  const [open, setOpen] = useState(false);
  const id = `ed-faq-${index}`;
  return (
    <div
      className={`faq-item ${open ? "faq-item--open" : ""}`}
      itemScope
      itemProp="mainEntity"
      itemType="https://schema.org/Question"
    >
      <button
        className="faq-question"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        itemProp="name"
      >
        <span>{faq.q}</span>
        <span className="faq-icon" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div
          id={id}
          className="faq-answer"
          itemScope
          itemProp="acceptedAnswer"
          itemType="https://schema.org/Answer"
        >
          <p itemProp="text">{faq.a}</p>
        </div>
      )}
    </div>
  );
};

const EducationSoftware = () => {
  const { ref: svRef, inView: svInView } = useInView({
    triggerOnce: true,
    threshold: 0.08,
  });
  const { ref: whyRef, inView: whyInView } = useInView({
    triggerOnce: true,
    threshold: 0.08,
  });
  const { ref: procRef, inView: procInView } = useInView({
    triggerOnce: true,
    threshold: 0.08,
  });
  const { ref: clientRef, inView: clientInView } = useInView({
    triggerOnce: true,
    threshold: 0.08,
  });
  const { ref: revRef, inView: revInView } = useInView({
    triggerOnce: true,
    threshold: 0.08,
  });

  return (
    <>
      <Helmet>
        <title>
          Education Software Development: LMS & EdTech | QllmSoft
        </title>
        <meta
          name="description"
          content="Education software development: custom LMS platforms, eLearning apps and student information systems for schools, universities and EdTech startups."
        />
        <meta
          name="keywords"
          content="custom education software development, LMS platform development, EdTech software solutions, enterprise school management system, eLearning app development, virtual classroom software, remote dedicated development teams"
        />
        <meta name="author" content="QllmSoft" />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:site_name" content="QllmSoft" />
        <meta
          property="og:title"
          content="Education Software Development: LMS & EdTech | QllmSoft"
        />
        <meta
          property="og:description"
          content="Custom LMS platforms, eLearning apps and student information systems for schools, universities and EdTech startups."
        />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Custom EdTech & Education Software Development, QllmSoft"
        />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Education Software Development: LMS & EdTech | QllmSoft"
        />
        <meta
          name="twitter:description"
          content="Custom LMS platforms, eLearning apps and student information systems for schools, universities and EdTech startups."
        />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">{JSON.stringify(schemaOrganization)}</script>
        <script type="application/ld+json">
          {JSON.stringify(schemaWebPage)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(schemaService)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(schemaBreadcrumb)}
        </script>
        <script type="application/ld+json">{JSON.stringify(schemaFAQ)}</script>
      </Helmet>

      <main id="main-content" className="ip-page" role="main">
        {/* HERO */}
        <header className="ip-hero" role="banner">
          <div className="container ip-hero__inner">
            <div className="ip-hero__content">
              <div className="ip-hero__eyebrow">
                <span className="ip-hero__dot" aria-hidden="true" />
                Education software for schools, colleges and EdTech teams
              </div>
              <h1 className="ip-hero__title">
                Education Software
                <br />
                Development
                <br />
                <em>for LMS & EdTech Platforms</em>
              </h1>
              <p className="ip-hero__sub">
                We build learning management systems, student information
                systems and learning apps for schools, universities, training
                teams and <strong>EdTech startups</strong>, shaped around the way
                your staff already mark attendance, set work and collect fees.
              </p>
              <div className="ip-hero__buttons">
                <Link
                  to="/contact"
                  className="ip-btn-primary"
                  aria-label="Get a free education software estimate from QllmSoft"
                  data-quote-link
                  data-cta-location="hero"
                >
                  Get a free estimate
                </Link>
                <a
                  href="https://wa.me/923348229288?text=Hi%20QllmSoft%2C%20I%27d%20like%20to%20discuss%20education%20software!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ip-btn-whatsapp"
                  aria-label="WhatsApp QllmSoft about education software"
                >
                  💬 WhatsApp Us
                </a>
              </div>
              <div className="ip-hero__trust" aria-label="Trust indicators">
                <span>✓ Custom LMS Development</span>
                <span className="ip-hero__trust-sep" />
                <span>✓ Student Information Systems (SIS)</span>
                <span className="ip-hero__trust-sep" />
                <span>✓ Learning apps for Android and iOS</span>
              </div>
            </div>
            <aside
              className="ip-hero__features"
              aria-label="Education software architectural capabilities"
            >
              {[
                {
                  Icon: IconBook,
                  title: "Admissions to Results",
                  desc: "One record per student, from the application form to the final transcript.",
                },
                {
                  Icon: IconVideo,
                  title: "Live Classes",
                  desc: "Video lessons, whiteboards and recordings, or your Zoom and Meet accounts linked in.",
                },
                {
                  Icon: IconCpu,
                  title: "Course Delivery (LMS)",
                  desc: "Courses, assignments, quizzes and certificates, with SCORM and LTI content support.",
                },
                {
                  Icon: IconBarChart,
                  title: "Reports Leaders Use",
                  desc: "Attendance, progress and fee dashboards that show a problem while there is time to act.",
                },
                {
                  Icon: IconSmartphone,
                  title: "Learning Apps",
                  desc: "Android and iOS apps that keep working on a weak connection and sync later.",
                },
                {
                  Icon: IconUsers,
                  title: "Parent and Teacher Portals",
                  desc: "Homework, messages and results in one place instead of five WhatsApp groups.",
                },
              ].map((f, i) => (
                <div key={i} className="ip-hero__feature">
                  <div className="ip-hero__feature-icon">
                    <f.Icon s={20} />
                  </div>
                  <strong>{f.title}</strong>
                  <span>{f.desc}</span>
                </div>
              ))}
              <div className="ip-hero__stats">
                {[
                  { num: FACTS.projectsDelivered, label: "Projects delivered" },
                  { num: "Since 2015", label: "Building software" },
                  { num: FACTS.upworkScore, label: "Upwork Job Success" },
                  { num: FACTS.reviewCount, label: "Verified client reviews" },
                ].map((s) => (
                  <div key={s.label} className="ip-hero__stat">
                    <span className="ip-hero__stat-num">{s.num}</span>
                    <span className="ip-hero__stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </header>

        {/* INTRO */}
        <section className="section ip-intro" aria-labelledby="intro-heading">
          <div className="container">
            <div className="ip-intro__layout">
              <div className="ip-intro__text">
                <h2 id="intro-heading">
                  Education software that fits the school day, not the other
                  way round
                </h2>
                <p>
                  Picture the first week of term. The admissions office is
                  re-typing forms into a spreadsheet, the accounts team is
                  matching fee challans against a bank statement line by line,
                  and teachers are marking attendance on paper because the old
                  portal times out on the staff room Wi-Fi. None of these is a
                  big technology problem on its own. Together they eat the hours
                  that should go to students.
                </p>
                <p>
                  We build the systems that take that weight off: learning
                  management systems (LMS) for courses and assessment, student
                  information systems (SIS) for admissions, attendance, results
                  and fees, and mobile apps for students and parents. Each one
                  starts from the way your staff work today, so the new system
                  feels like a shortcut rather than one more login to remember.
                </p>
                <p>
                  We work with schools and colleges in Pakistan, training teams
                  inside companies, and EdTech startups building their first
                  product. If you only need an app, see our{" "}
                  <Link to="/mobile-app-development">
                    mobile app development services
                  </Link>
                  ; for systems outside education, our{" "}
                  <Link to="/custom-software-development-services">
                    custom software development
                  </Link>{" "}
                  page covers the wider scope. Working out a budget? Start with
                  our guide to{" "}
                  <Link to="/school-management-software-cost">
                    school management software cost
                  </Link>
                  .
                </p>
                <div className="ip-intro__badges">
                  {[
                    "Stripe, PayPal, JazzCash & Easypaisa",
                    "Zoom, Google Meet & Teams links",
                    "SCORM, xAPI & LTI content",
                    "Role-based access & audit logs",
                  ].map((b) => (
                    <span key={b} className="ip-badge">
                      <IconCheck s={13} />
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              <aside
                className="ip-intro__aside"
                aria-label="Education software impact metrics"
              >
                {[
                  {
                    Icon: IconTrending,
                    num: "1",
                    label:
                      "Student record shared by admissions, teachers and accounts",
                  },
                  {
                    Icon: IconZap,
                    num: "Offline",
                    label:
                      "Attendance and lessons that sync when the connection returns",
                  },
                  {
                    Icon: IconDollarSign,
                    num: "Pilot",
                    label:
                      "A first release you can test with one class or campus",
                  },
                  {
                    Icon: IconUsers,
                    num: FACTS.projectsDelivered,
                    label:
                      "Software projects delivered by QllmSoft since 2015",
                  },
                ].map((s, i) => (
                  <div key={i} className="ip-stat-card">
                    <div className="ip-stat-card__icon">
                      <s.Icon s={20} />
                    </div>
                    <div>
                      <span className="ip-stat-card__num">{s.num}</span>
                      <span className="ip-stat-card__label">{s.label}</span>
                    </div>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          className="section ip-services"
          ref={svRef}
          aria-labelledby="services-heading"
        >
          <div className="container">
            <div className="section-title">
              <h2 id="services-heading">
                Education software we build
              </h2>
              <p>
                Six building blocks. Most institutions start with one or two and
                add the rest once staff trust the first.
              </p>
            </div>
            <div className="ip-services__grid">
              {[
                {
                  Icon: IconBook,
                  title: "School and Campus Management Systems",
                  desc: "Admissions, class and section allocation, timetables, attendance, exams and report cards in one system. Each campus sees its own data; head office sees all of it.",
                  tags: ["Admissions", "Timetables", "Attendance", "Exams & report cards", "Multi-campus"],
                },
                {
                  Icon: IconCpu,
                  title: "Custom LMS Development",
                  desc: "Courses, assignments, quizzes, grading and certificates, built around how your teachers actually set and mark work. SCORM and LTI imports mean you keep the content you already own.",
                  tags: ["SCORM / xAPI / LTI", "Assignments & quizzes", "Gradebook", "Certificates", "Learning paths"],
                },
                {
                  Icon: IconVideo,
                  title: "Virtual Classroom Software",
                  desc: "Live lessons with whiteboards, breakout rooms and recordings, or a tidy link to the Zoom, Google Meet or Teams accounts you already pay for. Attendance is taken from who actually joined.",
                  tags: ["WebRTC", "Recordings", "Breakout rooms", "Auto attendance", "Zoom / Meet / Teams"],
                },
                {
                  Icon: IconSmartphone,
                  title: "Learning Apps for Students and Parents",
                  desc: "Android and iOS apps in Flutter or React Native that download lessons for offline use, send homework and fee reminders, and let parents message teachers without sharing personal numbers.",
                  tags: ["Flutter / React Native", "Offline lessons", "Push reminders", "Parent messaging", "Secure login"],
                },
                {
                  Icon: IconBarChart,
                  title: "Student Progress Dashboards",
                  desc: "Attendance, marks and assignment data pulled into dashboards that flag a student who is slipping while there is still time to help, plus the exports your board or regulator asks for.",
                  tags: ["Progress dashboards", "Early-warning flags", "Board exports", "Role-based views", "Data security"],
                },
                {
                  Icon: IconDollarSign,
                  title: "Fee Management and Online Payments",
                  desc: "Fee structures, sibling and scholarship discounts, challans, late fines and receipts, with payment by JazzCash, Easypaisa, bank transfer or Stripe and automatic matching against the bank statement.",
                  tags: ["Fee challans", "JazzCash / Easypaisa", "Stripe", "Auto reconciliation", "Audit trail"],
                },
              ].map((s, i) => (
                <article
                  key={i}
                  className={`ip-service-card animate__animated ${svInView ? "animate__fadeInUp" : ""}`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                  itemScope
                  itemType="https://schema.org/Service"
                >
                  <div className="ip-service-card__icon">
                    <s.Icon s={22} />
                  </div>
                  <h3 className="ip-service-card__title" itemProp="name">
                    {s.title}
                  </h3>
                  <p className="ip-service-card__desc" itemProp="description">
                    {s.desc}
                  </p>
                  <div className="ip-service-card__tags">
                    {s.tags.map((t) => (
                      <span key={t} className="ip-stag">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section
          className="section ip-dark-band"
          ref={procRef}
          aria-labelledby="process-heading"
        >
          <div className="container">
            <div className="section-title">
              <h2 id="process-heading">
                Our Education Software Development Process
              </h2>
              <p>
                A process planned around the academic calendar, so nothing big
                goes live in the middle of exams or on result day.
              </p>
            </div>
            <ol
              className="ip-process__steps"
              aria-label="Education software development process steps"
            >
              {[
                {
                  n: "01",
                  icon: "bi-file-earmark-text",
                  title: "Research & Institutional Analysis",
                  desc: "We study how your institution runs: curriculum frameworks, assessment methods, fee systems, and reporting requirements. We also map technical constraints like existing systems and network infrastructure before designing anything.",
                },
                {
                  n: "02",
                  icon: "bi-palette",
                  title: "UI/UX Design for Educators & Students",
                  desc: "We design intuitive interfaces tested against real teacher, student, and parent mental models. Dashboards are clear, navigation is simple, and the system works for staff with varying levels of technical confidence.",
                },
                {
                  n: "03",
                  icon: "bi-gear",
                  title: "Agile Development & Institution Testing",
                  desc: "We build in two week sprints with institution staff involved in testing every major feature cycle. Real administrative scenarios and classroom situations are used to validate system behaviour before it reaches production.",
                },
                {
                  n: "04",
                  icon: "bi-plug",
                  title: "Integration with Existing Systems & Platforms",
                  desc: "We integrate with Zoom, Google Meet, Google Classroom, national board APIs, JazzCash, Easypaisa, and any existing ERP or library system the institution uses, and migrate records from the old database with a tested import.",
                },
                {
                  n: "05",
                  icon: "bi-cloud-upload",
                  title: "Deployment, Staff Training & Ongoing Support",
                  desc: "We manage phased deployment to minimise disruption to active academic terms, train staff with their own classes and data, and agree a support plan for the terms that follow.",
                },
              ].map((step, i) => (
                <li
                  key={i}
                  className={`ip-process__step animate__animated ${procInView ? "animate__fadeInLeft" : ""}`}
                  style={{ animationDelay: `${i * 0.09}s` }}
                >
                  <div className="ip-process__step-num">{step.n}</div>
                  <span className="ip-process__step-icon" aria-hidden="true">
                    <i
                      className={`bi ${step.icon}`}
                      style={{ fontSize: "2rem", color: "edb702" }}
                    />
                  </span>
                  <div className="ip-process__step-body">
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="section ip-why"
          ref={whyRef}
          aria-labelledby="why-heading"
        >
          <div className="container">
            <div className="section-title">
              <h2 id="why-heading">
                Why schools and EdTech teams work with QllmSoft
              </h2>
              <p>
                Six plain reasons, not slogans.
              </p>
            </div>
            <div className="ip-why__grid">
              {[
                {
                  Icon: IconBook,
                  title: "We learn your academic year first",
                  desc: "Terms, exam windows, fee deadlines and result days decide what we build and when we release it. Nothing risky goes live the week report cards are due.",
                },
                {
                  Icon: IconShield,
                  title: "Student data stays locked down",
                  desc: "Role-based access, encryption in transit and at rest, and an audit log of who viewed or changed a record. We design for the privacy rules you work under, such as GDPR or FERPA, and document how the system supports them.",
                },
                {
                  Icon: IconDollarSign,
                  title: "Honest pricing from a Pakistan-based team",
                  desc: "Experienced engineers at offshore rates, a fixed quote when the scope is clear, and full ownership of the code and the data from day one.",
                },
                {
                  Icon: IconCpu,
                  title: "Built for your rules, not a plugin's",
                  desc: "Sibling discounts, campus-specific timetables and unusual grading schemes are written into the system instead of being patched around in spreadsheets.",
                },
                {
                  Icon: IconZap,
                  title: "Local and international payments",
                  desc: "JazzCash and Easypaisa for families in Pakistan, Stripe or PayPal for international students, all reconciled into one fee ledger.",
                },
                {
                  Icon: IconTrending,
                  title: "Ready for the busiest days",
                  desc: "Admission deadlines and result announcements bring everyone online at once. We load-test for those days and host on Azure or AWS so the system scales when it matters.",
                },
              ].map((w, i) => (
                <article
                  key={i}
                  className={`ip-why-card animate__animated ${whyInView ? "animate__fadeInUp" : ""}`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="ip-why-card__icon">
                    <w.Icon s={20} />
                  </div>
                  <h3 className="ip-why-card__title">{w.title}</h3>
                  <p className="ip-why-card__desc">{w.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TECH STACK */}
        <section className="section ip-stack" aria-labelledby="stack-heading">
          <div className="container">
            <div className="section-title">
              <h2 id="stack-heading">
                Technologies Behind Our Education Software
              </h2>
              <p>
                Modern, proven technologies selected for reliability,
                performance and long-term maintainability, not trends.
              </p>
            </div>
            <div className="ip-stack__grid">
              {[
                {
                  label: "Backend",
                  items: [
                    "ASP.NET Core (.NET 10)",
                    "Node.js",
                    "Python / Django",
                    "REST & GraphQL APIs",
                    "SignalR (real-time)",
                  ],
                },
                {
                  label: "Frontend",
                  items: [
                    "React.js",
                    "Angular",
                    "Blazor",
                    "Tailwind CSS",
                    "Bootstrap 5",
                  ],
                },
                {
                  label: "Mobile",
                  items: [
                    "React Native",
                    "Flutter",
                    "Android (Kotlin)",
                    "iOS (Swift)",
                    "Offline-First PWA",
                  ],
                },
                {
                  label: "Cloud & DevOps",
                  items: [
                    "Microsoft Azure",
                    "AWS",
                    "Docker",
                    "CI/CD Pipelines",
                    "Azure DevOps",
                  ],
                },
              ].map((col, i) => (
                <article
                  key={i}
                  className="ip-stack-col"
                  style={{ "--col-color": col.color }}
                  aria-label={`${col.label} technologies`}
                >
                  <h3 className="ip-stack-col__label">{col.label}</h3>
                  <ul className="ip-stack-col__list">
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
       <section className="section testimonial-section" aria-labelledby="testimonials-heading">
          <h2 id="testimonials-heading" className="sr-only">
            Client Reviews, QllmSoft Software Development agency
          </h2>
          <TestimonialSection />

          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <a
              href="https://www.freelancer.com/u/mrprogrmmr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark"
              aria-label="View all QllmSoft verified client reviews on Freelancer"
            >
              View All Verified Reviews on Freelancer
            </a>
          </div>
        </section>


               <FounderNote
  title="Why school software has to survive Monday morning"
  message="Most school systems I have seen were bought for the demo, not for Monday morning. The admissions screen looked polished, but the accounts office still kept a second spreadsheet because the fee rules did not fit. When we build education software, we start in that office and in the staff room, and we only call a feature finished when the person who uses it every day stops needing the workaround."
/>


        {/* FAQ */}
        <section
          className="section csd-faq ip-faq"
          aria-labelledby="faq-heading"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          <div className="container">
            <div className="section-title">
              <h2 id="faq-heading">
                Education software development: common questions
              </h2>
              <p>
                Answers to the most common questions educational institutions
                ask before commissioning custom software development.
              </p>
            </div>
            <div className="csd-faq__list">
              {FAQ_DATA.map((faq, i) => (
                <FAQItem key={i} faq={faq} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section ip-cta" aria-labelledby="cta-heading">
          <div className="ip-cta__bg" aria-hidden="true" />
          <div className="container ip-cta__inner">
            <div className="ip-cta__left">
              <p
                className="section-eyebrow"
                style={{
                  color: "#edb702",
                  textAlign: "left",
                  margin: "0 0 12px",
                }}
              >
                Start with one workflow
              </p>
              <h2 id="cta-heading">
                Which part of the school day costs your staff the most time?
              </h2>
              <p className="ip-cta__desc">
                Admissions, attendance, fees or online classes: pick the one that
                hurts most. We will suggest what to build first, what it would
                cost and how to pilot it with one class or campus before it goes
                school-wide.
              </p>
              <div className="ip-cta__buttons">
                <Link
                  to="/contact"
                  className="ip-btn-primary"
                  aria-label="Get a free education software estimate from QllmSoft"
                  data-quote-link
                  data-cta-location="cta"
                >
                  Get a free estimate
                </Link>
                <a
                  href="https://wa.me/923348229288?text=Hi%20QllmSoft%2C%20I%27d%20like%20to%20discuss%20education%20software!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ip-btn-whatsapp"
                  aria-label="WhatsApp QllmSoft about education software development"
                >
                  💬 WhatsApp Us
                </a>
              </div>
              <div className="ip-cta__perks">
                {[
                  "✓ Free consultation",
                  "✓ 100% Bespoke clean code architecture",
                  "✓ Comprehensive IP ownership transfer",
                  "✓ 30-day post-launch support",
                ].map((p) => (
                  <span key={p}>{p}</span>
                ))}
              </div>
            </div>
            <aside className="ip-cta__right">
              <div className="ip-cta__contact">
                <h3>Quick Contact</h3>
                <a
                  href="mailto:info@qllmsoft.com"
                  className="ip-cta__contact-row"
                >
                  📧 info@qllmsoft.com
                </a>
                <a
                  href="https://wa.me/923348229288"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ip-cta__contact-row"
                >
                  💬 WhatsApp - replies in 5 mins
                </a>
                <a href="tel:+923348229288" className="ip-cta__contact-row">
                  📞 +92 334 8229288
                </a>
              </div>
              <nav className="ip-cta__related" aria-label="Related services">
                <p className="ip-cta__related-title">Related Services</p>
                <Link to="/healthcare-software-development-pakistan">
                  Healthcare Software
                </Link>
                <Link to="/custom-software-development-services">
                  Custom Software
                </Link>
                <Link to="/mobile-app-development">Mobile App Development</Link>
                <Link to="/ai-powered-software-solutions">AI Solutions</Link>
                <Link to="/outsource-software-development-to-pakistan">
                  Outsource to Pakistan
                </Link>
              </nav>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
};
export default EducationSoftware;
