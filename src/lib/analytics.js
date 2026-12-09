/**
 * Lead tracking helper.
 *
 * public/index.html defines window.gtag immediately and only delays the
 * network load of gtag.js, so events sent here are queued in dataLayer and
 * delivered to GA4 once the library arrives. Event names follow the lead
 * capture plan: generate_lead, whatsapp_click, email_click, phone_click,
 * form_cta_click, cta_open, portfolio_download, booking_click, trial_click.
 */
export function trackEvent(name, params = {}) {
  if (typeof window === "undefined") return;
  if (/ReactSnap/.test(window.navigator.userAgent)) return; // never fire while prerendering

  const payload = { page_path: window.location.pathname, ...params };

  if (typeof window.gtag === "function") {
    window.gtag("event", name, payload);
  } else {
    window.dataLayer = window.dataLayer || [];
    (function gtagShim() { window.dataLayer.push(arguments); })("event", name, payload);
  }
}

/**
 * One document-level listener that reports clicks on contact links anywhere
 * on the site (header, footer, article bodies), so no component has to
 * remember to add its own tracking.
 */
export function installLinkTracking() {
  if (typeof document === "undefined" || window.__qsLinkTracking) return;
  window.__qsLinkTracking = true;

  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest && event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const cta_location = link.dataset.ctaLocation || sectionName(link);

      if (href.startsWith("mailto:")) trackEvent("email_click", { cta_location });
      else if (href.startsWith("tel:")) trackEvent("phone_click", { cta_location });
      else if (/wa\.me\//.test(href) && !link.dataset.tracked) trackEvent("whatsapp_click", { cta_location });
      else if (/calendly\.com\//.test(href)) trackEvent("booking_click", { cta_location });
      else if (/qllmdocs\.com\/Account\/Register/i.test(href)) trackEvent("trial_click", { cta_location });
      else if (/\/pdfs\/|\.pdf($|\?)/.test(href)) trackEvent("portfolio_download", { cta_location });
    },
    true
  );
}

function sectionName(el) {
  const host = el.closest("header, footer, section, aside, nav");
  if (!host) return "body";
  if (host.tagName === "HEADER") return "header";
  if (host.tagName === "FOOTER") return "footer";
  return host.getAttribute("aria-label") || host.id || host.className.split(" ")[0] || host.tagName.toLowerCase();
}
