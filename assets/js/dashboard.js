// Applicant dashboard: per-login application tracking.
// Each signed-in applicant sees only the documents they actually submitted
// (read from their reply emails). No per-document download links are shown.
import "./common.js";
import { store } from "./store.js";

const root = document.getElementById("root");
const menu = document.getElementById("menu");

// ── Chrome: mobile menu + logout ──────────────────────────────
const side = document.getElementById("side");
const scrim = document.getElementById("scrim");
const menuBtn = document.getElementById("menuBtn");
function closeMenu() { side.classList.remove("open"); scrim.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
menuBtn.addEventListener("click", () => { const o = side.classList.toggle("open"); scrim.classList.toggle("open", o); menuBtn.setAttribute("aria-expanded", o); });
scrim.addEventListener("click", closeMenu);
document.getElementById("logoutBtn").addEventListener("click", async () => {
  try { await store.signOut(); } catch {}
  location.replace("login.html");
});

// ── Styles ────────────────────────────────────────────────────
const style = document.createElement("style");
style.textContent = `
.p-menu{padding:12px 10px 0;display:flex;flex-direction:column;gap:3px}
.p-nav{display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:9px;color:#c4d3e4;text-decoration:none;font-size:.9rem;line-height:1.2}
.p-nav:hover{background:rgba(255,255,255,.06);color:#fff}
.p-nav.active{background:rgba(114,184,49,.18);color:#fff}
.p-nav-num{width:23px;height:23px;border-radius:50%;display:grid;place-items:center;font-size:.72rem;font-weight:700;background:rgba(255,255,255,.1);color:#dbe8f6;flex:none}
.p-nav.done .p-nav-num{background:var(--green);color:#07210a}
.p-nav.active .p-nav-num{background:#fff;color:var(--navy)}
.p-nav-label{flex:1}
.p-nav-tag{font-size:.62rem;font-weight:800;letter-spacing:.4px;text-transform:uppercase;padding:2px 7px;border-radius:999px;background:rgba(255,255,255,.12);color:#e7eefb}
.p-nav.done .p-nav-tag{background:rgba(114,184,49,.22);color:#cdeaa6}
.p-nav.active .p-nav-tag{background:#fff;color:var(--navy)}

.trk{max-width:880px;margin:0 auto}
.trk-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin:0 0 24px;flex-wrap:wrap}
.trk-head h1{font-family:var(--head);font-size:1.55rem;color:var(--navy);margin:0;letter-spacing:-.01em}
.trk-sub{color:var(--muted);margin:5px 0 0;font-size:.92rem}
.trk-chip{color:#fff;font-weight:600;font-size:.82rem;padding:9px 16px;border-radius:999px;white-space:nowrap}
.trk-chip.final{background:var(--navy)}
.trk-chip.docs{background:var(--warn);color:#fff}
.trk-card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:24px;margin:0 0 20px}
.trk-current{display:flex;gap:16px;align-items:flex-start;border-left:4px solid var(--green)}
.trk-current.docs{border-left-color:var(--warn)}
.trk-current-ic{width:46px;height:46px;border-radius:50%;background:var(--accent-soft);color:var(--green-ink);display:grid;place-items:center;flex:none}
.trk-current.docs .trk-current-ic{background:var(--warn-soft);color:var(--warn)}
.trk-current h2{font-family:var(--head);font-size:1.14rem;color:var(--navy);margin:0 0 7px}
.trk-current p{color:var(--ink);margin:0;line-height:1.6;font-size:.95rem}

.trk-sec-h{font-family:var(--head);font-size:1.14rem;color:var(--navy);margin:0 0 16px}
.trk-steps{list-style:none;margin:0;padding:2px 0}
.trk-step{display:flex;gap:16px;position:relative}
.trk-step:not(:last-child){padding-bottom:26px}
.trk-rail{position:relative;flex:none;width:36px;display:flex;justify-content:center}
.trk-node{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:.9rem;z-index:1;border:2px solid;background:#fff}
.trk-step.done .trk-node{background:var(--green);border-color:var(--green);color:#fff}
.trk-step.current .trk-node{border-color:var(--navy);color:var(--navy);box-shadow:0 0 0 4px var(--brand-soft)}
.trk-step.pending .trk-node{border-color:var(--line);color:var(--muted)}
.trk-ln{position:absolute;top:36px;bottom:-26px;left:17px;width:2px;background:var(--line)}
.trk-step.done .trk-ln{background:var(--green)}
.trk-step:last-child .trk-ln{display:none}
.trk-body{padding-top:6px;flex:1}
.trk-body h3{margin:0;font-size:1.02rem;color:var(--navy);font-family:var(--head);font-weight:600}
.trk-body p{margin:3px 0 0;color:var(--muted);font-size:.87rem;line-height:1.5}
.trk-badge{display:inline-block;margin-top:8px;font-size:.66rem;font-weight:800;text-transform:uppercase;letter-spacing:.5px;padding:3px 10px;border-radius:999px}
.badge-done{background:var(--accent-soft);color:var(--green-ink)}
.badge-cur{background:var(--brand-soft);color:var(--navy)}
.badge-pend{background:#EEF1F5;color:var(--muted)}

.trk-card-h{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 6px;flex-wrap:wrap}
.trk-card-h h2{font-family:var(--head);font-size:1.14rem;color:var(--navy);margin:0}
.trk-count{font-weight:700;color:var(--green-ink);background:var(--accent-soft);padding:5px 12px;border-radius:999px;font-size:.82rem;white-space:nowrap}
.trk-note{color:var(--muted);font-size:.9rem;margin:0 0 18px;line-height:1.5}
.trk-docs{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.trk-doc{display:flex;align-items:center;gap:11px;padding:12px 14px;border:1px solid var(--line);border-radius:9px;background:#FBFCFE}
.trk-doc-ic{color:var(--green-ink);flex:none;display:grid;place-items:center}
.trk-doc-name{flex:1;font-size:.88rem;color:var(--ink);line-height:1.3}
.trk-doc-tag{font-size:.64rem;font-weight:800;text-transform:uppercase;letter-spacing:.4px;color:var(--green-ink);white-space:nowrap}
.trk-await{display:flex;gap:13px;align-items:flex-start;padding:16px 18px;border:1px dashed var(--line);border-radius:10px;background:var(--warn-soft)}
.trk-await-ic{color:var(--warn);flex:none;display:grid;place-items:center}
.trk-await p{margin:0;color:var(--ink);font-size:.9rem;line-height:1.55}
.trk-foot{color:var(--muted);font-size:.82rem;text-align:center;margin:4px 0 0;line-height:1.5}
@media(max-width:640px){.trk-docs{grid-template-columns:1fr}.trk-head h1{font-size:1.35rem}}
`;
document.head.appendChild(style);

const CHECK = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
const CLOCK = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>`;
const INBOXIC = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"></path><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg>`;

// Standard document catalogue (indices 0-13)
const DOC_CATALOG = [
  "Pitch Deck",
  "Financial Projection",
  "Certificate of Incorporation",
  "Company PAN",
  "Memorandum of Association (MoA)",
  "Articles of Association (AoA)",
  "LLP Agreement / Deed",
  "DPIIT Recognition Certificate",
  "Audited Financial Statements",
  "Bank Statements (last 12 months)",
  "Income Tax & GST Returns",
  "Directors KYC (Aadhaar, PAN, DL, Voter ID)",
  "Detailed Financial Model & Milestone Plan",
  "Office Images (Outside & Inside)",
];
const ALL = DOC_CATALOG.map((_, i) => i);
const except = (...skip) => ALL.filter(i => !skip.includes(i));

// Per-applicant submissions. Keyed by a one-way hash of the login email
// (no emails or names stored here), so the public page exposes no identities.
// stage: "final" = in final review; "docs" = documents still being collected.
// received: indices into DOC_CATALOG that the applicant has provided.
const SUBMISSIONS = {
  "9ea69c07da6152cf": { stage: "final", received: ALL },
  "7b9694f187d9f4e7": { stage: "final", received: ALL },
  "82c89cb77979af61": { stage: "final", received: ALL },
  "e6f4d1eda2f6d62c": { stage: "final", received: except(6) },
  "53a8835013507fe8": { stage: "final", received: except(9) },
  "392480d3f8b21880": { stage: "final", received: except(6) },
  "ea7bcb9ebdad7d0a": { stage: "final", received: except(6) },
  "0d15aba60b5e030e": { stage: "final", received: except(6, 8, 10) },
  "871e15b8c754bbf8": { stage: "docs",  received: [0] },
  "19fcc07ff5f5d48b": { stage: "docs",  received: [] },
  "4924a22759a7e056": { stage: "docs",  received: [] },
};

async function keyFor(email) {
  try {
    const data = new TextEncoder().encode((email || "").trim().toLowerCase() + "|sfs");
    const buf = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
  } catch { return ""; }
}

function stageList(stage) {
  // done flags depend on whether documents are in
  const docsDone = stage === "final";
  return [
    { n: 1, label: "Application Submitted", note: "Your application was received by Srujan Fund Support.", state: "done" },
    { n: 2, label: "Screening Cleared", note: "Your application passed the initial screening round.", state: "done" },
    { n: 3, label: "Final Meeting", note: "You presented your business to the review panel.", state: "done" },
    { n: 4, label: "Documents Submitted", note: docsDone ? "Your documents were received and verified." : "We are collecting your required documents.", state: docsDone ? "done" : "current" },
    { n: 5, label: "Final Review", note: "Your application is with the panel for the final funding decision.", state: docsDone ? "current" : "pending" },
    { n: 6, label: "Funding Decision", note: "The outcome will be shared with you by email.", state: "pending" },
  ];
}

function renderMenu(stage) {
  const docsDone = stage === "final";
  const items = [
    { href: "#top", num: 1, label: "Overview", tag: "", cls: "" },
    { href: "#progress", num: 2, label: "Progress", tag: "", cls: "" },
    { href: "#documents", num: 3, label: "Documents", tag: docsDone ? "Received" : "Pending", cls: docsDone ? "done" : "" },
    { href: "#stage", num: 4, label: "Current Stage", tag: docsDone ? "Review" : "Docs", cls: "active" },
  ];
  menu.innerHTML = items.map(i =>
    `<a class="p-nav ${i.cls}" href="${i.href}"><span class="p-nav-num">${i.num}</span><span class="p-nav-label">${i.label}</span>${i.tag ? `<span class="p-nav-tag">${i.tag}</span>` : ""}</a>`
  ).join("");
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
}

function renderMain(entry) {
  const stage = entry.stage;
  const final = stage === "final";
  const received = entry.received;

  const steps = stageList(stage).map(s => {
    const badge = s.state === "done" ? `<span class="trk-badge badge-done">Completed</span>`
      : s.state === "current" ? `<span class="trk-badge badge-cur">In progress</span>`
      : `<span class="trk-badge badge-pend">Pending</span>`;
    const node = s.state === "done" ? CHECK : s.n;
    return `<li class="trk-step ${s.state}" ${s.state === "current" ? 'id="stage"' : ""}>
        <div class="trk-rail"><span class="trk-node">${node}</span><span class="trk-ln"></span></div>
        <div class="trk-body"><h3>${s.label}</h3><p>${s.note}</p>${badge}</div>
      </li>`;
  }).join("");

  const chip = final
    ? `<span class="trk-chip final">Final Review Stage</span>`
    : `<span class="trk-chip docs">Documents Pending</span>`;

  const current = final
    ? `<section class="trk-card trk-current">
        <div class="trk-current-ic">${CLOCK}</div>
        <div>
          <h2>Your application is in Final Review</h2>
          <p>Your documents have been received and your application is now with the review panel for the final funding decision. You will be notified by email once a decision has been made. No further action is needed from your side at this stage.</p>
        </div>
      </section>`
    : `<section class="trk-card trk-current docs">
        <div class="trk-current-ic">${INBOXIC}</div>
        <div>
          <h2>We are awaiting your documents</h2>
          <p>Your application has cleared the meeting stage. To move forward to the final review, please share the remaining required documents at your earliest convenience. Once we have them, your application will proceed to the panel.</p>
        </div>
      </section>`;

  // Documents section
  let docsSection;
  if (received === null) {
    docsSection = `<section class="trk-card" id="documents">
        <h2 class="trk-sec-h">Documents</h2>
        <p class="trk-note" style="margin:0">Your submitted documents are on file with the review panel.</p>
      </section>`;
  } else if (received.length) {
    const list = received.map(i =>
      `<li class="trk-doc"><span class="trk-doc-ic">${CHECK}</span><span class="trk-doc-name">${DOC_CATALOG[i]}</span><span class="trk-doc-tag">Received</span></li>`
    ).join("");
    docsSection = `<section class="trk-card" id="documents">
        <div class="trk-card-h">
          <h2>Documents Received</h2>
          <span class="trk-count">${received.length} received</span>
        </div>
        <p class="trk-note">The documents below have been received and are on file with the review panel.</p>
        <ul class="trk-docs">${list}</ul>
      </section>`;
  } else {
    docsSection = `<section class="trk-card" id="documents">
        <h2 class="trk-sec-h">Documents</h2>
        <div class="trk-await">
          <span class="trk-await-ic">${INBOXIC}</span>
          <p>We have not received your documents yet. Please reply to our email with the required documents so we can proceed with your review. If you have already sent them, please allow a little time for them to be recorded.</p>
        </div>
      </section>`;
  }

  root.innerHTML = `
  <div class="trk" id="top">
    <div class="trk-head">
      <div>
        <h1>Application Tracking</h1>
        <p class="trk-sub">Srujan Fund Support &middot; Seed Funding Programme</p>
      </div>
      ${chip}
    </div>
    ${current}
    <section class="trk-card" id="progress">
      <h2 class="trk-sec-h">Application Progress</h2>
      <ul class="trk-steps">${steps}</ul>
    </section>
    ${docsSection}
    <p class="trk-foot">Access to this portal does not confirm or guarantee any funding. The final decision rests solely with the Srujan Fund Support panel.</p>
  </div>`;
}

// ── Auth gate + render ────────────────────────────────────────
let rendered = false;
store.onUser(async u => {
  if (!u) { location.replace("login.html"); return; }
  document.getElementById("userEmail").textContent = u.email || "";
  if (rendered) return;
  rendered = true;
  const key = await keyFor(u.email || "");
  // Unknown logins get a neutral "on file" view rather than a specific list.
  const entry = SUBMISSIONS[key] || { stage: "final", received: null };
  renderMenu(entry.stage);
  renderMain(entry);
});
