import React, { useRef, useState } from "react";
import { trackEvent } from "../lib/analytics";
import "./StockDemo.css";

/**
 * Clickable inventory sample for the UAE funnel (step 2: "before and after").
 * All data is made up and lives in the browser; nothing is sent anywhere.
 */
const LOCATIONS = { dubai: "Dubai warehouse", sharjah: "Sharjah store" };
const INITIAL_FORM = { item: "CBL-CAT6", action: "sell", qty: "5", at: "dubai" };

const START = [
  { id: "LED-6060", name: "LED panel 60×60", pack: 10, reorder: 60, dubai: 140, sharjah: 30 },
  { id: "CBL-CAT6", name: "Cat6 cable, 305 m box", pack: 2, reorder: 25, dubai: 22, sharjah: 8 },
  { id: "SWT-2G", name: "2-gang switch, white", pack: 20, reorder: 100, dubai: 260, sharjah: 45 },
];

const START_LOG = [
  { n: 2, text: "Received 40 × LED panel 60×60 into Dubai warehouse", ref: "GRN-0117" },
  { n: 1, text: "Sold 6 × Cat6 cable, 305 m box from Sharjah store", ref: "INV-2041" },
];

const SHEET = [
  ["LED Panel 60x60", "14 ctn", "dxb", "ok"],
  ["led panel 60*60cm", "30", "SHJ", "same as above??"],
  ["CAT 6 cable", "30 box", "", "Ahmed to recount"],
  ["Switch 2G wht", "#REF!", "dubai", ""],
  ["Switch 2 gang (white)", "45", "sharjah", "old price"],
];

const total = (item) => item.dubai + item.sharjah;

export default function StockDemo() {
  const [view, setView] = useState("software");
  const [items, setItems] = useState(START);
  const [log, setLog] = useState(START_LOG);
  const [form, setForm] = useState(INITIAL_FORM);
  const [message, setMessage] = useState("");
  const tracked = useRef(false);

  const track = (action) => {
    if (tracked.current) return;
    tracked.current = true;
    trackEvent("demo_interaction", { demo: "uae_inventory", action });
  };

  const set = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }));

  const post = (event) => {
    event.preventDefault();
    const qty = Number(form.qty);
    const item = items.find((i) => i.id === form.item);
    const other = form.at === "dubai" ? "sharjah" : "dubai";
    if (!item) {
      setMessage("Choose an item before posting the movement.");
      return;
    }
    if (!Number.isInteger(qty) || qty < 1 || qty > 9999) {
      setMessage("Enter a whole number between 1 and 9999.");
      return;
    }
    if (form.action === "receive" && !Number.isSafeInteger(item[form.at] + qty)) {
      setMessage("That quantity is too large for this sample. Nothing was posted.");
      return;
    }
    if (form.action !== "receive" && qty > item[form.at]) {
      setMessage(`Not posted. ${LOCATIONS[form.at]} only has ${item[form.at]}.`);
      return;
    }

    const next = { ...item };
    let text;
    let prefix;
    if (form.action === "receive") {
      next[form.at] += qty;
      text = `Received ${qty} × ${item.name} into ${LOCATIONS[form.at]}`;
      prefix = "GRN";
    } else if (form.action === "sell") {
      next[form.at] -= qty;
      text = `Sold ${qty} × ${item.name} from ${LOCATIONS[form.at]}`;
      prefix = "INV";
    } else {
      next[form.at] -= qty;
      next[other] += qty;
      text = `Moved ${qty} × ${item.name} from ${LOCATIONS[form.at]} to ${LOCATIONS[other]}`;
      prefix = "TRF";
    }

    const n = log[0].n + 1;
    setItems((all) => all.map((i) => (i.id === item.id ? next : i)));
    setLog((all) => [{ n, text, ref: `${prefix}-${String(3000 + n)}` }, ...all].slice(0, 5));
    setMessage(
      total(next) <= next.reorder
        ? `Posted. ${item.name} is at ${total(next)}, at or below its reorder level of ${next.reorder}.`
        : `Posted. ${item.name} now totals ${total(next)}.`
    );
    track(form.action);
  };

  const reset = () => {
    setItems(START);
    setLog(START_LOG);
    setForm(INITIAL_FORM);
    setMessage("Sample reset.");
  };

  const usePreset = (preset) => () => {
    setForm(preset);
    setMessage("");
  };

  const show = (name) => () => {
    setView(name);
    track(`view_${name}`);
  };

  const low = items.filter((i) => total(i) <= i.reorder);

  return (
    <div className="sd">
      <div className="sd__bar">
        <div className="sd__switch" role="group" aria-label="Compare a spreadsheet with an illustrative inventory workflow">
          <button type="button" aria-pressed={view === "sheet"} onClick={show("sheet")}>
            Before: the sheet
          </button>
          <button type="button" aria-pressed={view === "software"} onClick={show("software")}>
            After: workflow sample
          </button>
        </div>
        <span className="sd__note">Interactive sample, made-up data</span>
      </div>

      <div className="sd__sheet" hidden={view !== "sheet"}>
        <div className="sd__scroll" tabIndex={0} role="region" aria-label="Sample stock spreadsheet">
          <table>
            <caption>stock FINAL v7 (2).xlsx</caption>
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Qty</th>
                <th scope="col">Where</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {SHEET.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i} className={/#REF|\?\?/.test(cell) ? "is-bad" : undefined}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Three products, typed five ways. Nobody can say how many switches are left, or who changed the number.
        </p>
      </div>

      <div className="sd__app" hidden={view !== "software"}>
        <div className="sd__main">
          <p className={`sd__alert${low.length ? "" : " sd__alert--ok"}`} role="status" aria-live="polite">
            {low.length
              ? `Reorder now: ${low.map((i) => `${i.name} (${total(i)} left)`).join(", ")}`
              : "All items are above their reorder level."}
          </p>
          <div className="sd__scroll" tabIndex={0} role="region" aria-label="Sample stock by location">
            <table>
              <caption>Sample stock by location</caption>
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Dubai</th>
                  <th scope="col">Sharjah</th>
                  <th scope="col">Total</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.id}>
                    <th scope="row">
                      {i.name}
                      <small>{i.id}, pack size {i.pack}</small>
                    </th>
                    <td>{i.dubai}</td>
                    <td>{i.sharjah}</td>
                    <td><strong>{total(i)}</strong></td>
                    <td>
                      <span className={`sd__tag${total(i) <= i.reorder ? " sd__tag--low" : ""}`}>
                        {total(i) <= i.reorder ? "Low" : "OK"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>Movement history</h3>
          <ol className="sd__log">
            {log.map((l) => (
              <li key={l.n}>
                <span>{l.text}</span>
                <code>{l.ref}</code>
              </li>
            ))}
          </ol>
        </div>

        <form className="sd__form" onSubmit={post} noValidate>
          <h3>Post a movement</h3>
          <fieldset className="sd__presets">
            <legend>Try a preset</legend>
            <button type="button" onClick={usePreset({ item: "CBL-CAT6", action: "sell", qty: "5", at: "dubai" })}>Sell 5 cable units</button>
            <button type="button" onClick={usePreset({ item: "SWT-2G", action: "transfer", qty: "20", at: "dubai" })}>Transfer 20 switches</button>
            <button type="button" onClick={usePreset({ item: "LED-6060", action: "receive", qty: "40", at: "dubai" })}>Receive 40 panels</button>
          </fieldset>
          <label>
            Movement type
            <select value={form.action} onChange={set("action")}>
              <option value="sell">Sale</option>
              <option value="receive">Goods received</option>
              <option value="transfer">Transfer to the other location</option>
            </select>
          </label>
          <label>
            Item
            <select value={form.item} onChange={set("item")}>
              {items.map((i) => (
                <option key={i.id} value={i.id}>{i.name}</option>
              ))}
            </select>
          </label>
          <div className="sd__pair">
            <label>
              {form.action === "receive" ? "Into" : "From"}
              <select value={form.at} onChange={set("at")}>
                {Object.entries(LOCATIONS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              Quantity
              <input type="number" inputMode="numeric" min="1" max="9999" value={form.qty} onChange={set("qty")} />
            </label>
          </div>
          <button type="submit">Post movement</button>
          <p className="sd__message" role="status">{message}</p>
          <button type="button" className="sd__reset" onClick={reset}>Reset the sample</button>
        </form>
      </div>
    </div>
  );
}
