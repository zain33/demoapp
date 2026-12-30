import React, { act } from "react";
import { createRoot } from "react-dom/client";
import StockDemo from "./StockDemo";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("StockDemo local sample", () => {
  let host;
  let root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
    act(() => root.render(<StockDemo />));
  });

  afterEach(() => {
    act(() => root.unmount());
    host.remove();
  });

  const postMovement = () => {
    act(() => host.querySelector(".sd__form button[type='submit']").click());
  };

  test("posts a transfer to both locations and adds it to movement history", () => {
    const preset = Array.from(host.querySelectorAll(".sd__presets button"))
      .find((button) => button.textContent.includes("Transfer 20 switches"));
    act(() => preset.click());
    postMovement();

    const switchRow = Array.from(host.querySelectorAll(".sd__app tbody tr"))
      .find((row) => row.textContent.includes("SWT-2G"));
    expect(switchRow.cells[1].textContent).toBe("240");
    expect(switchRow.cells[2].textContent).toBe("65");
    expect(host.querySelector(".sd__log").textContent).toContain("Moved 20");
  });

  test("rejects insufficient stock without changing the sample", () => {
    const quantity = host.querySelector(".sd__form input[type='number']");
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(quantity, "999");
      quantity.dispatchEvent(new Event("input", { bubbles: true }));
    });
    postMovement();

    expect(host.querySelector(".sd__message").textContent).toContain("Not posted");
    const cableRow = Array.from(host.querySelectorAll(".sd__app tbody tr"))
      .find((row) => row.textContent.includes("CBL-CAT6"));
    expect(cableRow.cells[1].textContent).toBe("22");
    expect(cableRow.cells[2].textContent).toBe("8");
  });

  test("rejects fractional quantities and reset restores sample balances", () => {
    const quantity = host.querySelector(".sd__form input[type='number']");
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(quantity, "1.5");
      quantity.dispatchEvent(new Event("input", { bubbles: true }));
    });
    postMovement();
    expect(host.querySelector(".sd__message").textContent).toContain("whole number");

    const reset = host.querySelector(".sd__reset");
    act(() => reset.click());
    const cableRow = Array.from(host.querySelectorAll(".sd__app tbody tr"))
      .find((row) => row.textContent.includes("CBL-CAT6"));
    expect(cableRow.cells[1].textContent).toBe("22");
    expect(cableRow.cells[2].textContent).toBe("8");
    expect(host.querySelector(".sd__message").textContent).toBe("Sample reset.");
  });
});
