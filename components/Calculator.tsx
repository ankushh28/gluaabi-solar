"use client";

import { useMemo, useState } from "react";
import { CALC, type CalcMode, inr, lakh } from "@/lib/site";

export type Estimate = { mode: CalcMode; bill: number; kw: number };
export const ESTIMATE_EVENT = "gs:estimate";

function estimate(mode: CalcMode, bill: number) {
  const c = CALC[mode];
  const units = bill / c.billPerUnit;
  const kw = c.size(units / CALC.unitsPerKwMonth);
  const cost = kw * c.costPerKw(kw);
  const sub = c.subsidy(kw);
  const net = cost - sub;
  const monthly = Math.min(kw * CALC.unitsPerKwMonth * c.tariff, bill * 0.9);
  const payback = net / (monthly * 12);
  let life = 0;
  for (let y = 0; y < 25; y++) life += monthly * 12 * Math.pow(0.995, y);
  const panels = Math.ceil((kw * 1000) / CALC.panelWatt);
  return { kw, cost, sub, net, monthly, payback, life, panels };
}

export default function Calculator() {
  const [mode, setMode] = useState<CalcMode>("home");
  const [bill, setBill] = useState<number>(CALC.home.start);
  const [text, setText] = useState<string>(CALC.home.start.toLocaleString("en-IN"));
  const c = CALC[mode];

  const valid = bill >= 200;
  const r = useMemo(() => estimate(mode, valid ? bill : c.start), [mode, bill, valid, c.start]);
  const pct = ((Math.min(Math.max(bill, c.min), c.max) - c.min) / (c.max - c.min)) * 100;
  const shown = Math.min(r.panels, 40);

  const set = (v: number, keepText = false) => {
    const n = Math.max(0, Math.round(v) || 0);
    setBill(n);
    if (!keepText) setText(n ? n.toLocaleString("en-IN") : "");
  };

  const switchMode = (m: CalcMode) => {
    setMode(m);
    set(CALC[m].start);
  };

  const sendToForm = () => {
    const detail: Estimate = { mode, bill: valid ? bill : c.start, kw: r.kw };
    window.dispatchEvent(new CustomEvent(ESTIMATE_EVENT, { detail }));
  };

  return (
    <div className="calc" id="calc">
      <div className="calc-top">
        <div className="calc-title">
          <h2>Solar calculator</h2>
          <div className="seg" role="group" aria-label="Property type">
            <button type="button" aria-pressed={mode === "home"} onClick={() => switchMode("home")}>Home</button>
            <button type="button" aria-pressed={mode === "business"} onClick={() => switchMode("business")}>Business</button>
          </div>
        </div>
        <label className="bill-label" htmlFor="bill">
          Monthly electricity bill <span className="hi" lang="hi">मासिक बिल</span>
        </label>
        <div className="bill-input">
          <span>₹</span>
          <input
            id="bill"
            inputMode="numeric"
            autoComplete="off"
            value={text}
            aria-describedby="bill-hint"
            onChange={e => {
              setText(e.target.value);
              set(Number(e.target.value.replace(/[^\d]/g, "")), true);
            }}
            onBlur={() => set(bill >= 200 ? bill : c.start)}
          />
          <small id="bill-hint">per month</small>
        </div>
        <input
          type="range"
          aria-label="Monthly bill slider"
          min={c.min}
          max={c.max}
          step={c.step}
          value={Math.min(Math.max(bill, c.min), c.max)}
          style={{ ["--p" as string]: pct + "%" }}
          onChange={e => set(Number(e.target.value))}
        />
        <div className="chips">
          {c.chips.map(v => (
            <button key={v} type="button" className="chip" onClick={() => set(v)}>{inr(v)}</button>
          ))}
        </div>
      </div>

      <div className="calc-result" aria-live="polite">
        <div className="size-row">
          <div>
            <div className="big">{r.kw} <small>kW</small></div>
            <p>{r.panels} panels · about {(r.kw * 100).toLocaleString("en-IN")} sq ft of roof</p>
          </div>
        </div>
        <div className="panel-grid" aria-hidden="true" key={`${mode}-${r.panels}`}>
          {Array.from({ length: shown }, (_, i) => (
            <i key={i} style={{ animationDelay: `${i * 12}ms` }} />
          ))}
        </div>
        <p className="small muted" style={{ margin: "-8px 0 12px" }}>
          {r.panels > 40 ? `+ ${r.panels - 40} more panels` : ""}
        </p>
        <div className="money">
          <div><span>System price</span><b>~{lakh(r.cost)}</b></div>
          <div className="pos">
            <span>{mode === "home" ? "Govt. subsidy" : "Subsidy"}</span>
            <b>{r.sub ? "− " + inr(r.sub) : "Not applicable"}</b>
          </div>
          <div className="hl"><span>You pay</span><b>~{lakh(r.net)}</b></div>
          <div className="hl pos"><span>You save</span><b>{inr(r.monthly)}/month</b></div>
          <div><span>Money back in</span><b>{r.payback < 1 ? "under 1 year" : `~${r.payback.toFixed(1)} years`}</b></div>
          <div className="pos"><span>Saving in 25 years</span><b>{lakh(r.life)}</b></div>
        </div>
        <a href="#quote" className="btn btn-dark btn-block" onClick={sendToForm}>
          Get exact price for my roof →
        </a>
        <p className="calc-note">Estimate only. Final price after a free site visit.</p>
      </div>
    </div>
  );
}
