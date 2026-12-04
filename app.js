(function () {
  const app = document.getElementById("app");

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function statusPill(status) {
    const map = { healthy: ["healthy", "Healthy"], attn: ["attn", "Needs attention"], risk: ["risk", "At risk"] };
    const [cls, label] = map[status] || ["neutral", status];
    return `<span class="pill ${cls}">${esc(label)}</span>`;
  }

  function change(score, prev) {
    const diff = score - prev;
    if (diff === 0) return `<span class="muted">0</span>`;
    const color = diff > 0 ? "var(--healthy-fg)" : "var(--risk-fg)";
    return `<span style="color:${color}">${diff > 0 ? "+" : ""}${diff}</span>`;
  }

  function avg(list) {
    return Math.round(list.reduce((sum, c) => sum + c.score, 0) / list.length);
  }

  function renderDashboard() {
    const healthyPct = Math.round((CUSTOMERS.filter((c) => c.status === "healthy").length / CUSTOMERS.length) * 100);
    const attn = CUSTOMERS.filter((c) => c.status === "attn").length;
    const risk = CUSTOMERS.filter((c) => c.status === "risk").length;
    const rows = CUSTOMERS.slice().sort((a, b) => a.score - b.score).map((c) => `
      <tr class="clickable" tabindex="0" onclick="location.hash='#/customer/${esc(c.id)}'" onkeydown="if(event.key==='Enter')location.hash='#/customer/${esc(c.id)}'">
        <td>${esc(c.name)}${c.strategic ? ' <span class="pill info">Strategic</span>' : ""}</td>
        <td>${esc(c.owner)}</td>
        <td><strong style="font-weight:500">${c.score}</strong></td>
        <td>${statusPill(c.status)}</td>
        <td>${change(c.score, c.prev)}</td>
        <td>${esc(c.confidence)}</td>
      </tr>`).join("");

    app.innerHTML = `
      <h1>Customer health</h1>
      <p class="muted">Sample data. Sorted by lowest score first.</p>
      <div class="grid" style="margin:16px 0">
        <div class="metric"><div class="label">Accounts monitored</div><div class="value">${CUSTOMERS.length}</div></div>
        <div class="metric"><div class="label">Average score</div><div class="value">${avg(CUSTOMERS)}</div></div>
        <div class="metric"><div class="label">Healthy</div><div class="value">${healthyPct}%</div></div>
        <div class="metric"><div class="label">Needs attention</div><div class="value">${attn}</div></div>
        <div class="metric"><div class="label">At risk</div><div class="value">${risk}</div></div>
      </div>
      <div class="card" style="padding:0; overflow:auto">
        <table>
          <thead><tr><th>Customer</th><th>Owner</th><th>Score</th><th>Status</th><th>Change</th><th>Confidence</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="card">
        <h3>Early warning</h3>
        <p>Brightline Retail: competitor evaluation mentioned in two meetings this week.</p>
        <p class="muted">Recommended: schedule an executive sponsor call.</p>
      </div>`;
  }

  function renderProfile(id) {
    const p = PROFILES[id];
    if (!p) {
      app.innerHTML = `<h1>Customer not found</h1><p class="muted">This sample profile is only available for Summit Logistics.</p><a class="btn" href="#/">Back to dashboard</a>`;
      return;
    }
    const customer = CUSTOMERS.find((c) => c.id === id);
    const dimRows = DIMENSIONS.map((d) => {
      const dim = p.dimensions.find((x) => x.key === d.key);
      return `
        <div class="factor-group">
          <div class="head row" style="padding:10px 12px">
            <span>${esc(d.name)} <span class="muted">(${d.weight}% weight)</span></span>
            <strong style="font-weight:500">${dim.score}</strong>
          </div>
          <div class="body">
            ${dim.factors.map((f) => `<p>${esc(f.text)} <a href="#" onclick="return false" class="muted">View ${f.sources} linked sources</a></p>`).join("")}
          </div>
        </div>`;
    }).join("");

    const timeline = p.timeline.map((t) => `
      <div class="entry">
        <div class="meta">${esc(t.date)} · ${esc(t.source)} · ${esc(t.by)} · ${esc(t.type)}</div>
        <p class="text">${esc(t.text)}</p>
        <span class="pill ${t.sentiment === "Negative" ? "risk" : t.sentiment === "Positive" ? "healthy" : "attn"}">${esc(t.sentiment)}</span>
        ${t.opportunity ? ' <span class="pill info">Opportunity</span>' : ""}
      </div>`).join("");

    app.innerHTML = `
      <div class="row" style="margin-bottom:12px"><a href="#/">Back to dashboard</a></div>
      <div class="row" style="align-items:flex-start">
        <div>
          <h1>${esc(p.name)}</h1>
          <p class="muted">Owner: ${esc(p.owner)} · Last updated ${esc(p.lastUpdated)} · Confidence: ${esc(p.confidence)} · ${p.sourceCount} sources</p>
          ${statusPill(customer.status)}
        </div>
        <div class="metric" style="min-width:160px">
          <div class="label">Health score</div>
          <div class="value">${customer.score} <span style="font-size:14px">${change(customer.score, customer.prev)} vs last month</span></div>
        </div>
      </div>

      <div class="card" style="margin-top:16px">
        <h3>Account summary (sample AI output)</h3>
        ${p.summary.map((s) => `<p>${esc(s)}</p>`).join("")}
        <p><strong style="font-weight:500">Recommended:</strong> ${esc(p.recommended)}</p>
      </div>

      <div class="card">
        <h2>Health breakdown</h2>
        ${dimRows}
        <div class="pill neutral" style="display:block;white-space:normal;padding:10px 12px">Insufficient data: ${esc(p.missingData)}</div>
      </div>

      <div class="card">
        <h2>Intelligence timeline</h2>
        <div class="timeline">${timeline}</div>
      </div>`;
  }

  function renderIntake() {
    const types = ["Email", "Meeting notes", "Customer feedback", "Upload document", "Phone call", "Internal observation", "Opportunity"];
    app.innerHTML = `
      <h1>Add customer intelligence</h1>
      <p class="muted">Sample form. Nothing is saved or analyzed in this prototype.</p>
      <form class="card" id="intake" novalidate style="margin-top:16px">
        <div class="field">
          <label>Entry type</label>
          <div class="chips" role="group" aria-label="Entry type">
            ${types.map((t, i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-type="${esc(t)}">${esc(t)}</button>`).join("")}
          </div>
        </div>
        <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))">
          <div class="field">
            <label for="customer">Customer</label>
            <select id="customer">${CUSTOMERS.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("")}</select>
            <div class="hint">Matched from sender domain. Change if incorrect.</div>
          </div>
          <div class="field">
            <label for="source">Source</label>
            <input id="source" type="text" placeholder="Outlook, Teams, phone, or other" />
          </div>
        </div>
        <div class="field">
          <label for="content">Content</label>
          <textarea id="content" placeholder="Paste the email, notes, or feedback text"></textarea>
          <div class="error" id="content-error" hidden>Add the content before submitting.</div>
        </div>
        <div class="field">
          <label>Who said this?</label>
          <div class="chips" role="group" aria-label="Statement or assessment">
            <button type="button" class="chip" aria-pressed="true" data-who="Customer statement">Customer statement</button>
            <button type="button" class="chip" aria-pressed="false" data-who="Internal assessment">Internal assessment</button>
          </div>
          <div class="hint">The timeline keeps these two apart in every view.</div>
        </div>
        <div class="field">
          <label for="notes">Notes (optional)</label>
          <input id="notes" type="text" placeholder="Add context for the AI or for teammates" />
        </div>
        <div class="muted" style="background:var(--neutral);padding:10px 12px;border-radius:var(--radius);margin-bottom:14px">Submitted by: (sign-in required in production) · Date captured automatically</div>
        <div class="row" style="justify-content:flex-end">
          <a class="btn" href="#/">Cancel</a>
          <button class="primary" type="submit">Submit for analysis</button>
        </div>
        <div id="intake-status" class="muted" role="status" style="margin-top:12px"></div>
      </form>`;

    const form = document.getElementById("intake");
    form.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-type], button[data-who]");
      if (!btn) return;
      const group = btn.parentElement;
      group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const content = document.getElementById("content");
      const error = document.getElementById("content-error");
      if (!content.value.trim()) {
        error.hidden = false;
        content.setAttribute("aria-invalid", "true");
        content.focus();
        return;
      }
      error.hidden = true;
      content.removeAttribute("aria-invalid");
      document.getElementById("intake-status").textContent = "Prototype only. In production this entry would be analyzed and added to the customer timeline.";
      form.reset();
    });
    document.getElementById("content").addEventListener("input", () => {
      document.getElementById("content-error").hidden = true;
    });
  }

  function renderIntegrations() {
    app.innerHTML = `
      <h1>Data sources</h1>
      <p class="muted">Each connector feeds customer records through one shared adapter. Buttons are inactive in this prototype.</p>
      <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); margin-top:16px">
        ${INTEGRATIONS.map((i) => `
          <div class="connector">
            <div class="row" style="margin-bottom:8px"><h3 style="margin:0">${esc(i.name)}</h3><span class="pill ${i.statusClass}">${esc(i.status)}</span></div>
            <p class="muted">${esc(i.desc)}</p>
            <p style="font-size:13px">Feeds: ${esc(i.feeds)}</p>
            <p class="hint">${esc(i.sync)}</p>
            <button type="button" disabled style="opacity:.6;cursor:not-allowed">${esc(i.action)}</button>
          </div>`).join("")}
        <div class="connector dashed">
          <h3>Generic API or webhook</h3>
          <p class="muted">Connect any system that offers an API or approved export. Map its fields to a dimension.</p>
          <button type="button" disabled style="opacity:.6;cursor:not-allowed">Configure</button>
        </div>
      </div>`;
  }

  function route() {
    const hash = location.hash.replace(/^#/, "") || "/";
    const parts = hash.split("/").filter(Boolean);
    document.querySelectorAll(".topbar nav a").forEach((a) => a.classList.remove("active"));
    if (parts[0] === "customer") {
      renderProfile(parts[1]);
    } else if (parts[0] === "intake") {
      renderIntake();
    } else if (parts[0] === "integrations") {
      renderIntegrations();
    } else {
      renderDashboard();
    }
    const current = parts[0] === "customer" ? "customer" : parts[0] || "dashboard";
    const link = document.querySelector(`.topbar nav a[href*="${current === "dashboard" ? "#/\"" : "#/" + current}"]`);
    if (link) link.classList.add("active");
    app.focus();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();
})();
