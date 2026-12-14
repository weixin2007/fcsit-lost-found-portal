let currentRole = "student";
let currentTab = "catalogue";
let selectedItemId = null;

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

function setRole(role) {
  currentRole = role;
  document.querySelectorAll(".role-btn").forEach((b, i) => {
    b.classList.toggle("active", ["student","admin","principal"][i] === role);
  });
  currentTab = role === "student" ? "catalogue" : role === "admin" ? "admin" : "reports";
  render();
}

function setTab(tab) {
  currentTab = tab;
  render();
}

function renderTabs() {
  const nav = document.getElementById("navTabs");
  const tabs = [
    { id: "catalogue", label: "Browse Catalogue" },
    { id: "myclaims", label: "My Claims & Status" }
  ];
  if (currentRole === "admin") tabs.push({ id: "admin", label: "Admin Verification Queue" });
  if (currentRole === "principal" || currentRole === "admin") tabs.push({ id: "reports", label: "Monthly Usage Report" });
  nav.innerHTML = tabs.map(t => `<div class="tab ${currentTab===t.id?'active':''}" onclick="setTab('${t.id}')">${t.label}</div>`).join("");
}

function statusClass(st) {
  if (st === "Unclaimed") return "st-unclaimed";
  if (st === "Claim Under Review" || st === "Pending Review" || st === "Verification Required") return "st-review";
  if (st === "Approved") return "st-approved";
  if (st === "Rejected") return "st-rejected";
  return "st-returned";
}

function renderCatalogue() {
  const main = document.getElementById("appMain");
  main.innerHTML = `
    <div class="filters">
      <input id="fSearch" placeholder="Search items, locations, or keywords..." oninput="filterCards()" />
      <select id="fType" onchange="filterCards()">
        <option value="">All Types</option>
        <option value="lost">Lost</option>
        <option value="found">Found</option>
        <option value="exchange">Item Exchange</option>
      </select>
      <select id="fCat" onchange="filterCards()">
        <option value="">All Categories</option>
        <option>Electronics</option>
        <option>Student ID / Cards</option>
        <option>Accessories / Keys</option>
        <option>Textbooks</option>
        <option>Lab Kits / Components</option>
      </select>
      <select id="fStatus" onchange="filterCards()">
        <option value="">All Statuses</option>
        <option>Unclaimed</option>
        <option>Claim Under Review</option>
        <option>Returned</option>
        <option>Archived</option>
      </select>
    </div>
    <div class="grid" id="cardsGrid"></div>
  `;
  filterCards();
}

function filterCards() {
  const q = (document.getElementById("fSearch")?.value || "").toLowerCase();
  const tp = document.getElementById("fType")?.value || "";
  const cat = document.getElementById("fCat")?.value || "";
  const st = document.getElementById("fStatus")?.value || "";
  const list = ITEMS.filter(it =>
    (!q || it.title.toLowerCase().includes(q) || it.loc.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q)) &&
    (!tp || it.type === tp) &&
    (!cat || it.cat === cat) &&
    (!st || it.status === st)
  );
  const grid = document.getElementById("cardsGrid");
  grid.innerHTML = list.map(it => `
    <div class="card">
      <div class="card-img">
        <span class="type-pill type-${it.type}">${it.type}</span>
        <span>${it.icon}</span>
      </div>
      <div class="card-body">
        <div class="card-title">${it.title}</div>
        <div class="card-meta">📍 ${it.loc} · ${it.date}</div>
        <div class="card-desc">${it.desc}</div>
      </div>
      <div class="card-footer">
        <span class="status-pill ${statusClass(it.status)}">${it.status}</span>
        ${it.status === "Unclaimed" ? `<button class="btn btn-primary btn-sm" onclick="openClaimModal('${it.id}')">${it.type==='exchange'?'Request Item':'Claim Item'}</button>` : `<span style="font-size:12px;color:var(--muted);">${it.id}</span>`}
      </div>
    </div>
  `).join("") || `<p style="color:var(--muted);">No matching listings found.</p>`;
}

function renderMyClaims() {
  document.getElementById("appMain").innerHTML = `
    <div class="panel">
      <h2 style="font-size:18px;margin-bottom:14px;color:var(--teal);">My Claim &amp; Exchange Requests</h2>
      <table>
        <thead><tr><th>Claim ID</th><th>Item</th><th>Matric No.</th><th>Proof Submitted</th><th>Claim Status</th><th>Date</th></tr></thead>
        <tbody>
          ${CLAIMS.map(c => `
            <tr>
              <td><strong>${c.id}</strong></td>
              <td>${c.itemTitle}</td>
              <td>${c.matric}</td>
              <td>${c.proof}</td>
              <td><span class="status-pill ${statusClass(c.status)}">${c.status}</span></td>
              <td>${c.date}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderAdmin() {
  document.getElementById("appMain").innerHTML = `
    <div class="panel">
      <h2 style="font-size:18px;margin-bottom:6px;color:var(--teal);">Office Staff · Claim Verification Queue</h2>
      <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">Verify proof of ownership before releasing or archiving items.</p>
      <table>
        <thead><tr><th>Claim ID</th><th>Item</th><th>Claimant</th><th>Ownership Proof</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${CLAIMS.map(c => `
            <tr>
              <td><strong>${c.id}</strong></td>
              <td>${c.itemTitle}</td>
              <td>${c.matric}</td>
              <td>${c.proof}</td>
              <td><span class="status-pill ${statusClass(c.status)}">${c.status}</span></td>
              <td>
                ${c.status === "Pending Review" || c.status === "Verification Required" ? `
                  <button class="btn btn-green btn-sm" onclick="decideClaim('${c.id}','Approved')">Approve</button>
                  <button class="btn btn-red btn-sm" onclick="decideClaim('${c.id}','Rejected')">Reject</button>
                ` : `<span style="color:var(--muted);font-size:12px;">Resolved</span>`}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderReports() {
  const total = ITEMS.length;
  const unclaimed = ITEMS.filter(i => i.status === "Unclaimed").length;
  const resolved = ITEMS.filter(i => i.status === "Returned" || i.status === "Archived").length;
  const pending = CLAIMS.filter(c => c.status === "Pending Review").length;
  document.getElementById("appMain").innerHTML = `
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-label">Total Portal Listings</div><div class="stat-val">${total}</div></div>
      <div class="stat-card"><div class="stat-label">Active Unclaimed Items</div><div class="stat-val">${unclaimed}</div></div>
      <div class="stat-card"><div class="stat-label">Returned &amp; Archived</div><div class="stat-val">${resolved}</div></div>
      <div class="stat-card"><div class="stat-label">Pending Claim Reviews</div><div class="stat-val">${pending}</div></div>
    </div>
    <div class="panel">
      <h2 style="font-size:18px;margin-bottom:10px;color:var(--teal);">Principal Monthly Summary (December 2026)</h2>
      <p style="font-size:13.5px;color:var(--muted);margin-bottom:14px;">Automatically compiled from D2 Item Listings, D3 Claim Records, and D4 Archived Items.</p>
      <table>
        <thead><tr><th>Category</th><th>Lost / Found</th><th>Exchange</th><th>Resolved</th></tr></thead>
        <tbody>
          <tr><td>Electronics</td><td>3</td><td>0</td><td>2</td></tr>
          <tr><td>Student ID / Cards</td><td>1</td><td>0</td><td>0</td></tr>
          <tr><td>Accessories / Keys</td><td>2</td><td>0</td><td>0</td></tr>
          <tr><td>Textbooks &amp; Lab Kits</td><td>0</td><td>3</td><td>0</td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function decideClaim(claimId, decision) {
  const c = CLAIMS.find(x => x.id === claimId);
  if (!c) return;
  c.status = decision;
  const item = ITEMS.find(i => i.id === c.itemId);
  if (item) item.status = decision === "Approved" ? "Returned" : "Unclaimed";
  showToast(`Claim ${claimId} marked as ${decision}`);
  render();
}

function openListingModal() { document.getElementById("listingModal").classList.add("open"); }
function openClaimModal(itemId) {
  selectedItemId = itemId;
  const it = ITEMS.find(i => i.id === itemId);
  document.getElementById("claimModalTitle").textContent = it.type === "exchange" ? "Request Exchange Item" : "Submit Ownership Claim";
  document.getElementById("claimItemInfo").textContent = `${it.id} · ${it.title} (${it.loc})`;
  document.getElementById("claimModal").classList.add("open");
}
function closeModals() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
}

function submitListing() {
  const title = document.getElementById("newTitle").value.trim();
  const loc = document.getElementById("newLoc").value.trim();
  const desc = document.getElementById("newDesc").value.trim();
  if (!title || !loc) { showToast("Please fill in title and location"); return; }
  const type = document.getElementById("newType").value;
  const cat = document.getElementById("newCat").value;
  ITEMS.unshift({
    id: `ITM-0${ITEMS.length + 1}`,
    type, title, cat, loc,
    date: "2026-12-14",
    icon: type === "exchange" ? "📦" : "🔎",
    status: "Unclaimed",
    desc: desc || "Submitted via FCSIT Portal."
  });
  closeModals();
  showToast("New listing published!");
  setTab("catalogue");
}

function submitClaim() {
  const matric = document.getElementById("claimMatric").value.trim();
  const proof = document.getElementById("claimProof").value.trim();
  if (!matric || !proof) { showToast("Please enter matric number and proof"); return; }
  const item = ITEMS.find(i => i.id === selectedItemId);
  item.status = "Claim Under Review";
  CLAIMS.unshift({
    id: `CLM-10${CLAIMS.length + 1}`,
    itemId: item.id,
    itemTitle: item.title,
    matric, proof,
    status: "Pending Review",
    date: "2026-12-14"
  });
  closeModals();
  showToast("Claim submitted! Status: Pending Review");
  render();
}

function render() {
  renderTabs();
  if (currentTab === "catalogue") renderCatalogue();
  else if (currentTab === "myclaims") renderMyClaims();
  else if (currentTab === "admin") renderAdmin();
  else if (currentTab === "reports") renderReports();
}

render();
