import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import InventorySoftwareUae from "./InventorySoftwareUae";

jest.mock("react-router-dom", () => {
  const MockReact = require("react");
  return {
    Link: ({ to, children, ...props }) => MockReact.createElement("a", { href: to, ...props }, children),
  };
});

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("InventorySoftwareUae landing page", () => {
  let host;
  let root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
    act(() => root.render(
      <HelmetProvider>
        <InventorySoftwareUae />
      </HelmetProvider>
    ));
  });

  afterEach(() => {
    act(() => root.unmount());
    host.remove();
  });

  test("keeps the sample clearly labeled and the primary quote path available", () => {
    expect(host.querySelector("h1").textContent).toBe("Inventory management software in Dubai and the UAE");
    expect(host.querySelector(".iu-sample-label").textContent).toContain("Interactive example");
    expect(host.querySelector(".iu-sample-disclaimer").textContent).toContain("product is in development");
    expect(Array.from(host.querySelectorAll("a[href='/contact#quote']"))
      .some((link) => link.textContent.includes("Request a custom quote"))).toBe(true);
  });

  test("keeps the existing form's required fields and optional scope fields, with no false upload control", () => {
    const form = host.querySelector(".qs-quote__form");
    expect(form.checkValidity()).toBe(false);
    expect(form.querySelector("input[name='name']").required).toBe(true);
    expect(form.querySelector("input[name='email']").required).toBe(true);
    expect(form.querySelector("textarea[name='message']").required).toBe(true);
    expect(form.querySelector("select[name='locations']").required).toBe(false);
    expect(form.querySelector("select[name='currentTool']").required).toBe(false);
    expect(form.querySelector("input[type='file']")).toBeNull();
  });

  test("primary quote CTA scrolls to the existing form", () => {
    const scroll = jest.fn();
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = scroll;
    const cta = Array.from(host.querySelectorAll("a[href='/contact#quote']"))
      .find((link) => link.textContent.includes("Request a custom quote"));
    act(() => cta.click());
    expect(scroll).toHaveBeenCalled();
    if (original) Element.prototype.scrollIntoView = original;
    else delete Element.prototype.scrollIntoView;
  });
});
