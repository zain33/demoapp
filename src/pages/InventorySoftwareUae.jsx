import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import StockDemo from "../components/StockDemo";
import FreelancerReviews from "../components/FreelancerReviews";
import QuoteForm from "../components/QuoteForm";
import { buildBreadcrumb } from "../data/schema";
import { CONTACT_EMAIL, whatsappLink } from "../data/leadConfig";
import warehouseImage from "../assets/inventory-management .webp";
import "./InventorySoftwareUae.css";

const PAGE_URL = "https://qllmsoft.com/inventory-management-software-uae";
const WHATSAPP_TEXT = "Hi QllmSoft, I would like to discuss inventory requirements for a UAE business.";

const WORKFLOW_QUESTIONS = [
  ["Item records and units", "Which names, identifiers, variants and pack sizes need to stay consistent across purchasing, storage and sales?"],
  ["Stock locations", "Which warehouses, stores or other locations need separate balances, and when should a transfer be recorded?"],
  ["Stock movements", "How do you record receipts, sales, corrections and approvals today, and who needs to review them?"],
  ["Reorder decisions", "Who sets reorder thresholds, and what information do they use to decide what to buy?"],
];

const SCOPED = [
  ["Your existing data", "The item list, duplicate records, units and opening balances that need review."],
  ["Barcode scanning", "Which labels you use, and whether phone or handheld scanning belongs in the scope."],
  ["Accounting and online store links", "Which system owns prices, invoices and stock, and what integration options are available."],
  ["Approvals and access", "Who can adjust or view stock, and which changes require a manager's review."],
];

const COMPARE = [
  ["Getting started", "Already in use", "Quick if your process fits", "Discuss requirements and product readiness first"],
  ["Several locations", "Separate tabs or files", "Depends on the product and plan", "Confirm in the agreed scope"],
  ["Change history", "Can be hard to follow", "Check the selected product", "Confirm product or custom-work support"],
  ["Unusual units or steps", "Flexible, but easy to get wrong", "You adapt to the product", "Define and estimate during review"],
  ["Best for", "A short list and one person", "Standard buying and selling", "Workflows that need a scoped review"],
];

const STEPS = [
  ["Describe the workflow", "Tell us about your items, locations, users and the stock tasks that are difficult to manage."],
  ["Review product fit and scope", "We discuss requirements and clarify what the product in development can support or whether custom work needs scoping."],
  ["Receive a tailored quote", "After discussing scope, we provide a written quote for the agreed work and payment stages."],
];

const FAQS = [
  ["How much does inventory management software cost in the UAE?", "There is no UAE list price on this page. We discuss your requirements first, then provide a tailored quote for the agreed scope."],
  ["Is it suitable for a small business?", "That depends on the workflow and the product's confirmed capabilities. A spreadsheet or packaged app may suit a short list managed by one person; we can discuss your needs before recommending an approach."],
  ["Can you move our stock data from Excel?", "Data cleanup, migration and import options need to be reviewed as part of the scope. The interactive example does not demonstrate an import feature."],
  ["Can it track more than one warehouse?", "The sample lets you explore a transfer between two example locations. It is illustrative and does not confirm a released product feature. Requirements for the product in development or custom work need to be checked."],
  ["Is QllmSoft based in the UAE?", "No. QllmSoft is based in Pakistan and works with UAE businesses remotely. It has no UAE office or local team."],
  ["Does it handle UAE e-invoicing?", "No e-invoicing integration is confirmed. Discuss any required connection only after the existing integration work and provider requirements have been reviewed."],
  ["Who owns the data and software?", "Data access, software licensing or code ownership, hosting and handover terms should be agreed in writing for the specific scope before work starts."],
];

const Cta = ({ location, children = "Request a custom quote" }) => (
  <Link to="/contact#quote" className="iu-btn iu-btn--gold" data-quote-link data-cta-location={location}>
    {children}
  </Link>
);

const WhatsApp = ({ location, className = "iu-btn iu-btn--line" }) => (
  <a className={className} href={whatsappLink(WHATSAPP_TEXT)} target="_blank" rel="noopener noreferrer" data-cta-location={location}>
    Ask on WhatsApp
  </a>
);

export default function InventorySoftwareUae() {
  return (
    <>
      <SEO
        title="Inventory Management Software in Dubai & UAE | QllmSoft"
        description="Explore an illustrative inventory workflow for Dubai and UAE traders. QllmSoft's own inventory product is in development; discuss requirements and request a custom quote."
        url={PAGE_URL}
        image={`https://qllmsoft.com${warehouseImage}`}
        robots="noindex, follow"
        schema={buildBreadcrumb([
          { name: "Home", url: "https://qllmsoft.com/" },
          { name: "Services", url: "https://qllmsoft.com/services" },
          { name: "Inventory Management Software UAE", url: PAGE_URL },
        ])}
      />

      <main className="iu" id="main-content">
        <section className="iu-hero" aria-labelledby="iu-title">
          <div className="iu-wrap iu-hero__grid">
            <div className="iu-hero__copy">
              <p className="iu-eyebrow">Inventory workflows for UAE traders</p>
              <h1 id="iu-title">Inventory management software in Dubai and the UAE</h1>
              <p className="iu-lead">
                When stock sheets, sales records and physical counts disagree, teams need a clearer way to review the workflow.
                QllmSoft is developing its own inventory product. Discuss your requirements and request a quote after scope is reviewed.
              </p>
              <div className="iu-actions">
                <Cta location="uae_hero" />
                <a className="iu-btn iu-btn--line" href="#sample">Try the interactive sample</a>
              </div>
              <p className="iu-hero__facts">Pakistan-based team, working remotely with UAE businesses. No UAE office or local team.</p>
              <p className="iu-hero__proof">
                <Link to="/projects/inventory-management-system">See the past inventory project</Link>
                <span aria-hidden="true"> · </span>
                <a href="https://www.freelancer.com/u/mrprogrmmr" target="_blank" rel="noopener noreferrer">Freelancer reviews include Saudi Arabia and Jordan</a>
                <span> (no UAE review verified)</span>
              </p>
            </div>
            <div className="iu-hero__sample" id="sample" aria-labelledby="iu-demo-title">
              <p className="iu-sample-label">Interactive example · sample data</p>
              <h2 id="iu-demo-title">Explore a stock workflow</h2>
              <p className="iu-sample-disclaimer">Illustrative only. This is not the QllmSoft product or a client screenshot; the owned product is in development.</p>
              <StockDemo />
              <div className="iu-sample-next">
                <span>Want to discuss a workflow like this?</span>
                <Cta location="uae_after_demo" />
              </div>
            </div>
          </div>
        </section>

        <section className="iu-section" aria-labelledby="iu-features">
          <div className="iu-wrap iu-split">
            <div>
              <h2 id="iu-features">Stock questions to settle before choosing software</h2>
              <p className="iu-intro">A useful scope starts with the records, locations and decisions your team needs to handle.</p>
              <img src={warehouseImage} width="550" height="350" loading="lazy" alt="Warehouse aisle with pallets and cartons on racks" />
            </div>
            <dl className="iu-list">
              {WORKFLOW_QUESTIONS.map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="iu-section iu-section--tint" aria-labelledby="iu-price">
          <div className="iu-wrap iu-split">
            <div>
              <h2 id="iu-price">What we agree before quoting</h2>
              <p className="iu-intro">The product is in development, so readiness and requirements need discussion before a quote. Custom work is priced after scope review; this page does not publish an AED price.</p>
              <Cta location="uae_price" />
            </div>
            <dl className="iu-list">
              {SCOPED.map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="iu-section" aria-labelledby="iu-uae">
          <div className="iu-wrap">
            <h2 id="iu-uae">Inventory details worth agreeing early</h2>
            <div className="iu-three">
              <div><h3>Separate stock locations</h3><p>List each warehouse, store or other location your team needs to distinguish. Decide how transfers are requested, recorded and checked.</p></div>
              <div><h3>Pack sizes and base units</h3><p>Record whether an item is counted by piece, box, carton or another unit. Agree conversions with the people who receive, store and sell the item.</p></div>
              <div><h3>Existing tools and handoffs</h3><p>Identify where purchase, sales and accounting records live today. Confirm any data migration or integration for the selected product and scope.</p></div>
            </div>
          </div>
        </section>

        <section className="iu-section iu-section--tint" aria-labelledby="iu-compare">
          <div className="iu-wrap">
            <h2 id="iu-compare">Spreadsheet, packaged app or a custom workflow?</h2>
            <p className="iu-intro">Compare the options against your process. A packaged app may be the quickest fit; custom work needs a scoped review.</p>
            <div className="iu-table" tabIndex={0} role="region" aria-label="Inventory options compared">
              <table>
                <thead><tr><td /><th scope="col">Spreadsheet</th><th scope="col">Packaged app</th><th scope="col">QllmSoft</th></tr></thead>
                <tbody>{COMPARE.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={`${label}-${index}`}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="iu-section" aria-labelledby="iu-proof">
          <div className="iu-wrap">
            <h2 id="iu-proof">Past project work and reviews you can check</h2>
            <p className="iu-intro">
              QllmSoft's <Link to="/projects/inventory-management-system">past inventory project</Link> documents product records,
              stock movements and low-stock alerts. Those are capabilities of that project, not a feature list for the QllmSoft-owned
              product in development. The <Link to="/projects/logistics-fleet-management-system">logistics and fleet project</Link> is
              separate work. The reviews below are from other projects in Saudi Arabia, Jordan and Egypt; no UAE review is verified.
            </p>
            <FreelancerReviews ids={["businessLogic", "attendance", "cinema"]} />
          </div>
        </section>

        <section className="iu-section iu-section--tint" aria-labelledby="iu-steps">
          <div className="iu-wrap iu-split">
            <div>
              <h2 id="iu-steps">Three steps to a scoped quote</h2>
              <p className="iu-intro">Our <Link to="/blog/excel-to-inventory-software-migration-pakistan">Excel to inventory software guide</Link> covers spreadsheet cleanup questions.</p>
            </div>
            <ol className="iu-steps">
              {STEPS.map(([title, body], index) => <li key={title}><span className="iu-steps__n" aria-hidden="true">{index + 1}</span><h3>{title}</h3><p>{body}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="iu-section" aria-labelledby="iu-faq">
          <div className="iu-wrap iu-split">
            <div>
              <h2 id="iu-faq">Plain answers before you get in touch</h2>
              <p className="iu-intro">Tell us what your team needs to track, then request a quote after scope discussion.</p>
              <div className="iu-faq__actions">
                <Cta location="uae_faq" />
                <WhatsApp location="uae_faq" className="iu-btn iu-btn--navy" />
              </div>
            </div>
            <div className="iu-faq">
              {FAQS.map(([question, answer], index) => <details key={question} open={index === 0}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>

        <QuoteForm
          service="Inventory software (UAE)"
          borderless
          eyebrow="Discuss your requirements"
          heading="Request a custom inventory quote"
          intro="Describe your stock workflow, users and locations. We will review the requirements and discuss product readiness or custom scope before quoting. This form does not upload files."
          messageLabel="What do you need to track or improve?"
          messagePlaceholder="For example: stock across two locations, item units, transfers or a difficult spreadsheet workflow."
          submitLabel="Request a custom quote"
          defaultCountry="United Arab Emirates"
          leadEvent="stock_sheet_request"
          hours="QllmSoft is based in Pakistan and works with UAE businesses remotely. Meeting times are agreed during scope discussion."
          risks={[
            { title: "A quote after scope discussion", body: "Product readiness, requirements and the proposed work are reviewed before a tailored quote is prepared." },
            { title: "NDA first, if you want one", body: "We can sign your NDA before you share confidential project details." },
            { title: "No file upload on this form", body: "If you later choose to share an example, remove sensitive details and attach it yourself in WhatsApp or email." },
          ]}
          extraFields={[
            { name: "locations", label: "Stock locations", options: ["1", "2 to 3", "4 or more"] },
            { name: "currentTool", label: "What you use now", options: ["Excel or Google Sheets", "Accounting software", "Another inventory app", "Paper or nothing"] },
          ]}
          sideLink={{ label: "WhatsApp is also available", cta: "Ask on WhatsApp", href: whatsappLink(WHATSAPP_TEXT), location: "uae_form_side" }}
          doneText="Thanks, your enquiry was submitted. This form did not upload a file. If you want to share an example, remove sensitive details and attach it yourself in WhatsApp or email."
          doneIntro="Your enquiry was submitted. If you choose to share a sample, attach it yourself in WhatsApp or email; this form does not upload files."
          doneWhatsApp="Hi QllmSoft, I just submitted an inventory enquiry. I would like to share a redacted example separately."
          doneEmail={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Inventory requirements (UAE)")}&body=${encodeURIComponent("Hi QllmSoft,\n\nI just submitted an inventory enquiry and would like to share a redacted example separately.\n")}`}
        />
      </main>
    </>
  );
}
