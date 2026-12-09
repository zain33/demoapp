/**
 * Buyer-intent landing pages and guides from the competitor-gap plan
 * (December 2026). Rendered by src/pages/GuidePage.jsx.
 *
 * PRICES: only figures QllmSoft already publishes elsewhere on the site are
 * used (websites from $500, ecommerce from $1,200, dedicated developer from
 * $1,000/month, cost-calculator bands), plus the .NET upgrade starting
 * price (from $300, agreed December 2026) and QllmDocs plan prices as listed
 * on qllmdocs.com. Upgrade bands left as null show "Custom quote after the
 * assessment".
 */
import React from "react";
import { Link } from "react-router-dom";
import { BOOKING_URL, BOOKING_LENGTH } from "./leadConfig";
import { gapPages } from "./guidePagesGaps";

export const UPGRADE_PRICE_BANDS = {
  small: "From $300",
  medium: null,
  large: null,
};
const band = (key) => UPGRADE_PRICE_BANDS[key] || "Custom quote after the assessment";

const REVIEWED = { updated: "2026-12-08", updatedLabel: "December 8, 2026", published: "2026-12-08" };

/* ───────────────────────────────────────────────────────────── */
const dotnetUpgrade = {
  ...REVIEWED,
  path: "/dotnet-upgrade-services",
  kind: "service",
  service: ".NET 8 to .NET 10 Upgrade Service",
  breadcrumb: ".NET 8 to .NET 10 upgrade",
  parent: { name: "Services", path: "/services" },
  title: ".NET 8 to .NET 10 Upgrade Service, From $300 | QllmSoft",
  description:
    ".NET 8 support ended on November 10, 2026. We upgrade .NET 8 and 9 apps to .NET 10 LTS from $300, with one fixed price agreed before any code changes.",
  eyebrow: ".NET upgrade service",
  h1: "Move from .NET 8 to .NET 10 on a fixed quote, without stopping the work",
  lede:
    "On November 10, 2026, every .NET 8 application in production stopped receiving security patches. Nothing crashed. The login page still loads and the nightly job still runs, which is exactly why it is easy to ignore. The next vulnerability Microsoft fixes will not be fixed for your version, and you will usually hear about it from a scanner, an auditor or a customer's security questionnaire.",
  heroPoints: ["Small apps from $300", "Fixed price before we start", "Supported until November 2028", "Your repo, your branch"],
  cta: `Book a free ${BOOKING_LENGTH} code review`,
  ctaHref: BOOKING_URL,
  secondaryCta: { to: "/pricing", label: "See our rates" },
  sections: [
    {
      id: "what-changed",
      short: "What end of support means",
      heading: "What \"end of support\" actually means for your app",
      body: [
        <>
          Microsoft supports each long-term (LTS) release of .NET for three years. .NET 8 arrived in November 2023, so
          its clock ran out on November 10, 2026. .NET 9, a short-term release, ended on the same day. The current LTS
          is .NET 10, supported until November 2028, and it is the version we move teams to.
        </>,
        "Running an unsupported runtime is rarely an emergency on day one. It becomes one slowly:",
      ],
      list: [
        "Security fixes released for .NET 10 are no longer shipped for .NET 8, so known flaws stay open in your production build.",
        "Vulnerability scanners and penetration testers start flagging the runtime itself, not just your code.",
        "Enterprise customers ask about supported frameworks in security reviews, and \"we plan to upgrade\" loses deals.",
        "NuGet packages you depend on begin targeting newer frameworks only, so every future fix becomes a mini-migration.",
      ],
      callout: (
        <>
          Still on .NET Framework 4.x, or Web Forms? That is a migration, not an upgrade, and it is priced differently.
          See <Link to="/webforms-to-dotnet-migration-cost">what a Web Forms or MVC migration costs</Link>.
        </>
      ),
    },
    {
      id: "packages",
      short: "Fixed-price packages",
      heading: "Three package sizes, one fixed quote",
      body: [
        "Upgrades are more predictable than new builds, because the code already exists and can be measured. A single small app starts from $300. Anything bigger gets its own price once we have looked at the code, and that price covers the whole job. If we underestimated, that is our problem, not yours.",
      ],
      cards: [
        {
          tag: "Small",
          title: "One app or API",
          price: band("small"),
          body: "A single ASP.NET Core site, Web API or worker service with a handful of projects in the solution.",
          points: ["Typically 1 to 2 weeks", "Framework, SDK and package updates", "Breaking-change fixes and test run", "Deployment pipeline updated"],
        },
        {
          tag: "Medium",
          title: "A product with moving parts",
          price: band("medium"),
          highlight: true,
          body: "Several apps sharing libraries, Entity Framework Core, background jobs, an identity setup and a CI pipeline.",
          points: ["Typically 2 to 5 weeks", "EF Core 10 query and migration review", "Containers and hosting images updated", "Before-and-after performance check"],
        },
        {
          tag: "Large",
          title: "Many services or old dependencies",
          price: band("large"),
          body: "Microservices, abandoned packages, several deployment targets, or code nobody on the team wrote.",
          points: ["Phased over 5+ weeks", "Service-by-service release plan", "Replacements for dead packages", "Rollback plan for each phase"],
        },
      ],
      note: "Durations assume we can run your test suite and deploy to a staging environment. Missing tests are not a blocker; we write smoke tests for the critical paths as part of the job.",
    },
    {
      id: "process",
      short: "How the upgrade runs",
      heading: "How the upgrade runs, week by week",
      steps: [
        {
          title: `Free ${BOOKING_LENGTH} code review call`,
          body: "Pick a slot in our calendar and share the solution structure, or screen-share it. We tell you on the call whether this is a small, medium or large job, and what we would look at first.",
        },
        {
          title: "Assessment, up to 5 days",
          body: "We inventory every project's target framework, every NuGet package and its .NET 10 status, the breaking changes that touch your code, test coverage and the build pipeline. You get a written report and the fixed quote. For a small app this takes a day or two and sits inside the price. For larger solutions it has its own small fixed fee, agreed before it starts, and the report is yours to keep whoever does the work.",
        },
        {
          title: "Upgrade in a branch",
          body: "We retarget to net10.0, pin the SDK in global.json, update Microsoft and third-party packages, and fix what breaks. Your main branch keeps shipping features while we work.",
        },
        {
          title: "Test like it is a release",
          body: "Your tests, our added smoke tests, a run through the screens your users touch every day, and a performance comparison against the .NET 8 build so nobody is surprised.",
        },
        {
          title: "Release with a way back",
          body: "Staging first, then production in your normal release window, with the previous build kept ready. We stay on for an aftercare window agreed in the quote to fix anything the upgrade caused.",
        },
      ],
    },
    {
      id: "deliverables",
      short: "What you get",
      heading: "What you get at the end",
      list: [
        "The upgraded solution, merged through a normal pull request your team reviews",
        "A short change log: every package moved, every breaking change fixed and why",
        "Updated CI/CD pipeline, Dockerfiles and hosting settings",
        "A list of anything we recommend but did not change, with effort estimates",
        "A calendar note for November 2028, when .NET 10 support ends and this starts again",
      ],
    },
    {
      id: "why-us",
      short: "Why QllmSoft",
      heading: "Why a small .NET team is a good fit for this job",
      body: [
        <>
          Upgrades need the same senior engineer to look at every corner of the codebase. Large agencies tend to
          staff them with whoever is free that week. We are a .NET shop first: ASP.NET Core, C#, SQL Server and
          Entity Framework are what we build with every day, from{" "}
          <Link to="/asp-net-core-development-services">ASP.NET Core development</Link> to{" "}
          <Link to="/legacy-system-modernization-services">legacy modernization</Link>.
        </>,
        <>
          We have also written publicly about it: our{" "}
          <Link to="/blog/dotnet-8-end-of-support-what-to-do-now">guide to .NET 8 end of support</Link> and the{" "}
          <Link to="/blog/upgrade-dotnet-8-to-10-checklist-for-small-teams">upgrade checklist for small teams</Link>{" "}
          are the same process we follow on paid work. If you would rather do it in-house, use them. If you would rather
          hand it over, that is what this page is for.
        </>,
      ],
    },
  ],
  faqs: [
    {
      q: "How much does a .NET 8 to .NET 10 upgrade cost?",
      a: "A single small app or API whose packages are reasonably current starts from $300. Larger solutions are priced one by one, because the cost depends on how many projects share code, how many packages need replacing and how much of the app is covered by tests. Either way you get one fixed figure before any code changes.",
    },
    {
      q: "Can we skip .NET 9 and go straight from .NET 8 to .NET 10?",
      a: "Yes, and you should. .NET 9 reached end of support on the same day as .NET 8, so there is no reason to stop there. Microsoft publishes breaking-change lists for both versions, and we review both during the assessment.",
    },
    {
      q: "Will the upgrade need downtime?",
      a: "Usually no more than a normal release. The work happens in a branch and goes out through your usual pipeline. If a database migration is needed, we plan it into your quietest window and agree it with you first.",
    },
    {
      q: "Do you need access to our production servers?",
      a: "No. We need the repository, a way to run the tests, and a staging environment. Production access stays with your team unless you choose otherwise.",
    },
    {
      q: "What if one of our NuGet packages does not support .NET 10?",
      a: "The assessment finds these before you sign anything. For each one we recommend a newer version, a maintained replacement, or a small wrapper, and the cost of that choice is inside the fixed quote.",
    },
    {
      q: "Is our code safe with an offshore team?",
      a: "We sign your NDA before seeing any code, work only in repositories you own and control, and hand back all access when the job ends. The full answer is in our guide on whether it is safe to outsource to Pakistan.",
    },
    {
      q: "How long will .NET 10 be supported?",
      a: ".NET 10 is a long-term support release, supported until November 2028. A well-done upgrade now also makes the next one, to .NET 12, much smaller.",
    },
  ],
  related: [
    ["/webforms-to-dotnet-migration-cost", "Web Forms and MVC migration cost"],
    ["/blog/dotnet-8-end-of-support-what-to-do-now", ".NET 8 end of support: what to do now"],
    ["/blog/upgrade-dotnet-8-to-10-checklist-for-small-teams", "Upgrade checklist for small teams"],
    ["/hire-dotnet-developers-pakistan", "Hire dedicated .NET developers"],
    ["/pricing", "Pricing and rates"],
  ],
  sources: [
    ["https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core", "Microsoft: .NET and .NET Core support policy"],
    ["https://learn.microsoft.com/en-us/dotnet/core/compatibility/10.0", "Microsoft Learn: breaking changes in .NET 10"],
    ["https://learn.microsoft.com/en-us/dotnet/core/porting/upgrade-assistant-overview", "Microsoft Learn: .NET Upgrade Assistant overview"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const webformsCost = {
  ...REVIEWED,
  path: "/webforms-to-dotnet-migration-cost",
  kind: "guide",
  service: "ASP.NET Web Forms and MVC to .NET 10 Migration",
  breadcrumb: "Web Forms and MVC migration cost",
  parent: { name: "Legacy modernization", path: "/legacy-system-modernization-services" },
  title: "Web Forms & MVC to .NET 10 Migration Cost (2026) | QllmSoft",
  description:
    "What it costs to move ASP.NET Web Forms or MVC 5 to .NET 10: effort by number of screens, timelines, the risks that raise cost, and a phased plan.",
  eyebrow: "Migration cost guide",
  h1: "What does it cost to move ASP.NET Web Forms or MVC to .NET 10?",
  lede:
    "Most Web Forms apps we are asked about are older than the people maintaining them. They began as a quick internal tool around 2010, grew to eighty screens, picked up a ViewState the size of a novel and a deployment only one person understands. Nobody is asking whether to move them any more. They are asking what it will cost, and how to do it without stopping the business that runs on them.",
  heroPoints: ["Effort by screen count", "Web Forms vs MVC 5", "Phased, no big bang"],
  cta: "Get a migration estimate",
  secondaryCta: { to: "/software-development-cost-calculator", label: "Try the cost calculator" },
  sections: [
    {
      id: "short-answer",
      short: "The short answer",
      heading: "The short answer: count your screens",
      body: [
        "The best single predictor of migration effort is the number of distinct screens (pages a user can open and do something on), adjusted for how much business logic hides behind them. These are the planning ranges we use in first conversations. The assessment replaces them with a fixed quote.",
      ],
      table: {
        headers: ["Screens in the app", "Web Forms to .NET 10", "MVC 5 to .NET 10", "Calendar time (2 engineers)"],
        rows: [
          ["Up to 20", "8 to 14 engineer-weeks", "4 to 8 engineer-weeks", "1 to 2 months"],
          ["20 to 60", "14 to 35 engineer-weeks", "8 to 20 engineer-weeks", "2 to 4 months"],
          ["60 to 150", "35 to 80 engineer-weeks", "20 to 45 engineer-weeks", "4 to 8 months, phased"],
          ["150+", "Phased, quoted module by module", "Phased, quoted module by module", "Ongoing releases"],
        ],
        caption: "Planning ranges, including a foundation phase (auth, data access, build and hosting) of 2 to 6 weeks. Not a quote.",
      },
      callout: (
        <>
          To turn effort into money, multiply engineer-weeks by a team rate. Ours are published on the{" "}
          <Link to="/pricing">pricing page</Link>. A 30-screen Web Forms app at the low end of its band is a
          very different budget offshore than with a local agency billing by the hour.
        </>
      ),
    },
    {
      id: "why-different",
      short: "Web Forms vs MVC",
      heading: "Why Web Forms costs roughly twice as much as MVC",
      body: [
        "ASP.NET Core has no Web Forms. There is no designer, no server controls, no ViewState and no page lifecycle. Every Web Forms screen has to be rebuilt in Razor Pages, MVC or Blazor. The logic behind a button can often be lifted out of the code-behind into a service, but the screen itself is new work.",
        "MVC 5 is a much shorter trip. Controllers, models and Razor views carry over with changes rather than rewrites. The heavy lifting is elsewhere: System.Web is gone, configuration moves from web.config to appsettings.json, OWIN authentication becomes ASP.NET Core authentication, and dependency injection is built in rather than bolted on.",
        "Blazor is the closest thing to Web Forms in spirit, with components, events and server-side state, and Microsoft publishes a whole book for Web Forms developers moving to it. For data-entry heavy line-of-business apps it is often our first choice. For public, SEO-sensitive pages, Razor Pages is usually simpler.",
      ],
    },
    {
      id: "cost-drivers",
      short: "What pushes cost up",
      heading: "What pushes the price up (and what does not)",
      body: ["Two apps with the same number of screens can differ by a factor of two. These are the things we look for first:"],
      list: [
        "Third-party Web Forms control suites (grids, schedulers, rich text editors). Each needs a modern equivalent and the screens built around it change shape.",
        "Business rules living in code-behind, stored procedures and JavaScript at the same time. Untangling them is where the time goes, and where bugs are found.",
        "Heavy use of Session and ViewState to carry data between steps of a process.",
        "Old authentication: the ASP.NET Membership provider, Windows authentication on an intranet, or a home-made login.",
        "Reporting: Crystal Reports or the SSRS ReportViewer control rarely move as-is.",
        "WCF services. CoreWCF covers many server-side cases, but some are better rewritten as HTTP APIs.",
      ],
      note: "What usually does not change: the SQL Server database. Most migrations keep the schema and data exactly as they are, which removes the riskiest part of the job.",
    },
    {
      id: "approach",
      short: "Phased migration",
      heading: "Migrate one route at a time, not all at once",
      body: [
        "The big-bang rewrite is how migration projects die: a year of work, a frozen old system, and a launch day nobody wants to own. We prefer the incremental pattern Microsoft documents for exactly this case. A new ASP.NET Core app sits in front of the old one, takes over routes one by one, and passes everything it does not yet handle through to the legacy site.",
      ],
      steps: [
        { title: "Foundation", body: "New .NET 10 solution, shared authentication between old and new apps, data access, CI/CD and hosting. Users notice nothing." },
        { title: "First slice", body: "Move a few low-risk, high-traffic screens. This proves the pipeline and gives everyone a real before-and-after." },
        { title: "Module by module", body: "Each release moves a business area (orders, then invoicing, then reports), tested against the old behaviour." },
        { title: "Switch off", body: "When the last route has moved, the old app is retired. There is no launch day, only a quiet last release." },
      ],
    },
    {
      id: "example",
      short: "An example plan",
      heading: "What this looks like for a 45-screen order system",
      body: [
        "Picture a distributor running a 45-screen Web Forms app for orders, stock and invoicing, with Crystal Reports for monthly statements and a third-party grid on almost every page. On our ranges this lands in the 20-to-60 band, near the top because of the grid and the reports.",
        "A sensible plan: four weeks of foundation and shared login; then customer lookup and order entry, the screens staff use most; then stock; then invoicing with the reports rebuilt as PDF exports. Two engineers, about four months, five production releases, and at no point does the warehouse stop shipping.",
      ],
      note: "This is an illustrative plan built from our estimating model, not a description of a specific client project.",
    },
    {
      id: "risks",
      short: "Risks",
      heading: "The risks worth planning for",
      list: [
        "Hidden behaviour: rules nobody wrote down but users rely on. Mitigation: record how key screens behave today and test the new ones against it.",
        "Scope creep disguised as \"while you're in there\". Mitigation: migrate first, improve second, and price improvements separately.",
        "Two systems for a while. Mitigation: share the database and login so users never notice which app served a page.",
        "One person who knows the old deployment. Mitigation: document it in week one, before anything changes.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can we just stay on .NET Framework 4.8?",
      a: ".NET Framework 4.8.1 is still supported as a component of Windows, so it is not going dark tomorrow. But it gets no new features, cannot run in Linux containers, and it is getting harder to hire developers who want to work on it. Most teams migrate for hiring and hosting reasons as much as for security.",
    },
    {
      q: "Is Blazor a good replacement for Web Forms?",
      a: "For internal, form-heavy business apps, often yes. Its component model will feel familiar to Web Forms developers. For public pages that need to rank in search, Razor Pages is usually the simpler choice. Many migrations use both.",
    },
    {
      q: "Does the database have to change?",
      a: "Usually not. Most migrations keep the existing SQL Server schema and data. Moving from Entity Framework 6 to EF Core is optional and can happen later.",
    },
    {
      q: "Do we have to rewrite everything at once?",
      a: "No. With the incremental approach, old and new apps run side by side and routes move across one release at a time.",
    },
    {
      q: "How do you get from these ranges to a firm price?",
      a: "A short paid assessment: we count and grade every screen, map the dependencies and reports, and return a phased plan with a fixed price per phase.",
    },
  ],
  related: [
    ["/dotnet-upgrade-services", ".NET 8 to .NET 10 upgrade service"],
    ["/legacy-system-modernization-services", "Legacy system modernization"],
    ["/blog/legacy-system-modernization-without-downtime-or-data-loss", "Modernizing without downtime"],
    ["/blog/csharp-desktop-application-development", "C# desktop app development"],
    ["/software-development-cost-calculator", "Software cost calculator"],
  ],
  sources: [
    ["https://learn.microsoft.com/en-us/aspnet/core/migration/proper-to-2x/", "Microsoft Learn: upgrade from ASP.NET Framework to ASP.NET Core"],
    ["https://learn.microsoft.com/en-us/dotnet/architecture/blazor-for-web-forms-developers/", "Microsoft Learn: Blazor for ASP.NET Web Forms developers"],
    ["https://github.com/dotnet/systemweb-adapters", "GitHub: System.Web adapters for incremental migration"],
    ["https://learn.microsoft.com/en-us/lifecycle/products/microsoft-net-framework", "Microsoft Lifecycle: .NET Framework"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const pricing = {
  ...REVIEWED,
  path: "/pricing",
  kind: "service",
  breadcrumb: "Pricing",
  title: "Pricing: Developer Rates & Project Costs | QllmSoft",
  description:
    "QllmSoft pricing: dedicated .NET, React and Angular developers from $1,000 a month, websites from $500, and fixed-price starting points for custom builds.",
  eyebrow: "Pricing",
  h1: "What working with QllmSoft costs, in numbers",
  lede:
    "Most agency pricing pages end in the same three words: get a quote. We understand why, because no two projects are the same. But when you are weighing an offshore team against a local hire, you need a number before you give anyone an hour of your week. So here are ours, with the reasoning behind them.",
  heroPoints: ["Dedicated developers from $1,000/month", "Websites from $500", "Fixed quotes for projects"],
  cta: "Get a quote for your project",
  secondaryCta: { to: "/software-development-cost-calculator", label: "Estimate with the calculator" },
  sections: [
    {
      id: "dedicated",
      short: "Dedicated developers",
      heading: "Dedicated developers and teams",
      body: [
        "A dedicated developer works on your product only. They join your stand-ups, push to your repository and take direction from your product owner. We handle the hiring, the hardware, the office and the payroll.",
      ],
      cards: [
        {
          tag: "Monthly",
          title: "Dedicated developer",
          price: "From $1,000 / month",
          highlight: true,
          body: ".NET (C#, ASP.NET Core), React or Angular, full time on your project.",
          points: ["Works in your tools and repo", "Weekly demo of working software", "NDA and full IP transfer", "One invoice a month"],
        },
        {
          tag: "Monthly",
          title: "Dedicated team",
          price: "Priced from the roles you need",
          body: "Two or more developers, with a lead who owns delivery and code review.",
          points: ["Add or remove people month to month", "A lead accountable for quality", "Shared knowledge, no single point of failure"],
        },
        {
          tag: "Project",
          title: "Fixed-price project",
          price: "From $500",
          body: "Defined scope, fixed price, milestone payments. Best when you know what you want built.",
          points: ["Written scope before work starts", "Pay per milestone delivered", "Changes quoted before they are made"],
        },
      ],
      note: "\"From\" means the starting rate. Seniority, the depth of the stack (for example Azure or Kubernetes on top of .NET), and how many hours you need outside our working day move the number up. You see the exact rate before anything is signed.",
    },
    {
      id: "projects",
      short: "Project starting points",
      heading: "Fixed-price starting points for common projects",
      body: [
        "These are the same bands our cost calculator uses. Most projects land inside them; the ones that do not are usually carrying a large integration or an unusual compliance need, and we will tell you which on the first call.",
      ],
      table: {
        headers: ["Project", "Typical price", "Typical timeline"],
        rows: [
          ["Business website (5 to 10 pages)", "From $500", "2 to 4 weeks"],
          ["Ecommerce website", "From $1,200", "3 to 6 weeks"],
          ["Web application or MVP", "$2,500 to $10,000", "4 to 8 weeks"],
          ["Mobile app (iOS and Android)", "$5,000 to $15,000", "6 to 12 weeks"],
          ["AI and automation", "$5,000 to $25,000", "4 to 14 weeks"],
          ["Custom business software", "$8,000 to $30,000", "8 to 18 weeks"],
          [".NET 8 to .NET 10 upgrade", "Fixed quote after a 5-day assessment", "1 to 5+ weeks"],
        ],
        caption: "Prices in US dollars, excluding third-party costs such as hosting, app store fees and paid APIs.",
      },
      callout: (
        <>
          Want a number for your own scope in two minutes? The{" "}
          <Link to="/software-development-cost-calculator">software cost calculator</Link> uses these bands. For a
          migration, read <Link to="/webforms-to-dotnet-migration-cost">what a Web Forms or MVC migration costs</Link>.
        </>
      ),
    },
    {
      id: "why-lower",
      short: "Why we cost less",
      heading: "Why a team in Pakistan costs less (and where the saving does not come from)",
      body: [
        "A developer in Punjab and a developer in Manchester open the same Visual Studio, push to the same GitHub, and read the same Microsoft documentation. What differs is rent, food and salaries. That is the whole of the saving, and it is a real one.",
        "What the saving should never come from is cutting corners: skipped code review, no tests, juniors billed as seniors, or a project manager forwarding your emails to someone you never meet. Ask any offshore vendor, including us, who exactly will write your code, and ask to speak with that person before you sign.",
        <>
          For a fair comparison with India, Poland and Romania, see{" "}
          <Link to="/pakistan-vs-india-vs-eastern-europe-dotnet-developers">Pakistan vs India vs Eastern Europe for .NET teams</Link>.
        </>,
      ],
    },
    {
      id: "paying",
      short: "How payment works",
      heading: "How invoicing and payment work",
      list: [
        "Dedicated developers and teams: one invoice a month, in advance, with a notice period agreed in the contract.",
        "Fixed-price projects: payment per milestone. You pay for work you have seen working.",
        "Payment by international bank transfer or the payment platforms we agree with you. If you prefer an escrow-style arrangement, we can also work through Upwork.",
        "No recruitment fees, no setup fees and no charge for the first estimate.",
      ],
    },
    {
      id: "cost-guides",
      short: "Cost guides by system",
      heading: "Cost guides for specific systems",
      body: [
        "If you already know what kind of system you need, these guides go deeper: price bands, build timelines and when an off-the-shelf product is the better buy.",
      ],
      list: [
        <><Link to="/clinic-management-software-cost">Clinic management software cost</Link> for UK private clinics</>,
        <><Link to="/school-management-software-cost">School management software cost</Link> for private schools</>,
        <><Link to="/inventory-software-for-small-manufacturers">Inventory software for small manufacturers</Link>: cost and timeline</>,
        <><Link to="/biometric-attendance-payroll-integration">Biometric attendance and payroll integration</Link>: three ways to start</>,
        <><Link to="/webforms-to-dotnet-migration-cost">Web Forms and MVC to .NET 10 migration cost</Link></>,
        <><Link to="/ms-access-to-web-app-migration">MS Access to web app migration</Link>: what moves where, and what it costs</>,
        <><Link to="/vb6-to-dotnet-migration">VB6 to .NET migration</Link>: routes, risks and a phased plan</>,
        <><Link to="/desktop-to-web-app-migration">WinForms and WPF to web</Link>: Blazor or React, and what to reuse</>,
        <><Link to="/excel-to-web-app-development">Replacing a spreadsheet with a web app</Link>: the three-question test</>,
        <><Link to="/dotnet-upgrade-services">.NET 8 to .NET 10 upgrade</Link>: small apps from $300, larger ones on a fixed quote</>,
      ],
    },
  ],
  faqs: [
    {
      q: "Why do you publish prices when other agencies do not?",
      a: "Because buyers comparing offshore teams need a number to decide whether a call is worth their time. Publishing starting rates saves both sides an hour when the budget is not a fit.",
    },
    {
      q: "What does \"from $1,000 a month\" include?",
      a: "One developer working full time on your project, their equipment and workspace, and our management overhead. Senior engineers, specialist skills and extended hours outside the Pakistani working day cost more, and you see the exact rate before signing.",
    },
    {
      q: "Do you charge for estimates?",
      a: "No. Send your project details through the form on this page and you get a rough cost and timeline within one business day. Detailed assessments for migrations and upgrades are a small fixed-price piece of work, agreed before they start.",
    },
    {
      q: "What happens if the scope changes on a fixed-price project?",
      a: "We describe the change, price it and wait for your approval before doing it. Nothing is added to an invoice that you did not agree to first.",
    },
  ],
  related: [
    ["/software-development-cost-calculator", "Software cost calculator"],
    ["/hire-dotnet-developers-pakistan", "Hire .NET developers"],
    ["/hire-react-developers-pakistan", "Hire React developers"],
    ["/hire-angular-developers-pakistan", "Hire Angular developers"],
    ["/is-it-safe-to-outsource-software-development-to-pakistan", "Is it safe to outsource to Pakistan?"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const safePakistan = {
  ...REVIEWED,
  path: "/is-it-safe-to-outsource-software-development-to-pakistan",
  kind: "guide",
  breadcrumb: "Is it safe to outsource to Pakistan?",
  parent: { name: "Outsourcing to Pakistan", path: "/outsource-software-development-to-pakistan" },
  title: "Is It Safe to Outsource Development to Pakistan? | QllmSoft",
  description:
    "Is it safe to outsource software development to Pakistan? An insider's answers on English, stability, payments, FATF, contracts and IP, plus vendor checks.",
  eyebrow: "Buyer's guide",
  h1: "Is it safe to outsource software development to Pakistan?",
  lede:
    "Short answer: yes, if you check the same things you would check with any vendor, plus a few that are specific to Pakistan. We are a Pakistani company, so read this knowing who wrote it. Instead of pretending the usual objections do not exist, we have taken the ones that rate guides list, one by one, and said what is true, what is outdated, and what you should ask.",
  heroPoints: ["Written from the inside", "Objection by objection", "A checklist you can use on us"],
  cta: "Ask us the hard questions",
  secondaryCta: { to: "/pricing", label: "See our prices" },
  sections: [
    {
      id: "objections",
      short: "The objections, answered",
      heading: "The objections, answered honestly",
      body: [
        "Rate comparison sites often place Pakistan near the bottom of the price range and attach three warnings: English, talent depth and stability. Here is each one, alongside the two that buyers raise with us most often: power cuts and payments.",
      ],
      table: {
        headers: ["Concern", "What is actually true", "What to ask a vendor"],
        rows: [
          [
            "English",
            "English is an official language of Pakistan. Universities teach in it, contracts and court judgments are written in it, and most developers read and write it daily. Spoken fluency varies from person to person.",
            "Hold the call with the engineer who will write your code, not only with a salesperson.",
          ],
          [
            "Talent depth",
            "The country produces a large number of computer science graduates every year and has a big freelance workforce. Senior specialists exist, but they are concentrated in a smaller number of firms.",
            "Ask for named engineers, their years with your stack, and code or projects they can show.",
          ],
          [
            "Political stability",
            "The headlines are real. Day-to-day software work, which is done at a desk, over the internet, for foreign clients, has continued through them.",
            "Ask what the continuity plan is if a developer is unavailable, and where the code lives.",
          ],
          [
            "Power and internet",
            "Scheduled power cuts still happen in parts of the country. Serious teams plan for them with battery backup or generators and more than one internet connection.",
            "Ask exactly what happens to their workday when the power drops. Vague answers are the warning sign.",
          ],
          [
            "Payments and compliance",
            "Pakistan was removed from the FATF \"grey list\" of jurisdictions under increased monitoring in October 2022. International bank transfers to registered businesses are routine.",
            "Ask who receives your money: a registered company or a personal account.",
          ],
        ],
      },
    },
    {
      id: "contracts",
      short: "Contracts and IP",
      heading: "Contracts, NDAs and who owns the code",
      body: [
        "The biggest risks in outsourcing are not geographic. They are contractual, and they are the same in Karachi, Kraków or Kansas. A safe engagement has four things in writing before work starts:",
      ],
      list: [
        "An NDA signed before you share anything sensitive. Any vendor should sign yours without arguing.",
        "An intellectual property assignment: everything written for you belongs to you, on payment, with no licence-back tricks.",
        "Code in a repository you own from day one, so you can see every commit and nobody can hold your source hostage.",
        "A termination clause with a notice period and a clean handover of access, documentation and credentials.",
      ],
      callout: (
        <>
          Ask for the contract to be governed by the law of your own country. A vendor that works with foreign clients
          will be used to this. We are.
        </>
      ),
    },
    {
      id: "data",
      short: "Data protection",
      heading: "Data protection if you are in the EU or UK",
      body: [
        <>
          Pakistan does not have an EU adequacy decision, so personal data sent there needs a transfer mechanism. In
          practice that means the European Commission's Standard Contractual Clauses (or, for the UK, the
          International Data Transfer Agreement or the UK Addendum), a data processing agreement, and a short transfer
          risk assessment. It sounds heavy; with a vendor who has done it before it is a few documents. Details are in
          our guide to <Link to="/pakistan-software-team-for-european-companies">working with a Pakistan team from Europe</Link>.
        </>,
        "The simplest protection is to keep real personal data away from developers altogether: anonymised or synthetic data in development and test, and production access limited to the few people who need it, with every access logged.",
      ],
    },
    {
      id: "checklist",
      short: "7 checks before signing",
      heading: "Seven checks before you sign with any Pakistani vendor",
      steps: [
        { title: "Meet the developer", body: "A video call with the person who will write the code. Ask them to explain a past project in their own words." },
        { title: "Check public reviews", body: "Upwork, Clutch, Google or Freelancer history, with names and dates you can follow up on." },
        { title: "Confirm the legal entity", body: "Who signs the contract and who receives the payment should be the same registered business." },
        { title: "Read the IP clause", body: "Full assignment to you, on payment. No exceptions buried in an appendix." },
        { title: "Own the repository", body: "Your GitHub, Azure DevOps or GitLab, with the vendor added as collaborators, not the other way round." },
        { title: "Start small", body: "A paid first milestone of two to four weeks tells you more than any proposal." },
        { title: "Agree the rhythm", body: "When are calls, when is the weekly demo, and who do you contact when something is urgent." },
      ],
    },
    {
      id: "red-flags",
      short: "Red flags",
      heading: "Red flags that should end the conversation",
      list: [
        "Prices far below everyone else's, with no explanation of who does the work.",
        "Reluctance to let you speak with the actual developers.",
        "Code kept in the vendor's repository, to be \"handed over at the end\".",
        "Payment requested to a personal account, or full payment up front for a fixed-price project.",
        "A portfolio of screenshots with no client names, reviews or anything you can verify.",
      ],
    },
    {
      id: "us",
      short: "Use this on us",
      heading: "Use this checklist on us",
      body: [
        <>
          We have been building software for clients in the US, the UK, Saudi Arabia and Jordan since 2015, and our
          client reviews are public on Upwork and Freelancer. Ask us every question on this page. If an answer does not
          satisfy you, that tells you something too. When you are ready, our{" "}
          <Link to="/outsource-software-development-to-pakistan">outsourcing model</Link> explains how engagements run,
          and the <Link to="/pricing">pricing page</Link> shows what they cost.
        </>,
      ],
    },
  ],
  faqs: [
    {
      q: "Is Pakistan on the FATF grey list?",
      a: "No. The FATF removed Pakistan from its list of jurisdictions under increased monitoring in October 2022.",
    },
    {
      q: "How do I pay a software company in Pakistan?",
      a: "Most clients use an international bank transfer to the company's registered business account. Some prefer to work through a platform such as Upwork, which adds escrow. Avoid paying personal accounts.",
    },
    {
      q: "Who owns the code if I outsource to Pakistan?",
      a: "Whoever the contract says. Make sure it contains a full intellectual property assignment to you on payment, and keep the code in a repository you own from the first day.",
    },
    {
      q: "What about power cuts and internet outages?",
      a: "They are a real local issue, and a well-run team plans for them with battery backup or generators and more than one internet connection. Ask any vendor to describe exactly what happens when the power goes out.",
    },
    {
      q: "Can a Pakistani company work under GDPR?",
      a: "Yes. Because Pakistan has no EU adequacy decision, transfers rely on Standard Contractual Clauses plus a data processing agreement. Many teams also avoid sending real personal data to development at all.",
    },
  ],
  related: [
    ["/outsource-software-development-to-pakistan", "Outsource software development to Pakistan"],
    ["/pakistan-software-team-for-european-companies", "Working with a Pakistan team from Europe"],
    ["/pakistan-vs-india-vs-eastern-europe-dotnet-developers", "Pakistan vs India vs Eastern Europe"],
    ["/blog/offshore-software-development-fixed-price-model", "Fixed-price offshore development"],
    ["/pricing", "Pricing and rates"],
  ],
  sources: [
    ["https://www.fatf-gafi.org/en/countries/detail/Pakistan.html", "FATF: Pakistan country page"],
    ["https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en", "European Commission: adequacy decisions"],
    ["https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en", "European Commission: Standard Contractual Clauses"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const europe = {
  ...REVIEWED,
  path: "/pakistan-software-team-for-european-companies",
  kind: "guide",
  breadcrumb: "Working with a Pakistan team from Europe",
  parent: { name: "Outsourcing to Pakistan", path: "/outsource-software-development-to-pakistan" },
  title: "Working With a Pakistan Software Team From Europe | QllmSoft",
  description:
    "Working with a Pakistan software team from Europe: time-zone overlap by city, the Sat–Thu week, GDPR transfers with SCCs and a DPA, and a weekly rhythm.",
  eyebrow: "Guide for European companies",
  h1: "Working with a Pakistani software team from Europe",
  lede:
    "When your Berlin office opens at nine, our engineers are already four hours into their day. Yesterday's questions have answers, last night's bug has a fix waiting for review, and the whole European morning is still ahead of you for calls. For many European companies that overlap, not the hourly rate, is the reason a Pakistani team works.",
  heroPoints: ["The whole European morning overlaps", "GDPR-ready contracts", "No daylight saving surprises"],
  cta: "Plan an engagement with us",
  secondaryCta: { to: "/is-it-safe-to-outsource-software-development-to-pakistan", label: "Is it safe? Read first" },
  sections: [
    {
      id: "time-zones",
      short: "Time-zone overlap",
      heading: "How much of your day overlaps, city by city",
      body: [
        "Pakistan Standard Time is UTC+5 all year round. Pakistan does not use daylight saving, so when European clocks go forward on the last Sunday of March, the overlap grows by an hour, and it shrinks back in late October. Our working day is 9 AM to 6 PM PKT.",
      ],
      table: {
        headers: ["City", "Our day in your time (winter)", "Our day in your time (summer)", "Overlap with a 9 to 5 office"],
        rows: [
          ["London, Dublin, Lisbon", "4 AM to 1 PM", "5 AM to 2 PM", "4 hours in winter, 5 in summer"],
          ["Berlin, Paris, Amsterdam, Madrid", "5 AM to 2 PM", "6 AM to 3 PM", "5 hours in winter, 6 in summer"],
          ["Bucharest, Athens, Helsinki", "6 AM to 3 PM", "7 AM to 4 PM", "6 hours in winter, 7 in summer"],
        ],
        caption: "Winter: GMT, CET and EET. Summer: BST, CEST and EEST.",
      },
    },
    {
      id: "week",
      short: "The working week",
      heading: "The one thing to plan around: our week runs Saturday to Thursday",
      body: [
        "Friday is our day off, so you share four working days a week, Monday to Thursday, plus a Saturday when your office is quiet. Teams that know this use it. Releases go out Monday to Thursday, when both sides are at their desks. Questions sent on a Friday get answered on Saturday, so the work is waiting on Monday morning instead of starting then.",
        "If your product needs Friday cover, for example a retail release before the weekend, we agree it in the contract up front rather than hoping for the best.",
      ],
    },
    {
      id: "gdpr",
      short: "GDPR and contracts",
      heading: "GDPR: what your legal team will ask for",
      body: [
        "In most engagements you are the data controller and we act as your processor. Pakistan does not have an EU adequacy decision, so your legal team will want three documents. None of them is unusual, and we have signed all three before.",
      ],
      list: [
        "A Data Processing Agreement under Article 28 of the GDPR, setting out what data we touch, why, and the security measures around it.",
        "The European Commission's Standard Contractual Clauses for the transfer itself, usually the controller-to-processor module. For UK clients, the International Data Transfer Agreement or the UK Addendum to the SCCs.",
        "A short transfer risk assessment, which your team writes and we help with facts about access, storage and security.",
      ],
      callout:
        "The cleanest setup keeps personal data out of our hands altogether: development and testing on anonymised or synthetic data, production hosted in your EU cloud region, and production access only when a task really needs it, logged every time. This page explains common practice; it is not legal advice.",
    },
    {
      id: "rhythm",
      short: "Working rhythm",
      heading: "A working rhythm that makes distance disappear",
      steps: [
        { title: "Morning overlap for conversation", body: "Calls, planning and pairing happen in your morning, when both teams are fresh. Nobody has to stay up late." },
        { title: "A written daily update", body: "What was done, what is next, what is blocked. You read it with your coffee." },
        { title: "Your tools, not ours", body: "Jira or Azure DevOps, Slack or Teams, your repository and your CI. We adapt to your process, not the other way round." },
        { title: "A weekly demo", body: "Working software on a shared screen every week, so progress is something you see, not something you are told." },
        { title: "Visits when they help", body: "Kick-offs and big planning sessions go better in person. Agree in advance whether and when anyone travels." },
      ],
    },
    {
      id: "language",
      short: "Language",
      heading: "English when it is nobody's first language",
      body: [
        "Our team works in English every day, and so do most of our European clients, for most of whom it is also a second language. That is an advantage more often than people expect: everyone writes things down, avoids idioms and confirms decisions in text. Our rule is simple. If it was agreed on a call, it is written in the ticket the same day.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the time difference between Pakistan and Germany?",
      a: "Pakistan is 4 hours ahead of Germany in winter (CET) and 3 hours ahead in summer (CEST). Pakistan does not use daylight saving time.",
    },
    {
      q: "What is the time difference between Pakistan and the UK?",
      a: "Pakistan is 5 hours ahead of the UK in winter (GMT) and 4 hours ahead in summer (BST).",
    },
    {
      q: "Is it GDPR compliant to outsource development to Pakistan?",
      a: "It can be. Pakistan has no EU adequacy decision, so transfers need Standard Contractual Clauses, a data processing agreement and a transfer risk assessment. Limiting developers to anonymised data reduces the risk further.",
    },
    {
      q: "Which days does your team work?",
      a: "Saturday to Thursday, 9 AM to 6 PM Pakistan time (UTC+5). Friday cover can be agreed in the contract when a project needs it.",
    },
  ],
  related: [
    ["/is-it-safe-to-outsource-software-development-to-pakistan", "Is it safe to outsource to Pakistan?"],
    ["/pakistan-vs-india-vs-eastern-europe-dotnet-developers", "Pakistan vs India vs Eastern Europe"],
    ["/outsource-software-development-to-pakistan", "Our outsourcing model"],
    ["/hire-dotnet-developers-pakistan", "Hire .NET developers"],
    ["/pricing", "Pricing and rates"],
  ],
  sources: [
    ["https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en", "European Commission: Standard Contractual Clauses"],
    ["https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en", "European Commission: adequacy decisions"],
    ["https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/", "UK ICO: international transfers"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const comparison = {
  ...REVIEWED,
  path: "/pakistan-vs-india-vs-eastern-europe-dotnet-developers",
  kind: "guide",
  breadcrumb: "Pakistan vs India vs Eastern Europe",
  parent: { name: "Outsourcing to Pakistan", path: "/outsource-software-development-to-pakistan" },
  title: "Pakistan vs India vs Eastern Europe for .NET Teams | QllmSoft",
  description:
    "Pakistan vs India vs Poland and Romania for offshore .NET work: published rate ranges, time-zone overlap, English, EU data rules and when each fits best.",
  eyebrow: "Comparison",
  h1: "Pakistan vs India vs Eastern Europe: where should your .NET team be?",
  lede:
    "We are a Pakistani company, so we have a horse in this race. We will try to be fair anyway, because a client who picks the wrong country for their project is not a client for long. There are projects where Poland or Romania is the better call, and projects where India's scale wins. Here is how to tell which yours is.",
  heroPoints: ["Rates from published surveys", "Time zones in hours", "When each one wins"],
  cta: "Talk through your project",
  secondaryCta: { to: "/pricing", label: "See our rates" },
  sections: [
    {
      id: "at-a-glance",
      short: "At a glance",
      heading: "The comparison at a glance",
      table: {
        headers: ["", "Pakistan", "India", "Eastern Europe (Poland, Romania)"],
        rows: [
          ["Typical mid-level hourly rate*", "About $15 to $30", "About $25 to $40", "About $35 to $60"],
          ["Ahead of London (winter)", "5 hours", "5½ hours", "1 hour (PL), 2 hours (RO)"],
          ["Ahead of New York (winter)", "10 hours", "10½ hours", "6 hours (PL), 7 hours (RO)"],
          ["Daylight saving", "None", "None", "Same dates as the rest of the EU"],
          ["English", "Official language; used in universities and business", "Official associate language; widely used in business", "High proficiency, typically learned as a second language"],
          ["Personal data from the EU", "Needs SCCs and a DPA", "Needs SCCs and a DPA", "Stays inside the EU"],
          ["Market shape", "Many small and mid-sized firms", "Very large, with big IT services companies at the top", "Mature, with many specialist mid-sized firms"],
        ],
        caption: "*Indicative mid-level ranges compiled from vendor-published 2026 rate guides, which disagree with each other. Senior engineers cost more everywhere.",
      },
    },
    {
      id: "rates",
      short: "Rates",
      heading: "Rates: the gap is real, but read the fine print",
      body: [
        "Every rate survey ranks the same way: Pakistan at the low end, India a little above it, Eastern Europe well above both. The exact numbers move a lot between sources, because each vendor surveys differently and most have something to sell. Treat any single figure, ours included, as a starting point.",
        "The number that matters is cost per feature delivered, not cost per hour. A cheaper engineer who needs twice the review time is not cheaper. That is why we suggest a short paid pilot with whichever vendor you shortlist, wherever they are.",
        <>
          Our own rates are on the <Link to="/pricing">pricing page</Link>, so you can compare them directly.
        </>,
      ],
    },
    {
      id: "time-zones",
      short: "Time zones",
      heading: "Time zones: Europe gets the easy overlap",
      body: [
        "For European clients, Pakistan and India are close cousins: both cover the full European morning, and neither changes its clocks. Eastern Europe overlaps the whole working day, which matters when your process depends on constant conversation rather than written handovers.",
        "For US clients, all three involve trade-offs. Eastern Europe overlaps the US East Coast morning. Pakistan and India overlap the US evening, so most US-facing offshore teams work in a follow-the-sun model: your afternoon questions are answered by your next morning. It works well for well-defined work and less well for constant back-and-forth.",
      ],
    },
    {
      id: "when",
      short: "When each one wins",
      heading: "When each one is the better choice",
      cards: [
        {
          title: "Choose Eastern Europe when",
          body: "Your process depends on long daily overlap, you handle EU personal data and want to avoid transfer paperwork, or the budget comfortably allows senior European rates.",
        },
        {
          title: "Choose India when",
          body: "You need to scale to dozens of engineers quickly, want a large vendor with established processes, or need niche enterprise skills available at volume.",
        },
        {
          title: "Choose Pakistan when",
          highlight: true,
          body: "You want a small senior team, direct access to the people writing the code, strong .NET and web skills, and the lowest rates of the three without giving up the European morning overlap.",
        },
      ],
    },
    {
      id: "dotnet",
      short: ".NET specifically",
      heading: "What changes when the stack is .NET",
      body: [
        "All three regions have deep .NET talent, because banks, telecoms and governments everywhere have run on Microsoft for decades. The difference is in what you can get at your budget. A large India-based vendor can field a big .NET team fast. An Eastern European firm often brings strong architecture and Azure experience at a premium. In Pakistan, .NET is one of the most common enterprise stacks, and a small firm can put a senior C# engineer on your project for what a junior costs elsewhere.",
        <>
          With .NET 8 out of support since November 2026, many of the projects we see right now are upgrades. If that is
          yours, our <Link to="/dotnet-upgrade-services">fixed-price .NET 10 upgrade service</Link> is the quickest way
          to judge us on a small, well-defined job.
        </>,
      ],
    },
  ],
  faqs: [
    {
      q: "Is Pakistan cheaper than India for software development?",
      a: "Published rate guides usually put Pakistan slightly below India for comparable seniority. The difference between individual vendors is often larger than the difference between the countries.",
    },
    {
      q: "Which offshore region is best for a European company?",
      a: "Eastern Europe has the most overlap and keeps personal data inside the EU. Pakistan and India both cover the full European morning at lower rates, but need Standard Contractual Clauses for personal data.",
    },
    {
      q: "Which offshore region is best for a US company?",
      a: "Eastern Europe overlaps the US East Coast morning. Pakistan and India work best with a follow-the-sun handover, where your afternoon requests are done by your next morning.",
    },
    {
      q: "How do I compare offshore vendors fairly?",
      a: "Give each shortlisted vendor the same small, paid task of two to four weeks, then compare the code, the communication and the cost per finished feature, not the hourly rate.",
    },
  ],
  related: [
    ["/is-it-safe-to-outsource-software-development-to-pakistan", "Is it safe to outsource to Pakistan?"],
    ["/pakistan-software-team-for-european-companies", "Working with a Pakistan team from Europe"],
    ["/hire-dotnet-developers-pakistan", "Hire .NET developers in Pakistan"],
    ["/dotnet-upgrade-services", ".NET 8 to .NET 10 upgrade"],
    ["/pricing", "Pricing and rates"],
  ],
  sources: [
    ["https://fullscale.io/offshore-developer-rates-by-country/", "Full Scale: offshore developer rates by country"],
    ["https://flexiple.com/offshore-teams/offshore-software-development-rates", "Flexiple: offshore software development rates"],
    ["https://decode.agency/article/offshore-software-development-rates/", "DECODE: offshore software development rates, 2026 guide"],
  ],
};

/* ─────────────────────────────────────────────────────────────
 * Industry cost pages (competitor-gap plan, priority 9) and the
 * AI document management vs SharePoint comparison (priority 10).
 * Price bands are the bands of the site's cost calculator for custom
 * business software ($8,000 to $30,000 base, "$60,000+" for enterprise);
 * they are labelled as indicative everywhere they appear.
 * ───────────────────────────────────────────────────────────── */
const BAND_NOTE =
  "Indicative prices in US dollars, taken from the bands of our software cost calculator for custom business systems. Hosting, SMS credits and third-party licences are billed separately, and your fixed quote follows a short scoping call.";

const clinicCost = {
  ...REVIEWED,
  path: "/clinic-management-software-cost",
  kind: "guide",
  breadcrumb: "Clinic management software cost",
  parent: { name: "Healthcare software", path: "/healthcare-software-development-pakistan" },
  title: "Custom Clinic Management Software Cost in the UK | QllmSoft",
  description:
    "What custom clinic management software costs a UK private clinic in 2026: price bands, build timeline, custom vs subscription, and the UK GDPR points to plan for.",
  eyebrow: "Cost guide for UK private clinics",
  h1: "What does custom clinic management software cost for a UK private clinic?",
  lede:
    "Most private clinics start on a subscription system, and most of them are right to. The trouble starts around the third practitioner or the second site: the booking rules no longer fit, every report needs a spreadsheet beside it, and the per-practitioner fee keeps climbing. This guide is for the practice manager who has reached that point and wants a straight answer on what a system built for their clinic would cost.",
  heroPoints: ["Price bands up front", "8 to 18 week builds", "UK GDPR planned in", "You own the code"],
  cta: "Get a free estimate for your clinic",
  secondaryCta: { to: "/software-development-cost-calculator", label: "Try the cost calculator" },
  sections: [
    {
      id: "short-answer",
      short: "The short answer",
      heading: "The short answer",
      body: [
        "A focused clinic system covering the diary, patient records and invoicing for one site usually starts at around $8,000. Most practices with several practitioners, online booking and card payments land between $15,000 and $30,000. Clinic groups with several sites, a patient app and links to labs or accounting software go beyond $30,000.",
        "Those bands are a starting point, not a quote. After a short call about how your clinic runs, we replace them with one fixed price for the whole build.",
      ],
    },
    {
      id: "bands",
      short: "Price bands",
      heading: "Price bands by clinic size",
      cards: [
        {
          tag: "Single site",
          title: "Core clinic system",
          price: "From about $8,000",
          body: "For one location and a small team that has outgrown its current tool.",
          points: ["Diary, rooms and appointment types", "Patient records and documents", "Invoices and payments", "Everyday reports"],
        },
        {
          tag: "Growing practice",
          title: "Several practitioners",
          price: "About $15,000 to $30,000",
          highlight: true,
          body: "For a practice where booking rules, treatment packages and reporting have become the daily headache.",
          points: ["Online booking that follows your rules", "SMS and email reminders", "Card payments, deposits and packages", "Practitioner and revenue reports"],
        },
        {
          tag: "Clinic group",
          title: "Multiple sites",
          price: "$30,000 and up",
          body: "For groups that need one view across locations and connections to other systems.",
          points: ["Per-site diaries and rooms", "Group-level reporting", "Lab, imaging or accounting links", "Patient app or portal"],
        },
      ],
      note: BAND_NOTE,
    },
    {
      id: "timeline",
      short: "Timeline",
      heading: "How long a clinic system takes to build",
      steps: [
        { title: "Week 1: scoping", body: "We spend time on video with reception, one practitioner and whoever does the accounts. You get a written scope and a fixed quote." },
        { title: "Weeks 2 to 3: design", body: "Clickable screens for the diary, the patient record and the invoice, tried by your own staff before any code is written." },
        { title: "Weeks 4 to 12: build in releases", body: "The diary and patient records come first so staff can use them early. Payments, reminders and reports follow in fortnightly releases." },
        { title: "Data move and pilot", body: "We import patients and future appointments from your current system, then run one practitioner or one site on the new system before everyone switches." },
        { title: "Go-live and aftercare", body: "Switch-over on a quiet day with us on call. A larger multi-site build usually runs to around 18 weeks end to end." },
      ],
    },
    {
      id: "custom-vs-subscription",
      short: "Custom vs subscription",
      heading: "Custom build or subscription software?",
      table: {
        headers: ["", "Subscription clinic software", "Custom clinic system"],
        rows: [
          ["Upfront cost", "Low, a set-up fee at most", "Higher, one fixed build price"],
          ["Ongoing cost", "Monthly fee per practitioner or location", "Hosting plus an optional support plan"],
          ["Your booking rules", "Only if they match the product's", "Built around them"],
          ["Reports", "The ones the product offers", "The ones your managers actually read"],
          ["Data and code", "Held in the vendor's system", "Yours, in your own cloud account"],
          ["Time to start", "Days", "Weeks to a few months"],
        ],
        caption: "A subscription is usually the right first step. Custom starts to pay off when the fees, the workarounds and the missing reports cost more than a build would.",
      },
      body: [
        "A quick test: add up a year of subscription fees for all your practitioners, then add the staff hours lost to workarounds each week. If three years of that total comes close to a build price, it is worth getting a quote.",
      ],
    },
    {
      id: "cost-drivers",
      short: "What drives the price",
      heading: "What moves the price up or down",
      list: [
        "The number of appointment types, rooms and booking rules",
        "Online booking and payments, including deposits and treatment packages",
        "Clinical notes: free text is quick to build, structured templates per specialty take longer",
        "Connections to labs, imaging, accounting software or insurers",
        "A patient app or portal on top of the web system",
        "Moving data out of your current system, and how tidy that data is",
      ],
    },
    {
      id: "uk-data",
      short: "UK GDPR and CQC",
      heading: "UK data protection and CQC: what to plan in from day one",
      body: [
        <>
          Under UK GDPR, health information is special category data. The ICO expects a clinic to have a lawful basis
          and a separate condition for processing it, and to collect only what the purpose needs. In software terms
          that means role-based access, an audit trail of who opened which record, encryption and a retention plan.
          We build those in and sign a data processing agreement with you. The{" "}
          <a href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/what-is-special-category-data" target="_blank" rel="noopener noreferrer">
            ICO's guide to special category data
          </a>{" "}
          is the place to start.
        </>,
        "Two practical points for UK clinics. Hosting can sit in a UK or EU data centre so patient records stay in the region. And if our engineers in Pakistan ever need access to live patient data for support, that counts as an international transfer, covered by the UK International Data Transfer Agreement or the UK Addendum to the EU clauses. We design support so that such access is rare, logged and limited.",
        <>
          Software does not register a clinic. If your services are regulated activities in England, CQC registration
          is your responsibility; the system's job is to make the records and reports an inspector asks for easy to
          produce. The{" "}
          <a href="https://www.cqc.org.uk/guidance-regulation/providers/registration/scope-registration/who-has-register/what-regulated-activity" target="_blank" rel="noopener noreferrer">
            CQC's scope of registration guidance
          </a>{" "}
          explains which activities need it.
        </>,
      ],
    },
  ],
  faqs: [
    {
      q: "How much does custom clinic management software cost in the UK?",
      a: "Indicatively from about $8,000 for a single-site core system, $15,000 to $30,000 for a growing practice with online booking and payments, and $30,000 and up for clinic groups. A fixed quote follows a short scoping call.",
    },
    {
      q: "Can custom clinic software be UK GDPR compliant?",
      a: "Software alone cannot make a clinic compliant, but it can make compliance much easier. We build in role-based access, audit logs, encryption, UK or EU hosting and retention controls, and sign a data processing agreement. Your clinic remains the data controller.",
    },
    {
      q: "Can you move our data from our current clinic system?",
      a: "Usually, yes. Most clinic systems export patients, appointments and invoices as files or through an API. We map the fields, rehearse the import on a copy, and move future appointments last so nothing is double-booked.",
    },
    {
      q: "Do we keep paying monthly fees after the build?",
      a: "Only for what you choose: hosting, SMS credits and, if you want one, a support plan. There is no per-practitioner licence on software you own.",
    },
  ],
  related: [
    ["/healthcare-software-development-pakistan", "Healthcare software development"],
    ["/healthcare-software-development-pakistan", "Healthcare and clinic software development"],
    ["/pakistan-software-team-for-european-companies", "Working with a Pakistan team from Europe"],
    ["/software-development-cost-calculator", "Software cost calculator"],
    ["/pricing", "Pricing and rates"],
  ],
  sources: [
    ["https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/what-is-special-category-data", "ICO: what is special category data?"],
    ["https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/what-are-the-conditions-for-processing/", "ICO: conditions for processing special category data"],
    ["https://www.cqc.org.uk/guidance-regulation/providers/registration/scope-registration/who-has-register/what-regulated-activity", "CQC: what is a regulated activity?"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const manufacturingInventory = {
  ...REVIEWED,
  path: "/inventory-software-for-small-manufacturers",
  kind: "guide",
  breadcrumb: "Inventory software for manufacturers",
  parent: { name: "Services", path: "/services" },
  title: "Inventory Software for Small Manufacturers: Cost | QllmSoft",
  description:
    "Custom inventory software for small manufacturers: what it costs, how long it takes, raw materials to finished goods, and when off-the-shelf tools stop fitting.",
  eyebrow: "Cost guide for manufacturers",
  h1: "Custom inventory software for small manufacturers: cost, timeline and when it is worth it",
  lede:
    "A small manufacturer can usually say how many finished units are in the warehouse. What nobody can say with confidence is how much steel, resin or fabric is really left, how much is half-finished on the shop floor, and which batch went into the order that just came back. Retail inventory apps count boxes on shelves. A manufacturer needs to follow materials as they change shape, and that is where most off-the-shelf tools start to strain.",
  heroPoints: ["Raw materials to finished goods", "Batch traceability", "Works with your accounting", "Price bands up front"],
  cta: "Get a free estimate for your plant",
  secondaryCta: { to: "/projects/inventory-management-system", label: "Read the inventory case study" },
  sections: [
    {
      id: "short-answer",
      short: "The short answer",
      heading: "The short answer",
      body: [
        "A focused system for one plant, covering raw materials, bills of materials, production orders and finished goods, usually starts at around $8,000. Adding purchasing, batch or lot tracking, scanning and an accounting link typically brings it to between $15,000 and $30,000. Several plants, material planning or customer portals go beyond that.",
      ],
    },
    {
      id: "what-is-different",
      short: "Why manufacturing is different",
      heading: "What a manufacturer has to track that a shop does not",
      list: [
        "Materials bought in one unit and used in another: by the drum and by the litre, by the roll and by the metre",
        "Work in progress, so stock that has left the store but is not yet a product is still visible",
        "Bills of materials with scrap allowances and approved substitutes",
        "Batch or lot numbers that link a customer complaint back to the raw material behind it",
        "Finished goods by size, colour or variant, plus returns and rework",
      ],
    },
    {
      id: "bands",
      short: "Price bands",
      heading: "Price bands by plant size",
      cards: [
        {
          tag: "One plant",
          title: "Starter system",
          price: "From about $8,000",
          body: "For a plant replacing spreadsheets with one reliable stock record.",
          points: ["Raw materials and finished goods", "Bills of materials", "Production orders", "Stock and usage reports"],
        },
        {
          tag: "Growing",
          title: "Traceable production",
          price: "About $15,000 to $30,000",
          highlight: true,
          body: "For manufacturers who need to know what went into every batch and when to reorder.",
          points: ["Purchasing and reorder points", "Batch and lot traceability", "Barcode or QR scanning", "Link to QuickBooks, Xero or Sage"],
        },
        {
          tag: "Several plants",
          title: "Multi-site operations",
          price: "$30,000 and up",
          body: "For groups moving materials between sites and planning production ahead.",
          points: ["Transfers between plants", "Material requirements planning", "Customer or supplier portal", "Detailed product costing"],
        },
      ],
      note: BAND_NOTE,
    },
    {
      id: "timeline",
      short: "Timeline",
      heading: "How the build runs",
      steps: [
        { title: "Week 1: a walk through the floor", body: "On video, from goods-in to dispatch. We note every place a quantity is written down, and every place it is guessed." },
        { title: "Weeks 1 to 3: clean the item master", body: "Agreeing what an item is, its units and its bill of materials is often the longest part of the project, and the most valuable." },
        { title: "Weeks 3 to 12: build in releases", body: "Stock and production orders first, then purchasing, traceability and reports, each released for your team to use." },
        { title: "One month-end in parallel", body: "The new system runs beside the old spreadsheets for one closing, and we reconcile the two line by line." },
        { title: "Go-live", body: "Opening balances counted and locked, the spreadsheets retired, and us on call for the first busy weeks." },
      ],
    },
    {
      id: "custom-vs-off-the-shelf",
      short: "Custom vs off-the-shelf",
      heading: "Custom build or off-the-shelf inventory app?",
      table: {
        headers: ["", "Off-the-shelf inventory app", "Custom inventory system"],
        rows: [
          ["Start-up cost", "Low", "One fixed build price"],
          ["Monthly cost", "Per-user or per-location subscription", "Hosting plus optional support"],
          ["Bills of materials", "Basic, or only on higher tiers", "Your structure, with scrap and substitutes"],
          ["Unit conversions", "Often limited", "Defined per material"],
          ["Batch traceability", "Varies by product and tier", "From raw material to customer order"],
          ["Shop-floor screens", "Generic", "Designed for the people using them"],
        ],
        caption: "If a packaged app or a mid-market ERP fits with light configuration, buy it. Build when you would otherwise pay for heavy customisation or keep a spreadsheet beside the software.",
      },
    },
    {
      id: "proof",
      short: "Our track record",
      heading: "We have built this kind of system before",
      body: [
        <>
          Our <Link to="/projects/inventory-management-system">inventory management case study</Link> covers product
          records, stock movements, monitoring and low-stock alerts, and our{" "}
          <Link to="/projects/logistics-fleet-management-system">logistics and fleet case study</Link> shows shipments
          and warehouse stock movements tracked in one web application. If you are still on spreadsheets, our guide to{" "}
          <Link to="/blog/excel-to-inventory-software-migration-pakistan">moving inventory out of Excel</Link> walks
          through the data clean-up step by step.
        </>,
      ],
    },
  ],
  faqs: [
    {
      q: "How much does custom inventory software cost for a small manufacturer?",
      a: "Indicatively from about $8,000 for one plant with raw materials, bills of materials and production orders; $15,000 to $30,000 with purchasing, batch traceability, scanning and an accounting link; and $30,000 and up for several plants.",
    },
    {
      q: "Can it work alongside QuickBooks, Xero or Sage?",
      a: "Yes. The inventory system stays the source of truth for quantities and stock value, and sends bills, invoices or journal entries to your accounting software through its API, so your accountant keeps working where they already do.",
    },
    {
      q: "Do we need barcode scanners?",
      a: "Not to start. Many plants begin with phones or tablets reading QR labels on bins and batches, then add rugged scanners where the volume justifies them.",
    },
    {
      q: "Should we buy an ERP instead?",
      a: "If a mid-market ERP fits your processes with light configuration, it is usually the safer buy. Custom makes sense when ERP licences and customisation would cost more than a system built around how your plant already works, or when you only need the inventory and production slice.",
    },
  ],
  related: [
    ["/projects/inventory-management-system", "Inventory management case study"],
    ["/inventory-management-software-pakistan", "Inventory management software"],
    ["/blog/excel-to-inventory-software-migration-pakistan", "Moving inventory out of Excel"],
    ["/software-development-cost-calculator", "Software cost calculator"],
    ["/pricing", "Pricing and rates"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const attendancePayroll = {
  ...REVIEWED,
  path: "/biometric-attendance-payroll-integration",
  kind: "service",
  service: "Biometric attendance and payroll integration",
  breadcrumb: "Biometric attendance and payroll integration",
  parent: { name: "Services", path: "/services" },
  title: "Biometric Attendance and Payroll Integration | QllmSoft",
  description:
    "We connect biometric attendance devices to payroll, so punches become approved hours, overtime and deductions without re-typing, with a full audit trail.",
  eyebrow: "Integration service",
  h1: "Biometric attendance and payroll integration, without the spreadsheet in the middle",
  lede:
    "In many companies the most expensive spreadsheet is the one between the fingerprint scanner and payroll. Someone exports the punches, fixes the missing ones by hand, works out the overtime and types the result into payroll the night before salaries go out. It works until that person is on leave, or until an employee asks why their pay was cut and nobody can show how the number was reached.",
  heroPoints: ["Devices to payroll, automatically", "Night shifts handled", "Exceptions, not silent deductions", "Built on systems we have shipped"],
  cta: "Get a free estimate",
  secondaryCta: { to: "/projects/biometric-attendance-management-system", label: "Read the attendance case study" },
  sections: [
    {
      id: "how-it-works",
      short: "How it works",
      heading: "What the integration does, step by step",
      steps: [
        { title: "Collect punches from every device", body: "Through the device maker's SDK, a cloud API or a scheduled file, depending on your model and firmware. Every punch is stored as received." },
        { title: "Apply your shift rules", body: "Shifts that cross midnight, grace periods, breaks, rotating rosters and holidays, configured to match your HR policy rather than a vendor's defaults." },
        { title: "Send exceptions to a queue", body: "A missing punch, a duplicate or an unscheduled day goes to a supervisor instead of quietly becoming a deduction." },
        { title: "Approve overtime and corrections", body: "Supervisors approve in one screen. The original punch stays visible beside every correction." },
        { title: "Hand approved hours to payroll", body: "Through your payroll system's API or import file, or into a payroll module we build, with the period locked once salaries are run." },
      ],
    },
    {
      id: "proof",
      short: "Our track record",
      heading: "We have built both halves",
      body: [
        <>
          Our <Link to="/projects/biometric-attendance-management-system">biometric attendance platform</Link>{" "}
          processes punches in real time with flexible shift rules for more than 1,000 active users. Our{" "}
          <Link to="/projects/payroll-management-system">payroll management system</Link> handles grade-based
          deductions and branch categories, and exposes an API for integrations. This service joins the two kinds of
          system, or joins your existing ones.
        </>,
      ],
    },
    {
      id: "bands",
      short: "Price bands",
      heading: "Three ways to start",
      cards: [
        {
          tag: "Connect",
          title: "Link the systems you have",
          price: "From about $5,000",
          body: "Your devices and your payroll stay; we build the bridge and the exceptions queue between them.",
          points: ["Device data collection", "Shift and overtime rules", "Exceptions and approvals", "Payroll export or API"],
        },
        {
          tag: "Attendance plus link",
          title: "New attendance system",
          price: "About $8,000 to $30,000",
          highlight: true,
          body: "A proper attendance system with rosters and approvals, feeding the payroll you already use.",
          points: ["Rosters and shift patterns", "Leave and holidays", "Supervisor app or portal", "Reports by branch and department"],
        },
        {
          tag: "Full platform",
          title: "HR, attendance and payroll",
          price: "$30,000 and up",
          body: "One platform from employee record to payslip, for organisations replacing several tools at once.",
          points: ["Employee records and grades", "Payroll runs and payslips", "Bank file export", "Audit trail end to end"],
        },
      ],
      note: "Indicative prices in US dollars, taken from the bands of our software cost calculator for automation and custom business systems. Your fixed quote follows a short scoping call.",
    },
    {
      id: "before-you-start",
      short: "Decide first",
      heading: "Seven questions to answer before the build",
      list: [
        "Which device models and firmware versions do you run, and how do they export data today?",
        "Is there one employee ID shared by the devices, HR and payroll, or does each system have its own?",
        "What shift patterns exist, including night shifts and rotating rosters?",
        "What counts as late, early leave or a half day, and does it differ by department?",
        "Who approves overtime and corrections, and by when?",
        "When is the payroll cut-off, and what happens to approvals that arrive after it?",
        "Which system owns the final pay calculation?",
      ],
    },
  ],
  faqs: [
    {
      q: "Which biometric devices can you integrate with?",
      a: "Most commercial fingerprint and face-recognition terminals can export punches through an SDK, a cloud API or a scheduled file. We confirm your exact model and firmware during scoping before committing to a method.",
    },
    {
      q: "Can it handle night shifts and rotating rosters?",
      a: "Yes. A shift that starts at 10 PM and ends at 6 AM belongs to one working day, not two. Rosters, grace periods and break rules are set per shift so the calculation matches your HR policy.",
    },
    {
      q: "What happens when someone forgets to punch?",
      a: "The day goes to an exceptions queue instead of becoming an automatic deduction. A supervisor corrects or approves it, and the original punch data stays beside the correction for the audit trail.",
    },
    {
      q: "Do we have to replace our payroll software?",
      a: "No. If your payroll system has an API or accepts an import file, we feed it approved hours and leave the pay calculation where it is. Replacing payroll is a separate decision.",
    },
  ],
  related: [
    ["/projects/biometric-attendance-management-system", "Biometric attendance case study"],
    ["/projects/payroll-management-system", "Payroll management case study"],
    ["/payroll-software-development-pakistan", "Payroll software development"],
    ["/blog/biometric-attendance-payroll-integration-pakistan", "Attendance and payroll integration checklist"],
    ["/projects/human-resource-management-system", "HRMS case study"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const schoolCost = {
  ...REVIEWED,
  path: "/school-management-software-cost",
  kind: "guide",
  breadcrumb: "School management software cost",
  parent: { name: "Education software", path: "/education-software-development-pakistan" },
  title: "School Management Software Cost for Private Schools | QllmSoft",
  description:
    "What school management software costs a private school in 2026: per-student subscriptions vs a custom build, price bands, timelines and which modules to build first.",
  eyebrow: "Cost guide for private schools",
  h1: "How much does school management software cost for a private school?",
  lede:
    "Ask three vendors what school management software costs and you get three answers in three shapes: a price per student per year, a one-off licence and a build quote. They are hard to compare because they are not measuring the same thing. This guide puts them side by side for a private school, and is honest about when building your own system makes sense and when it does not.",
  heroPoints: ["Three pricing models compared", "Price bands up front", "Planned around the school year", "The school owns the data"],
  cta: "Get a free estimate for your school",
  secondaryCta: { to: "/education-software-development-pakistan", label: "See our education software" },
  sections: [
    {
      id: "three-ways",
      short: "Three ways to pay",
      heading: "Three ways schools pay for management software",
      table: {
        headers: ["", "Per-student subscription", "One-off licence", "Custom build"],
        rows: [
          ["How you pay", "A fee per student, every year", "A licence fee, then annual support", "A build price, then hosting and optional support"],
          ["Grows with enrolment?", "Yes, every new student adds cost", "Sometimes, by tier", "No"],
          ["Fits your fee rules", "If they match the product", "If they match the product", "Built around them"],
          ["Who holds the data", "The vendor's cloud", "Usually your server", "Your cloud account"],
          ["Best for", "Schools that want to start next week", "Schools with on-site IT", "Schools whose processes do not fit a product"],
        ],
      },
    },
    {
      id: "bands",
      short: "Price bands",
      heading: "What a custom school system costs",
      cards: [
        {
          tag: "Single campus",
          title: "Essentials",
          price: "From about $8,000",
          body: "The records, money and attendance a school cannot run without.",
          points: ["Admissions and student records", "Fees, challans and receipts", "Student and staff attendance", "Report cards"],
        },
        {
          tag: "Growing school",
          title: "Parents online",
          price: "About $15,000 to $30,000",
          highlight: true,
          body: "For schools where parents expect to pay, check results and message teachers from their phones.",
          points: ["Parent app or portal", "Online fee payment", "Timetables and exams", "Link to your LMS"],
        },
        {
          tag: "School group",
          title: "Several campuses",
          price: "$30,000 and up",
          body: "One system for a group, with each campus running day to day and head office seeing everything.",
          points: ["Multi-campus records", "Central finance and fee policy", "Group-level analytics", "Accounting and board integrations"],
        },
      ],
      note: BAND_NOTE,
    },
    {
      id: "build-order",
      short: "What to build first",
      heading: "Which modules to build first",
      body: [
        "Schools that try to launch everything at once usually launch nothing on time. This order puts the quickest payback first:",
      ],
      list: [
        "Student records and admissions, because everything else hangs off them",
        "Fees, the fastest payback: fewer missed payments and no more matching receipts by hand",
        "Attendance for students and staff",
        "Exams, results and report cards",
        "The parent app or portal, once the data behind it is reliable",
        "A link to your learning platform, if you use one",
      ],
    },
    {
      id: "timeline",
      short: "Timeline",
      heading: "A timeline that follows the school year",
      steps: [
        { title: "Scope during term", body: "A short scoping call with the principal, the bursar and one teacher, then a written scope and fixed quote." },
        { title: "Build the first release", body: "Records, fees and attendance usually take 8 to 12 weeks after scoping." },
        { title: "Pilot with one year group", body: "Ideally in the last term of the year, when a hiccup costs the least." },
        { title: "Go live at the start of the year", body: "New admissions and the first fee cycle go through the new system from day one." },
        { title: "Add the rest between terms", body: "Exams, timetables and the parent app arrive in the holidays, never in the middle of exams." },
      ],
    },
  ],
  faqs: [
    {
      q: "How much does school management software cost per student?",
      a: "Subscription products are usually priced per student per year, so the bill grows with enrolment. A custom build has no per-student fee: you pay for the build, then hosting and optional support. Compare the two over five years, not one.",
    },
    {
      q: "How long does it take to build a school management system?",
      a: "A first release with student records, fees and attendance typically takes 8 to 12 weeks after scoping. Exams, timetables and a parent app follow in later releases, planned around your academic calendar.",
    },
    {
      q: "Can parents pay school fees online?",
      a: "Yes. We integrate card payments through providers such as Stripe, plus the local payment methods your families use, and match each payment to the right student and invoice automatically.",
    },
    {
      q: "What happens to our data if we change developers?",
      a: "Nothing. The school owns the code and the database, so the system and every record stay with the school whoever maintains it.",
    },
  ],
  related: [
    ["/education-software-development-pakistan", "Education software development"],
    ["/education-software-development-pakistan", "School and education software development"],
    ["/blog/school-fee-reconciliation-software-pakistan", "School fee reconciliation guide"],
    ["/software-development-cost-calculator", "Software cost calculator"],
    ["/pricing", "Pricing and rates"],
  ],
};

/* ───────────────────────────────────────────────────────────── */
const dmsVsSharepoint = {
  ...REVIEWED,
  path: "/ai-document-management-vs-sharepoint",
  kind: "guide",
  breadcrumb: "AI document management vs SharePoint",
  parent: { name: "AI document management", path: "/ai-document-management-software" },
  title: "AI Document Management vs SharePoint for Accounting Firms",
  description:
    "SharePoint or a purpose-built AI document system for a small accounting firm? Monthly cost for five users, setup effort, search and security compared.",
  eyebrow: "Comparison",
  h1: "AI document management vs SharePoint for small accounting firms",
  lede:
    "It is twenty to five on a Friday in tax season. A client wants last year's return, three supplier invoices over 5,000 and the signed engagement letter, before the weekend. In theory it is all in SharePoint. In practice it is in a folder called \"Clients 2025 FINAL\", a subfolder named after a partner who left, and an email attachment nobody saved. This page compares two ways to fix that: making SharePoint work properly, or using a document system built around finding things.",
  heroPoints: ["Real prices from both vendors", "Where SharePoint wins", "Where a focused tool wins", "Using both together"],
  cta: "Try QllmDocs free for 90 days",
  ctaHref: "https://qllmdocs.com/Account/Register",
  secondaryCta: { to: "/ai-document-management-software", label: "See QllmDocs" },
  sections: [
    {
      id: "disclosure",
      short: "Our bias",
      heading: "Our bias, stated up front",
      body: [
        "QllmDocs is our product, so read this with that in mind. SharePoint is an excellent platform and for many firms it is the right answer. We have tried to say plainly where it is.",
      ],
    },
    {
      id: "at-a-glance",
      short: "At a glance",
      heading: "The comparison at a glance",
      table: {
        headers: ["", "SharePoint (Microsoft 365)", "QllmDocs"],
        rows: [
          ["Price", "SharePoint Plan 1 from $5 per user per month, or included in Microsoft 365 Business plans from $7*", "Basic $6.99 a month for 1 user, Standard $24.99 for up to 5 users, Premium $59.99 with unlimited users; extra users $3.99 each**"],
          ["Already paying for it?", "Often, if the firm uses Microsoft 365", "A separate subscription; Basic is free for its first 90 days"],
          ["AI search allowance", "Copilot Business at $21 per user per month on top of the plan*", "300, 1,000 or 3,000 AskAI questions a month, depending on the plan**"],
          ["Setting it up", "Sites, libraries, metadata columns and permissions need planning, usually with an IT partner", "Categories, client, date, amount and custom tags are there from the start"],
          ["Finding a document", "Keyword search; plain-language answers need a Microsoft 365 Copilot licence per user*", "AskAI natural-language and voice search, limited to each user's permissions"],
          ["Lists for year-end", "Possible with columns and views", "Export filtered metadata to Excel or CSV"],
          ["Co-authoring Word and Excel", "Yes, its strongest point", "No: QllmDocs files and finds documents, editing stays in your usual tools"],
          ["Records management", "Mature retention and eDiscovery options through Microsoft Purview", "Role-based access, AES-256 encryption and two-factor sign-in; confirm formal records rules first"],
        ],
        caption: "*Microsoft list prices as shown on Microsoft's websites in December 2026, billed annually, before tax. Microsoft lists Copilot Business at $21 per user per month, with a promotional $18 running to the end of 2026. **QllmDocs prices as listed on qllmdocs.com in December 2026, billed monthly, before tax.",
      },
    },
    {
      id: "five-users",
      short: "Cost for five users",
      heading: "What plain-language search costs a five-person firm each month",
      body: [
        "Prices per user look small until you multiply them. Here is the monthly bill for a five-person firm that wants to ask questions of its documents in plain English, using list prices only:",
      ],
      table: {
        headers: ["Setup", "Monthly cost, 5 users", "What the money buys"],
        rows: [
          ["SharePoint Plan 1 plus Copilot Business", "$130 (5 × $5, plus 5 × $21)", "Document libraries, plus Copilot for all five people"],
          ["Microsoft 365 plan plus Copilot Business", "From $140 (5 × $7, plus 5 × $21)", "Email, Teams and SharePoint, plus Copilot"],
          ["QllmDocs Standard", "$24.99", "Up to 5 users, 500 GB and 1,000 AskAI questions a month"],
        ],
        caption: "Copilot at its $21 list price, since the $18 promotion ends with 2026.",
      },
      note: "This is not a like-for-like contest. Copilot also drafts emails, summarises meetings and works inside Word and Excel. If your firm already pays for Microsoft 365, SharePoint costs nothing extra, and the honest comparison is $105 a month of Copilot against $24.99 of QllmDocs, for the one job of finding documents.",
    },
    {
      id: "needs",
      short: "What a firm needs",
      heading: "What an accounting firm actually needs from document storage",
      list: [
        "Find any document by client, year and type in seconds, without knowing who saved it",
        "Pull out every invoice above an amount, or every engagement letter for a tax year",
        "Keep each client's files visible only to the staff working on that client",
        "See who opened or changed a document, for quality reviews and complaints",
        "Produce lists for year-end, audits and handovers without retyping",
        "Keep records for as long as your regulator or tax authority requires",
      ],
    },
    {
      id: "when",
      short: "Which to choose",
      heading: "Which one should your firm choose?",
      cards: [
        {
          title: "Stay with SharePoint when",
          body: "You already run Microsoft 365 with an IT partner who will design the libraries and metadata, your team co-authors files all day, and you need Purview retention and eDiscovery.",
        },
        {
          title: "Choose QllmDocs when",
          highlight: true,
          body: "You are a small team without in-house IT, most of the pain is finding and reporting on finished documents by client, date or amount, and you want plain-language search without adding a Copilot licence for every user.",
        },
        {
          title: "Use both when",
          body: "Working files stay in Microsoft 365 where people edit them together, and final records are filed in QllmDocs with their metadata, where anyone can find them later.",
        },
      ],
    },
    {
      id: "fix-sharepoint",
      short: "Making SharePoint work",
      heading: "If you stay on SharePoint, do these five things",
      list: [
        "Create a document library per client group, not a folder tree per person",
        "Add metadata columns for client, tax year and document type, and make them required",
        "Build saved views such as \"This year's engagement letters\" so nobody has to search from scratch",
        "Grant access through groups, never to individuals, and review the groups each quarter",
        "Train everyone on one habit: a file is not saved until its columns are filled in",
      ],
    },
    {
      id: "try-it",
      short: "Try QllmDocs",
      heading: "Try it on your own documents",
      body: [
        <>
          The fairest test is a month of real work with your own files, and the Basic plan costs nothing for its first
          90 days, with no card asked for at sign-up. See the{" "}
          <Link to="/ai-document-management-software">QllmDocs product overview</Link>, read{" "}
          <Link to="/projects/ai-document-management-system">how we built it</Link>, or{" "}
          <a href="https://qllmdocs.com/Account/Register" target="_blank" rel="noopener noreferrer">open a free QllmDocs account</a>. If you want to see
          how natural-language search works in general, our guide to{" "}
          <Link to="/blog/what-is-natural-language-search-in-document-management">natural language search in document management</Link>{" "}
          explains it without the sales pitch.
        </>,
      ],
    },
  ],
  faqs: [
    {
      q: "Is SharePoint a document management system?",
      a: "Yes. SharePoint has strong document management features: libraries, versioning, metadata columns, permissions and retention. The catch for small firms is that most of it has to be designed and configured before it helps.",
    },
    {
      q: "Do I need Copilot to search SharePoint in plain language?",
      a: "SharePoint's built-in search is keyword-based. Natural-language answers across your files come with Microsoft 365 Copilot, which Microsoft licenses per user on top of a Microsoft 365 plan.",
    },
    {
      q: "How much does QllmDocs cost compared with SharePoint?",
      a: "QllmDocs Basic is $6.99 a month for one user, Standard is $24.99 for up to five users and Premium is $59.99 with unlimited users, each with a monthly AskAI allowance. SharePoint Plan 1 is $5 per user per month, and plain-language answers through Microsoft 365 Copilot add $21 per user. For five people that is about $25 a month against $130.",
    },
    {
      q: "Can QllmDocs replace SharePoint completely?",
      a: "For storing, organising and finding final documents, often yes. If your team co-authors Word and Excel files all day, keep those working files in Microsoft 365 and use QllmDocs as the filing system for finished records.",
    },
    {
      q: "How does QllmDocs protect client documents?",
      a: "QllmDocs uses AES-256 encryption at rest, HTTPS/TLS in transit, two-factor authentication and role-based access, and AskAI results respect each user's permissions.",
    },
  ],
  related: [
    ["/ai-document-management-software", "QllmDocs AI document management"],
    ["/projects/ai-document-management-system", "QllmDocs case study"],
    ["/blog/how-to-organize-unorganized-documents-in-cloud-storage", "Organising documents in cloud storage"],
    ["/blog/how-to-export-metadata-from-pdf-to-excel-automatically", "Exporting PDF metadata to Excel"],
    ["/blog/is-aes-256-encryption-safe-enough-for-storing-sensitive-financial-documents", "Is AES-256 safe for financial documents?"],
  ],
  sources: [
    ["https://www.microsoft.com/en-us/microsoft-365/sharepoint/compare-sharepoint-plans", "Microsoft: compare SharePoint plans"],
    ["https://www.microsoft.com/en-za/microsoft-365-copilot/pricing", "Microsoft: Microsoft 365 Copilot pricing"],
    ["https://techcommunity.microsoft.com/t5/microsoft-365-copilot-blog/introducing-microsoft-365-copilot-business-empowering-small-and/ba-p/4469700", "Microsoft Tech Community: introducing Copilot Business"],
  ],
};

export const guidePages = [
  dotnetUpgrade, webformsCost, pricing, safePakistan, europe, comparison,
  clinicCost, manufacturingInventory, attendancePayroll, schoolCost, dmsVsSharepoint,
  ...gapPages,
];
