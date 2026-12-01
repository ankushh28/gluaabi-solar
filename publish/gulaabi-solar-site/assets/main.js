/* =========================================================
   SITE SETTINGS: change these to your real details
   ========================================================= */
const CONFIG = {
  phone: "+919414767321",          // used for "Call" buttons
  phoneLabel: "94147 67321",       // how the number is shown
  whatsapp: "919414767321",        // country code + number, no "+"
  // Paste your Google Apps Script web-app URL here (see google-sheet-setup.md).
  // Leave empty and leads will be sent over WhatsApp instead.
  sheetUrl: "",
  schemeEnds: "2027-03-31",
};

/* Calculator assumptions (Jaipur, Dec 2026). Tweak if prices change. */
const CALC = {
  unitsPerKwMonth: 135, // 1 kW in Jaipur ≈ 4.5 units/day
  panelWatt: 550,
  home: {
    tariff: 7,          // ₹ saved per unit
    billPerUnit: 8,     // avg bill ÷ units (incl. fixed charges, duty)
    min: 500, max: 15000, step: 100, start: 3000,
    chips: [1500, 3000, 5000, 8000],
    costPerKw: kw => (kw <= 1 ? 65000 : kw <= 2 ? 62000 : kw <= 3 ? 60000 : kw <= 5 ? 57000 : 53000),
    subsidy: kw => (kw >= 3 ? 78000 : kw * 30000),
    size: raw => Math.min(10, Math.max(1, Math.round(raw))),
  },
  business: {
    tariff: 8.5,
    billPerUnit: 9,
    min: 10000, max: 300000, step: 5000, start: 50000,
    chips: [25000, 50000, 100000, 200000],
    costPerKw: kw => (kw <= 50 ? 45000 : kw <= 200 ? 40000 : 36000),
    subsidy: () => 0,
    size: raw => Math.min(1000, Math.max(5, Math.round(raw / 5) * 5)),
  },
};

/* ========================================================= */

document.documentElement.classList.add("js");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const lakh = n => {
  if (n >= 1e7) return "₹" + (n / 1e7).toFixed(2).replace(/\.?0+$/, "") + " crore";
  if (n >= 1e5) return "₹" + (n / 1e5).toFixed(2).replace(/\.?0+$/, "") + " lakh";
  return inr(n);
};

/* ---------- Contact links ---------- */
$$("[data-tel]").forEach(a => (a.href = "tel:" + CONFIG.phone));
$$("[data-wa]").forEach(a => {
  const msg = a.dataset.wa || "Hi, I want to know about rooftop solar for my place in Jaipur.";
  a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  a.target = "_blank";
  a.rel = "noopener";
});
$$("[data-phone-text]").forEach(el => (el.textContent = "+91 " + CONFIG.phoneLabel));
$$("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));

/* ---------- Subsidy countdown ---------- */
$$("[data-days-left]").forEach(el => {
  const days = Math.ceil((new Date(CONFIG.schemeEnds + "T23:59:59+05:30") - Date.now()) / 864e5);
  el.textContent = days > 0 ? `${days} days left` : "check latest status";
});

/* ---------- Mobile menu ---------- */
const menuBtn = $(".menu-btn");
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    const nav = $(".nav");
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

/* ---------- Reveal on scroll ---------- */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach(el => io.observe(el));
} else {
  $$(".reveal").forEach(el => el.classList.add("in"));
}

/* ---------- Calculator ---------- */
let lastEstimate = null;
const calcEl = $("#calc");
if (calcEl) {
  const range = $("#bill-range", calcEl);
  const input = $("#bill", calcEl);
  const chipsEl = $(".chips", calcEl);
  let mode = "home";

  const setChips = () => {
    chipsEl.innerHTML = CALC[mode].chips
      .map(v => `<button type="button" class="chip" data-v="${v}">${inr(v)}</button>`).join("");
  };

  const setRange = () => {
    const c = CALC[mode];
    range.min = c.min; range.max = c.max; range.step = c.step;
  };

  const paint = bill => {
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

    $("#r-kw").innerHTML = `${kw} <small>kW</small>`;
    $("#r-panels").textContent = `${panels} panels · about ${(kw * 100).toLocaleString("en-IN")} sq ft of roof`;
    $("#r-cost").textContent = "~" + lakh(cost);
    $("#r-sub").textContent = sub ? "− " + inr(sub) : "Not applicable";
    $("#r-sub-label").textContent = mode === "home" ? "Govt. subsidy" : "Subsidy";
    $("#r-net").textContent = "~" + lakh(net);
    $("#r-save").textContent = inr(monthly) + "/month";
    $("#r-payback").textContent = payback < 1 ? "under 1 year" : `~${payback.toFixed(1)} years`;
    $("#r-life").textContent = lakh(life);

    const grid = $("#r-grid");
    const show = Math.min(panels, 40);
    grid.innerHTML = Array.from({ length: show }, (_, i) => `<i style="animation-delay:${i * 12}ms"></i>`).join("");
    $("#r-more").textContent = panels > 40 ? `+ ${panels - 40} more panels` : "";

    const pct = ((Math.min(Math.max(bill, c.min), c.max) - c.min) / (c.max - c.min)) * 100;
    range.style.setProperty("--p", pct + "%");

    lastEstimate = { mode, bill, kw, panels, cost, sub, net, monthly };
  };

  const setBill = (v, from) => {
    v = Math.max(0, Math.round(Number(String(v).replace(/[^\d]/g, "")) || 0));
    if (from !== "input") input.value = v ? v.toLocaleString("en-IN") : "";
    if (from !== "range") range.value = v;
    if (v >= 200) paint(v);
  };

  range.addEventListener("input", () => setBill(range.value, "range"));
  input.addEventListener("input", () => setBill(input.value, "input"));
  input.addEventListener("blur", () => setBill(input.value || CALC[mode].start));
  chipsEl.addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (b) setBill(b.dataset.v);
  });
  $$(".seg button", calcEl).forEach(btn =>
    btn.addEventListener("click", () => {
      mode = btn.dataset.mode;
      $$(".seg button", calcEl).forEach(b => b.setAttribute("aria-pressed", b === btn));
      setRange(); setChips(); setBill(CALC[mode].start);
    })
  );

  setRange(); setChips(); setBill(CALC.home.start);

  $("#calc-cta").addEventListener("click", () => {
    if (!lastEstimate) return;
    const f = $("#quote-form");
    if (!f) return;
    const e = lastEstimate;
    $("#calc-chip").textContent =
      `Your estimate: ${e.kw} kW system for a ${inr(e.bill)} monthly bill. We'll confirm it on the site visit.`;
    $("#calc-chip").classList.add("show");
    f.elements.bill.value = e.bill;
    f.elements.estimate.value = `${e.kw} kW (${e.mode})`;
    const t = f.querySelector(`input[name="type"][value="${e.mode === "home" ? "Home" : "Shop / Office"}"]`);
    if (t) t.checked = true;
  });
}

/* ---------- Quote form ---------- */
$$(".quote-form").forEach(form => {
  const box = form.closest(".quote");
  const fieldOf = el => el.closest(".field");

  const cleanPhone = v => v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  const rules = {
    name: v => v.trim().length >= 2 || "Please write your name",
    phone: v => /^[6-9]\d{9}$/.test(cleanPhone(v)) || "Enter a 10-digit mobile number",
    area: v => v.trim().length >= 2 || "Which area of Jaipur?",
  };

  const check = el => {
    const r = rules[el.name];
    if (!r) return true;
    const res = r(el.value);
    const f = fieldOf(el);
    if (res === true) { f.classList.remove("invalid"); return true; }
    f.classList.add("invalid");
    f.querySelector(".err").textContent = res;
    return false;
  };

  Object.keys(rules).forEach(n => {
    const el = form.elements[n];
    if (!el) return;
    el.addEventListener("blur", () => el.value && check(el));
    el.addEventListener("input", () => fieldOf(el).classList.contains("invalid") && check(el));
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (form.elements.website && form.elements.website.value) return; // bot
    const bad = Object.keys(rules).map(n => form.elements[n]).filter(Boolean).filter(el => !check(el));
    if (bad.length) { bad[0].focus(); return; }

    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    delete data.website;
    data.phone = cleanPhone(data.phone);
    data.page = location.pathname;
    data.source = new URLSearchParams(location.search).get("utm_source") || document.referrer || "direct";
    data.time = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    const btn = form.querySelector("[type=submit]");
    btn.disabled = true;
    btn.textContent = "Sending…";

    if (CONFIG.sheetUrl) {
      try {
        await fetch(CONFIG.sheetUrl, { method: "POST", mode: "no-cors", body: new URLSearchParams(data) });
      } catch (_) { /* WhatsApp button below is the fallback */ }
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
    const wa = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines)}`;
    const waBtn = box.querySelector(".done-wa");
    if (waBtn) { waBtn.href = wa; waBtn.target = "_blank"; waBtn.rel = "noopener"; }
    const nameEl = box.querySelector(".done-name");
    if (nameEl) nameEl.textContent = data.name.split(" ")[0];

    box.classList.add("sent");
    if (!CONFIG.sheetUrl) {
      const t = box.querySelector(".done-text");
      if (t) t.textContent = "Tap the button below to send your details to us on WhatsApp. We reply within a few hours.";
      if (waBtn) waBtn.textContent = "Send on WhatsApp";
    }
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});
