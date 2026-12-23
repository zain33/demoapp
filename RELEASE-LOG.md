# Release log

Newest first. npm run deploy adds an entry for every upload. Write your own notes under "Next release" before you deploy.

## Next release (not uploaded yet)

- Blog post hero: author names no longer break across two lines. Layout only, no text changed.
- /blog/qllmsoft-at-cpcx-2026-connected-pakistan-conference: added links to the LinkedIn post and to the LinkedIn profiles of Zain Ul Abedin and Hisham Sarwar.
- Cost calculator and requirements checklist forms now send a `generate_lead` event to GA4.
- /mobile-app-development: fixed the "cost guide" button. It linked to a "page not found" address instead of /blog/mobile-app-development-cost-in-pakistan.
- Source maps (`.map` files) are no longer built; they exposed the site's source code. npm run deploy removes the old ones from the server.

## 22 Dec 2026

- New posts: /blog/how-to-market-a-construction-company-online and /blog/qllmsoft-at-cpcx-2026-connected-pakistan-conference.

## 10 Nov to 21 Dec 2026

- Near-daily changes: page merges with 301s, new service and competitor-gap pages, blog rewrites, structured data clean-up, removal of review stars, and /write-for-us set to noindex. The git history has the details.
