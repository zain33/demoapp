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

/**
 * UAE inventory landing page. Order follows the UAE funnel document: problem
 * and stock-sheet offer, clickable sample, scope and price, proof, plain
 * answers, then the form with WhatsApp beside it.
 *
 * NOINDEX for now. To launch: remove `robots` below, remove the path from
 * "noindex" in src/data/redirects.json, and link to the page from the site.
 * No free-preview deadline or AED price is promised (owner decision, 30 Dec 2026).
 */
const PAGE_URL = "https://qllmsoft.com/inventory-management-software-uae";
const WHATSAPP_TEXT =
  "Hi QllmSoft, I run a business in the UAE and want to replace our stock spreadsheet. Can I send you a sample?";
const MOF_URL =
  "https://mof.gov.ae/en/news/ministry-of-finance-announces-the-issuance-of-two-ministerial-decisions-on-the-scope-of-obligations-and-the-timelines-for-implementing-the-electronic-invoicing-system-2/";

const FEATURES = [
  ["One product list", "Each item has one code, one name and a pack size, so “LED Panel 60x60” and “led panel 60*60cm” stop being two products."],
  ["Stock by location", "See what is in the Dubai warehouse, the Sharjah store or a free zone unit, and the total across all of them."],
  ["Every movement recorded", "Goods received, sales, transfers and corrections each leave a line in the history, so a wrong balance can be traced."],
  ["Low-stock alerts", "Set a reorder level for each item and see what needs buying before a customer asks for it."],
];

const SCOPED = [
  ["Your existing data", "Cleaning up the item list, matching duplicates and loading opening balances from your spreadsheet."],
  ["Barcode scanning", "Which labels you use, and whether staff will scan with phones or handheld scanners."],
  ["Accounting and online store links", "Which system owns prices, invoices and stock, and what your current software allows us to connect to."],
  ["Approvals and access", "Who can adjust stock, who can only view it, and which changes need a manager."],
];

const COMPARE = [
  ["Getting started", "You already have it", "Quick if your process matches the product", "Starts with a review of your stock sheet"],
  ["Several locations", "Separate tabs or files", "Often depends on the plan", "Balances and transfers by location"],
  ["Who changed the number?", "Hard to tell", "Usually recorded", "Recorded on every movement"],
  ["Unusual units or steps", "Anything goes, including mistakes", "You adapt to the product", "Agreed in the scope and built in"],
  ["Best for", "A short list and one person", "Standard buying and selling", "Teams whose process does not fit a standard product"],
];

const STEPS = [
  ["Send a sample of your stock sheet", "Use the form, WhatsApp or email. Twenty rows are enough. Remove customer names and prices first."],
  ["We reply with questions", "Who uses the sheet, what goes wrong, and who decides? You hear from a person within 1 business day."],
  ["See the software on a call", "We walk through the product using your kind of items and locations, and say so if a packaged tool would suit you better."],
  ["Get a fixed quote in writing", "It lists the scope, price, payment stages and support, so you can compare it properly."],
  ["Count, load and go live", "We load the agreed opening balances, you check them against a physical count, and the old sheet is closed."],
];

const FAQS = [
  ["How much does inventory management software cost in the UAE?", "We quote each project after seeing your stock sheet. The price depends on the number of locations and users, the state of your data, and whether you need barcode scanning or links to other software. You get a fixed price in writing before any work starts."],
  ["Is it suitable for a small business?", "Yes, if stock mistakes are costing you time or sales. If one person manages a short list in one place, a tidy spreadsheet or a packaged app may be enough, and we will tell you that."],
  ["Can you move our stock from Excel?", "Yes. We agree the item codes, units and locations, clean up duplicates, and load opening balances that you have checked against a physical count."],
  ["Can it track more than one warehouse?", "Yes. Stock is held by location, and a transfer reduces one and increases the other. You can try this in the sample above."],
  ["Is QllmSoft based in the UAE?", "No. Our team is in Punjab, Pakistan, and works with UAE businesses remotely. We have no UAE office. We work Saturday to Thursday, 8 AM to 5 PM UAE time, so most of your working day is covered."],
  ["Does it handle UAE e-invoicing?", "Not by itself. Businesses in scope need to use a service provider accredited by the UAE authorities, and QllmSoft is not one. Tell us which provider you use and we will check whether the two systems can be connected."],
  ["Who owns the data and the software?", "Your stock data is yours. Whether you license our product or own custom code depends on what you order, and it is written into the agreement before you pay."],
];

const Cta = ({ location, children = "Send my stock sheet" }) => (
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
        description="Inventory management software for Dubai and UAE traders and distributors. Try a live sample, then send your stock sheet for a fixed quote."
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
          <div className="iu-wrap">
            <h1 id="iu-title">Inventory management software in Dubai and the UAE</h1>
            <p className="iu-lead">
              For traders, distributors and retailers whose stock sheet no longer matches the shelf. See what you have,
              where it is and who moved it. Send us a sample of your sheet and we will show you how it would work.
            </p>
            <div className="iu-actions">
              <Cta location="uae_hero" />
              <a className="iu-btn iu-btn--line" href="#sample">Try the sample</a>
            </div>
            <p className="iu-hero__facts">
              The stock sheet review is free. Our team is in Pakistan and works 8 AM to 5 PM UAE time, Saturday to Thursday.
            </p>
          </div>
        </section>

        <section className="iu-demo" id="sample" aria-labelledby="iu-demo-title">
          <div className="iu-wrap">
            <div className="iu-demo__head">
              <h2 id="iu-demo-title">Try it: post a sale and watch the stock change</h2>
              <p>Sell five boxes of cable, or move switches to Sharjah. The balance, history and alert update together.</p>
            </div>
            <StockDemo />
            <div className="iu-demo__next">
              <p>Want to see this with your own items?</p>
              <Cta location="uae_after_demo" />
            </div>
          </div>
        </section>

        <section className="iu-section" aria-labelledby="iu-features">
          <div className="iu-wrap iu-split">
            <div>
              <h2 id="iu-features">What the inventory software does</h2>
              <p className="iu-intro">Four things a warehouse and an office need to agree on, kept in one place.</p>
              <img src={warehouseImage} width="550" height="350" loading="lazy" alt="Warehouse aisle with pallets and cartons on racks" />
            </div>
            <dl className="iu-list">
              {FEATURES.map(([t, d]) => (
                <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="iu-section iu-section--tint" aria-labelledby="iu-price">
          <div className="iu-wrap iu-split">
            <div>
              <h2 id="iu-price">What we agree before quoting</h2>
              <p className="iu-intro">
                These four decide most of the price, so we settle them first. You then get one fixed quote in writing, with
                the scope and payment stages listed.
              </p>
              <Cta location="uae_price">Get a fixed quote</Cta>
            </div>
            <dl className="iu-list">
              {SCOPED.map(([t, d]) => (
                <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="iu-section" aria-labelledby="iu-uae">
          <div className="iu-wrap">
            <h2 id="iu-uae">What UAE businesses should plan for</h2>
            <div className="iu-three">
              <div>
                <h3>Mainland and free zone stock</h3>
                <p>
                  Keep mainland, free zone and consignment stock as separate locations. Moving goods between them can have
                  customs or VAT consequences, so your records should show each transfer. Confirm the treatment with your tax adviser.
                </p>
              </div>
              <div>
                <h3>E-invoicing from 2027</h3>
                <p>
                  The <a href={MOF_URL} target="_blank" rel="noopener noreferrer">Ministry of Finance timeline</a> starts on
                  1 January 2027 for businesses with revenue of AED 50 million or more, and 1 July 2027 for those below it.
                  Clean item codes and units make that change easier.
                </p>
              </div>
              <div>
                <h3>Cartons, pieces and metres</h3>
                <p>
                  Many traders buy in cartons and sell in pieces. Agree one base unit for each item and a fixed conversion,
                  so a carton of ten never becomes a single piece in the count.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="iu-section iu-section--tint" aria-labelledby="iu-compare">
          <div className="iu-wrap">
            <h2 id="iu-compare">Spreadsheet, packaged app or QllmSoft?</h2>
            <p className="iu-intro">If a packaged app fits how you work, buy it. It will usually be quicker.</p>
            <div className="iu-table" tabIndex={0} role="region" aria-label="Inventory options compared">
              <table>
                <thead>
                  <tr><td /><th scope="col">Spreadsheet</th><th scope="col">Packaged app</th><th scope="col">QllmSoft</th></tr>
                </thead>
                <tbody>
                  {COMPARE.map(([label, ...cells]) => (
                    <tr key={label}><th scope="row">{label}</th>{cells.map((c) => <td key={c}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="iu-section" aria-labelledby="iu-proof">
          <div className="iu-wrap">
            <h2 id="iu-proof">Work and reviews you can check</h2>
            <p className="iu-intro">
              We have built <Link to="/projects/inventory-management-system">an inventory system</Link> with product
              records, stock movements and low-stock alerts, and{" "}
              <Link to="/projects/logistics-fleet-management-system">a logistics system</Link> covering shipments and
              warehouse stock. These reviews are from clients in the region, for other software projects.
            </p>
            <FreelancerReviews ids={["businessLogic", "attendance", "cinema"]} />
          </div>
        </section>

        <section className="iu-section iu-section--tint" aria-labelledby="iu-steps">
          <div className="iu-wrap iu-split">
            <div>
              <h2 id="iu-steps">From your stock sheet to live software</h2>
              <p className="iu-intro">
                Still deciding whether to leave Excel? Our{" "}
                <Link to="/blog/excel-to-inventory-software-migration-pakistan">Excel to inventory software guide</Link>{" "}
                covers the clean-up in detail.
              </p>
            </div>
            <ol className="iu-steps">
              {STEPS.map(([t, d], i) => (
                <li key={t}><span className="iu-steps__n" aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="iu-section" aria-labelledby="iu-faq">
          <div className="iu-wrap iu-split">
            <div>
              <h2 id="iu-faq">Plain answers before you get in touch</h2>
              <p className="iu-intro">Something else on your mind?</p>
              <WhatsApp location="uae_faq" className="iu-btn iu-btn--navy" />
            </div>
            <div className="iu-faq">
              {FAQS.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary><h3>{q}</h3></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <QuoteForm
          service="Inventory software (UAE)"
          borderless
          eyebrow="Free stock sheet review"
          heading="Tell us about your stock, then send the sheet"
          intro="Fill in the form and you will get buttons to send a sample sheet by WhatsApp or email. A real person replies within 1 business day."
          messageLabel="What goes wrong with your stock today?"
          messagePlaceholder="e.g. 800 items in two warehouses. The Excel sheet never matches the count, and we find out we are short when a customer orders."
          submitLabel="Send and add my stock sheet"
          defaultCountry="United Arab Emirates"
          leadEvent="stock_sheet_request"
          hours="Saturday to Thursday, 8 AM to 5 PM UAE time. Replies within 1 business day."
          risks={[
            { title: "A fixed quote before work starts", body: "Scope, price and payment stages in writing, so you know what you are agreeing to." },
            { title: "NDA first, if you want one", body: "We can sign your NDA before you share anything about your business." },
            { title: "A sample is enough", body: "Remove customer names and prices. We only need the columns and a few typical rows." },
          ]}
          extraFields={[
            { name: "locations", label: "Stock locations", options: ["1", "2 to 3", "4 or more"] },
            { name: "currentTool", label: "What you use now", options: ["Excel or Google Sheets", "Accounting software", "Another inventory app", "Paper or nothing"] },
          ]}
          sideLink={{ label: "Rather send it on WhatsApp now?", cta: "Open WhatsApp", href: whatsappLink(WHATSAPP_TEXT), location: "uae_form_side" }}
          doneText="Last step: send a sample of your stock sheet. Remove customer names and prices first."
          doneWhatsApp="Hi QllmSoft, I just filled in the UAE inventory form. Here is a sample of our stock sheet:"
          doneEmail={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Stock sheet sample (UAE inventory)")}&body=${encodeURIComponent("Hi QllmSoft,\n\nI just filled in the UAE inventory form. A sample of our stock sheet is attached.\n")}`}
        />
      </main>
    </>
  );
}
