# Release log

Newest first. npm run deploy adds an entry for every upload. Write your own notes under "Next release" before you deploy.

## Next release (not uploaded yet)

<!-- Notes for the next upload go here. npm run deploy dates them automatically. -->

## 31 Dec 2026, 12:00

- Unknown addresses and missing files now return a real 404 with the Page not found page. Before, they returned 200. To undo: revert the public/web.config change.
- Published by Zain with npm run deploy: 22 file(s), 1.6 MB.
- Text updated on 1 existing page(s): /

## 30 Dec 2026, 11:58

- /inventory-management-software-uae: new layout and copy (own product described as in development, custom quotes), sample presets. Still noindex and not in the sitemap.
- To launch that page: remove the `robots` prop in src/pages/InventorySoftwareUae.jsx, remove its path from `noindex` in src/data/redirects.json, then link to it from the site.
- Fixed a redirect loop on two retired addresses: /pricing-and-engagement-models now goes to /pricing, /responsive-web-design-services to /website-development-services.
- Published by Zain with npm run deploy: 109 file(s), 6.9 MB.
- Text updated on 1 existing page(s): /inventory-management-software-uae

## 30 Dec 2026, 11:10

- New landing page /inventory-management-software-uae with a clickable stock sample and its own form. It is noindex and not in the sitemap. To launch it, follow the comment at the top of src/pages/InventorySoftwareUae.jsx.
- New GA4 events: `demo_interaction` and `stock_sheet_request`.
- Homepage (protected page, change approved by the owner on 30 Dec 2026): new meta description and a UAE mention in one FAQ answer.
- /asp-net-core-development-services: three Freelancer reviews added, and two broken links now go to /pricing.
- Chatbot: removed HIPAA, 99% satisfaction and 5-minute reply claims.
- /pricing-and-engagement-models and /responsive-web-design-services were only "page not found" copies, so they have no redirect.
- Published by Zain with npm run deploy: 115 file(s), 7.3 MB.
- New page(s): /inventory-management-software-uae
- Text updated on 100 existing page(s): /about, /ai-document-management-software, /ai-document-management-vs-sharepoint, /ai-powered-software-solutions, /api-development-services, /asp-net-core-development-services, /author/ali-ilyas, /author/mahnoor-fatima and 92 more
- Approved SEO change: REMOVED with no redirect: /pricing-and-engagement-models
- Approved SEO change: REMOVED with no redirect: /responsive-web-design-services
- Approved SEO change: description changed on / [protected]
- Removed /pricing-and-engagement-models
- Removed /responsive-web-design-services

## 29 Dec 2026, 18:06

- Published by Zain with npm run deploy: 113 file(s), 7.3 MB.

## 26 Dec 2026, 11:52

- Blog post hero: author names no longer break across two lines. Layout only, no text changed.
- /blog/qllmsoft-at-cpcx-2026-connected-pakistan-conference: added links to the LinkedIn post and to the LinkedIn profiles of Zain Ul Abedin and Hisham Sarwar.
- Cost calculator and requirements checklist forms now send a `generate_lead` event to GA4.
- /mobile-app-development: fixed the "cost guide" button. It linked to a "page not found" address instead of /blog/mobile-app-development-cost-in-pakistan.
- Source maps (`.map` files) are no longer built; they exposed the site's source code. npm run deploy removes the old ones from the server.
- Published by Zain with npm run deploy: 180 file(s), 8.7 MB.
- Removed 495 source map file(s) from the server.

## 22 Dec 2026

- New posts: /blog/how-to-market-a-construction-company-online and /blog/qllmsoft-at-cpcx-2026-connected-pakistan-conference.

## 10 Nov to 21 Dec 2026

- Near-daily changes: page merges with 301s, new service and competitor-gap pages, blog rewrites, structured data clean-up, removal of review stars, and /write-for-us set to noindex. The git history has the details.
