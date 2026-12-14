/**
 * Competitor-gap landing pages (December 2026). Rendered by GuidePage.jsx and
 * appended to the guidePages export. Each targets a buyer query that the
 * current search results answer badly: forum threads, tool vendors, or
 * directories with no prices or process.
 *
 * PRICES: only bands QllmSoft already publishes (cost-calculator bands, the
 * dedicated developer rate and the .NET upgrade starting price). Regulatory
 * facts on the FBR page come from FBR's own FAQ and legal pages; anything
 * taken from a secondary source says so in the text.
 *
 * The two marketing pages (WhatsApp marketing, real estate lead generation)
 * quote third-party costs only (Meta, ProPakistani, published API provider
 * plans, December 2026). QllmSoft's marketing fees are not published, so the
 * pages say they are fixed in writing after a free audit.
 */
import React from "react";
import { Link } from "react-router-dom";
import { companyInfo } from "./mock";
import { WORKING_HOURS, whatsappLink } from "./leadConfig";

const REVIEWED = { updated: "2026-12-09", updatedLabel: "December 9, 2026", published: "2026-12-09" };
const SITE = "https://qllmsoft.com";

const MIGRATION_NOTE =
  "Indicative prices in US dollars, taken from the bands of our software cost calculator for custom business systems. Hosting and third-party licences are billed separately. You get one fixed quote after we have counted what your system actually contains.";

/* ───────────────────────────────────────────────────────────── */
const accessMigration = {
  ...REVIEWED,
  path: "/ms-access-to-web-app-migration",
  kind: "service",
  service: "Microsoft Access to Web Application Migration",
  breadcrumb: "MS Access to web app migration",
  parent: { name: "Legacy modernization", path: "/legacy-system-modernization-services" },
  title: "MS Access to Web App Migration: Cost & Process | QllmSoft",
  description:
    "Move a Microsoft Access database to a secure web app on SQL Server and ASP.NET Core. What it costs, what to keep, and how to switch without losing data.",
  eyebrow: "Access migration",
  h1: "Microsoft Access to web app migration, without losing a single record",
  lede:
    "Every company that runs on Access has the same file. It sits on a shared drive, it is called something like Orders_v7_FINAL.accdb, and one person really understands it. When she is on leave, nobody touches the macros. When two people open it over the VPN, someone gets \"file already in use\". Once a year it corrupts, and the last good backup is from Tuesday. The database is not the problem. It quietly became the system the business runs on, and it was never built to be one.",
  summary:
    "An Access migration moves your tables to SQL Server, rebuilds forms and reports as browser screens, and rewrites VBA rules as server code. The price depends far more on the number of forms, reports and VBA routines than on how much data you have. Done well, your team keeps using the old database until the day the new one has matched it for a full business cycle.",
  heroPoints: ["Tables moved to SQL Server", "Forms rebuilt for any browser", "VBA rules kept, not lost", "Parallel run before switch-over"],
  cta: "Get a migration estimate",
  secondaryCta: { to: "/software-development-cost-calculator", label: "Estimate the cost" },
  sections: [
    {
      id: "signs",
      short: "Has it outgrown Access?",
      heading: "Seven signs your Access database has outgrown Access",
      list: [
        "More than a handful of people need it at the same time, and record locking or \"file in use\" errors are routine",
        "Staff outside the office reach it over a VPN, and every screen takes seconds to open",
        "Compact and Repair has become a weekly ritual, and corruption has cost you data at least once",
        "The file is creeping towards the 2 GB ceiling Microsoft sets for a single Access database",
        "One person understands the VBA, and nobody wants to be in the room when they resign",
        "Nobody can tell who changed a price, a balance or a customer record, or when",
        "Customers, suppliers or a second branch now need their own access to the data",
      ],
      callout: (
        <>
          Not every Access database should leave. If three people in one office use it and it rarely breaks, splitting it
          into a front end and a back end, or moving only the tables to SQL Server, can buy years for a fraction of the
          cost of a rebuild. We will tell you if that is your case.
        </>
      ),
    },
    {
      id: "routes",
      short: "Three routes",
      heading: "Three ways out of Access, and when each one fits",
      table: {
        headers: ["Route", "Good for", "Watch out for"],
        rows: [
          ["Move tables to SQL Server, keep Access forms", "Small in-office teams who mainly suffer from corruption and size limits", "Still a Windows desktop app; remote access stays slow"],
          ["Low-code platform (Power Apps and similar)", "Simple forms and approvals inside a Microsoft 365 company", "Monthly per-user licences, and complex VBA rarely translates"],
          ["Custom web app on SQL Server and ASP.NET Core", "Many users, remote staff, customer or supplier access, complex rules", "The biggest upfront cost; needs a proper migration plan"],
        ],
      },
    },
    {
      id: "what-moves",
      short: "Where each part goes",
      heading: "Where each part of your database ends up",
      table: {
        headers: ["In Access", "In the web app", "What we check"],
        rows: [
          ["Tables", "SQL Server tables with real keys, indexes and constraints", "Duplicate customers, dates stored as text, orphaned records"],
          ["Queries", "Views, stored procedures or application queries", "Queries that quietly change data when someone opens them"],
          ["Forms", "Browser screens that work on a laptop, tablet or phone", "Logic hidden in button clicks and form events"],
          ["Reports", "Printable web reports with PDF and Excel export", "Totals that finance relies on, matched to the penny"],
          ["VBA modules and macros", "C# business rules on the server", "Every rule written down and tested, not guessed from the screen"],
          ["Linked spreadsheets and imports", "Upload screens or scheduled imports", "Which files arrive from whom, and how often"],
          ["Windows file permissions", "Logins with roles, plus a history of who changed what", "Who should see salaries, prices and margins"],
        ],
      },
    },
    {
      id: "process",
      short: "How the move runs",
      heading: "How the move runs without stopping the business",
      steps: [
        { title: "Count what is really there", body: "We open the database and count tables, queries, forms, reports and lines of VBA, and find the logic hidden in macros and form events. This count, not the file size, is what the quote is built on." },
        { title: "Clean the data", body: "Years of Access use leave duplicate customers, text in date fields and records pointing at deleted rows. We list the problems, agree the fixes with you and script them, so the cleanup can be repeated on the final copy." },
        { title: "Tables first, with your old forms still working", body: "The cleaned tables move to SQL Server and your existing Access forms are linked to them. Staff carry on as normal while the bigger, safer database is already in place." },
        { title: "Rebuild screens in order of use", body: "The screens people open fifty times a day come first. Each one is tested by the person who uses it, against the Access version, before the next is started." },
        { title: "Run both for one full cycle", body: "Through a month-end or a payroll run, both systems run side by side and the totals are compared. We switch over only when they match." },
        { title: "Retire the file", body: "The final Access file is archived read-only, so the old history is still there if an auditor asks, and nobody can quietly keep using it." },
      ],
    },
    {
      id: "cost",
      short: "What it costs",
      heading: "What an Access migration costs",
      body: [
        "A 1.5 GB database with ten forms is cheaper to move than a 50 MB one with sixty reports and a thousand lines of VBA. Data volume barely moves the price. Forms, reports and hidden rules do.",
      ],
      cards: [
        { tag: "Small", title: "One team, one process", price: "From about $8,000", body: "Up to around 15 forms, a few reports and light VBA, used by one department.", points: ["Typically 4 to 8 weeks", "Data cleanup and SQL Server move", "Browser screens and reports", "Parallel run included"] },
        { tag: "Medium", title: "The system the company runs on", price: "$15,000 to $30,000", highlight: true, body: "Dozens of forms and reports, real VBA logic, several departments and some outside data feeds.", points: ["Typically 2 to 4 months", "Roles and change history", "Excel import and export", "Staged switch-over by department"] },
        { tag: "Large", title: "Several databases stitched together", price: "$30,000 and up", body: "Linked Access files, heavy automation, integrations with accounting, email or other systems.", points: ["Phased over several releases", "Integrations rebuilt as APIs", "Data merged from several files", "Rollback plan per phase"] },
      ],
      note: MIGRATION_NOTE,
    },
  ],
  faqs: [
    { q: "Can we keep using Access while the web app is built?", a: "Yes. The tables move to SQL Server first and your existing Access forms are linked to them, so day-to-day work carries on. The Access front end is retired only after the new screens have matched it through a full business cycle." },
    { q: "Will we lose any data?", a: "No. Every table is reconciled after the move: row counts, totals and a sample of records are checked against the original, and you sign off each table before the old file is archived read-only." },
    { q: "Why not just put the Access file on OneDrive or SharePoint?", a: "Sync tools copy whole files and were not designed for several people writing to one database at once, which is a common cause of corruption. Microsoft's own advice for sharing Access is a split database on a network folder or a SQL Server back end." },
    { q: "How long does an Access migration take?", a: "A single-department database usually takes 4 to 8 weeks from count to switch-over. Larger systems run 2 to 4 months or more, released department by department." },
    { q: "Is a low-code tool like Power Apps cheaper?", a: "For simple forms inside a company already on Microsoft 365, often yes at the start. The cost moves to monthly per-user licences, and complex VBA logic rarely translates cleanly. A custom app costs more up front and nothing per user." },
    { q: "Who owns the new application?", a: "You do. The code lives in a repository your company owns, the database runs on hosting you control, and full IP transfers to you on payment." },
  ],
  related: [
    ["/legacy-system-modernization-services", "Legacy system modernization"],
    ["/excel-to-web-app-development", "Excel to web app development"],
    ["/desktop-to-web-app-migration", "WinForms and WPF to web"],
    ["/software-development-cost-calculator", "Software cost calculator"],
    ["/pricing", "Pricing and rates"],
  ],
  sources: [
    ["https://support.microsoft.com/en-us/office/access-specifications-0cf3c66f-9cf2-4e32-9568-98c1025bb47c", "Microsoft: Access specifications (2 GB database limit)"],
    ["https://learn.microsoft.com/en-us/sql/ssma/access/sql-server-migration-assistant-for-access-accesstosql", "Microsoft Learn: SQL Server Migration Assistant for Access"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const vb6Migration = {
  ...REVIEWED,
  path: "/vb6-to-dotnet-migration",
  kind: "service",
  service: "Visual Basic 6 to .NET Migration",
  breadcrumb: "VB6 to .NET migration",
  parent: { name: "Legacy modernization", path: "/legacy-system-modernization-services" },
  title: "VB6 to .NET Migration Services & Cost | QllmSoft",
  description:
    "Move a Visual Basic 6 application to C# and .NET 10 without a big-bang rewrite. The real risks of staying on VB6, migration routes, cost bands and a phased plan.",
  eyebrow: "VB6 migration",
  h1: "VB6 to .NET migration, before an old PC decides the timing for you",
  lede:
    "The program was written in 1999 by a contractor who later moved abroad. It still prints every invoice the company sends. It runs on one Windows PC under a desk, because that PC has the right version of an OCX file nobody can download any more, and IT has been told never to update it. Every few years someone asks what happens if that machine dies. Nobody likes the answer.",
  summary:
    "Microsoft stopped supporting the VB6 development tools in April 2008. The VB6 runtime still works on current Windows, but third-party controls, 32-bit limits and a shrinking pool of developers make every year riskier. The safest path is a phased move to C# on .NET 10: data layer first, then screens module by module, with the old program kept running until each part is replaced.",
  heroPoints: ["Module-by-module, not big bang", "C# on .NET 10 LTS", "Old app runs until replaced", "Fixed quote per phase"],
  cta: "Get a VB6 migration estimate",
  secondaryCta: { to: "/legacy-system-modernization-services", label: "Legacy modernization" },
  sections: [
    {
      id: "risk",
      short: "Why \"it still works\" is not enough",
      heading: "What \"it still works\" really means for a VB6 application",
      body: [
        "Microsoft's position is clear: the VB6 runtime is supported on current versions of Windows for serious regressions and critical security issues, but there is no supported way to create or maintain VB6 applications, and Microsoft recommends replacing them. In practice, the risk comes from everything around the runtime:",
      ],
      list: [
        "Third-party ActiveX and OCX controls are not covered by Microsoft's support, and many of their vendors closed years ago",
        "VB6 builds 32-bit programs only, which blocks 64-bit database drivers, Office versions and memory-hungry reports",
        "The VB6 IDE itself has been unsupported since 2008, so even a one-line fix depends on an old machine with an old install",
        "Developers who can read VB6 confidently are retiring faster than they are being replaced",
        "Security scanners and cyber insurance questionnaires increasingly flag unsupported development platforms",
      ],
    },
    {
      id: "routes",
      short: "Migration routes",
      heading: "Four ways to leave VB6",
      table: {
        headers: ["Route", "What you get", "Good when", "Watch out for"],
        rows: [
          ["Automated conversion tool", "VB.NET or C# Windows Forms code that mirrors the old program", "The code is large, well structured and the UI can stay as it is", "Converted code keeps old design problems; controls, printing and error handling still need hand work"],
          ["Manual rewrite as a desktop app", "Clean C# on .NET 10 with modern Windows Forms or WPF", "Users must stay on Windows and hardware integration matters", "Needs a clear spec of what the old program really does"],
          ["Rewrite as a web app", "A browser app on ASP.NET Core with Blazor or React", "Remote staff, several sites or outside users need access", "The largest change for users, so training matters"],
          ["Phased replacement", "New modules replace old ones one at a time, sharing one database", "The program is business-critical and cannot stop", "Both systems share data for a while, so the database comes first"],
        ],
      },
      callout: (
        <>
          Already off VB6 but stuck on ASP.NET Web Forms or an old .NET Framework? That is a different job. See{" "}
          <Link to="/webforms-to-dotnet-migration-cost">Web Forms and MVC migration cost</Link> or our{" "}
          <Link to="/dotnet-upgrade-services">.NET 8 to .NET 10 upgrade service</Link>.
        </>
      ),
    },
    {
      id: "plan",
      short: "A phased plan",
      heading: "A phased plan that keeps invoices going out",
      steps: [
        { title: "Inventory the program", body: "We count forms, modules, classes, third-party controls and every database call, and run the code to see which screens are actually used. Dead features are common, and not migrating them is the cheapest saving there is." },
        { title: "Freeze new features in VB6", body: "From here on, new requests are built in the new system only. Otherwise the target keeps moving." },
        { title: "Move the data layer first", body: "Database access in VB6 usually runs through ADO or DAO calls scattered across forms. We move it into a C# data layer and, where the database is Access, to SQL Server, so old and new screens can share the same data safely." },
        { title: "Replace module by module", body: "Each module (say quotations, then invoicing, then stock) is rebuilt, tested against the VB6 behaviour by the people who use it, and switched on while the rest of the old program keeps running." },
        { title: "Retire the old machine", body: "When the last module moves, the VB6 program is archived along with its source, and the PC under the desk can finally be switched off." },
      ],
    },
    {
      id: "cost",
      short: "What it costs",
      heading: "What a VB6 migration costs",
      body: [
        "Lines of code are a poor guide to price. The number of forms, the number of third-party controls with no .NET equivalent, and how much business logic sits inside button-click events matter far more.",
      ],
      cards: [
        { tag: "Small", title: "A single-purpose tool", price: "From about $8,000", body: "Up to around 20 forms, standard controls and one database.", points: ["Typically 6 to 10 weeks", "C# on .NET 10", "Data access rebuilt", "Side-by-side testing"] },
        { tag: "Medium", title: "A line-of-business system", price: "$15,000 to $30,000", highlight: true, body: "Dozens of forms, reports, several third-party controls and business rules in the UI.", points: ["Phased over 3 to 6 months", "Controls replaced or rebuilt", "Reports rebuilt with export", "Module-by-module switch-over"] },
        { tag: "Large", title: "The program the company runs on", price: "$30,000 and up", body: "Large codebases, COM components, hardware integration or several connected programs.", points: ["Phased releases", "COM and hardware interfaces", "Optional move to web", "Rollback plan per phase"] },
      ],
      note: MIGRATION_NOTE,
    },
  ],
  faqs: [
    { q: "Can a tool convert VB6 to .NET automatically?", a: "Tools convert syntax well and can save a lot of typing on large codebases. They do not fix the design: third-party controls, printing, On Error GoTo error handling and logic inside form events still need a developer, and the result keeps the old structure. We use tools where they save you money and hand-write the parts they get wrong." },
    { q: "Should we move to VB.NET or C#?", a: "C#, in almost every case. Microsoft said in 2020 that it does not plan to evolve Visual Basic as a language, and the pool of C# developers who can maintain the code after us is far larger." },
    { q: "Will our VB6 program stop working on Windows 11?", a: "Not because of the core runtime, which Microsoft still supports on current Windows. The usual breaking points are third-party OCX controls, installers that need admin rights, 32-bit database drivers and the one PC that still has the old development tools." },
    { q: "Can we keep our existing database?", a: "Usually yes. SQL Server databases stay where they are. Access databases are normally moved to SQL Server during the migration, because the new and old screens share data more safely there." },
    { q: "How long does a VB6 migration take?", a: "Small tools take 6 to 10 weeks. Line-of-business systems are usually phased over 3 to 6 months, with the first module live within the first few weeks so you see progress early." },
  ],
  related: [
    ["/legacy-system-modernization-services", "Legacy system modernization"],
    ["/desktop-to-web-app-migration", "WinForms and WPF to web"],
    ["/webforms-to-dotnet-migration-cost", "Web Forms and MVC migration cost"],
    ["/ms-access-to-web-app-migration", "MS Access to web app migration"],
    ["/hire-dotnet-developers-pakistan", "Hire dedicated .NET developers"],
  ],
  sources: [
    ["https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-basic-6/visual-basic-6-support-policy", "Microsoft: Visual Basic 6.0 support policy"],
    ["https://devblogs.microsoft.com/vbteam/visual-basic-support-planned-for-net-5-0/", "Microsoft .NET Blog: Visual Basic support planned for .NET 5.0 (March 2020)"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const desktopToWeb = {
  ...REVIEWED,
  path: "/desktop-to-web-app-migration",
  kind: "service",
  service: "WinForms and WPF Desktop to Web Application Migration",
  breadcrumb: "Desktop to web migration",
  parent: { name: "Legacy modernization", path: "/legacy-system-modernization-services" },
  title: "Desktop to Web App Migration (WinForms & WPF) | QllmSoft",
  description:
    "Turn a WinForms or WPF desktop app into a browser app your team can use anywhere. Blazor or React, what to reuse, cost bands and a phased switch-over.",
  eyebrow: "Desktop to web",
  h1: "WinForms and WPF to web: keep the business logic, lose the installer",
  lede:
    "A sales manager is sitting in a customer's office and wants to check stock. The system that knows the stock is a Windows program on the office PCs, so she phones the office, someone reads the screen to her, and the customer waits. Desktop software was the right choice when it was written. The way people work has moved on, and the software has not.",
  summary:
    "Moving a WinForms or WPF application to the web means keeping the business rules and the database, and rebuilding only the screens for the browser. A team that writes C# usually does best with Blazor; a public-facing product or a JavaScript team usually does best with React and an ASP.NET Core API. The switch happens screen by screen, with the desktop app still running until the last one moves.",
  heroPoints: ["Business logic reused", "Blazor or React front end", "Same database, no big bang", "Works on any device"],
  cta: "Get a desktop-to-web estimate",
  secondaryCta: { to: "/web-application-development-services", label: "Web app development" },
  sections: [
    {
      id: "why",
      short: "Move or stay?",
      heading: "When moving to the web pays off, and when it does not",
      body: [
        "Most desktop line-of-business apps are forms over a database, and they gain a lot from the browser: no installer to push to every PC, access from home or a customer site, one version for everyone, and a login you can switch off the day someone leaves.",
        "Some should stay on the desktop, or become a hybrid:",
      ],
      list: [
        "Apps that drive local hardware heavily, such as weighbridges, CNC machines or specialist label printers",
        "Tools that must work for days with no network at all",
        "Graphics-heavy software such as CAD, image processing or video",
      ],
      note: "A hybrid is often the answer: the web app handles everyone's daily work, and a small desktop helper stays on the one PC that talks to the hardware.",
    },
    {
      id: "reuse",
      short: "What can be reused",
      heading: "What carries over from your desktop app",
      table: {
        headers: ["Part of the app", "Reused?", "How"],
        rows: [
          ["Database", "Yes", "Stays as it is; we add indexes and fix what the web traffic exposes"],
          ["Business rules in separate class libraries", "Mostly", "Retargeted to .NET 10 and called from the web app or an API"],
          ["Rules inside form event handlers", "Rewritten", "Moved out of button clicks into testable services first"],
          ["Screens", "Rebuilt", "Redesigned for the browser, often simplified along the way"],
          ["Reports", "Rebuilt", "Web reports with PDF and Excel export"],
          ["Windows login", "Replaced", "Company sign-in with Microsoft Entra ID or app logins with roles"],
        ],
      },
    },
    {
      id: "blazor-or-react",
      short: "Blazor or React?",
      heading: "Blazor or React for the new front end?",
      table: {
        headers: ["", "Blazor Server", "Blazor WebAssembly", "React with an ASP.NET Core API"],
        rows: [
          ["Language", "C# end to end", "C# end to end", "TypeScript front end, C# back end"],
          ["Best for", "Internal apps for staff on a reliable network", "Internal apps that should keep working on flaky connections", "Customer-facing products and teams with JavaScript skills"],
          ["Trade-off", "Needs a live connection to the server for every screen", "Larger first download before the app starts", "Two codebases and two skill sets to maintain"],
        ],
        caption: "Hosting behaviour as described in Microsoft's Blazor documentation.",
      },
    },
    {
      id: "plan",
      short: "How the switch happens",
      heading: "How the switch happens, screen by screen",
      steps: [
        { title: "Map the screens people really use", body: "Usage logs or a week of observation usually show that a handful of screens carry most of the daily work. Those go first." },
        { title: "Pull the rules out of the forms", body: "Logic buried in button clicks moves into C# services with tests, so the desktop app and the web app run the same rules while both exist." },
        { title: "Put an API in front of the database", body: "The web app never talks to the database directly from the browser. Every request goes through an API that checks who is asking." },
        { title: "Release screens in batches", body: "Each batch goes live for real users while the desktop app still covers everything else. Nobody is forced to switch until the web screen is better." },
        { title: "Retire the installer", body: "When the last screen moves, the desktop app is removed from the PCs and the support calls about \"the old version\" stop." },
      ],
    },
    {
      id: "cost",
      short: "What it costs",
      heading: "What a desktop-to-web migration costs",
      cards: [
        { tag: "Small", title: "A focused internal tool", price: "From about $8,000", body: "Up to around 20 screens over one database, used by one team.", points: ["Typically 6 to 10 weeks", "Blazor or React screens", "Role-based login", "Runs alongside the old app"] },
        { tag: "Medium", title: "A department's main system", price: "$15,000 to $30,000", highlight: true, body: "Dozens of screens, reports, several roles and some integrations.", points: ["Phased over 3 to 5 months", "API layer and audit trail", "Reports with export", "Batch-by-batch switch-over"] },
        { tag: "Large", title: "Company-wide or hardware-linked", price: "$30,000 and up", body: "Many modules, several sites, hardware helpers or outside users.", points: ["Phased releases", "Hybrid desktop helpers", "Single sign-on", "Rollback plan per phase"] },
      ],
      note: MIGRATION_NOTE,
    },
  ],
  faqs: [
    { q: "Can we keep the desktop app running during the migration?", a: "Yes, and we recommend it. Both apps share the same database and the same business rules, and screens move over in batches, so nobody loses a working tool on day one." },
    { q: "Will the web app work offline?", a: "It can, but offline has to be designed in from the start. If your users work without a network, say so early: it changes the choice between Blazor Server, Blazor WebAssembly and React." },
    { q: "What about barcode scanners and printers?", a: "Most USB barcode scanners act like a keyboard and work in a browser with no extra software. Receipt and label printers either print through the browser or through a small helper installed on the PC that owns the printer." },
    { q: "Do we have to move to the cloud?", a: "No. The web app can run on your own server under IIS, on a local data centre or on Azure or AWS. We recommend whatever your team can look after." },
    { q: "Is Blazor mature enough for business software?", a: "Yes. Blazor is part of ASP.NET Core and supported by Microsoft on the same schedule as .NET itself. For internal business apps written by C# teams it is usually the fastest route from WinForms." },
  ],
  related: [
    ["/vb6-to-dotnet-migration", "VB6 to .NET migration"],
    ["/web-application-development-services", "Web application development"],
    ["/asp-net-core-development-services", "ASP.NET Core development"],
    ["/legacy-system-modernization-services", "Legacy system modernization"],
    ["/dotnet-maintenance-support-services", ".NET maintenance and support"],
  ],
  sources: [
    ["https://learn.microsoft.com/en-us/aspnet/core/blazor/hosting-models", "Microsoft Learn: ASP.NET Core Blazor hosting models"],
    ["https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core", "Microsoft: .NET and .NET Core support policy"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const excelToWeb = {
  ...REVIEWED,
  path: "/excel-to-web-app-development",
  kind: "service",
  service: "Excel Spreadsheet to Web Application Development",
  breadcrumb: "Excel to web app",
  parent: { name: "Custom software development", path: "/custom-software-development-services" },
  title: "Excel to Web App Development: Cost & Process | QllmSoft",
  description:
    "When a spreadsheet becomes the system your business runs on, turn it into a web app with logins, history and live reports. Signs, options and cost bands.",
  eyebrow: "Excel replacement",
  h1: "Your spreadsheet became a system. Here is how to turn it into a real one.",
  lede:
    "It started as a simple tracker. Then someone added a tab for each month, a lookup into another file, colour codes that only the person who invented them understands, and a macro that breaks if you sort column F. Now four people edit it, two of them at the same time, and every Monday someone spends an hour fixing what the others did last week.",
  summary:
    "Replace a spreadsheet with a web app when several people edit it, when a mistake costs real money, or when you need to know who changed what. The app keeps the formulas as tested business rules, adds logins and change history, and imports your past data. Excel does not disappear: it stays as an export and reporting tool on top of data that can no longer be broken by a stray sort.",
  heroPoints: ["Formulas kept as rules", "Logins and change history", "Past data imported", "Excel export stays"],
  cta: "Get an estimate for my spreadsheet",
  secondaryCta: { to: "/software-development-cost-calculator", label: "Estimate the cost" },
  sections: [
    {
      id: "test",
      short: "The three-question test",
      heading: "The three-question test",
      body: ["Answer these about the spreadsheet you are thinking of:"],
      list: [
        "Do two or more people edit it on the same day?",
        "Would a wrong number in it cost real money: a wrong price, a missed payment, an unpaid invoice?",
        "Has anyone ever needed to know who changed a cell, and when, and been unable to find out?",
      ],
      note: "One yes: tidy the spreadsheet. Two or three: it is time for an application. The cost of one bad month usually pays for the build.",
    },
    {
      id: "options",
      short: "Your options",
      heading: "Three ways to get off the spreadsheet",
      table: {
        headers: ["Option", "Fits when", "Watch out for"],
        rows: [
          ["A better spreadsheet", "One owner, a few readers, simple rules", "Excel tables, validation and protected sheets help, but there is still no real change history"],
          ["No-code builder", "Simple forms and lists, few users, standard workflow", "Per-user monthly fees, and complex formulas often do not fit the tool"],
          ["Custom web app", "Several editors, money at stake, rules that are specific to you", "Higher upfront cost; worth it when the process is central to the business"],
        ],
      },
    },
    {
      id: "keep-excel",
      short: "Excel stays useful",
      heading: "You do not have to give up Excel",
      body: [
        "The goal is to stop using Excel as the database, not to stop using Excel. In the new app, people enter and change data through screens with validation, and every change is recorded. Finance can still export any list to Excel, run their pivots and charts, and send it on. Suppliers who send you spreadsheets keep sending them: the app imports them through an upload screen that checks every row before it lands.",
      ],
    },
    {
      id: "process",
      short: "How we do it",
      heading: "How a spreadsheet becomes an app",
      steps: [
        { title: "Map the workbook", body: "Every tab, formula, lookup, macro and colour code is listed, along with who edits what and when. Half the rules usually live in people's heads; we write those down too." },
        { title: "Turn formulas into rules", body: "Each formula becomes a named, tested business rule. Where two copies of the sheet calculate the same thing differently, you decide which one is right." },
        { title: "Design the screens around the job", body: "Instead of one giant grid, each role gets the screen for its task: sales enter orders, accounts approve them, managers see the totals." },
        { title: "Import the history", body: "Past months move into the new database, cleaned and checked, so reports start with years of data instead of a blank page." },
        { title: "Run one month in parallel", body: "The sheet and the app run side by side for a month and the totals are compared. Then the sheet becomes read-only." },
      ],
    },
    {
      id: "cost",
      short: "What it costs",
      heading: "What replacing a spreadsheet costs",
      cards: [
        { tag: "Small", title: "One tracker, one team", price: "From about $8,000", body: "A single process such as orders, jobs or stock, with a handful of users.", points: ["Typically 4 to 8 weeks", "Screens, logins, history", "Excel import and export", "Parallel month included"] },
        { tag: "Medium", title: "Several linked workbooks", price: "$15,000 to $30,000", highlight: true, body: "Workbooks that feed each other across departments, with approvals and reports.", points: ["Typically 2 to 4 months", "Approval workflows", "Dashboards", "Email notifications"] },
        { tag: "Large", title: "The spreadsheet that runs the company", price: "$30,000 and up", body: "Finance, operations and sales logic in one web of files, plus outside systems.", points: ["Phased releases", "Integrations with accounting", "Role-based reporting", "Data merged from many files"] },
      ],
      note: MIGRATION_NOTE,
    },
  ],
  faqs: [
    { q: "Will our formulas still work the same way?", a: "Yes, and better documented. Each formula becomes a named business rule with tests, checked against the spreadsheet's own results during the parallel month before the sheet is retired." },
    { q: "Can we still export to Excel?", a: "Yes. Any list or report can be exported to Excel or CSV, and many teams keep their favourite pivot tables, built on exports from the app." },
    { q: "We use Google Sheets, not Excel. Does that change anything?", a: "No. The mapping, rules and import work the same way, and exports can go back to Google Sheets." },
    { q: "How long does it take?", a: "A single tracker usually takes 4 to 8 weeks from mapping to switch-over. Linked workbooks across departments take 2 to 4 months." },
    { q: "Where will the app and data live?", a: "On hosting you choose and own, in the cloud or on your own server. The code is yours, in a repository your company controls." },
  ],
  related: [
    ["/blog/excel-to-inventory-software-migration-pakistan", "Moving stock from Excel to inventory software"],
    ["/ms-access-to-web-app-migration", "MS Access to web app migration"],
    ["/custom-business-automation-solutions", "Business automation"],
    ["/custom-software-development-services", "Custom software development"],
    ["/software-development-cost-calculator", "Software cost calculator"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const dotnetSupport = {
  ...REVIEWED,
  path: "/dotnet-maintenance-support-services",
  kind: "service",
  service: ".NET Application Maintenance and Support",
  breadcrumb: ".NET maintenance and support",
  parent: { name: "Services", path: "/services" },
  title: ".NET Application Maintenance & Support Services | QllmSoft",
  description:
    "Keep a business-critical .NET or ASP.NET app patched, monitored and fixed by a senior team, on a monthly plan agreed up front. What a support plan covers.",
  eyebrow: ".NET support",
  h1: "Support for the .NET application everyone depends on and nobody wants to touch",
  lede:
    "The developer who built it left three years ago. Since then it has been fine, mostly. Then a payment gateway retires an API version, a certificate expires on a Saturday, or a server update breaks a dependency, and the business discovers that \"fine\" meant \"nobody has looked\". Maintenance is cheapest before the emergency, and it starts with one question: can anyone still build this app from its source code?",
  summary:
    "A .NET support plan keeps a business application patched every month, watched for errors and expiring certificates, backed up with restores that are actually tested, and fixed by engineers who already know the code. It starts with a health check that proves the app can be built and deployed from source. Plans run on an agreed monthly scope, with larger changes quoted separately.",
  heroPoints: ["Health check first", "Monthly patching", "Monitoring and alerts", "Senior .NET engineers"],
  cta: "Book a health check",
  secondaryCta: { to: "/dotnet-upgrade-services", label: "Upgrade to .NET 10" },
  sections: [
    {
      id: "covers",
      short: "What a plan covers",
      heading: "What a support plan covers",
      list: [
        "Monthly .NET, NuGet and server patches, applied in staging before production",
        "Error and uptime monitoring, with someone who knows the code reading the alerts",
        "A calendar of everything that expires: SSL certificates, domains, API keys, payment and SMS gateway versions",
        "Backups with a restore test, because a backup nobody has restored is a guess",
        "Small changes and bug fixes from an agreed monthly allowance",
        "A short quarterly report: what changed, what is ageing, and what to budget for next",
        "A support-date plan, so .NET and SQL Server end-of-support dates never arrive as a surprise",
      ],
    },
    {
      id: "plans",
      short: "Ways to work with us",
      heading: "Three ways to work with us",
      cards: [
        { tag: "Watch", title: "Keep it safe", price: "Monthly fee after the health check", body: "For stable apps that rarely change but must not fail.", points: ["Monthly patching", "Monitoring and alerts", "Expiry calendar", "Small fixes, capped hours"] },
        { tag: "Maintain", title: "Keep it improving", price: "Monthly fee after the health check", highlight: true, body: "For apps the business still asks things of every month.", points: ["Everything in Watch", "A monthly block of change hours", "Priority response", "Quarterly health report"] },
        { tag: "Dedicated", title: "Your own developer", price: "From $1,000 a month", body: "For products with a steady roadmap that need a full-time engineer.", points: ["Full-time .NET developer", "Works in your tools and repo", "Daily overlap with your team", "Scale up or down monthly"] },
      ],
      note: "Response times, hours and what counts as an emergency are written into the plan before it starts, so nobody argues about them at 2 AM.",
    },
    {
      id: "first-30-days",
      short: "The first 30 days",
      heading: "The first 30 days",
      steps: [
        { title: "Get access and build from source", body: "We take access to the repository, servers and hosting, then prove we can build and deploy the app from source. If we cannot, that is the first and most important fix." },
        { title: "Back up and restore", body: "We confirm what is backed up, how often, and restore a copy to a test environment to prove it works." },
        { title: "Switch on monitoring", body: "Errors, uptime, disk space, certificate expiry and slow queries start reporting to us, and to you if you want them." },
        { title: "Write the handover notes nobody wrote", body: "How to deploy, where the settings live, which jobs run at night and what to do when they fail." },
        { title: "Fix the quick wins", body: "Usually an expiring certificate, an unpatched package, a missing index or a job that has been silently failing. You get the list and the fixes." },
      ],
    },
    {
      id: "versions",
      short: "What we support",
      heading: "Versions we support",
      table: {
        headers: ["Platform", "Support status", "What we usually recommend"],
        rows: [
          [".NET 10", "Long-term support until November 2028", "Stay here and patch monthly"],
          [".NET 8 and .NET 9", "Out of support since November 10, 2026", <><Link to="/dotnet-upgrade-services">Upgrade to .NET 10</Link>, small apps from $300</>],
          [".NET Framework 4.6.2 to 4.8.1", "Supported as a component of Windows", "Fine to maintain; plan a move for new features"],
          ["ASP.NET Web Forms and MVC 5", "Run on .NET Framework, no new development from Microsoft", <><Link to="/webforms-to-dotnet-migration-cost">Plan a phased migration</Link></>],
        ],
        caption: "Dates from Microsoft's .NET and .NET Framework lifecycle pages.",
      },
    },
  ],
  faqs: [
    { q: "We no longer have the source code. Can you still help?", a: "Often, yes. We first check every place it might be: old laptops, the previous developer, the hosting account, backups. As a last resort, compiled .NET assemblies can be decompiled into readable code that we rebuild into a maintainable project." },
    { q: "Do you need access to our production server?", a: "For patching and monitoring, yes, through an account you create and can revoke. If your policy does not allow it, we prepare releases and your team deploys them." },
    { q: "What happens in an emergency?", a: "The plan defines what counts as an emergency and how fast we respond, before anything goes wrong. Our working day overlaps the European morning, and US clients agree a coverage window that suits their hours." },
    { q: "Can you also upgrade the app to .NET 10?", a: "Yes. Upgrades are quoted separately from maintenance, starting from $300 for a small app, and many clients schedule one in the first quarter of a plan." },
    { q: "Is there a minimum contract length?", a: "Plans run month to month after the first three months, which is how long the health check and the first fixes take to settle." },
  ],
  related: [
    ["/dotnet-upgrade-services", ".NET 8 to .NET 10 upgrade"],
    ["/hire-dotnet-developers-pakistan", "Hire dedicated .NET developers"],
    ["/asp-net-core-development-services", "ASP.NET Core development"],
    ["/legacy-system-modernization-services", "Legacy system modernization"],
    ["/pricing", "Pricing and rates"],
  ],
  sources: [
    ["https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core", "Microsoft: .NET and .NET Core support policy"],
    ["https://learn.microsoft.com/en-us/lifecycle/products/microsoft-net-framework", "Microsoft Learn: .NET Framework lifecycle"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const gujratLocal = {
  ...REVIEWED,
  path: "/software-house-in-gujrat",
  kind: "service",
  service: "Software Development in Gujrat and Lalamusa",
  breadcrumb: "Software house in Gujrat",
  parent: { name: "About QllmSoft", path: "/about" },
  title: "Software House in Gujrat & Lalamusa | QllmSoft",
  description:
    "QllmSoft is a software house in Lalamusa, Gujrat district, building custom software, websites and business systems for local firms and clients abroad since 2015.",
  eyebrow: "Gujrat and Lalamusa",
  h1: "A software house in Lalamusa, Gujrat, building for clients next door and abroad",
  lede:
    "Businesses in Gujrat district that need software are usually told to look in Lahore or Islamabad. The ones who find us are often surprised: the team that builds business systems for clients in North America, Europe and the Middle East works from Camping Ground, Lalamusa, on the GT Road between Gujrat and Jhelum. You can sit across the table from the people writing your software, in Urdu, Punjabi or English.",
  summary: `QllmSoft is a custom software company based at ${companyInfo.address}, working since 2015. For businesses in Gujrat, Lalamusa, Kharian and nearby towns we build websites, payroll and attendance systems, inventory and sales software, school and clinic systems, and custom tools, with meetings in person and support from the same team that delivers for international clients.`,
  heroPoints: ["Office in Lalamusa", "Meet the developers in person", "Since 2015", "Local and international clients"],
  cta: "Talk to us about your project",
  secondaryCta: { to: "/contact", label: "Contact and directions" },
  extraSchema: [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${SITE}/software-house-in-gujrat#localbusiness`,
      name: "QllmSoft",
      url: `${SITE}/software-house-in-gujrat`,
      telephone: companyInfo.phone,
      email: companyInfo.email,
      image: `${SITE}/images/qllmsoft-web-desktop-mobile-app-logo-hd.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "H # 181, Camping Ground",
        addressLocality: "Lalamusa",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      areaServed: ["Lalamusa", "Gujrat", "Kharian", "Jhelum", "Mandi Bahauddin", "Pakistan"],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "18:00",
      },
      parentOrganization: { "@id": `${SITE}/#organization` },
    },
  ],
  sections: [
    {
      id: "local-work",
      short: "What we build locally",
      heading: "What we build for businesses in Gujrat district",
      cards: [
        { title: "Factories and workshops", body: "Gujrat's fan, electrical, ceramics and furniture makers run on stock, piece rates and dispatch. We build the inventory, production and payroll systems that replace the registers and spreadsheets.", points: ["Raw material and finished stock", "Piece-rate and overtime payroll", "Dispatch and dealer ledgers"] },
        { title: "Schools and colleges", body: "Admissions, fee challans, attendance and results in one system that parents can see on their phones.", points: ["Fee collection and reconciliation", "Attendance with SMS", "Result cards"] },
        { title: "Clinics and labs", body: "Appointments, patient files, billing and lab reports for single clinics and small groups.", points: ["Token and queue screens", "Patient history", "Daily cash closing"] },
        { title: "Traders and distributors", body: "Sales, purchase, credit limits and recovery, with reports the owner can check from anywhere.", points: ["Party ledgers", "Route-wise recovery", "Mobile order taking"] },
        { title: "Websites and online stores", body: "Fast, mobile-friendly websites for local businesses, and online stores with cash on delivery and local payment options.", points: ["Websites from $500", "Urdu and English content", "Google Business set-up"] },
        { title: "Families with businesses abroad", body: "Many Gujrat families run businesses in Europe and the Gulf. We build for both ends, with meetings here and video calls there.", points: ["One team, two locations", "Clear written quotes", "Code and data in your name"] },
      ],
    },
    {
      id: "why-local",
      short: "Why work locally",
      heading: "Why a local software house makes a difference",
      list: [
        "We can visit your factory, school or shop to see how the work really happens before we design anything",
        "Meetings in Urdu or Punjabi, with written quotes and documents in English or Urdu",
        "Training happens in person, at your premises, with the people who will use the system",
        "Go-live support where it is needed: on site for the first days, not only over the phone",
        "The same engineers who deliver to international clients, held to the same standard",
      ],
      note: "Site visits within Gujrat district are arranged by appointment.",
    },
    {
      id: "visit",
      short: "Visit us",
      heading: "Visit or contact us",
      body: [
        <>
          Our office is at <strong>{companyInfo.address}</strong>. We work {WORKING_HOURS.days}, {WORKING_HOURS.local}.
          Call <a href={`tel:${companyInfo.phone}`}>{companyInfo.phone}</a>,{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>, or email{" "}
          <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>. Please call before visiting so the right
          person is in the office.
        </>,
      ],
    },
  ],
  faqs: [
    { q: "Where is QllmSoft's office?", a: `At ${companyInfo.address}, in Lalamusa, Gujrat district, on the GT Road between Gujrat and Jhelum.` },
    { q: "Do you work with small businesses in Gujrat and Lalamusa?", a: "Yes. Websites start from $500, and business systems are quoted after a short visit or call. Many local projects start with one module, such as payroll or stock, and grow from there." },
    { q: "Can you visit our premises?", a: "Yes, within Gujrat district by appointment. Seeing how work actually happens on the floor is the fastest way to a system people will use." },
    { q: "Do you also serve Kharian, Jhelum and Mandi Bahauddin?", a: "Yes. Nearby towns are served the same way as Gujrat and Lalamusa, with visits for scoping, training and go-live." },
    { q: "Is local pricing different from international pricing?", a: "Quotes depend on the work, not the address. Local projects tend to be smaller to start with, and we scope them to fit." },
  ],
  related: [
    ["/payroll-software-development-pakistan", "Payroll software development"],
    ["/inventory-management-software-pakistan", "Inventory management software"],
    ["/education-software-development-pakistan", "School and education software"],
    ["/website-development-services", "Website development"],
    ["/about", "About QllmSoft"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const fbrInvoicing = {
  ...REVIEWED,
  path: "/fbr-digital-invoicing-integration",
  kind: "service",
  service: "FBR Digital Invoicing Integration for ERP and POS Software",
  breadcrumb: "FBR digital invoicing integration",
  parent: { name: "Business automation", path: "/custom-business-automation-solutions" },
  title: "FBR Digital Invoicing Integration for ERP & POS | QllmSoft",
  description:
    "Connect your ERP, POS or accounting software to FBR digital invoicing through PRAL: clean invoice data, HS codes, sandbox tests, QR codes and error handling.",
  eyebrow: "FBR digital invoicing",
  h1: "FBR digital invoicing integration for the software you already use",
  lede:
    "An invoice used to be finished when it was printed. Since SRO 709 of 2025, it is not finished until FBR has seen it. Every sales tax invoice your system issues has to reach FBR and come back with an FBR invoice number. The API call is rarely the hard part. The hard part is the customer saved without an NTN, the item that never had an HS code, and the credit note someone raises four days later.",
  summary:
    "Under SRO 709(I)/2025, every sales-tax-registered business must connect its invoicing software to FBR through a licensed integrator. PRAL acts as a licensed integrator free of charge. The software work is on your side: clean customer and item data, invoice posting in real time, the FBR invoice number and QR code on every printed invoice, and safe handling of failures and corrections. That is the work we do.",
  heroPoints: ["Works with your existing software", "Integration through PRAL", "Sandbox tested before go-live", "Data cleanup included"],
  cta: "Get my software FBR-ready",
  secondaryCta: { to: "/custom-business-automation-solutions", label: "Business automation" },
  sections: [
    {
      id: "who",
      short: "Who must integrate",
      heading: "Who has to integrate, and by when",
      body: [
        "FBR's own FAQ states that electronic invoicing is mandatory for all corporate and non-corporate sales-tax-registered persons under SRO 709 of 22 April 2025. Corporate registered persons were given until 1 June 2025 and non-corporate registered persons until 1 July 2025, with extensions available under the rules.",
        "The scope has kept growing. According to Thomson Reuters' summary of FBR updates, SRO 1666(I)/2026 of September 2026 extended e-invoicing to federal excise and Islamabad services tax.",
      ],
    },
    {
      id: "integrator",
      short: "PRAL and integrators",
      heading: "PRAL, licensed integrators and where we fit",
      body: [
        "FBR requires your POS, ERP or other invoicing system to be integrated through a licensed integrator holding a valid FBR licence. You may use any invoicing software you like, but only a licensed integrator can configure the connection. PRAL is a licensed integrator and provides integration free of cost on request. Other licensed integrators may charge a configuration fee, capped by FBR.",
      ],
      callout: (
        <>
          <strong>To be clear about our role:</strong> QllmSoft is not an FBR licensed integrator. We make your software
          ready and connect it through PRAL's free route (or the licensed integrator you already use): the data, the API
          work, the testing and the printed invoice. You keep the free integration and get software that actually passes.
        </>
      ),
    },
    {
      id: "what-changes",
      short: "What your software must do",
      heading: "What your invoicing software has to do differently",
      table: {
        headers: ["Area", "What changes"],
        rows: [
          ["Customers", "Every buyer needs a correct NTN or CNIC, province and registration status. Invoices to unregistered buyers still need their NIC or NTN under FBR's rules."],
          ["Items", "Each product or service needs the right HS code and sale type, because standard-rate goods and Third Schedule goods are treated differently."],
          ["Posting", "Each invoice is sent to FBR when it is issued, and the FBR invoice number that comes back is stored against it."],
          ["Printing", "The printed or PDF invoice carries the FBR invoice number and QR code, so the buyer can verify it."],
          ["Corrections", "Credit and debit notes link back to the original invoice. Thomson Reuters reports that changes after 72 hours need an application through IRIS approved by the Commissioner."],
          ["Failures", "When the connection drops, invoices queue and post safely when it returns, with no duplicates and a daily list of anything still unposted."],
        ],
      },
    },
    {
      id: "process",
      short: "How we do it",
      heading: "How we get your software FBR-ready",
      steps: [
        { title: "Data health check", body: "We scan your customer and item masters for missing NTNs, CNICs, provinces and HS codes. This list is usually the longest part of the project, and the part off-the-shelf plugins skip." },
        { title: "Map your invoice to FBR's format", body: "Every field FBR needs is mapped to where it lives in your database, including discounts, further tax and exempt lines that tend to break validation." },
        { title: "Build and test against the sandbox", body: "We add the posting, validation and cancellation calls to your software and run your real invoice scenarios in FBR's sandbox before anything touches production." },
        { title: "Print the proof", body: "Invoice layouts and PDFs get the FBR invoice number and QR code, and counter staff get a clear message when an invoice has not been accepted." },
        { title: "Go live and watch", body: "After go-live we monitor rejections and unposted invoices daily for the first weeks and fix the causes, not just the symptoms." },
      ],
    },
    {
      id: "penalties",
      short: "Why it matters",
      heading: "What happens if you do not integrate",
      body: [
        "FBR's FAQ states that failing to integrate is penalised under section 33 of the Sales Tax Act, and that licensed integrators who breach the rules are liable too. Thomson Reuters' summary of the Budget 2026-27 changes, effective 1 July 2026, reports a penalty of one million rupees for failing to integrate, up to five million if the failure continues after a month, and the possibility of premises being sealed. Check the current figures with your tax adviser.",
      ],
    },
  ],
  faqs: [
    { q: "Is FBR digital invoicing integration through PRAL free?", a: "Yes. FBR's FAQ states that PRAL acts as a licensed integrator and provides integration free of cost on request. Other licensed integrators may charge a configuration fee, capped by FBR. Changes to your own software are a separate cost." },
    { q: "Can we keep our own custom ERP or POS software?", a: "Yes. FBR allows any electronic invoicing software, as long as it is integrated through a licensed integrator. Most of the work is making your existing software send complete, correct invoice data." },
    { q: "Is QllmSoft a licensed integrator?", a: "No. We prepare and connect your software through PRAL or the licensed integrator you choose, and we say so plainly so there is no confusion about who holds the licence." },
    { q: "What data do we need before we start?", a: "Correct NTN or CNIC and province for your buyers, HS codes and sale types for your items, and your IRIS access to set up the integration. Our data health check shows exactly what is missing." },
    { q: "Does this apply to services and federal excise?", a: "Sales-tax-registered persons were covered first. Thomson Reuters reports that SRO 1666(I)/2026 extended e-invoicing to federal excise and Islamabad services tax, so check whether your registrations are now in scope." },
  ],
  related: [
    ["/custom-business-automation-solutions", "Business automation"],
    ["/inventory-management-software-pakistan", "Inventory management software"],
    ["/finance-management-system", "Finance management system"],
    ["/api-development-services", "API development and integration"],
    ["/software-house-in-gujrat", "Software house in Gujrat and Lalamusa"],
  ],
  sources: [
    ["https://fbr.gov.pk/faqs/173967/173969", "FBR: Digital invoicing FAQs"],
    ["https://fbr.gov.pk/di-legal-provisions/173967/173968", "FBR: Digital invoicing legal provisions"],
    ["https://fbr.gov.pk/di-technical-assistance/173967/173970", "FBR: Digital invoicing technical assistance"],
    ["https://europe.thomsonreuters.com/uk/compliance/regulatory-updates/pakistan", "Thomson Reuters: Pakistan regulatory updates"],
    ["https://propakistani.pk/2025/09/09/fbr-launches-digital-invoicing-system-for-sales-taxpayers/", "ProPakistani: FBR launches digital invoicing for sales taxpayers"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
/* Marketing pages that bring WhatsApp enquiries (December 2026)  */
const MARKETING_REVIEWED = { updated: "2026-12-14", updatedLabel: "December 14, 2026", published: "2026-12-14" };

const whatsappMarketing = {
  ...MARKETING_REVIEWED,
  path: "/whatsapp-marketing-services-pakistan",
  kind: "service",
  service: "WhatsApp Marketing Services",
  breadcrumb: "WhatsApp marketing",
  parent: { name: "Digital marketing", path: "/digital-marketing-services" },
  title: "WhatsApp Marketing Services in Pakistan | QllmSoft",
  description:
    "Click-to-WhatsApp ads, WhatsApp Business API set-up, Urdu chatbots and CRM follow-up for Pakistani businesses, so every chat is answered and tracked.",
  eyebrow: "WhatsApp marketing",
  h1: "WhatsApp marketing services in Pakistan that turn chats into sales",
  lede:
    "Picture a furniture showroom in Lahore running Facebook ads with a \"Send message\" button. By Friday night a few hundred chats have landed on one phone. The salesman answers the first fifty, the rest wait until Monday, and by then most of those buyers have ordered from the shop that replied first. The owner decides the ads do not work. The ads worked. Everything after the click did not: no instant reply, no record of who asked what, no follow-up, and no way to tell which ad produced which sale.",
  summary:
    "WhatsApp marketing works best as one system with three parts. Click-to-WhatsApp ads on Facebook and Instagram start conversations with buyers. The WhatsApp Business app or API answers them fast, with quick replies, a catalogue and a chatbot for common questions in Urdu and English. A CRM records every lead, reminds your team to follow up and shows which ad produced each sale. QllmSoft sets up and runs all three, using only Meta's official tools, never bulk-message software that gets numbers banned.",
  heroPoints: ["Click-to-WhatsApp ads", "WhatsApp Business API set-up", "Chatbots in Urdu and English", "Every chat tracked to a sale"],
  cta: "Chat with us on WhatsApp",
  ctaHref: whatsappLink("Hi QllmSoft, I want more customers through WhatsApp. My business: "),
  secondaryCta: { to: "/contact", label: "Request a free WhatsApp audit" },
  sections: [
    {
      id: "what-it-includes",
      short: "What it includes",
      heading: "What WhatsApp marketing includes",
      body: [
        "Most businesses in Pakistan already sell on WhatsApp. The difference between a busy number and a profitable one is how the chats arrive, how fast they are answered and whether anyone follows up. These are the five parts we set up and run.",
      ],
      cards: [
        {
          tag: "Start chats",
          title: "Click-to-WhatsApp ads",
          body: "Facebook and Instagram ads whose button opens a WhatsApp chat with your business, with the first message already typed for the buyer.",
          points: ["Targeting by city, area and interest", "Ad copy in Urdu, Roman Urdu or English", "Budgets you set and can pause any day"],
        },
        {
          tag: "Answer fast",
          title: "WhatsApp Business set-up",
          body: "A complete business profile, catalogue, quick replies and labels on the free app, or the WhatsApp Business API when several people need to answer one number.",
          points: ["Business details buyers trust", "Product catalogue and price lists", "Shared inbox for your team (API)"],
        },
        {
          tag: "Never miss one",
          title: "Chatbots and automation",
          body: "A chatbot answers what buyers ask most, such as price, location, timings and delivery, collects their details, then hands the chat to a person.",
          points: ["Replies at night and on holidays", "Urdu, Roman Urdu and English", "Hand-over to a salesperson"],
        },
        {
          tag: "Follow up",
          title: "CRM and lead tracking",
          body: "Every chat becomes a lead with its source ad, stage and owner, so nobody is forgotten and you can see which ads produce sales.",
          points: ["Follow-up reminders", "Cost per lead and per sale", "Connects to your existing software"],
        },
        {
          tag: "Bring them back",
          title: "Broadcasts to opted-in customers",
          body: "Approved message templates for offers, new stock, appointment reminders and order updates, sent only to customers who agreed to hear from you.",
          points: ["Segments, not everyone at once", "Opt-outs handled automatically", "Quality rating checked weekly"],
        },
      ],
    },
    {
      id: "app-or-api",
      short: "App or API",
      heading: "WhatsApp Business app or API: which one you need",
      table: {
        headers: ["", "WhatsApp Business app", "WhatsApp Business API"],
        rows: [
          ["Cost", "Free", "A provider's monthly fee plus Meta's charge per message"],
          ["Who answers", "One phone, plus a few linked devices", "Many agents in a shared inbox, each with assigned chats"],
          ["Automation", "Greeting, away message and quick replies", "Full chatbot, routing and follow-up sequences"],
          ["Broadcasts", "Reach only contacts who have saved your number", "Approved templates to opted-in customers; sending limits rise as your number keeps a good record"],
          ["Connects to your software", "No", "Yes: CRM, online store, POS, clinic or school system"],
          ["Best for", "One or two people handling a few dozen chats a day", "Teams, ad campaigns and anything that should run automatically"],
        ],
        caption:
          "Start with the free app if it covers you. Move to the API when chats are being missed, more than two people answer, or you want a chatbot and CRM.",
      },
    },
    {
      id: "costs",
      short: "Costs in 2026",
      heading: "What WhatsApp marketing costs in Pakistan in 2026",
      body: ["There are up to five separate costs, and it helps to know who you pay for each. Only the last two are ours."],
      table: {
        headers: ["Cost", "What to expect", "Paid to"],
        rows: [
          ["Ad budget for Click-to-WhatsApp ads", "You set the daily budget and can start small while testing.", "Meta"],
          [
            "WhatsApp message charges (API only)",
            "Charged per delivered message since July 2025. ProPakistani reported about $0.047 per marketing message to Pakistani numbers, and $0.015 per utility or service message from October 2026. Replies to customers who message you first are free for the first 1,000 a month on each number. Chats that start from a Click-to-WhatsApp ad are free for up to 7 days if you reply within 24 hours.",
            "Meta, through your provider",
          ],
          ["WhatsApp API platform", "Published plans from Pakistani and international providers run from about PKR 5,500 to 25,000, or $19 to $99, a month.", "API provider"],
          ["Set-up and integration", "Business profile, API connection, chatbot and CRM. One fixed quote after the audit.", "QllmSoft"],
          ["Monthly management", "Ads, chatbot updates, broadcasts and the monthly report, for a fixed monthly fee agreed in writing.", "QllmSoft"],
        ],
        caption:
          "Meta and provider prices are third-party figures published in 2026 and change often; check Meta's current rate card before budgeting.",
      },
      note: "A worked example: 2,000 marketing messages a month to Pakistani numbers at about $0.047 each comes to roughly $95 in Meta charges, before the provider's fee. If the same 2,000 people start chatting from a Click-to-WhatsApp ad and you reply in time, you pay for the ads but not for the messages inside the free window.",
    },
    {
      id: "first-month",
      short: "The first month",
      heading: "How a typical first month runs",
      steps: [
        {
          title: "Audit and tracking (week 1)",
          body: "We look at your WhatsApp number, ads, reply times and what happens to a lead after the first message, then set up the CRM so every new chat is recorded with its source.",
        },
        {
          title: "WhatsApp set-up (weeks 1 and 2)",
          body: "Business profile, catalogue, quick replies and labels, or the API with a shared inbox. We write the chatbot's questions and answers with your sales team, in the words your customers use.",
        },
        {
          title: "Launch the ads (week 2)",
          body: "Three to five ads with different offers and creative, aimed at the cities and audiences that buy from you, and scheduled around the hours your team can answer.",
        },
        {
          title: "Review and adjust (week 4)",
          body: "We compare cost per chat, cost per qualified lead and sales by ad, stop what is not working and move the budget to what is. The same review then happens every month.",
        },
      ],
    },
    {
      id: "report",
      short: "What we report",
      heading: "The numbers we report every month",
      table: {
        headers: ["Measure", "What it tells you"],
        rows: [
          ["Cost per chat started", "Whether the ads attract people at a sensible price"],
          ["Median first-reply time", "How long buyers wait; slow replies lose sales to faster competitors"],
          ["Qualified lead rate", "How many chats are real buyers, using the questions you agree with us"],
          ["Cost per qualified lead and per sale", "What a customer really costs, ad by ad"],
          ["Sales and revenue by ad", "Which ads to scale and which to stop"],
          ["Blocks, opt-outs and quality rating", "Whether your messages are welcome, before Meta limits the number"],
        ],
      },
    },
    {
      id: "mistakes",
      short: "Mistakes to avoid",
      heading: "Five mistakes that waste WhatsApp budgets",
      list: [
        <>
          <strong>Bulk-message software and bought number lists.</strong> Unofficial tools break WhatsApp's terms and get numbers
          restricted or banned, and people on bought lists never asked to hear from you. Marketing messages through the official API
          need the customer's opt-in.
        </>,
        <>
          <strong>Ads running when nobody answers.</strong> An ad that opens a chat at 11 PM needs a chatbot, or at least an away
          message that says when you will reply, or the click is wasted.
        </>,
        <>
          <strong>Making buyers ask for the price twice.</strong> The first message is usually "price?". Answer it in the first reply,
          with the catalogue or a price range, then ask what they need.
        </>,
        <>
          <strong>No record of which ad brought which sale.</strong> Without lead sources in a CRM, or at least labels, budgets get
          cut from the ads that are actually selling.
        </>,
        <>
          <strong>Sending the same offer to everyone, every day.</strong> Blocks rise, the number's quality rating falls and sending
          limits shrink. Send fewer, more relevant messages to the right group.
        </>,
      ],
    },
    {
      id: "evidence",
      short: "Does it work here?",
      heading: "Does WhatsApp marketing work for Pakistani brands?",
      body: [
        "Meta has published a case study on Alkaram Studio, the Pakistani fashion brand. In an A/B test run in Ads Manager in November 2025, adding WhatsApp marketing messages to its usual campaign, sent to opted-in customers who had interacted with the brand before, improved its cost per link click by 6%.",
        "It is one brand and one test, but the logic holds for most businesses: a WhatsApp message is read by people who already know you, so bringing them back costs less than finding someone new.",
      ],
    },
    {
      id: "who-it-suits",
      short: "Who it suits",
      heading: "Businesses where WhatsApp marketing pays off fastest",
      cards: [
        {
          title: "Online stores and retailers",
          body: "Confirm cash-on-delivery orders on WhatsApp before dispatch, send order updates and bring customers back with new-stock alerts.",
          points: ["COD confirmation before dispatch", "Order and delivery updates", "Catalogue inside the chat"],
        },
        {
          title: "Clinics, labs and salons",
          body: "Bookings, reminders and reports on WhatsApp, with a chatbot answering timings and fees.",
          points: ["Booking and reminders", "Timings and fees answered at any hour", "Reports on request"],
        },
        {
          title: "Schools, academies and colleges",
          body: "Admission enquiries during intake season, fee reminders and parent updates, from one number the whole office can use.",
          points: ["Admission season campaigns", "Fee reminders", "Shared inbox for the office"],
        },
        {
          title: "Real estate",
          body: (
            <>
              Property buyers start on WhatsApp and decide over weeks. Our{" "}
              <Link to="/real-estate-lead-generation-pakistan">real estate lead generation</Link> service covers the full pipeline.
            </>
          ),
          points: ["Qualifying questions in the chat", "Agent assignment", "Overseas buyer follow-up"],
        },
        {
          title: "Exporters and B2B suppliers",
          body: "Buyers in the Gulf, the UK and Europe use WhatsApp for quick quotes and samples. A proper business profile and catalogue earn their trust.",
          points: ["Catalogue for overseas buyers", "Quotes in the chat", "Follow-up across time zones"],
        },
        {
          title: "Restaurants and home businesses",
          body: "Menus in the chat, order taking and delivery updates, without a commission on every order.",
          points: ["Menu and order taking", "Delivery updates", "Repeat-order offers"],
        },
      ],
    },
    {
      id: "why-us",
      short: "Why QllmSoft",
      heading: "Why a software house should run your WhatsApp marketing",
      body: [
        "Most marketing agencies stop at the ad. The expensive problems start after the click: chats arriving on one phone, no shared inbox, no CRM and no link to the system where you record sales. We are a software company, so we build that part as well.",
        <>
          Our developers connect the WhatsApp Business API to your online store, POS, clinic or school system through our{" "}
          <Link to="/api-development-services">API development</Link> team, build the follow-up logic with our{" "}
          <Link to="/custom-business-automation-solutions">business automation</Link> service, and fix the pages your ads send
          people to. You keep ownership of the ad account, the WhatsApp number and the customer data.
        </>,
      ],
      callout: (
        <>
          Send us your Facebook page or WhatsApp business number{" "}
          <a
            href={whatsappLink("Hi QllmSoft, please review my WhatsApp marketing. My page or number: ")}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-location="guide_callout"
          >
            on WhatsApp
          </a>
          . Within one business day we will reply with the three changes we would make first, free.
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "What is WhatsApp marketing?",
      a: "WhatsApp marketing means using WhatsApp to win and keep customers: ads that open a chat with your business, fast replies and a chatbot for common questions, follow-up of every lead, and messages to customers who have agreed to receive them.",
    },
    {
      q: "Is sending bulk WhatsApp messages allowed in Pakistan?",
      a: "Bulk-message software and bought number lists break WhatsApp's terms and get numbers restricted or banned. The safe route is the official WhatsApp Business API, which only allows marketing messages to people who have opted in.",
    },
    {
      q: "How much does the WhatsApp Business API cost in Pakistan?",
      a: "You pay a provider's platform fee, typically about PKR 5,500 to 25,000 a month, plus Meta's charge per delivered message. ProPakistani reported marketing messages to Pakistani numbers at about $0.047 each in 2026. Chats that start from a Click-to-WhatsApp ad are free for up to 7 days if you reply within 24 hours.",
    },
    {
      q: "What are Click-to-WhatsApp ads?",
      a: "They are Facebook and Instagram ads whose button opens a WhatsApp chat with your business instead of a website or a form. Buyers can ask questions straight away, and your team or chatbot answers in the same chat.",
    },
    {
      q: "Do I need the WhatsApp Business API, or is the free app enough?",
      a: "The free app is enough for one or two people handling a few dozen chats a day. Move to the API when chats are being missed, several people need to answer one number, or you want a chatbot and CRM.",
    },
    {
      q: "Can the chatbot reply in Urdu?",
      a: "Yes. We write chatbot replies in Urdu, Roman Urdu and English, based on how your customers actually write, and the chatbot hands the chat to a person for anything it cannot answer.",
    },
    {
      q: "How quickly will we get leads?",
      a: "Click-to-WhatsApp ads usually start bringing chats within days of launch. Treat the first month as a test, then judge on cost per qualified lead and sales, not on the number of chats.",
    },
  ],
  related: [
    ["/digital-marketing-services", "Digital marketing services"],
    ["/real-estate-lead-generation-pakistan", "Real estate lead generation in Pakistan"],
    ["/api-development-services", "API development and integration"],
    ["/custom-business-automation-solutions", "Business automation"],
    ["/ecommerce-development-services", "Ecommerce development"],
  ],
  sources: [
    ["https://developers.facebook.com/docs/whatsapp/pricing", "Meta: Pricing on the WhatsApp Business Platform"],
    [
      "https://propakistani.pk/2026/09/15/meta-charges-pakistan-11x-more-than-india-for-whatsapp-business-messages/",
      "ProPakistani: WhatsApp business message rates for Pakistan (September 2026)",
    ],
    ["https://whatsappbusiness.com/resources/success-stories/alkaram-studio/", "WhatsApp Business: Alkaram Studio case study"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const realEstateLeads = {
  ...MARKETING_REVIEWED,
  path: "/real-estate-lead-generation-pakistan",
  kind: "service",
  service: "Real Estate Lead Generation",
  breadcrumb: "Real estate lead generation",
  parent: { name: "Digital marketing", path: "/digital-marketing-services" },
  title: "Real Estate Lead Generation in Pakistan | QllmSoft",
  description:
    "Property leads for Pakistani developers and agencies: Meta and Google ads, WhatsApp qualification and a lead CRM, reported as cost per site visit and booking.",
  eyebrow: "Real estate marketing",
  h1: "Real estate lead generation in Pakistan, measured in site visits and bookings",
  lede:
    "Ask a property dealer in Lahore or Islamabad about Facebook leads and you will hear the same story: hundreds of form leads, a handful of answered calls, and very few people who knew what they wanted. Lead forms are cheap because they take one tap. The phone number fills itself in, many people were only curious about a plot picture, and by the time an agent calls the next morning the buyer has spoken to three other agencies. More leads will not fix that. Better ones, answered in minutes, will.",
  summary:
    "Real estate lead generation in Pakistan works when ads, conversations and follow-up form one pipeline. Click-to-WhatsApp and Google Search ads bring buyers who start a conversation instead of tapping a form. A few qualifying questions on WhatsApp sort them by budget, size, location and timeline. A CRM assigns each lead to an agent, reminds them to follow up and reports cost per site visit and per booking, not just per lead. QllmSoft runs the ads, builds the pipeline and promotes only projects that can show their approvals.",
  heroPoints: ["Leads that start on WhatsApp", "Qualified by budget and timeline", "Campaigns for overseas Pakistanis", "Reported per site visit and booking"],
  cta: "Discuss your project on WhatsApp",
  ctaHref: whatsappLink("Hi QllmSoft, I need real estate leads. Project or agency, and city: "),
  secondaryCta: { to: "/real-estate-software-development", label: "See our real estate CRM work" },
  sections: [
    {
      id: "lead-sources",
      short: "Lead sources compared",
      heading: "Not all property leads are equal",
      body: ["Where a lead comes from largely decides how likely it is to buy. Before spending on ads, it helps to see what each source asks of the buyer."],
      table: {
        headers: ["Lead source", "What the buyer did", "Usual intent", "Works best for"],
        rows: [
          ["Facebook or Instagram lead form", "Tapped submit on a pre-filled form", "Low to mixed", "Large launches with a call team that rings within minutes"],
          ["Click-to-WhatsApp ad", "Started a chat and asked a question", "Medium to high", "Most projects and agencies"],
          ["Google Search ad", "Searched for a society, area or plot size", "High", "Known societies and ready properties"],
          ["Property portals such as Zameen and Graana", "Enquired about a specific listing", "High, but shared with other agencies", "Resale, rentals and listed inventory"],
          ["Your website and Google Business Profile", "Found you while searching", "High", "The long term; lowest cost per lead over time"],
        ],
        caption: "Intent levels are general patterns, not guarantees. We test the sources that fit your project and keep the ones that produce site visits.",
      },
    },
    {
      id: "pipeline",
      short: "How it works",
      heading: "How the lead pipeline works",
      steps: [
        {
          title: "One project, one clear offer",
          body: "Each campaign sells one thing clearly: the location, plot or unit sizes, payment plan and possession date. Vague \"invest now\" ads attract vague buyers.",
        },
        {
          title: "Ads that start conversations",
          body: "Click-to-WhatsApp ads on Facebook and Instagram, and Google Search ads on project, society and area searches. We use real site photos and video alongside renders, because buyers want to see the ground as it is today.",
        },
        {
          title: "Qualify in the first reply",
          body: "A short set of questions on WhatsApp: budget, size, cash or instalments, when they plan to buy, and whether they live in Pakistan or abroad. The chatbot asks; an agent takes over.",
        },
        {
          title: "Route and follow up",
          body: "The CRM assigns each lead to an agent by area or language, schedules reminders and keeps the brochure, payment plan and location pin one tap away. Overseas buyers get a video walk-through instead of a site visit.",
        },
        {
          title: "Measure to the booking",
          body: "We report cost per qualified lead, per site visit and per booking, ad by ad, and move the budget to the ads that produce visits, not just leads.",
        },
      ],
    },
    {
      id: "overseas",
      short: "Overseas buyers",
      heading: "Reaching overseas Pakistanis",
      body: [
        "Overseas Pakistanis in the Gulf, the UK, Europe and North America buy property at home for family, retirement and investment. They buy from a distance, so trust and timing matter more than with local buyers.",
        "Paying from abroad is easier than many assume: the State Bank of Pakistan's Roshan Apna Ghar scheme lets them buy property from a Roshan Digital Account with their own funds or with bank financing. Ads and replies that explain how to pay remove one of the biggest doubts.",
      ],
      list: [
        "Answer in their hours: the UAE is one hour behind Pakistan, Saudi Arabia two, and the UK five in winter and four in summer.",
        "Send video walk-throughs, location pins and documents on WhatsApp in place of a site visit.",
        "Ads aimed at the UK, Europe, Canada or the US must be declared to Meta as housing ads, which removes targeting by age, gender and postcode, so the creative and language have to find the buyer.",
        "Show approval details and the developer's track record up front; overseas buyers ask for them first.",
      ],
    },
    {
      id: "approvals",
      short: "Approved projects only",
      heading: "We only promote projects that can show their approvals",
      body: [
        "Pakistani buyers have lost money to housing schemes that were never approved, and development authorities act on it: the Lahore Development Authority, for example, lists illegal schemes on its website and takes action against them.",
        "Before a campaign starts, we ask for the approval or NOC from the relevant development authority and the payment plan buyers will sign. We put the approval reference in the ads and on the landing page, because informed buyers ask fewer anxious questions and are more likely to book.",
      ],
      note: "If a project cannot show its approval, we do not run ads for it. That protects buyers, and it protects the name of everyone involved in the sale.",
    },
    {
      id: "costs",
      short: "Costs",
      heading: "What property lead generation costs",
      body: [
        <>
          For WhatsApp charges in detail, see{" "}
          <Link to="/whatsapp-marketing-services-pakistan">what WhatsApp marketing costs in Pakistan</Link>.
        </>,
      ],
      table: {
        headers: ["Cost", "What to expect", "Paid to"],
        rows: [
          ["Ad budget", "Set by you. New launches and overseas campaigns need more than an agency testing one area.", "Meta and Google"],
          ["Landing page or project page", "Only if you do not already have a fast, mobile-friendly page. Our websites start from $500.", "QllmSoft"],
          ["WhatsApp API and CRM", "A provider's monthly fee plus Meta's message charges. Use your existing CRM, or we build one.", "API provider and QllmSoft"],
          ["Campaign management", "Ads, chatbot, CRM set-up and the monthly report, for a fixed monthly fee agreed in writing after a free audit.", "QllmSoft"],
        ],
        caption: "We report cost per site visit and per booking, because cost per lead hides the difference between a curious tap and a buyer.",
      },
    },
    {
      id: "who-it-suits",
      short: "Who it suits",
      heading: "Who we run lead generation for",
      cards: [
        {
          title: "Developers and housing societies",
          body: "Launch and phase campaigns for local and overseas buyers, with bookings and token payments traced back to the ad.",
          points: ["Pre-launch registrations", "Overseas campaigns", "Booking-level reporting"],
        },
        {
          title: "Estate agencies",
          body: "Steady buyer and seller leads for the areas you cover, alongside your portal listings, with every lead assigned to an agent.",
          points: ["Area-focused campaigns", "Agent assignment", "Follow-up reminders"],
        },
        {
          title: "Builders and apartment projects",
          body: "Apartment, commercial and mixed-use projects sold on payment plans, where buyers compare carefully over weeks.",
          points: ["Payment plan offers", "Video walk-throughs", "Longer follow-up sequences"],
        },
      ],
    },
    {
      id: "why-us",
      short: "Why QllmSoft",
      heading: "Marketing and software from one team",
      body: [
        <>
          We build real estate software as well as running ads, so the pipeline does not stop at the lead. Our{" "}
          <Link to="/real-estate-software-development">real estate software</Link> work covers listings, CRM and payment tracking,
          and our <Link to="/whatsapp-marketing-services-pakistan">WhatsApp marketing</Link> service sets up the chatbot and shared
          inbox your agents work from.
        </>,
        "You keep ownership of the ad accounts, the WhatsApp number and the lead data. If you ever move to another agency, everything stays with you.",
      ],
      callout: (
        <>
          Send us the project name and city{" "}
          <a
            href={whatsappLink("Hi QllmSoft, I need real estate leads for this project and city: ")}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-location="guide_callout"
          >
            on WhatsApp
          </a>
          . Within one business day we will reply with how we would launch it and what the first month's ad budget should be.
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "How much does real estate lead generation cost in Pakistan?",
      a: "It depends mostly on your ad budget, the city and whether you target overseas buyers. QllmSoft charges a fixed monthly management fee agreed after a free audit, and reports cost per site visit and per booking so you can judge the return.",
    },
    {
      q: "Are Facebook lead forms or WhatsApp ads better for property?",
      a: "Lead forms are cheaper per lead, but many come from people who only tapped submit. Click-to-WhatsApp ads usually cost more per lead but bring buyers who have already asked a question, which makes them easier to qualify and convert.",
    },
    {
      q: "How do you reach overseas Pakistani buyers?",
      a: "With ads in the Gulf, the UK, Europe and North America, answered in their time zones, with video walk-throughs and clear information on approvals and payment, including the State Bank's Roshan Apna Ghar route through a Roshan Digital Account.",
    },
    {
      q: "Do you guarantee a number of leads or sales?",
      a: "No. Guaranteed lead counts usually mean low-quality leads. We commit to the work, to honest reporting and to improving cost per site visit and per booking month by month.",
    },
    {
      q: "Do you advertise unapproved housing schemes?",
      a: "No. We ask for the approval or NOC from the relevant development authority before any campaign starts.",
    },
    {
      q: "Can leads go straight into our CRM?",
      a: "Yes. We connect the ads and WhatsApp to your existing CRM through its API, or build a simple real estate CRM if you do not have one.",
    },
  ],
  related: [
    ["/digital-marketing-services", "Digital marketing services"],
    ["/whatsapp-marketing-services-pakistan", "WhatsApp marketing services in Pakistan"],
    ["/real-estate-software-development", "Real estate software development"],
    ["/website-development-services", "Website development"],
    ["/api-development-services", "API development and integration"],
  ],
  sources: [
    ["https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category", "Meta: Special ad categories"],
    ["https://www.sbp.org.pk/our-operations/roshan-digital-accounts/roshan-apna-ghar", "State Bank of Pakistan: Roshan Apna Ghar"],
    ["https://www.sbp.org.pk/faqs/faqs-roshan-digital-account", "State Bank of Pakistan: Roshan Digital Account FAQs"],
    ["https://www.dawn.com/news/1960171", "Dawn: LDA action against illegal housing schemes"],
  ],
};

export const gapPages = [
  accessMigration,
  vb6Migration,
  desktopToWeb,
  excelToWeb,
  dotnetSupport,
  gujratLocal,
  fbrInvoicing,
  whatsappMarketing,
  realEstateLeads,
];
