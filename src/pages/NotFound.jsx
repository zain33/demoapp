import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "./NotFound.css";

/**
 * Catch-all route. It is noindex and has no canonical, so a mistyped or
 * retired URL can never be indexed as a copy of another page.
 */
const popular = [
  ["/custom-software-development-services", "Custom software development"],
  ["/dotnet-upgrade-services", ".NET 8 to .NET 10 upgrade"],
  ["/web-application-development-services", "Web application development"],
  ["/mobile-app-development", "Mobile app development"],
  ["/pricing", "Pricing and rates"],
  ["/blog", "Guides and articles"],
];

export default function NotFound() {
  return (
    <main className="nf-page">
      <SEO
        title="Page not found | QllmSoft"
        description="This address does not match a page on qllmsoft.com. Try one of the popular pages below or contact the team."
        robots="noindex, follow"
      />
      <div className="nf-inner">
        <p className="nf-code">404</p>
        <h1>This page took a different road</h1>
        <p>
          The link may be old, or a letter may have slipped. Nothing is broken on your side.
          Here are the pages people usually come looking for:
        </p>
        <ul>
          {popular.map(([to, label]) => (
            <li key={to}>
              <Link to={to}>{label}</Link>
            </li>
          ))}
        </ul>
        <Link to="/" className="nf-home">Back to the homepage</Link>
      </div>
    </main>
  );
}
