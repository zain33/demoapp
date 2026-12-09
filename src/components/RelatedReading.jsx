import React from "react";
import { Link } from "react-router-dom";
import "./RelatedReading.css";

const RELATED_READING = {
  "/outsource-software-development-to-pakistan": [
    {
      to: "/is-it-safe-to-outsource-software-development-to-pakistan",
      anchor: "Is it safe to outsource software development to Pakistan?",
      title: "English, stability, power, payments and IP, answered one by one",
    },
    {
      to: "/pakistan-software-team-for-european-companies",
      anchor: "Working with a Pakistani software team from Europe",
      title: "Time-zone overlap by city, the working week, and GDPR transfers",
    },
    {
      to: "/pakistan-vs-india-vs-eastern-europe-dotnet-developers",
      anchor: "Pakistan vs India vs Eastern Europe for .NET teams",
      title: "Rates, time zones and when each region is the better choice",
    },
    {
      to: "/pricing",
      anchor: "What a dedicated developer or fixed-price project costs",
      title: "QllmSoft Pricing",
    },
  ],
  "/legacy-system-modernization-services": [
    {
      to: "/webforms-to-dotnet-migration-cost",
      anchor: "What it costs to move a Web Forms or MVC app to .NET 10",
      title: "Effort ranges by screen count, with a phased plan",
    },
    {
      to: "/dotnet-upgrade-services",
      anchor: "Upgrading from .NET 8 to .NET 10 on a fixed quote",
      title: ".NET 8 to .NET 10 Upgrade Service",
    },
    {
      to: "/ms-access-to-web-app-migration",
      anchor: "Moving a Microsoft Access database to a web app",
      title: "MS Access to Web App Migration",
    },
    {
      to: "/vb6-to-dotnet-migration",
      anchor: "Leaving Visual Basic 6 one module at a time",
      title: "VB6 to .NET Migration",
    },
    {
      to: "/desktop-to-web-app-migration",
      anchor: "Turning a WinForms or WPF app into a browser app",
      title: "Desktop to Web App Migration",
    },
    {
      to: "/dotnet-maintenance-support-services",
      anchor: "Monthly support for a .NET app nobody wants to touch",
      title: ".NET Maintenance and Support",
    },
    {
      slug: "legacy-system-modernization-without-downtime-or-data-loss",
      anchor: "Modernizing a legacy system without downtime or data loss",
      title: "Legacy System Modernization Without Downtime or Data Loss",
    },
  ],
  "/custom-software-development-services": [
    {
      slug: "excel-to-inventory-software-migration-pakistan",
      anchor: "Preparing an Excel-to-inventory software migration in Pakistan",
      title: "From Excel to Inventory Software: A Migration Checklist",
    },
    {
      slug: "custom-vs-saas-ecommerce-for-growing-smbs",
      anchor: "Comparing custom software and SaaS for ecommerce operations",
      title: "Custom vs. SaaS Ecommerce for Growing SMBs",
    },
    {
      slug: "when-internal-software-slows-teams-instead-of-helping",
      anchor: "Recognizing when internal software is slowing teams down",
      title: "When Internal Software Slows Teams Instead of Helping",
    },
    {
      to: "/pricing",
      anchor: "Published rates and fixed-price starting points",
      title: "QllmSoft Pricing",
    },
  ],
  "/web-application-development-services": [
    {
      slug: "web-application-planning-and-architecture-guide",
      anchor: "Planning a web application's architecture and requirements",
      title: "Planning Web Application Architecture: A Practical Guide",
    },
    {
      slug: "how-to-avoid-technical-debt-in-custom-web-software",
      anchor: "Ways to prevent technical debt in custom web software",
      title: "How to Avoid Technical Debt in Custom Web Software",
    },
    {
      slug: "legacy-system-modernization-without-downtime-or-data-loss",
      anchor: "Planning a legacy-system modernization without downtime",
      title: "Legacy System Modernization Without Downtime or Data Loss",
    },
    {
      slug: "role-based-vs-policy-based-authorization-asp-net-core",
      anchor: "Choosing an authorization model for a web application",
      title: "Role-Based vs Policy-Based Authorization in ASP.NET Core",
    },
    {
      to: "/webforms-to-dotnet-migration-cost",
      anchor: "What it costs to move a Web Forms or MVC app to .NET 10",
      title: "Web Forms & MVC to .NET 10 Migration Cost",
    },
  ],
  "/api-development-services": [
    {
      slug: "biometric-attendance-payroll-integration-pakistan",
      anchor: "Planning biometric attendance and payroll integration in Pakistan",
      title: "Attendance-to-Payroll Integration: What to Specify",
    },
    {
      to: "/asp-net-core-development-services",
      anchor: "ASP.NET Core development for backend applications and APIs",
      title: "ASP.NET Core Development Services",
    },
    {
      slug: "role-based-access-problems-why-teams-break-systems",
      anchor: "Avoiding access-control problems in connected systems",
      title: "Role Based Access Problems? Why Teams Break Systems to Get Work Done",
    },
    {
      slug: "role-based-vs-policy-based-authorization-asp-net-core",
      anchor: "Role-based vs. policy-based authorization for APIs",
      title: "Role-Based vs Policy-Based Authorization in ASP.NET Core",
    },
  ],
  "/mobile-app-development": [
    {
      slug: "mobile-app-development-cost-in-pakistan",
      anchor: "How mobile app development costs are estimated",
      title: "Mobile App Development Cost in Pakistan",
    },
    {
      slug: "mobile-app-devsecops-in-2026",
      anchor: "A practical guide to mobile app DevSecOps",
      title: "Mobile App DevSecOps in 2026",
    },
    {
      to: "/outsource-software-development-to-pakistan",
      anchor: "What to check before outsourcing an app build to Pakistan",
      title: "Outsource Software Development to Pakistan",
    },
  ],
  "/hire-dotnet-developers-pakistan": [
    {
      to: "/dotnet-upgrade-services",
      anchor: "Fixed-price upgrade from .NET 8 to .NET 10, from $300",
      title: ".NET 8 to .NET 10 Upgrade Service",
    },
    {
      to: "/pakistan-vs-india-vs-eastern-europe-dotnet-developers",
      anchor: "Comparing Pakistan, India and Eastern Europe for .NET teams",
      title: "Pakistan vs India vs Eastern Europe for .NET",
    },
    {
      slug: "hiring-dotnet-developers-guide",
      anchor: "A practical guide to hiring .NET developers",
      title: "Hire .NET Developers in Pakistan: Complete Hiring Guide",
    },
    {
      slug: "csharp-desktop-application-development",
      anchor: "How .NET desktop application development is approached",
      title: "C# Desktop Application Development",
    },
    {
      slug: "role-based-vs-policy-based-authorization-asp-net-core",
      anchor: "Authorization choices for ASP.NET Core applications",
      title: "Role-Based vs Policy-Based Authorization in ASP.NET Core",
    },
  ],
  "/ai-powered-software-solutions": [
    {
      slug: "what-is-natural-language-search-in-document-management",
      anchor: "How natural-language search works in document management",
      title: "What Is Natural Language Search in Document Management?",
    },
    {
      slug: "how-to-organize-unorganized-documents-in-cloud-storage",
      anchor: "Practical ways to organize documents in cloud storage",
      title: "How to Organize Unorganized Documents in Cloud Storage",
    },
    {
      slug: "how-to-export-metadata-from-pdf-to-excel-automatically",
      anchor: "Automating metadata extraction from PDFs",
      title: "How to Export Metadata from PDF to Excel Automatically",
    },
  ],
  "/education-software-development-pakistan": [
    {
      slug: "school-fee-reconciliation-software-pakistan",
      anchor: "Matching school fee collections, challans and bank records",
      title: "School Fee Reconciliation Software in Pakistan",
    },
    {
      slug: "biometric-attendance-payroll-integration-pakistan",
      anchor: "Connecting staff attendance devices to payroll",
      title: "Attendance-to-Payroll Integration: What to Specify",
    },
  ],
};

const ARTICLE_SERVICE_LINKS = {
  "when-internal-software-slows-teams-instead-of-helping": {
    path: "/custom-software-development-services",
    label: "custom software development services for workflow-specific systems",
  },
  "role-based-access-problems-why-teams-break-systems": {
    path: "/api-development-services",
    label: "API development services for secure application integrations",
  },
  "how-to-avoid-technical-debt-in-custom-web-software": {
    relatedServices: [
      {
        path: "/custom-software-development-services",
        label: "custom software development services for maintainable business systems",
      },
      {
        path: "/web-application-development-services",
        label: "web application development services for maintainable web systems",
      },
    ],
  },
  "legacy-system-modernization-without-downtime-or-data-loss": {
    relatedServices: [
      { path: "/web-application-development-services", label: "web application development services for modernizing business systems" },
      { path: "/webforms-to-dotnet-migration-cost", label: "guide to Web Forms and MVC migration costs" },
    ],
  },
  "role-based-vs-policy-based-authorization-asp-net-core": {
    relatedServices: [
      {
        path: "/api-development-services",
        label: "API development services for secure application integrations",
      },
      {
        path: "/web-application-development-services",
        label: "web application development services with role- and policy-based access",
      },
    ],
  },
  "mobile-app-development-cost-in-pakistan": {
    path: "/mobile-app-development",
    label: "mobile app development services for your project",
  },
  "mobile-app-devsecops-in-2026": {
    path: "/mobile-app-development",
    label: "mobile app development services with security built into delivery",
  },
  "dotnet-8-end-of-support-what-to-do-now": {
    path: "/dotnet-upgrade-services",
    label: "fixed-price .NET 8 to .NET 10 upgrade service",
  },
  "upgrade-dotnet-8-to-10-checklist-for-small-teams": {
    path: "/dotnet-upgrade-services",
    label: "fixed-price .NET 8 to .NET 10 upgrade service, if you would rather hand the checklist over",
  },
  "offshore-software-development-fixed-price-model": {
    relatedServices: [
      { path: "/pricing", label: "published rates and fixed-price starting points" },
      { path: "/is-it-safe-to-outsource-software-development-to-pakistan", label: "guide to outsourcing safely to Pakistan" },
    ],
  },
  "hiring-dotnet-developers-guide": {
    path: "/hire-dotnet-developers-pakistan",
    label: "hire .NET developers in Pakistan",
  },
  "csharp-desktop-application-development": {
    path: "/hire-dotnet-developers-pakistan",
    label: "hire .NET developers in Pakistan for desktop application projects",
  },
  "what-is-natural-language-search-in-document-management": {
    relatedServices: [
      { path: "/ai-document-management-software", label: "QllmDocs AI document management software" },
      { path: "/ai-document-management-vs-sharepoint", label: "comparison of AI document management and SharePoint" },
    ],
  },
  "how-to-organize-unorganized-documents-in-cloud-storage": {
    relatedServices: [
      { path: "/ai-document-management-software", label: "QllmDocs AI document management software" },
      { path: "/ai-document-management-vs-sharepoint", label: "comparison of AI document management and SharePoint" },
    ],
  },
  "how-to-export-metadata-from-pdf-to-excel-automatically": {
    relatedServices: [
      { path: "/ai-document-management-software", label: "QllmDocs AI document management software, which exports metadata to Excel" },
      { path: "/ai-powered-software-solutions", label: "AI-powered software solutions for document data extraction" },
    ],
  },
  "biometric-attendance-payroll-integration-pakistan": {
    relatedServices: [
      { path: "/biometric-attendance-payroll-integration", label: "biometric attendance and payroll integration service" },
      { path: "/payroll-software-development-pakistan", label: "payroll software development" },
    ],
  },
  "excel-to-inventory-software-migration-pakistan": {
    relatedServices: [
      { path: "/inventory-management-software-pakistan", label: "inventory management software" },
      { path: "/inventory-software-for-small-manufacturers", label: "inventory software guide for small manufacturers" },
    ],
  },
  "school-fee-reconciliation-software-pakistan": {
    relatedServices: [
      { path: "/school-management-software-cost", label: "school management software cost guide" },
      { path: "/education-software-development-pakistan", label: "education software development" },
    ],
  },
  "scalable-ecommerce-development-for-smbs": {
    path: "/ecommerce-development-services",
    label: "custom e-commerce development services for growing businesses",
  },
  "shopify-isnt-scaling-what-companies-do-next": {
    path: "/ecommerce-development-services",
    label: "custom e-commerce development services when Shopify reaches its limits",
  },
  "custom-vs-saas-ecommerce-for-growing-smbs": {
    path: "/ecommerce-development-services",
    label: "custom e-commerce development services for businesses comparing platforms",
  },
};

export function RelatedReading({ servicePath }) {
  const articles = RELATED_READING[servicePath] || [];
  if (!articles.length) return null;

  return (
    <section className="related-reading" aria-labelledby="related-reading-title">
      <div className="container">
        <h2 id="related-reading-title">Further reading</h2>
        <ul>
          {articles.map(({ slug, to, anchor, title }) => (
            <li key={to || slug}>
              <Link to={to || `/blog/${slug}`}>{anchor}</Link>
              <span>{title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ArticleServiceLink({ slug }) {
  const service = ARTICLE_SERVICE_LINKS[slug];
  if (!service) return null;
  const relatedServices = service.relatedServices || [service];

  return (
    <aside className="article-service-link">
      {relatedServices.map(({ path, label }) => (
        <p key={path}>
          For a project-specific approach, explore our{" "}
          <Link to={path}>{label}</Link>.
        </p>
      ))}
    </aside>
  );
}
