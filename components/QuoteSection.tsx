"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AREAS, SITE, inr, telLink, waLink } from "@/lib/site";
import { ESTIMATE_EVENT, type Estimate } from "./Calculator";
import { Check, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

type Variant = "home" | "business";

const COPY = {
  home: {
    eyebrow: "Free site visit",
    title: "Get the exact price for your roof",
    sub: "Fill in 3 details. We'll call you back once to fix a visit time that suits you.",
    promise: "We never share your number. No spam calls, no \"limited offer\" pressure.",
    types: ["Home", "Society", "Shop / Office", "School / Hospital", "Factory"],
    submit: "Book free site visit",
    foot: "By sending, you agree we may call or WhatsApp you about your quote.",
    wa: SITE.defaultWa,
    areaPh: "e.g. Mansarovar",
    msgLabel: "Anything else?",
    msgPh: "Roof type, best time to call, questions…",
  },
  business: {
    eyebrow: "Free energy audit",
    title: "Send us your last bill. We'll show you the numbers.",
    sub: "An engineer visits, checks the roof and load, and gives you a written proposal with payback.",
    promise: "Your bill details stay with us. We never share them.",
    types: ["Shop / Office", "School / Hospital", "Hotel / Banquet", "Factory"],
    submit: "Get free energy audit",
    foot: "We'll call you once to fix a visit.",
    wa: "Hi, I want a solar quote for my business in Jaipur.",
    areaPh: "e.g. Sitapura",
    msgLabel: "Business name / notes",
    msgPh: "",
  },
};

const cleanPhone = (v: string) => v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
const RULES: Record<string, (v: string) => true | string> = {
  name: v => v.trim().length >= 2 || "Please write your name",
  phone: v => /^[6-9]\d{9}$/.test(cleanPhone(v)) || "Enter a 10-digit mobile number",
  area: v => v.trim().length >= 2 || "Which area of Jaipur?",
};

export default function QuoteSection({ variant = "home" }: { variant?: Variant }) {
  const t = COPY[variant];
  const id = variant === "home" ? "f" : "b";
  const formRef = useRef<HTMLFormElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [type, setType] = useState(t.types[0]);
  const [bill, setBill] = useState("");
  const [est, setEst] = useState<Estimate | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ name: string; wa: string } | null>(null);

  useEffect(() => {
    if (variant !== "home") return;
    const on = (e: Event) => {
      const d = (e as CustomEvent<Estimate>).detail;
      setEst(d);
      setBill(String(d.bill));
      setType(d.mode === "home" ? "Home" : "Shop / Office");
    };
    window.addEventListener(ESTIMATE_EVENT, on);
    return () => window.removeEventListener(ESTIMATE_EVENT, on);
  }, [variant]);

  const validate = (name: string, value: string) => {
    const res = RULES[name]?.(value) ?? true;
    setErrors(prev => {
      const next = { ...prev };
      if (res === true) delete next[name];
      else next[name] = res;
      return next;
    });
    return res === true;
  };

  const onBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (e.target.value) validate(e.target.name, e.target.value);
  };
  const onInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (errors[e.target.name]) validate(e.target.name, e.target.value);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("website")) return; // bot trap

    const bad = Object.keys(RULES).filter(n => !validate(n, String(fd.get(n) ?? "")));
    if (bad.length) {
      (form.elements.namedItem(bad[0]) as HTMLInputElement | null)?.focus();
      return;
    }

    const data: Record<string, string> = {};
    fd.forEach((v, k) => { if (k !== "website") data[k] = String(v); });
    data.phone = cleanPhone(data.phone);
    data.page = location.pathname;
    data.source = new URLSearchParams(location.search).get("utm_source") || document.referrer || "direct";
    data.time = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    setSending(true);
    if (SITE.sheetUrl) {
      try {
        await fetch(SITE.sheetUrl, { method: "POST", mode: "no-cors", body: new URLSearchParams(data) });
      } catch { /* WhatsApp button is the fallback */ }
    }

    const lines = [
      "Hi, I'd like a solar quote.",
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Area: ${data.area}`,
      data.type && `Property: ${data.type}`,
      data.bill && `Monthly bill: ₹${data.bill}`,
      data.estimate && `Estimate: ${data.estimate}`,
      data.message && `Note: ${data.message}`,
    ].filter(Boolean).join("\n");

    setSending(false);
    setDone({ name: data.name.split(" ")[0], wa: waLink(lines) });
    setTimeout(() => boxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  }

  const err = (n: string) => (errors[n] ? "field invalid" : "field");

  return (
    // The fade-in class lives on this wrapper, not on the box below: React rewrites the
    // box's className when the form is sent, which would wipe the fade-in's "in" class
    // and leave the whole section invisible.
    <div className="reveal">
    <div className={done ? "quote sent" : "quote"} ref={boxRef}>
      <div className="quote-side">
        <span className="eyebrow" style={{ color: "var(--sun)" }}>{t.eyebrow}</span>
        <h2>{t.title}</h2>
        <p className="muted">{t.sub}</p>
        <ul className="contact-list">
          <li>
            <span className="ci"><PhoneIcon /></span>
            <div><a href={telLink}>{SITE.phoneLabel}</a><span>{SITE.hours}</span></div>
          </li>
          <li>
            <span className="ci"><WhatsAppIcon /></span>
            <div>
              <a href={waLink(t.wa)} target="_blank" rel="noopener">
                {variant === "home" ? "Chat on WhatsApp" : "WhatsApp your bill"}
              </a>
              <span>{variant === "home" ? "Send a photo of your bill" : "Photo or PDF is fine"}</span>
            </div>
          </li>
          {variant === "home" && (
            <li>
              <span className="ci"><PinIcon /></span>
              <div><b style={{ color: "#fff" }}>We come to you</b><span>Free site visits anywhere in Jaipur</span></div>
            </li>
          )}
        </ul>
        <div className="promise">{t.promise}</div>
      </div>

      <form className="form quote-form" ref={formRef} noValidate onSubmit={onSubmit} aria-label={t.title}>
        <div className="form-body">
          {est && (
            <div className="calc-chip show">
              Your estimate: {est.kw} kW system for a {inr(est.bill)} monthly bill. We&apos;ll confirm it on the site visit.
            </div>
          )}
          <div className="form-grid">
            <div className={err("name")}>
              <label htmlFor={`${id}-name`}>Your name</label>
              <input id={`${id}-name`} name="name" autoComplete="name" placeholder={variant === "home" ? "e.g. Rakesh Sharma" : undefined} onBlur={onBlur} onChange={onInput} />
              <span className="err">{errors.name}</span>
            </div>
            <div className={err("phone")}>
              <label htmlFor={`${id}-phone`}>Mobile number</label>
              <div className="phone-wrap">
                <span>+91</span>
                <input id={`${id}-phone`} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98XXXXXXXX" maxLength={14} onBlur={onBlur} onChange={onInput} />
              </div>
              <span className="err">{errors.phone}</span>
            </div>
            <div className={err("area")}>
              <label htmlFor={`${id}-area`}>Area in Jaipur</label>
              <input id={`${id}-area`} name="area" list={`${id}-areas`} placeholder={t.areaPh} onBlur={onBlur} onChange={onInput} />
              <datalist id={`${id}-areas`}>
                {AREAS.map(a => <option key={a} value={a} />)}
              </datalist>
              <span className="err">{errors.area}</span>
            </div>
            <div className="field">
              <label htmlFor={`${id}-bill`}>Monthly bill <span className="opt">(optional)</span></label>
              <input id={`${id}-bill`} name="bill" inputMode="numeric" placeholder="₹ approx." value={bill} onChange={e => setBill(e.target.value)} />
            </div>
            <div className="field full">
              <label id={`${id}-type-label`}>{variant === "home" ? "Property type" : "Type of business"}</label>
              <div className="radio-row" role="radiogroup" aria-labelledby={`${id}-type-label`}>
                {t.types.map(v => (
                  <label key={v}>
                    <input type="radio" name="type" value={v} checked={type === v} onChange={() => setType(v)} />
                    <span>{v}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="field full">
              <label htmlFor={`${id}-msg`}>{t.msgLabel} <span className="opt">(optional)</span></label>
              <textarea id={`${id}-msg`} name="message" placeholder={t.msgPh || undefined} />
            </div>
          </div>
          <input type="hidden" name="estimate" value={est ? `${est.kw} kW (${est.mode})` : ""} />
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="form-foot">
            <button className="btn btn-sun" type="submit" disabled={sending}>{sending ? "Sending…" : t.submit}</button>
            <p>{t.foot} <Link href="/privacy/">Privacy</Link></p>
          </div>
        </div>

        <div className="form-done" role="status">
          <div className="ok"><Check /></div>
          <h3>Thank you, {done?.name || "ji"}!</h3>
          <p className="muted">
            {SITE.sheetUrl
              ? "We've got your details. Expect a call within a few working hours."
              : "Tap the button below to send your details to us on WhatsApp. We reply within a few hours."}
          </p>
          <a className="btn btn-wa" href={done?.wa || waLink()} target="_blank" rel="noopener">
            {SITE.sheetUrl ? "Also send on WhatsApp" : "Send on WhatsApp"}
          </a>
        </div>
      </form>
    </div>
    </div>
  );
}
