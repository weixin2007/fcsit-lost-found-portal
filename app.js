/* ===== Data (unchanged content from the live prototype) ===== */
const ITEMS = [
  { id: "ITM-001", type: "found", title: "UM Student Smart Card (Matric)", cat: "Student ID / Cards", loc: "Block A · Lecture Hall 1", date: "2026-12-12", art: "card", status: "Unclaimed", desc: "Found near front row seat after WIA2006 lecture. Held at FCSIT Main Office." },
  { id: "ITM-002", type: "found", title: "Casio fx-570EX Calculator", cat: "Electronics", loc: "Block B · Makmal Komputer 3", date: "2026-12-11", art: "calc", status: "Claim Under Review", desc: "Black calculator with a small blue sticker on the back cover. Stored at Security Booth." },
  { id: "ITM-003", type: "lost", title: "Apple AirPods Pro Case (White)", cat: "Electronics", loc: "FCSIT Student Lounge", date: "2026-12-13", art: "earbuds", status: "Unclaimed", desc: "Lost around 3:00 PM near the charging tables. Has a clear silicone sleeve." },
  { id: "ITM-004", type: "exchange", title: "Systems Analysis & Design (Tilley, 12th Ed.)", cat: "Textbooks", loc: "FCSIT Foyer · Pickup", date: "2026-12-10", art: "book", status: "Unclaimed", desc: "Clean condition with light pencil notes. Free to pass on to junior FCSIT students." },
  { id: "ITM-005", type: "exchange", title: "Arduino Uno + Breadboard IoT Kit", cat: "Lab Kits / Components", loc: "Block A · Embedded Lab", date: "2026-12-09", art: "kit", status: "Unclaimed", desc: "Complete starter kit with jumper wires, LEDs, and ultrasonic sensor." },
  { id: "ITM-006", type: "found", title: "Silver Tumbler Bottle (500ml)", cat: "Accessories / Keys", loc: "Block A · Seminar Room 2", date: "2026-12-08", art: "bottle", status: "Unclaimed", desc: "Left on side desk after tutorial session. Held at Block A Admin Counter." },
  { id: "ITM-007", type: "found", title: "SanDisk 64GB USB Flash Drive", cat: "Electronics", loc: "Block B · Lab 4", date: "2026-12-07", art: "usb", status: "Returned", desc: "Verified owner via folder contents and returned at FCSIT Office." },
  { id: "ITM-008", type: "lost", title: "Hostel Keychain with Black Lanyard", cat: "Accessories / Keys", loc: "FCSIT Car Park Walkway", date: "2026-12-12", art: "keys", status: "Unclaimed", desc: "Two silver keys and a green RFID tag on a UM lanyard." },
  { id: "ITM-009", type: "exchange", title: "Data Structures & Algorithms Notes Pack", cat: "Textbooks", loc: "FCSIT Library Corner", date: "2026-12-06", art: "notes", status: "Unclaimed", desc: "Printed past-year tutorial solutions and handwritten summary sheets." },
  { id: "ITM-010", type: "found", title: "Logitech Wireless Mouse (Grey)", cat: "Electronics", loc: "Block B · Tutorial Room 1", date: "2026-12-05", art: "mouse", status: "Archived", desc: "Claimed and archived after 7-day verification." }
];
const CLAIMS = [
  { id: "CLM-101", itemId: "ITM-002", itemTitle: "Casio fx-570EX Calculator", matric: "25067254/1", proof: "Has my initials 'ZM' scratched inside the battery cover.", status: "Pending Review", date: "2026-12-13" },
  { id: "CLM-102", itemId: "ITM-007", itemTitle: "SanDisk 64GB USB Flash Drive", matric: "25059218/1", proof: "Contains folder 'WIA2006_Hana' with project drafts.", status: "Approved", date: "2026-12-08" }
];

const TYPE = {
  lost: { label: "Lost", chip: "rose", tint: "var(--rose-t)", pin: "var(--rose)", note: "help me get home" },
  found: { label: "Found", chip: "mint", tint: "var(--mint-t)", pin: "var(--mint)", note: "found it!" },
  exchange: { label: "Exchange", chip: "sun", tint: "var(--sun-t)", pin: "var(--sun)", note: "free to a good home" }
};
const STATUS = { "Unclaimed": "mint", "Claim Under Review": "sun", "Returned": "violet", "Archived": "", "Pending Review": "sun", "Verification Required": "sun", "Approved": "mint", "Rejected": "rose" };
const NOTE_BY_STATUS = { "Returned": "back with its owner", "Archived": "case closed", "Claim Under Review": "someone's checking..." };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const chip = (st) => `<span class="chip ${STATUS[st] ? "chip--" + STATUS[st] : ""}">${esc(st)}</span>`;

const state = { look: "c", role: "student", tab: "myclaims", q: "", sound: true, justChanged: null };

/* ===== Sound (Web Audio, no files) ===== */
let AC = null;
function tone(f1, f2, dur, type = "sine", gain = 0.12, delay = 0) {
  if (!state.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.02);
  } catch (e) { /* audio not available */ }
}
const SOUNDS = {
  a: { click: () => tone(520, 980, 0.09), ok: () => [523, 659, 784].forEach((f, i) => tone(f, f * 1.01, 0.14, "sine", 0.1, i * 0.08)) },
  b: { click: () => { tone(260, 720, 0.11, "sine", 0.14); tone(700, 1100, 0.06, "sine", 0.06, 0.05); }, ok: () => [392, 523, 659, 880].forEach((f, i) => tone(f * 0.8, f, 0.12, "triangle", 0.09, i * 0.07)) },
  c: { click: () => tone(1500, 650, 0.05, "triangle", 0.14), ok: () => { tone(880, 880, 0.08, "square", 0.04); tone(1320, 1320, 0.16, "square", 0.04, 0.09); } }
};
const sfx = (kind) => (SOUNDS[state.look] || SOUNDS.a)[kind]();
const sfxNo = () => tone(330, 200, 0.18, "triangle", 0.1);

/* ===== Click burst ===== */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const BURST = ["var(--mint)", "var(--sun)", "var(--rose)", "var(--violet)", "#fff"];
function burst(x, y) {
  if (reduce) return;
  const b = document.createElement("div");
  b.className = "burst"; b.style.left = x + "px"; b.style.top = y + "px";
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.5, d = 34 + Math.random() * 26;
    const s = document.createElement("i");
    s.style.background = BURST[i % BURST.length];
    s.style.setProperty("--dx", Math.cos(a) * d + "px");
    s.style.setProperty("--dy", Math.sin(a) * d + "px");
    s.style.setProperty("--r", (Math.random() * 180 - 90) + "deg");
    b.appendChild(s);
  }
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 700);
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("button, .ticket, a.logo, .nav a");
  if (!t) return;
  sfx("click");
  burst(e.clientX, e.clientY);
  if (!reduce && t.matches(".btn, .chip--btn")) { t.classList.remove("squish"); void t.offsetWidth; t.classList.add("squish"); }
});

/* ===== Toast ===== */
let toastT;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.remove("show"); void t.offsetWidth; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ===== Render: hero mini tickets ===== */
function renderMini() {
  $("#miniStack").innerHTML = ITEMS.filter(i => i.type === "found" && i.status !== "Archived").slice(0, 3).map(it => `
    <div class="mini">${ART.item(it.art)}<div><b>${esc(it.title)}</b><small>${ART.icon("pin")}${esc(it.loc)}</small></div></div>`).join("");
}

/* ===== Render: catalogue ===== */
function renderGrid() {
  const q = state.q.toLowerCase(), tp = $("#fType").value, cat = $("#fCat").value, st = $("#fStatus").value;
  const list = ITEMS.filter(it =>
    (!q || [it.title, it.loc, it.desc, it.cat].join(" ").toLowerCase().includes(q)) &&
    (!tp || it.type === tp) && (!cat || it.cat === cat) && (!st || it.status === st));
  const grid = $("#grid");
  if (!list.length) {
    grid.innerHTML = `<div class="empty">${ART.mascot("loupe")}<div class="bubble"><span class="hand">hmm, nothing here...</span>No item matches that yet. Try another word, or pin a new listing.</div></div>`;
    return;
  }
  grid.innerHTML = list.map((it, i) => {
    const T = TYPE[it.type], note = NOTE_BY_STATUS[it.status] || T.note;
    const action = it.status === "Unclaimed"
      ? `<button class="btn btn--primary btn--sm" type="button" data-claim="${it.id}">${it.type === "exchange" ? "Request item" : "Claim item"}</button>`
      : `<span class="ticket__id">${it.id}</span>`;
    return `<article class="ticket is-${it.type}" style="--tint:${T.tint};--pin:${T.pin};animation-delay:${i * 40}ms">
      <span class="ticket__pin" aria-hidden="true"></span>
      <div class="ticket__art">${ART.item(it.art)}<span class="chip chip--${T.chip}">${T.label}</span><span class="note">${note}</span></div>
      <div class="ticket__body">
        <h3><span class="item-name">${esc(it.title)}</span></h3>
        <p class="meta">${ART.icon("pin")}${esc(it.loc)}</p>
        <p class="meta">${ART.icon("cal")}${it.date} · ${esc(it.cat)}</p>
        <p class="desc">${esc(it.desc)}</p>
      </div>
      <footer class="ticket__foot"><span class="${state.justChanged === it.id ? "stamp" : ""}">${chip(it.status)}</span>${action}</footer>
    </article>`;
  }).join("");
}

/* ===== Render: desk ===== */
const TABS = {
  student: [["myclaims", "My claims & status"]],
  admin: [["admin", "Verification queue"], ["reports", "Monthly report"], ["myclaims", "All claims"]],
  principal: [["reports", "Monthly report"], ["myclaims", "Claims log"]]
};
function renderDesk() {
  $$("#roleSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.role === state.role));
  const tabs = TABS[state.role];
  if (!tabs.some(t => t[0] === state.tab)) state.tab = tabs[0][0];
  $("#tabs").innerHTML = tabs.map(([id, l]) => `<button class="chip chip--btn" type="button" data-tab="${id}" aria-pressed="${id === state.tab}">${l}</button>`).join("");
  const P = $("#deskPanel");
  if (state.tab === "myclaims") {
    P.innerHTML = `<div class="panel"><h3>Claim &amp; exchange requests</h3><p>Claim status is tracked separately from the item's own status.</p>
      <table><thead><tr><th>Claim</th><th>Item</th><th>Matric no.</th><th>Proof submitted</th><th>Status</th><th>Date</th></tr></thead><tbody>
      ${CLAIMS.map(c => `<tr><td><b>${c.id}</b></td><td>${esc(c.itemTitle)}</td><td>${esc(c.matric)}</td><td>${esc(c.proof)}</td><td>${chip(c.status)}</td><td>${c.date}</td></tr>`).join("")}
      </tbody></table></div>`;
  } else if (state.tab === "admin") {
    P.innerHTML = `<div class="panel"><h3>Office Staff · verification queue</h3><p>Check proof of ownership before releasing or archiving items.</p>
      <table><thead><tr><th>Claim</th><th>Item</th><th>Claimant</th><th>Ownership proof</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      ${CLAIMS.map(c => `<tr><td><b>${c.id}</b></td><td>${esc(c.itemTitle)}</td><td>${esc(c.matric)}</td><td>${esc(c.proof)}</td><td>${chip(c.status)}</td><td style="white-space:nowrap">
        ${c.status === "Pending Review" || c.status === "Verification Required"
          ? `<button class="btn btn--mint btn--sm" type="button" data-decide="${c.id}" data-to="Approved">${ART.icon("check")}Approve</button><button class="btn btn--rose btn--sm" type="button" data-decide="${c.id}" data-to="Rejected">${ART.icon("x")}Reject</button>`
          : `<span class="hand" style="font-size:20px">resolved</span>`}</td></tr>`).join("")}
      </tbody></table></div>`;
  } else {
    const total = ITEMS.length, open = ITEMS.filter(i => i.status === "Unclaimed").length;
    const done = ITEMS.filter(i => i.status === "Returned" || i.status === "Archived").length;
    const pending = CLAIMS.filter(c => c.status === "Pending Review").length;
    P.innerHTML = `<div class="stats">
        <div class="stat"><b>${total}</b><span>Total portal listings</span></div>
        <div class="stat"><b>${open}</b><span>Active unclaimed items</span></div>
        <div class="stat"><b>${done}</b><span>Returned &amp; archived</span></div>
        <div class="stat"><b>${pending}</b><span>Pending claim reviews</span></div>
      </div>
      <div class="panel"><h3>Principal monthly summary (December 2026)</h3><p>Compiled from D2 Item Listings, D3 Claim Records and D4 Archived Items.</p>
      <table><thead><tr><th>Category</th><th>Lost / Found</th><th>Exchange</th><th>Resolved</th></tr></thead><tbody>
        <tr><td>Electronics</td><td>3</td><td>0</td><td>2</td></tr>
        <tr><td>Student ID / Cards</td><td>1</td><td>0</td><td>0</td></tr>
        <tr><td>Accessories / Keys</td><td>2</td><td>0</td><td>0</td></tr>
        <tr><td>Textbooks &amp; Lab Kits</td><td>0</td><td>3</td><td>0</td></tr>
      </tbody></table></div>`;
  }
}

/* ===== Modals ===== */
let claimingId = null;
function openModal(id) { $(id).classList.add("open"); setTimeout(() => $(id + " input, " + id + " select")?.focus(), 50); }
function closeModals() { $$(".modal-bg").forEach(m => m.classList.remove("open")); }
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModals(); });
$$(".modal-bg").forEach(m => m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-close]")) closeModals(); }));

$("#postSubmit").addEventListener("click", () => {
  const title = $("#newTitle").value.trim(), loc = $("#newLoc").value.trim();
  if (!title || !loc) { sfxNo(); toast("Add a title and a location first"); return; }
  const type = $("#newType").value;
  ITEMS.unshift({ id: `ITM-0${ITEMS.length + 1}`, type, title, cat: $("#newCat").value, loc, date: "2026-12-14", art: type === "exchange" ? "box" : "tag", status: "Unclaimed", desc: $("#newDesc").value.trim() || "Submitted via FCSIT Portal." });
  ["#newTitle", "#newLoc", "#newDesc"].forEach(s => $(s).value = "");
  closeModals(); sfx("ok"); toast("Pinned to the board!");
  renderMini(); renderGrid(); renderDesk();
  document.getElementById("catalogue").scrollIntoView();
});
$("#claimSubmit").addEventListener("click", () => {
  const matric = $("#claimMatric").value.trim(), proof = $("#claimProof").value.trim();
  if (!matric || !proof) { sfxNo(); toast("Matric number and proof, please"); return; }
  const it = ITEMS.find(i => i.id === claimingId);
  it.status = "Claim Under Review";
  CLAIMS.unshift({ id: `CLM-10${CLAIMS.length + 1}`, itemId: it.id, itemTitle: it.title, matric, proof, status: "Pending Review", date: "2026-12-14" });
  $("#claimProof").value = "";
  state.justChanged = it.id;
  closeModals(); sfx("ok"); toast("Claim sent! Status: Pending Review");
  renderGrid(); renderDesk(); state.justChanged = null;
});

/* ===== Events ===== */
document.addEventListener("click", (e) => {
  const t = e.target;
  if (t.closest("[data-open='post']")) openModal("#postModal");
  const c = t.closest("[data-claim]");
  if (c) {
    claimingId = c.dataset.claim;
    const it = ITEMS.find(i => i.id === claimingId);
    $("#claimTitle").textContent = it.type === "exchange" ? "Request this item" : "Submit ownership claim";
    $("#claimInfo").innerHTML = `${ART.icon("tag")}${it.id} · ${esc(it.title)} (${esc(it.loc)})`;
    openModal("#claimModal");
  }
  const q = t.closest("[data-q]");
  if (q) { setQuery(q.dataset.q); document.getElementById("catalogue").scrollIntoView(); }
  const r = t.closest("[data-role]");
  if (r) { state.role = r.dataset.role; renderDesk(); }
  const tb = t.closest("[data-tab]");
  if (tb) { state.tab = tb.dataset.tab; renderDesk(); }
  const d = t.closest("[data-decide]");
  if (d) {
    const cl = CLAIMS.find(x => x.id === d.dataset.decide); cl.status = d.dataset.to;
    const it = ITEMS.find(i => i.id === cl.itemId);
    if (it) { it.status = cl.status === "Approved" ? "Returned" : "Unclaimed"; state.justChanged = it.id; }
    cl.status === "Approved" ? sfx("ok") : sfxNo();
    toast(`Claim ${cl.id} marked ${cl.status}`);
    renderDesk(); renderGrid(); renderMini(); state.justChanged = null;
  }
  const lk = t.closest("[data-look]");
  if (lk) setLook(lk.dataset.look);
});
function setQuery(v) { state.q = v; $("#heroQ").value = v; $("#fSearch").value = v; renderGrid(); }
$("#heroQ").addEventListener("input", e => setQuery(e.target.value));
$("#fSearch").addEventListener("input", e => setQuery(e.target.value));
$("#heroSearch").addEventListener("submit", e => { e.preventDefault(); document.getElementById("catalogue").scrollIntoView(); });
["#fType", "#fCat", "#fStatus"].forEach(s => $(s).addEventListener("change", renderGrid));

/* ===== Sound toggle ===== */
function paintSound() {
  const b = $("#soundBtn");
  b.innerHTML = ART.icon(state.sound ? "soundOn" : "soundOff");
  b.setAttribute("aria-pressed", state.sound); b.setAttribute("aria-label", state.sound ? "Sound on" : "Sound off");
}
$("#soundBtn").addEventListener("click", () => { state.sound = !state.sound; localStorage.setItem("lf-sound", state.sound ? "1" : "0"); paintSound(); });

/* ===== Theme setup (Ticket Stub) ===== */
function initTheme() {
  document.documentElement.dataset.theme = "c";
  const c = ART.cursor("c");
  document.documentElement.style.setProperty("--cur", c.base);
  document.documentElement.style.setProperty("--cur-hand", c.hand);
}

/* ===== Boot ===== */
$$("[data-mascot]").forEach(el => el.innerHTML = ART.mascot(el.dataset.mascot));
$$("[data-icon]").forEach(el => el.outerHTML = ART.icon(el.dataset.icon));
state.sound = localStorage.getItem("lf-sound") !== "0";
initTheme();
paintSound(); renderMini(); renderGrid(); renderDesk();
