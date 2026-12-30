/**
 * Lead capture settings, one place for every contact fact a buyer sees.
 *
 * info@qllmsoft.com is the main inbox (webmail). The gmail address still
 * works and is shown as a second address in the footer and on /contact.
 */
import { FACTS } from "./schema";

export const WHATSAPP_NUMBER = "923348229288";
export const CONTACT_EMAIL = "info@qllmsoft.com";
export const CONTACT_PHONE = "+92 334 8229288";

/** Pakistan does not observe daylight saving, so PKT is always UTC+5. */
export const WORKING_HOURS = {
  days: "Saturday to Thursday",
  shortDays: "Sat to Thu",
  local: "9 AM to 6 PM PKT (UTC+5)",
  overlap:
    "Our day covers the whole European morning: until 1 PM in London and 2 PM in Berlin in winter. Calls for US clients are booked by appointment in your morning.",
  zones:
    "In winter that is 5 AM to 2 PM CET and 11 PM to 8 AM US Eastern, so calls with US teams are booked for your morning.",
  reply: "Replies within 1 business day",
};

/** 30-minute discovery call on Calendly. Keep BOOKING_LENGTH in step with the event length. */
export const BOOKING_URL = "https://calendly.com/qllmsoft/30min";
export const BOOKING_LENGTH = "30-minute";

/** Company profile PDF. Give a new version a new file name so the year-long static cache cannot serve the old one. */
export const COMPANY_PROFILE_PDF = "/pdfs/QllmSoft-Company-Profile-2026.pdf";
export const COMPANY_PROFILE_SIZE = "PDF, 15 MB";

export const TRUST_POINTS = [
  `${FACTS.upworkScore} job success on Upwork`,
  `${FACTS.reviewCount} client reviews`,
  `Building software since ${FACTS.foundingYear}`,
  "Clients in the US, UK, UAE, Saudi Arabia and Jordan",
];

export const RISK_REDUCERS = [
  {
    title: "A fixed quote before work starts",
    body: "You see scope, price and milestones in writing. No meter running while we learn your business.",
  },
  {
    title: "NDA first, and the code is yours",
    body: "We sign your NDA before you share details. Source code, designs and IP transfer to you in full.",
  },
  {
    title: "A demo every week",
    body: "Working software on a call, scheduled inside your business hours, so progress is never a status report.",
  },
];

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

/**
 * Pages that should not show the inline quote form above the footer.
 * /contact embeds the form in its own layout; legal pages and the two
 * lead magnets have their own conversion paths.
 */
export const QUOTE_FORM_EXCLUDED = [
  "/contact",
  "/privacy-policy",
  "/terms-of-services",
  "/write-for-us",
  "/inventory-management-software-uae", // has its own version of the form
  "/software-development-cost-calculator",
  "/software-project-requirements-checklist",
];

/** Human labels for the "service" hidden field, so each lead email says where it came from. */
const SERVICE_LABELS = {
  "/": "Homepage",
  "/services": "Services overview",
  "/about": "About page",
  "/projects": "Projects portfolio",
  "/blog": "Blog",
  "/custom-software-development-services": "Custom software development",
  "/website-development-services": "Website development",
  "/web-application-development-services": "Web application development",
  "/mobile-app-development": "Mobile app development",
  "/api-development-services": "API development",
  "/ai-powered-software-solutions": "AI software",
  "/ai-document-management-software": "AI document management",
  "/asp-net-core-development-services": "ASP.NET Core development",
  "/ecommerce-development-services": "Ecommerce development",
  "/legacy-system-modernization-services": "Legacy modernization",
  "/hire-dotnet-developers-pakistan": "Hire .NET developers",
  "/hire-react-developers-pakistan": "Hire React developers",
  "/hire-angular-developers-pakistan": "Hire Angular developers",
  "/outsource-software-development-to-pakistan": "Outsourcing to Pakistan",
  "/healthcare-software-development-pakistan": "Healthcare software",
  "/education-software-development-pakistan": "Education software",
  "/real-estate-software-development": "Real estate software",
  "/finance-management-system": "Finance management system",
  "/dotnet-upgrade-services": ".NET 8 to .NET 10 upgrade",
  "/webforms-to-dotnet-migration-cost": "Web Forms / MVC migration",
  "/ms-access-to-web-app-migration": "MS Access to web app migration",
  "/vb6-to-dotnet-migration": "VB6 to .NET migration",
  "/desktop-to-web-app-migration": "Desktop to web migration",
  "/excel-to-web-app-development": "Excel to web app",
  "/dotnet-maintenance-support-services": ".NET maintenance and support",
  "/software-house-in-gujrat": "Local project (Gujrat / Lalamusa)",
  "/fbr-digital-invoicing-integration": "FBR digital invoicing integration",
  "/whatsapp-marketing-services-pakistan": "WhatsApp marketing",
  "/real-estate-lead-generation-pakistan": "Real estate lead generation",
  "/pricing": "Pricing page",
  "/is-it-safe-to-outsource-software-development-to-pakistan": "Outsourcing safety guide",
  "/pakistan-software-team-for-european-companies": "Europe engagement",
  "/pakistan-vs-india-vs-eastern-europe-dotnet-developers": "Offshore .NET comparison",
};

export function serviceForPath(pathname) {
  if (SERVICE_LABELS[pathname]) return SERVICE_LABELS[pathname];
  if (pathname.startsWith("/blog/")) return `Blog: ${pathname.slice(6)}`;
  if (pathname.startsWith("/projects/")) return `Project: ${pathname.slice(10)}`;
  return pathname.replace(/^\//, "").replace(/-/g, " ") || "General inquiry";
}
