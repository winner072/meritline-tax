/* =====================================================================
   MERITLINE TAX — SITE SETTINGS
   Type your details between the quotes, save, and re-upload the folder.
   They appear on every page automatically.
   ===================================================================== */
const SETTINGS = {
  email: "info@meritlinetaxservices.com",
  phone: "+44 7520659818",          // how your number should appear, e.g. "+44 7520659818"
  whatsapp: "447520659818",       // same number, digits only with country code, e.g. "447520659818"
  hours: "Mon–Sat, 7 AM–6 PM GMT",   // your business hours, shown on every page
  formEndpoint: "https://formspree.io/f/mrpeyvzn",   // your Formspree form URL, e.g. "https://formspree.io/f/mrpeyvzn"
  bookingUrl: "https://calendly.com/winnermwn/30min",     // your Calendly (or similar) link for the free 10-minute call
  analyticsId: "G-T31R5VJ5VD",   // your Google Analytics measurement ID (leave empty to switch analytics off)
  plausibleSrc: "https://plausible.io/js/pa-RPxzdOBj1_tMPM9G2dBQa.js",   // your Plausible script address (leave empty to switch Plausible off)
  uploadUrl: "https://www.dropbox.com/request/uraulibjanmdn135r8j7",      // your secure document upload / client portal link
  ptin: "",           // your PTIN once issued, e.g. "P01234567"
  ptinName: "",       // name of the person the PTIN belongs to, e.g. "Jane Doe"
  authorBio: "We help foreign owners of U.S. LLCs stay compliant with the IRS and the states.",   // short text under the author on every blog post
  authorServices: [["Form 5472 & Pro Forma 1120", "/form-5472.html"], ["State filings", "/state-filings.html"], ["Catch-up filings", "/late-filings.html"], ["Bookkeeping", "/bookkeeping.html"]],   // service tags under the author
  representation: "Your filings and any IRS representation are handled by an Enrolled Agent, verifiable in the IRS Directory of Federal Tax Return Preparers.",   // shown under the author on every blog post (leave empty to hide)
  payments: "",       // e.g. "Card, bank transfer, or Wise"
  team: [             // more team members. Put each photo in the images folder.
    // { name: "Jane Doe, CPA", role: "Reviewing CPA (Ohio)", photo: "images/jane.jpg" }
  ],
  linkedin: "https://www.linkedin.com/in/mmesoma-winner-516109437/",       // your LinkedIn page link, e.g. "https://www.linkedin.com/company/meritline-tax"
  reviewUrl: "",      // your Trustpilot (or other) review page link
  reviews: [          // real client reviews only, with permission. Only text and name are required; title, rating (1-5) and date ("YYYY-MM-DD") are optional. The country is never shown.
    { title: "Tax services", text: "I had an excellent experience with Mmesoma Winner and Meritline Tax Services. As a non-resident, I wasn't aware of my Wyoming LLC tax filing obligations and had missed the deadline. He and his team explained everything in detail, helped me prepare a late-filing statement to the IRS, and have continued to follow up with me. I highly recommend them for reliable U.S. tax services!", name: "Olivia Mae", rating: 5, date: "2026-12-04" },
    { title: "Excellent customer experience", text: "Meritline Tax Services provided a smooth and satisfactory experience. The team was efficient, attentive, and professional throughout. Mmesoma Winner demonstrated excellent communication, provided helpful guidance, and ensured everything was handled smoothly. I appreciate the quality of service and would gladly recommend Meritline Tax Services to others.", name: "Vishus", date: "2026-12-30" },
    { brief: true, text: "Trusted agent fast professional", name: "Customer", rating: 5, date: "2026-12-03" }   // brief: true = slim line under the bigger reviews
  ]
};
/* ===================================================================== */

const ROOT = document.documentElement.dataset.root || "";
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const store = {
  set(k, v) { try { sessionStorage.setItem(k, v); } catch (_) {} },
  take(k) { try { const v = sessionStorage.getItem(k); sessionStorage.removeItem(k); return v; } catch (_) { return null; } }
};
try { if (!sessionStorage.getItem("mt_land")) sessionStorage.setItem("mt_land", location.pathname); } catch (_) {}

/* ---------- Settings applied on every page ---------- */
(function () {
  if (SETTINGS.bookingUrl) document.querySelectorAll("[data-book]").forEach(a => { a.href = SETTINGS.bookingUrl; a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("data-service"); });
  if (SETTINGS.uploadUrl) document.querySelectorAll("[data-upload]").forEach(a => { a.href = SETTINGS.uploadUrl; a.hidden = false; });
  if (SETTINGS.ptin) document.querySelectorAll("[data-ptin]").forEach(el => { el.textContent = SETTINGS.ptinName ? "Returns prepared by " + SETTINGS.ptinName + ", PTIN " + SETTINGS.ptin : "Tax preparer PTIN " + SETTINGS.ptin; el.hidden = false; });
  document.querySelectorAll(".author-box > div").forEach(d => {
    if (d.querySelector(".ab-rep")) return;
    const bio = [...d.querySelectorAll("p")].filter(p => !p.classList.contains("ab-name") && !p.classList.contains("ab-role")).pop();
    if (bio && SETTINGS.authorBio) { bio.textContent = SETTINGS.authorBio; bio.style.fontWeight = "400"; bio.style.marginBottom = ".7em"; }
    let last = bio || d.lastElementChild;
    if (SETTINGS.authorServices && SETTINGS.authorServices.length) {
      const tags = document.createElement("div"); tags.className = "ab-tags"; tags.style.cssText = "display:flex;flex-wrap:wrap;gap:.45em;margin:0 0 .9em";
      SETTINGS.authorServices.forEach(([label, href]) => { const a = document.createElement("a"); a.href = href; a.textContent = label; a.style.cssText = "display:inline-block;padding:.35em .85em;border-radius:999px;background:var(--wash,#EAF1FD);color:var(--blue-ink,#0B4FBF);font-weight:600;font-size:.86em;line-height:1.3;text-decoration:none;border:1px solid rgba(15,91,216,.18)"; tags.appendChild(a); });
      last.after(tags); last = tags;
    }
    if (SETTINGS.representation) {
      const p = document.createElement("p"); p.className = "ab-rep"; p.style.cssText = "display:flex;gap:.55em;align-items:flex-start;margin:0;padding:.65em .85em;border-radius:10px;background:#EEF7F1;border-left:3px solid var(--wa,#0F7B3C);font-size:.9em;line-height:1.5;color:var(--ink,#0B1220)";
      p.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F7B3C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:.15em"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg><span></span>';
      p.querySelector("span").textContent = SETTINGS.representation; last.after(p);
    }
  });
  if (SETTINGS.payments) document.querySelectorAll("[data-payments]").forEach(el => { el.querySelector("b").textContent = SETTINGS.payments; el.hidden = false; });
  const rv = $("reviews");
  if (rv && SETTINGS.reviews && SETTINGS.reviews.length) {
    const R = SETTINGS.reviews, stars = n => [1, 2, 3, 4, 5].map(i => `<i class="st${i <= n ? " on" : ""}"></i>`).join("");
    const day = d => { const x = new Date(d + "T00:00:00"); return isNaN(x) ? "" : x.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); };
    const rated = R.filter(r => typeof r.rating === "number" && r.rating > 0), avg = rated.length ? rated.reduce((s, r) => s + r.rating, 0) / rated.length : 0;
    const ini = n => String(n || "?").trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0).toUpperCase()).join("");
    const long = r => R.length > 1 && r.text.length > 420;
    $("reviewList").innerHTML = R.filter(r => !r.brief).map(r => `<figure class="review">${typeof r.rating === "number" && r.rating > 0 ? `<p class="rv-stars"><span aria-hidden="true">${stars(r.rating)}</span><span class="sr-only">Rated ${r.rating} out of 5</span></p>` : ""}${r.title ? `<p class="rv-title">${esc(r.title)}</p>` : ""}<blockquote class="${long(r) ? "rv-long" : ""}">“${esc(r.text)}”</blockquote>${long(r) ? `<button type="button" class="rv-more">Read more</button>` : ""}<div class="rv-by"><span class="rv-av" aria-hidden="true">${esc(ini(r.name))}</span><figcaption><b>${esc(r.name || "")}</b>${r.date ? `<time datetime="${esc(r.date)}">${esc(day(r.date))}</time>` : ""}</figcaption></div></figure>`).join("");
    $("reviewList").querySelectorAll(".rv-more").forEach(b => b.addEventListener("click", () => { const q = b.previousElementSibling, open = q.classList.toggle("rv-open"); b.textContent = open ? "Show less" : "Read more"; }));
    $("reviewList").insertAdjacentHTML("afterend", R.filter(r => r.brief).map(r => `<figure class="rv-brief" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin:20px 0 0;padding:14px 26px;background:var(--paper);border:1px solid var(--line)">${r.rating > 0 ? `<p class="rv-stars"><span aria-hidden="true">${stars(r.rating)}</span><span class="sr-only">Rated ${r.rating} out of 5</span></p>` : ""}<blockquote style="margin:0;font-size:17px;font-weight:600">“${esc(r.text)}”</blockquote><figcaption style="font-size:15px;color:var(--ink-2)"><b style="color:var(--ink)">${esc(r.name || "")}</b>${r.date ? ` · <time datetime="${esc(r.date)}">${esc(day(r.date))}</time>` : ""}</figcaption></figure>`).join(""));
    if (R.length === 1) { rv.classList.add("rv-one"); const h = rv.querySelector(".sec-head h2"); if (h) h.textContent = "From a client"; }
    const sum = $("reviewSum"); if (sum && rated.length >= 3) { sum.textContent = `${avg.toFixed(1)} out of 5 from ${rated.length} client review${rated.length > 1 ? "s" : ""}`; sum.hidden = false; }
    const all = $("reviewAll"); if (all && SETTINGS.reviewUrl) { all.href = SETTINGS.reviewUrl; all.hidden = false; }
    rv.hidden = false;
  }
  const tg = $("teamGrid");
  if (tg && SETTINGS.team && SETTINGS.team.length) tg.insertAdjacentHTML("beforeend", SETTINGS.team.map(m => `<figure class="member">${m.photo ? `<img src="${esc(ROOT + m.photo)}" alt="${esc(m.name)}" width="72" height="72">` : `<span class="member-ph">${esc((m.name || "?").charAt(0))}</span>`}<figcaption><b>${esc(m.name)}</b><span>${esc(m.role || "")}</span></figcaption></figure>`).join(""));
  const map = { email: SETTINGS.email, phone: SETTINGS.phone, hours: SETTINGS.hours };
  document.querySelectorAll("[data-contact]").forEach(el => {
    const k = el.dataset.contact, v = map[k]; if (!v) return;
    el.classList.remove("fill");
    if (k === "email") el.innerHTML = `<a href="mailto:${esc(v)}">${esc(v)}</a>`;
    else if (k === "phone" && SETTINGS.whatsapp) el.innerHTML = `<a href="https://wa.me/${SETTINGS.whatsapp.replace(/\D/g, "")}" target="_blank" rel="noopener">${esc(v)}</a>`;
    else el.textContent = v;
  });
  document.querySelectorAll("[data-contact-btn]").forEach(a => {
    const k = a.dataset.contactBtn, v = map[k], b = a.querySelector("b"); if (!v || !b) return;
    if (k === "email") a.href = "mailto:" + v;
    else if (k === "phone" && SETTINGS.whatsapp) a.href = "https://wa.me/" + SETTINGS.whatsapp.replace(/\D/g, "");
    b.textContent = v;
  });
  if (SETTINGS.linkedin) document.querySelectorAll("[data-linkedin]").forEach(el => { el.classList.remove("fill"); el.innerHTML = `<a href="${esc(SETTINGS.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`; });
  if (SETTINGS.whatsapp) {
    const link = "https://wa.me/" + SETTINGS.whatsapp.replace(/\D/g, "");
    const h1 = document.querySelector("h1"), topic = h1 ? h1.textContent.replace(/\s+/g, " ").trim() : document.title;
    const chat = link + "?text=" + encodeURIComponent("Hello Meritline Tax, I have a question about: " + topic);
    [["waFloat"], ["mWa"]].forEach(([id]) => { const w = $(id); if (w) { w.href = chat; w.hidden = false; } });
  }
  const mm = $("mMail"); if (mm && SETTINGS.email) mm.href = "mailto:" + SETTINGS.email;
  const yr = $("yr"); if (yr) yr.textContent = new Date().getFullYear();
})();

const PRICES = {
 "Foreign-Owned (5472/1120)": {
  "desc": "Form 5472 and pro forma Form 1120 compliance for non-resident owners of U.S. LLCs and corporations.",
  "rows": [
   [
    "Form 5472 + Pro Forma 1120",
    "From $200",
    1,
    "Annual information return for foreign-owned U.S. LLCs and corporations."
   ],
   [
    "Pro Forma 1120",
    "Included",
    "",
    "Filed together with Form 5472 at no extra cost."
   ],
   [
    "Form 7004 (Extension)",
    "$100",
    "",
    "Extends the Form 5472 deadline from April 15 to October 15."
   ],
   [
    "FBAR / FinCEN 114",
    "From $150"
   ],
   [
    "Reasonable Cause Statement",
    "From $250",
    "",
    "A written explanation to the IRS requesting relief from late-filing penalties."
   ],
   [
    "International Tax Consultation",
    "$50"
   ],
   [
    "Multi-Year Catch-Up",
    "Quoted by years missed",
    "",
    "Priced on the number of years you missed and the work involved in each."
   ]
  ]
 },
 "State Filings": {
  "desc": "We keep your LLC in good standing with its state: annual reports, franchise tax, and state tax returns. State fees and any tax owed are paid by you, and on request we make the payment to the state on your behalf.",
  "extrasLabel": "Other states we file in include:",
  "extras": [
   "California",
   "New York",
   "New Jersey",
   "Texas franchise tax",
   "Illinois",
   "Georgia",
   "Massachusetts"
  ],
  "rows": [
   [
    "Wyoming annual report",
    "$100 + state fee",
    "",
    "Due each year by the first day of the month your company was formed."
   ],
   [
    "Delaware annual LLC tax / franchise tax",
    "$100 + state fee",
    "",
    "LLCs: due June 1. Corporations: due March 1."
   ],
   [
    "Florida annual report",
    "$100 + state fee",
    "",
    "Due each year between January 1 and May 1."
   ],
   [
    "New Mexico LLCs",
    "Nothing to file",
    "",
    "New Mexico does not require an annual report from LLCs. Your federal filing still applies."
   ],
   [
    "Annual report, any other state",
    "$100 + state fee"
   ],
   [
    "State Business Tax Return",
    "From $100",
    "",
    "Per state. The state tax owed is paid separately by you."
   ],
   [
    "State Individual Tax Return",
    "From $100",
    "",
    "Per state. The state tax owed is paid separately by you."
   ],
   [
    "State payment on your behalf",
    "On request",
    "",
    "We submit your state fee or tax payment directly to the state for you."
   ]
  ]
 },
 "Late Filings & IRS": {
  "desc": "Help with IRS notices, late filings, penalties, and getting back in good standing.",
  "rows": [
   [
    "Reasonable Cause Statement",
    "From $250",
    "",
    "A written explanation to the IRS requesting relief from penalties."
   ],
   [
    "Tax / IRS Notice Review",
    "From $150",
    "",
    "We review the letter you received and explain your options."
   ],
   [
    "Late Filing Assistance",
    "From $200"
   ],
   [
    "Prior-Year Filing",
    "From $200",
    "",
    "A return for a past tax year that was never filed."
   ],
   [
    "Multi-Year Catch-Up",
    "Quoted by years missed",
    "",
    "Priced on the number of years you missed and the work involved in each."
   ]
  ]
 },
 "Consultations": {
  "desc": "Start with a free 10-minute call to tell us your problem. When you need detailed advice, book a 30-minute consultation for $50.",
  "rows": [
   [
    "10-Minute Introductory Call",
    "Free",
    1,
    "Tell us your problem. We confirm which filings apply and give you a quote. No detailed tax advice on this call."
   ],
   [
    "30-Minute Consultation",
    "$50",
    "",
    "A detailed advice session with our tax team and Managing Director. Bring your questions on LLC tax, Form 5472, FBAR, business returns or business structure."
   ]
  ]
 },
 "Business Tax": {
  "desc": "Federal returns for corporations, partnerships, and LLCs, plus extensions and catch-up filings.",
  "rows": [
   [
    "Form 5472 + Pro Forma 1120",
    "From $200",
    1
   ],
   [
    "Form 1120 (C Corporation)",
    "From $300"
   ],
   [
    "Form 1065 (Partnership + Schedule K-1)",
    "From $300",
    "",
    "Depending on the number of partners and the activity in the year."
   ],
   [
    "State Business Tax Return",
    "From $100",
    "",
    "Filing fee per state. See the State Filings tab for details."
   ],
   [
    "Form 7004 (Extension)",
    "$100"
   ],
   [
    "FBAR (FinCEN 114)",
    "From $150"
   ],
   [
    "Multi-Year Catch-Up",
    "Quoted by years missed",
    "",
    "Priced on the number of years you missed and the work involved in each."
   ]
  ]
 },
 "Individual Tax": {
  "desc": "Federal returns for individuals, self-employed professionals, business owners, and investors. Individual fees depend on your income sources and complexity, and can be discussed with you.",
  "extras": [
   "Investment income returns"
  ],
  "rows": [
   [
    "Form 1040",
    "From $150"
   ],
   [
    "Self-Employed 1040",
    "From $150"
   ],
   [
    "Business Owner 1040",
    "From $200"
   ],
   [
    "Complex 1040",
    "From $250"
   ],
   [
    "Form 1040-NR (Nonresident)",
    "Custom quote",
    "",
    "For nonresidents with U.S. income. Priced on your U.S. income sources, after a free review."
   ],
   [
    "State Individual Return",
    "From $100",
    "",
    "Filing fee per state. See the State Filings tab for details."
   ],
   [
    "Amended Return",
    "From $150",
    "",
    "We first review your original return to find what needs correcting, then file the amendment."
   ],
   [
    "Prior-Year Return",
    "From $200",
    "",
    "A return for a past tax year that was never filed."
   ],
   [
    "Multi-Year Catch-Up",
    "Quoted by years missed",
    "",
    "Priced on the number of years you missed and the work involved in each."
   ]
  ]
 },
 "LLC & Formation": {
  "desc": "We register your U.S. LLC, obtain your EIN, and keep your company in good standing.",
  "extras": [
   "State fees paid on your behalf"
  ],
  "rows": [
   [
    "U.S. LLC Formation",
    "From $200 + state fee"
   ],
   [
    "LLC Formation + EIN",
    "$250 + state fee"
   ],
   [
    "EIN Assistance",
    "$75"
   ],
   [
    "Operating Agreement",
    "$75"
   ],
   [
    "Annual Report Filing",
    "$100 + state fee"
   ],
   [
    "Registered Agent",
    "Separate fee"
   ]
  ]
 },
 "Bookkeeping": {
  "desc": "Accurate monthly bookkeeping in QuickBooks, Xero, or Excel, with records ready for tax time.",
  "extras": [
   "QuickBooks",
   "Xero",
   "Excel",
   "Bank & credit card reconciliation",
   "Transaction categorization",
   "Financial statements"
  ],
  "rows": [
   [
    "No-Activity Bookkeeping",
    "From $50/month",
    "",
    "For companies with no business activity that only need their expenses and owner transactions recorded."
   ],
   [
    "Starter Bookkeeping",
    "From $125/month",
    "",
    "For companies with low business activity."
   ],
   [
    "Growth Bookkeeping",
    "From $200/month"
   ],
   [
    "Business Bookkeeping",
    "From $300/month"
   ],
   [
    "Catch-Up Bookkeeping",
    "From $250",
    "",
    "Recording months or years of past transactions that were never booked."
   ],
   [
    "Bookkeeping Cleanup",
    "Custom quote",
    "",
    "Correcting errors in existing books so they are accurate and tax-ready."
   ]
  ]
 }
};

const SERVICE_FOR_TAB = {"Foreign-Owned (5472/1120)": "Form 5472 + Pro Forma 1120 (foreign-owned U.S. business)", "State Filings": "State filing or annual report", "Late Filings & IRS": "Late filing or IRS notice", "Consultations": "Consultation", "Business Tax": "Business tax return (1120 / 1065)", "Individual Tax": "Individual tax return (1040 / 1040-NR)", "LLC & Formation": "LLC formation / EIN", "Bookkeeping": "Bookkeeping (QuickBooks / Xero / Excel)"};
const SLUGS = {"foreign-owned": "Foreign-Owned (5472/1120)", "state-filings": "State Filings", "late-filings": "Late Filings & IRS", "consultations": "Consultations", "business-tax": "Business Tax", "individual-tax": "Individual Tax", "llc-formation": "LLC & Formation", "bookkeeping": "Bookkeeping"};
const MORE_TABS = ["Business Tax", "Individual Tax", "LLC & Formation", "Bookkeeping"];

/* ---------- Carry a chosen service or note to the quote form ---------- */
document.addEventListener("click", e => {
  const a = e.target.closest("[data-service]");
  if (a && a.dataset.service) { store.set("mt_service", a.dataset.service); const s = $("f-service"); if (s) s.value = a.dataset.service; }
}, true);
function carryNote(text) { store.set("mt_msg", text); const m = $("f-msg"); if (m && !m.value) m.value = text + "\n"; }

/* ---------- Pricing tabs (pricing page) ---------- */
/* Keep product names and prices on one line when they wrap */
const nb = s => String(s).replace(/Pro Forma 1120/g, "Pro\u00a0Forma\u00a01120").replace(/\b([Ff]rom) \$/g, "$1\u00a0$$").replace(/Form (\d{4})/g, "Form\u00a0$1").replace(/(\d) (characters|digits)/g, "$1\u00a0$2");
(function () {
  const tabs = $("priceTabs"), panel = $("pricePanel"); if (!tabs || !panel) return;
  function show(name) {
    const d = PRICES[name]; if (!d) return;
    if (MORE_TABS.includes(name) && !tabs.classList.contains("show-more")) { tabs.classList.add("show-more"); $("tabToggle").textContent = "Fewer services −"; }
    tabs.querySelectorAll("button[data-k]").forEach(b => b.setAttribute("aria-selected", b.dataset.k === name));
    panel.classList.remove("all-rows");
    const sel = tabs.querySelector('[aria-selected="true"]');
    if (sel) { const tr = tabs.getBoundingClientRect(), sr = sel.getBoundingClientRect(); if (sr.left < tr.left || sr.right > tr.right) tabs.scrollLeft += sr.left - tr.left - 20; }
    panel.innerHTML = `<p class="panel-desc">${esc(d.desc)}</p><div class="table-scroll"><table><thead><tr><th>Service</th><th>Starting price</th></tr></thead><tbody>${
      d.rows.map(([s, p, f, n], ri) => `<tr class="${f ? "featured" : ""}${ri > 4 ? " row-more" : ""}"><td>${esc(nb(s))}${n ? `<small class="row-note">${esc(n)}</small>` : ""}</td><td${/^\$|^From|^Free/.test(p) ? "" : ' class="quote"'}>${esc(nb(p))}</td></tr>`).join("")
    }</tbody></table></div>${d.rows.length > 5 ? `<button type="button" class="rows-toggle" id="rowsToggle" data-more="Show all ${d.rows.length} services">Show all ${d.rows.length} services</button>` : ""}${d.extras ? `<div class="extras"><span>${esc(d.extrasLabel || "Also included:")}</span>${d.extras.map(x => `<em>${esc(x)}</em>`).join("")}</div>` : ""}<div class="panel-cta"><span>${name === "Consultations" ? "Not sure which session you need?" : "Ready to get started?"}</span><a class="btn btn-primary" href="${ROOT}contact.html#quote" data-service="${esc(SERVICE_FOR_TAB[name] || "")}">${name === "Consultations" ? "Book a free call" : "Get a free quote"}</a></div>`;
  }
  Object.keys(PRICES).forEach(k => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "tab"); b.dataset.k = k; b.textContent = k;
    if (MORE_TABS.includes(k)) b.classList.add("tab-more");
    b.addEventListener("click", () => show(k));
    tabs.appendChild(b);
  });
  const m = document.createElement("button"); m.type = "button"; m.className = "tab-toggle"; m.id = "tabToggle"; m.textContent = "Other services +";
  m.addEventListener("click", () => { const on = tabs.classList.toggle("show-more"); m.textContent = on ? "Fewer services −" : "Other services +"; if (on) tabs.scrollLeft = tabs.scrollWidth; });
  tabs.appendChild(m);
  panel.addEventListener("click", e => { const b = e.target.closest("#rowsToggle"); if (!b) return; const on = panel.classList.toggle("all-rows"); b.textContent = on ? "Show fewer" : b.dataset.more; });
  show(SLUGS[location.hash.slice(1)] || "Foreign-Owned (5472/1120)");
  window.addEventListener("hashchange", () => { const n = SLUGS[location.hash.slice(1)]; if (n) show(n); });
})();

/* ---------- Deadlines list (highlights the next one) ---------- */
(function () {
  const list = $("hdList"); if (!list) return;
  const now = new Date(); now.setHours(0, 0, 0, 0);
  let best = null, bd = null;
  list.querySelectorAll("li").forEach(li => {
    let d = new Date(now.getFullYear(), +li.dataset.m - 1, +li.dataset.d);
    if (d < now) d = new Date(now.getFullYear() + 1, +li.dataset.m - 1, +li.dataset.d);
    if (!bd || d < bd) { bd = d; best = li; }
  });
  const days = Math.round((bd - now) / 86400000);
  best.classList.add("next");
  best.querySelector("b").dataset.away = days === 0 ? "Today" : days === 1 ? "Tomorrow" : "In " + days + " days";
  const t = document.createElement("li"); t.className = "today";
  t.innerHTML = "<b>Today</b><span>" + now.toLocaleDateString("en-GB", { day: "numeric", month: "long" }) + "</span>";
  const after = [...list.querySelectorAll("li")].find(li => li.dataset.m && new Date(now.getFullYear(), +li.dataset.m - 1, +li.dataset.d) >= now);
  list.insertBefore(t, after || null);
})();

/* ---------- Compliance check ---------- */
(function () {
  const body = $("qzBody"); if (!body) return;
  const stepEl = $("qzStep"), bar = $("qzBar"), back = $("qzBack");
  const YN = [["yes", "Yes"], ["no", "No"], ["unsure", "I am not sure"]];
  const Q = [
    { k: "type", q: "What type of company do you have?", o: [["llc", "U.S. LLC"], ["corp", "U.S. corporation"], ["none", "Not a U.S. company"]] },
    { k: "own", q: "Who owns the company?", o: [["one", "One owner, living outside the U.S."], ["multi", "Two or more owners, at least one outside the U.S."], ["us", "Only U.S. citizens or residents"]] },
    { k: "txn", q: "During the year, did any money move between the company and you, your family, or another company you own? For example, you paid a formation, state, or registered agent fee for it yourself, put money into its bank account, or took money out.", o: [["yes", "Yes"], ["no", "No, nothing moved at all"], ["unsure", "I am not sure"]], skip: a => a.type !== "llc" || a.own !== "one" },
    { k: "state", q: "Where is the company registered?", o: [["wy", "Wyoming"], ["de", "Delaware"], ["nm", "New Mexico"], ["fl", "Florida"], ["other", "Another state"]] },
    { k: "filed", q: "Has the company filed its federal return (such as Form 5472) every year since it was formed?", o: [["yes", "Yes, every year"], ["no", "No, some years were missed"], ["new", "It was formed this year"], ["unsure", "I am not sure"]], skip: a => a.own === "us" },
    { k: "fbar", q: "Did the company hold more than $10,000 in total in accounts outside the U.S. at any time in the year?", o: YN },
    { k: "irs", q: "Have you received a letter or penalty notice from the IRS?", o: [["yes", "Yes"], ["no", "No"]] }
  ];
  let a = {}, i = 0, trail = [];
  function ask() {
    const q = Q[i];
    stepEl.textContent = "Question " + (i + 1) + " of " + Q.length;
    bar.style.width = (i / Q.length * 100).toFixed(3) + "%";
    back.hidden = trail.length === 0;
    body.innerHTML = `<p class="qz-q">${esc(q.q)}</p><div class="qz-opts">${q.o.map(([v, l]) => `<button type="button" class="qz-opt" data-v="${v}">${esc(l)}</button>`).join("")}</div>`;
  }
  function next() {
    do { i++; } while (i < Q.length && Q[i].skip && Q[i].skip(a));
    if (i >= Q.length || a.type === "none") return result();
    ask();
  }
  function items() {
    const L = [];
    if (a.own === "us") L.push(["Form 5472 generally does not apply", "It is mainly for foreign-owned companies. Your company may still need a business or individual return, which we also prepare.", "", "Not required", "blog/form-5472-us-owners-and-corporations.html"]);
    else if (a.type === "corp") L.push(["Form 1120 with Form 5472", "A U.S. corporation files Form 1120 each year, with Form 5472 when it is at least 25% foreign-owned.", "from $300", "Likely required", "blog/form-5472-us-owners-and-corporations.html#how-it-works-for-25-foreign-owned-u-s-corporations"]);
    else if (a.own === "multi") L.push(["Form 1065 partnership return + Schedules K-1", "An LLC with two or more owners is usually taxed as a partnership. Foreign partners can bring extra reporting.", "from $300", "Likely required", "blog/form-1120-vs-form-1065.html"]);
    else if (a.txn === "no") L.push(["Form 5472 may not be due this year", "If nothing at all moved between you and the LLC, no Form 5472 may be required for that year, but state fees or registered agent fees you paid personally can count, so check the whole year first." + (a.filed === "new" ? " The first year almost always needs a return, because formation costs and first funding are reportable." : ""), "", "To confirm", "blog/form-5472-no-income.html#truly-dormant-years"]);
    else L.push(["Form 5472 + Pro Forma 1120", "Needed each year by most foreign-owned single-member LLCs, even in a year with no income.", "from $200", "Likely required", "form-5472.html"]);
    const corp = a.type === "corp";
    const S = {
      wy: ["Wyoming annual report", "Due every year by the first day of the month your company was formed.", "$100 + state fee", "Required", "state-filings.html#wyoming"],
      de: corp ? ["Delaware franchise tax and annual report", "Due every year by March 1.", "$100 + state fee", "Required", "state-filings.html#delaware"] : ["Delaware annual LLC tax", "Due every year by June 1.", "$100 + state fee", "Required", "state-filings.html#delaware"],
      nm: corp ? ["New Mexico corporate report", "New Mexico corporations file a periodic report with the state.", "$100 + state fee", "Required", "state-filings.html"] : ["New Mexico: no annual report", "New Mexico does not require an annual report from LLCs. Your federal filing still applies.", "", "Nothing to file", "state-filings.html#new-mexico"],
      fl: ["Florida annual report", "Due every year between January 1 and May 1.", "$100 + state fee", "Required", "state-filings.html#florida"],
      other: ["State annual report or tax filing", "Most states require an annual report or tax filing. We confirm the exact rules for your state.", "$100 + state fee", "To confirm", "state-filings.html"]
    };
    if (S[a.state]) L.push(S[a.state]);
    if (a.filed === "no") L.push(["Catch-up filing for missed years", "Each missed Form 5472 can carry a $25,000 IRS penalty. We file the missed years and, where it applies, a reasonable cause statement.", "quoted by years missed", "Act soon", "late-filings.html"]);
    if (a.filed === "unsure") L.push(["Filing history review", "We check which years were filed and which are missing, then catch up any gaps.", "quoted if years are missing", "To confirm", "late-filings.html"]);
    if (a.fbar === "yes") L.push(["FBAR (FinCEN Form 114)", "Required when accounts outside the U.S. total more than $10,000 at any time in the year.", "from $150", "Likely required", "blog/us-llc-tax-glossary.html#fbar"]);
    if (a.fbar === "unsure") L.push(["FBAR (FinCEN Form 114)", "Required only if accounts outside the U.S. total more than $10,000. We confirm this with you.", "from $150", "To confirm", "blog/us-llc-tax-glossary.html#fbar"]);
    if (a.irs === "yes") L.push(["IRS notice review", "We review the letter, explain your options, and prepare a response where needed.", "from $150", "Urgent", "late-filings.html#irs-letter"]);
    return L;
  }
  function result() {
    stepEl.textContent = "Your result"; bar.style.width = "100%"; back.hidden = true;
    const quote = ROOT + "contact.html#quote";
    if (a.type === "none") {
      body.innerHTML = `<h3 class="qz-h">These filings apply to U.S. companies</h3><p class="qz-p">Form 5472 and state annual reports are filed by U.S. LLCs and corporations. If you plan to form one, or your non-U.S. company does business in the U.S., send us a message and we will confirm what applies.</p><div class="btns"><a class="btn btn-primary" href="${quote}">Get a free quote</a><button type="button" class="again">Start again</button></div>`;
      return;
    }
    const L = items();
    const tagClass = g => /Urgent|Act soon/.test(g) ? "hot" : /Not required|Nothing/.test(g) ? "off" : /confirm/.test(g) ? "chk" : "req";
    const summary = L.filter(x => !/Not required|Nothing/.test(x[3])).map(x => x[0]).join("; ");
    const route = a.irs === "yes" ? { svc: "Late filing or IRS notice", card: "IRS letter" }
      : a.filed === "no" ? { svc: "Late filing or IRS notice", card: "Missed years" }
      : a.own === "multi" ? { svc: "Business tax return (1120 / 1065)", card: "Something else" }
      : a.own === "us" ? { svc: "State filing or annual report", card: "Something else" }
      : { svc: "Form 5472 + Pro Forma 1120 (foreign-owned U.S. business)", card: "File this year" };
    body.innerHTML = `<h3 class="qz-h">Your filing checklist</h3><p class="qz-p">Based on your answers, this is what your company most likely needs.</p>
      <ul class="qz-list">${L.map(([n, d, p, g, h]) => `<li><span class="qz-tag ${tagClass(g)}">${esc(g)}</span><b>${esc(nb(n))}</b><span class="qz-d">${esc(d)}${h ? ` <a href="${esc(ROOT + h)}" aria-label="How this works: ${esc(n)}">How this works</a>` : ""}</span>${p ? `<em>${esc(nb(p))}</em>` : ""}</li>`).join("")}</ul>
      <div class="btns"><a class="btn btn-primary" href="${quote}" id="qzCta" data-service="${esc(route.svc)}">Get a free quote for this</a><button type="button" class="again">Start again</button></div>`;
    if (window.gtag) gtag("event", "checker_complete", { type: a.type || "", own: a.own || "", state: a.state || "", filed: a.filed || "", fbar: a.fbar || "", irs_notice: a.irs || "" });
    $("qzCta").addEventListener("click", () => { store.set("mt_card", route.card); carryNote("From my compliance check: " + summary); if (window.gtag) gtag("event", "checker_quote_click", { route: route.card }); });
  }
  body.addEventListener("click", ev => {
    const o = ev.target.closest(".qz-opt");
    if (o) { a[Q[i].k] = o.dataset.v; trail.push(i); return next(); }
    if (ev.target.closest(".again")) { a = {}; i = 0; trail = []; ask(); }
  });
  back.addEventListener("click", () => { if (!trail.length) return; i = trail.pop(); delete a[Q[i].k]; ask(); });
  ask();
})();

/* ---------- Price estimator ---------- */
(function () {
  const box = $("estimator"); if (!box) return;
  const yrs = $("estYears"), tot = $("estTotal"), mo = $("estMonthly"), note = $("estNote"), cta = $("estCta");
  let text = "";
  function calc() {
    const y = +yrs.value; let once = 0, monthly = 0; const picked = [];
    box.querySelectorAll("input[type=checkbox]:checked").forEach(c => {
      const p = +c.value, u = c.dataset.unit; picked.push(c.nextElementSibling.textContent);
      if (u === "yr") once += p * y; else if (u === "once") once += p; else monthly += p;
    });
    tot.textContent = "$" + once.toLocaleString("en-US");
    mo.hidden = !monthly; mo.textContent = "+ $" + monthly + "/month bookkeeping";
    note.hidden = y < 2;
    text = "Estimate: " + picked.join(", ") + " · " + y + " tax year" + (y > 1 ? "s" : "") + " · est. $" + once + (monthly ? " + $" + monthly + "/mo" : "");
  }
  box.addEventListener("change", calc); calc();
  cta.addEventListener("click", () => { if (+yrs.value > 1) store.set("mt_card", "Missed years"); carryNote(text); if (window.gtag) gtag("event", "estimator_quote_click", { years: +yrs.value }); });
})();

/* ---------- FAQ: show more ---------- */
(function () {
  const b = $("faqToggle"), m = $("faqMore"); if (!b || !m) return;
  b.dataset.more = b.textContent;
  b.addEventListener("click", () => { m.hidden = !m.hidden; b.textContent = m.hidden ? b.dataset.more : "Show fewer questions"; });
})();

/* ---------- Home: "See more services" ---------- */
(function () {
  const b = $("feesToggle"); if (!b) return;
  const rows = document.querySelectorAll(".fees .fee-more");
  b.addEventListener("click", () => {
    const open = b.getAttribute("aria-expanded") !== "true";
    rows.forEach(r => { r.hidden = !open; });
    b.setAttribute("aria-expanded", open);
    b.textContent = open ? "See fewer services" : "See more services";
  });
})();

/* ---------- Leave a review ---------- */
(function () {
  const open = $("reviewOpen"), form = $("reviewForm"), msg = $("reviewMsg"); if (!form) return;
  if (SETTINGS.reviewUrl) { const x = $("reviewExt"); x.href = SETTINGS.reviewUrl; x.hidden = false; }
  open.addEventListener("click", () => { form.hidden = !form.hidden; open.setAttribute("aria-expanded", !form.hidden); if (!form.hidden) $("r-name").focus(); });
  form.addEventListener("submit", async e => {
    e.preventDefault(); msg.hidden = false;
    if (!$("r-name").value.trim() || !$("r-text").value.trim()) { msg.textContent = "Please add your name and your review."; return; }
    if (!form.querySelector('input[name="rating"]:checked')) { msg.textContent = "Please choose a star rating."; return; }
    if (!$("r-consent").checked) { msg.textContent = "Please tick the box to agree that we may publish your review."; return; }
    if (!SETTINGS.formEndpoint) { msg.textContent = "Online reviews are not active yet. Please send your review to us by email or WhatsApp. Thank you!"; return; }
    msg.textContent = "Sending…";
    try {
      const r = await fetch(SETTINGS.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } }); if (!r.ok) throw 0;
      form.reset(); msg.textContent = "Thank you for your review! We appreciate you taking the time.";
    } catch (_) { msg.textContent = "Your review could not be sent. Please try again, or send it to us by email or WhatsApp."; }
  });
})();

/* ---------- Deadline reminder sign-up ---------- */
(function () {
  const form = $("remindForm"); if (!form) return;
  const msg = $("rmMsg");
  form.addEventListener("submit", async e => {
    e.preventDefault(); msg.hidden = false;
    const email = $("rm-email").value.trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) { msg.textContent = "Please enter a valid email address."; return; }
    if (!SETTINGS.formEndpoint) { msg.textContent = "Sign-up is not active yet. Please message us by email or WhatsApp and we will add you."; return; }
    msg.textContent = "Sending…";
    try {
      const r = await fetch(SETTINGS.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } }); if (!r.ok) throw 0;
      if (window.gtag) gtag("event", "reminder_signup"); form.reset(); msg.textContent = "You are on the list. We will remind you before your deadline.";
    } catch (_) { msg.textContent = "That did not go through. Please try again, or message us by email or WhatsApp."; }
  });
})();

/* ---------- Quote form (three steps) ---------- */
(function () {
  const form = $("quote"); if (!form) return;
  const msg = $("formMsg"), steps = [...form.querySelectorAll(".qf-step")], track = [...form.querySelectorAll("#qfTrack li")];
  const back = $("qfBack"), next = $("qfNext"), send = $("qfSend"), service = $("f-service"), rescue = $("qfRescue");
  const MAIN = service.options[0].value, LATE = "Late filing or IRS notice", OTHER = "State filing or annual report";
  const STATES = ["Wyoming", "Delaware", "New Mexico", "Florida", "Texas", "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "District of Columbia", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin"];
  const now = new Date(), thisYear = now.getFullYear();
  const lastDue = now >= new Date(thisYear, 3, 15) ? thisYear - 1 : thisYear - 2;   // latest tax year whose April 15 date has passed
  let step = 0;
  const addOptions = (sel, list) => list.forEach(v => sel.add(new Option(v, v)));
  addOptions($("f-state"), [...STATES, "Not sure"]);
  const yearsBack = []; for (let y = thisYear; y >= 2017; y--) yearsBack.push(String(y));
  addOptions($("f-formed"), [...yearsBack, "Before 2017", "Not sure"]);

  const checked = n => form.querySelector(`input[name="${n}"]:checked`);
  const val = n => { const c = checked(n); return c ? c.value : ""; };
  const say = (t, kind = "error") => { msg.textContent = t; msg.hidden = !t; msg.dataset.kind = kind; };
  const missed = () => [...form.querySelectorAll('input[name="missed_years"]:checked')].map(c => c.value);

  function buildYears() {
    const keep = missed(), f = parseInt($("f-formed").value, 10), from = f || (lastDue - 5), list = [];
    const start = $("f-formed").value === "Before 2017" ? 2017 : from;
    for (let y = start; y <= lastDue; y++) list.push(String(y));
    list.push("Not sure");
    $("qfYearList").innerHTML = list.map(y => `<label><input type="checkbox" name="missed_years" value="${y}"${keep.includes(y) ? " checked" : ""}> ${y}</label>`).join("");
  }
  function sync() {
    const s = val("situation");
    $("qfOther").hidden = s !== "Something else";
    if (s === "Something else") { if (service.value === MAIN || service.value === LATE) service.value = OTHER; }
    else if (s) service.value = (s === "Missed years" || s === "IRS letter") ? LATE : MAIN;
    $("qfYears").hidden = s !== "Missed years";
    $("qfLetter").hidden = s !== "IRS letter";
  }
  function answers() {
    const s = val("situation"), c = checked("situation"), a = [];
    if (c) a.push(["Situation", c.parentElement.querySelector("b").textContent]);
    if (s === "Something else") a.push(["Service", service.value]);
    if ($("f-state").value) a.push(["State", $("f-state").value]);
    if ($("f-formed").value) a.push(["Formed", $("f-formed").value]);
    if (val("owners")) a.push(["Owners", val("owners")]);
    if (s === "Missed years" && missed().length) a.push(["Unfiled years", missed().join(", ")]);
    if (s === "IRS letter" && $("f-ldate").value.trim()) a.push(["Letter date", $("f-ldate").value.trim()]);
    if (s === "IRS letter" && $("f-lnum").value.trim()) a.push(["Notice number", $("f-lnum").value.trim()]);
    return a;
  }
  function summary() {
    $("qfSum").innerHTML = answers().map(x => `<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join("");
    const s = val("situation");
    const line = s === "Missed years" || s === "IRS letter" ? "The price depends on the number of years involved."
      : s === "File this year" ? "Form 5472 with the pro forma Form 1120 starts from $200."
      : s === "Not sure if a filing is needed" ? "We will confirm whether a return is due, at no charge."
      : "";
    $("qfPrice").textContent = `${line} We reply within 30 minutes on working days, with one fixed price in writing before any work starts.`.trim();
  }
  function go(n) {
    step = n;
    steps.forEach((el, i) => { el.hidden = i !== n; });
    track.forEach((li, i) => { li.classList.toggle("on", i === n); li.classList.toggle("done", i < n); if (i === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current"); });
    back.hidden = n === 0; next.hidden = n === 2; send.hidden = n !== 2; $("qfSecure").hidden = n !== 2;
    say(""); rescue.hidden = true; send.textContent = "Request my free quote";
    if (n === 1) buildYears();
    if (n === 2) summary();
    steps[n].querySelector(".qf-title").focus({ preventScroll: true });
    if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ behavior: "smooth" });
    if (window.gtag) gtag("event", "quote_step", { step: n + 1 });
  }
  function forward() {
    if (step === 0 && !val("situation")) { say("Please choose the option closest to your situation."); return; }
    if (step < 2) go(step + 1);
  }
  function plainText() {
    const lines = ["Hello Meritline Tax, I would like a quote.", `Name: ${$("f-name").value.trim()}`, `Email: ${$("f-email").value.trim()}`];
    if ($("f-phone").value.trim()) lines.push(`WhatsApp: ${$("f-phone").value.trim()}`);
    answers().forEach(x => lines.push(`${x[0]}: ${x[1]}`));
    if ($("f-msg").value.trim()) lines.push(`Message: ${$("f-msg").value.trim()}`);
    return lines.join("\n");
  }
  function showRescue() {
    const text = plainText();
    $("qfWa").href = `https://wa.me/${SETTINGS.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
    $("qfMail").href = `mailto:${SETTINGS.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(text)}`;
    $("qfCopy").textContent = "Copy my answers";
    rescue.hidden = false; send.textContent = "Try again";
  }

  form.addEventListener("change", e => {
    if (e.target.name === "situation") { sync(); say(""); }
    if (e.target.id === "f-formed") buildYears();
  });
  next.addEventListener("click", forward);
  back.addEventListener("click", () => go(step - 1));
  $("qfEdit").addEventListener("click", () => go(0));
  $("qfCopy").addEventListener("click", async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(plainText()); b.textContent = "Copied"; }
    catch (_) { b.textContent = "Please copy by hand"; }
  });

  const svc = store.take("mt_service"), note = store.take("mt_msg"), want = store.take("mt_card");
  if (svc || want) {
    if (svc) service.value = svc;
    const card = want || (svc === MAIN ? "File this year" : svc === LATE ? "Missed years" : "Something else");
    const r = form.querySelector(`input[name="situation"][value="${card}"]`); if (r) r.checked = true;
    sync(); if (card === "Something else" && svc) service.value = svc;
  }
  if (note) { const m = $("f-msg"); if (m && !m.value) m.value = note + "\n"; }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (step < 2) { forward(); return; }
    const name = $("f-name").value.trim(), email = $("f-email").value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { say("Please enter your full name and a valid email address."); return; }
    rescue.hidden = true; say("Sending…", "info"); send.disabled = true;
    const s = val("situation"), years = missed(), data = new FormData(form);
    data.delete("missed_years");
    if (s === "Missed years" && years.length) data.set("missed_years", years.join(", "));
    if (s !== "IRS letter") { data.delete("letter_date"); data.delete("notice_number"); }
    data.set("_subject", `New quote request: ${s}`);
    try { const land = sessionStorage.getItem("mt_land"); if (land) data.set("landing_page", land); } catch (_) {}
    try {
      const r = await fetch(SETTINGS.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } }); if (!r.ok) throw 0;
      if (window.gtag) gtag("event", "generate_lead", { form: "quote", situation: s });
      steps.forEach(el => { el.hidden = true; }); $("qfNav").hidden = true; $("qfSecure").hidden = true; $("qfTrack").hidden = true;
      say(`Thank you, ${name.split(" ")[0]}. We have your request and will reply within 30 minutes on working days. Please check your spam folder if you do not see our email.`, "ok");
      msg.focus({ preventScroll: true }); form.scrollIntoView({ behavior: "smooth" });
    } catch (_) {
      say("We could not send your request just now.");
      showRescue();
    } finally { send.disabled = false; }
  });
})();

/* ---------- Navigation ---------- */
(function () {
  const links = $("navLinks"), menuBtn = $("menuBtn");
  const closeSubs = () => document.querySelectorAll(".has-sub.open").forEach(x => { x.classList.remove("open"); x.firstElementChild.setAttribute("aria-expanded", false); });
  const closeMenu = () => { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); };
  menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", links.classList.toggle("open")));
  document.querySelectorAll(".sub-toggle").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    const li = b.parentElement, open = !li.classList.contains("open");
    closeSubs();
    if (open) { li.classList.add("open"); b.setAttribute("aria-expanded", true); }
  }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeSubs(); closeMenu(); } });
  document.addEventListener("click", e => {
    if (!e.target.closest(".has-sub")) closeSubs();
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const el = $(a.getAttribute("href").slice(1)); if (!el) return;
    e.preventDefault(); closeSubs(); closeMenu();
    if (el.tagName === "DETAILS") el.open = true;
    el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  });
  if (location.hash) { const t = $(location.hash.slice(1)); if (t && t.tagName === "DETAILS") t.open = true; }
})();

/* ---------- Phone action bar: show after the top section ---------- */
(function () {
  const bar = $("mBar"); if (!bar) return;
  const hero = document.querySelector(".hero, .page-hero"), ctas = document.querySelector(".hero-ctas"), onForm = !!$("quote");
  /* Show the email and WhatsApp buttons, except while the page's own hero buttons are on screen
     and at the top of the page that holds the quote form. */
  const upd = () => {
    let show = true;
    if (onForm) show = !hero || window.scrollY > hero.offsetHeight - 160;
    else if (ctas) { const r = ctas.getBoundingClientRect(); show = r.bottom < 0 || r.top > window.innerHeight; }
    bar.classList.toggle("show", show);
  };
  window.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd); upd();
})();

/* ---------- Google Analytics ---------- */
(function () {
  const id = SETTINGS.analyticsId; if (!id) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  /* No advertising use anywhere. Visitors in the EEA, UK and Switzerland are not tracked with cookies. */
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  gtag("consent", "default", { analytics_storage: "denied", region: ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"] });
  gtag("js", new Date());
  gtag("config", id);
  /* Load the tag only after the page has finished showing, so it never slows the first view.
     Events sent before then wait in dataLayer and are delivered once it loads. */
  const load = () => {
    const s = document.createElement("script"); s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
  };
  const later = () => setTimeout(load, 1500);
  if (document.readyState === "complete") later(); else window.addEventListener("load", later, { once: true });
  /* Count clicks on email, WhatsApp and booking links as contact attempts. */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    const h = a.href; let ev = "";
    if (h.indexOf("mailto:") === 0) ev = "email_click";
    else if (h.indexOf("wa.me/") > -1) ev = "whatsapp_click";
    else if (h.indexOf("calendly.com") > -1) ev = "book_call_click";
    if (ev) gtag("event", ev, { link_url: h.split("?")[0], page_path: location.pathname, button: a.id || a.className || "" });
  }, true);
})();

/* ---------- Plausible Analytics (counts visits without cookies) ---------- */
(function () {
  const src = SETTINGS.plausibleSrc; if (!src) return;
  window.plausible = window.plausible || function () { (plausible.q = plausible.q || []).push(arguments); };
  plausible.init = plausible.init || function (i) { plausible.o = i || {}; };
  const s = document.createElement("script"); s.async = true; s.src = src;
  document.head.appendChild(s);
  plausible.init();
})();

/* ---------- Mark the current page inside the Services menu ---------- */
document.querySelectorAll(".sub a").forEach(a => { if (a.pathname === location.pathname && !a.hash) a.setAttribute("aria-current", "page"); });
