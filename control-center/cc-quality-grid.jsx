/* global React, Icon, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — "The whole picture" (Part B amendment)
// One composed quality picture per practitioner — six signals that
// live in other rooms, REFERENCED here. Links out; never recalculates.
// ════════════════════════════════════════════════════════════════
const { useState: useQgS } = React;

const QG_DATA = {
  "Maya R.": { col: "#0F4E29", ledger: "maya", cards: [
    ["Reviews", "4.8 · 124 reviews", "Empathy 4.9 · knowledge 4.8 · punctuality 4.6", "Open reviews →", "reviews", false],
    ["Rebooking", "63%", "Clients returning within 60 days — above the 57% platform line.", "Her clients →", "prac/p-maya", false],
    ["Attendance", "No-shows 4%", "Below platform average; no pattern flags.", "Session health →", "sessions/health", false],
    ["Technical", "Clean 97%", "No recurring issues.", "Session health →", "sessions/health", false],
    ["Standing", "Good standing", "No validated notices in 12 months.", "Flags & notices →", "content/moderation", false],
    ["Money signals", "Refund rate 2.1% · 0 disputes", "Settled cleanly all period.", "Her ledger →", "financial/ledger/maya", false],
  ]},
  "Dev P.": { col: "#0E7490", ledger: "maya", attention: true, cards: [
    ["Reviews", "4.1 · 38 reviews", "Slipping from 4.6 over eight weeks — punctuality leads the mentions.", "Open reviews →", "reviews", true],
    ["Rebooking", "44%", "Below the 57% platform line and drifting.", "His clients →", "prac/p-dev", false],
    ["Attendance", "No-shows 11%", "Above platform average — pattern flagged in Session health.", "Session health →", "sessions/health", true],
    ["Technical", "Clean 94%", "No recurring issues.", "Session health →", "sessions/health", false],
    ["Standing", "1 active notice", "Notice 1 · misleading claims · 5 days left.", "Flags & notices →", "content/moderation", true],
    ["Money signals", "Refund rate 4.8% · 0 disputes", "Refunds tracking his punctuality mentions.", "His ledger →", "financial/ledger/maya", false],
  ]},
  "Aaron T.": { col: "#A96127", ledger: "aaron", cards: [
    ["Reviews", "4.6 · 89 reviews", "Empathy 4.8 · knowledge 4.5 · punctuality 4.4 — audio mentions recent.", "Open reviews →", "reviews", false],
    ["Rebooking", "58%", "On the platform line.", "His clients →", "prac/p-aaron", false],
    ["Attendance", "No-shows 5%", "Around platform average.", "Session health →", "sessions/health", false],
    ["Technical", "Clean 89%", "Three audio issues this month — setup, not practice.", "Session health →", "sessions/health", true],
    ["Standing", "Good standing", "1 validated notice · resolved.", "Flags & notices →", "content/moderation", false],
    ["Money signals", "Refund rate 1.9% · 1 challenge", "A reversal challenge in review — payouts unaffected.", "His ledger →", "financial/ledger/aaron", false],
  ]},
  "Leila H.": { col: "#462E8A", ledger: "maya", cards: [
    ["Reviews", "4.9 · 76 reviews", "Empathy 5.0 · knowledge 4.9 · punctuality 4.8", "Open reviews →", "reviews", false],
    ["Rebooking", "41%", "Fell 64% → 41% over eight weeks — the stars aren't saying why.", "Her clients →", "prac/p-leila", true],
    ["Attendance", "No-shows 3%", "Best on the platform.", "Session health →", "sessions/health", false],
    ["Technical", "Clean 98%", "No recurring issues.", "Session health →", "sessions/health", false],
    ["Standing", "Good standing", "No validated notices in 12 months.", "Flags & notices →", "content/moderation", false],
    ["Money signals", "Refund rate 1.2% · 0 disputes", "Settled cleanly all period.", "Her ledger →", "financial/ledger/maya", false],
  ]},
  "Noor S.": { col: "#B0552F", ledger: "maya", cards: [
    ["Reviews", "4.7 · 64 reviews", "Empathy 4.8 · knowledge 4.7 · punctuality 4.5", "Open reviews →", "reviews", false],
    ["Rebooking", "61%", "Above the 57% platform line.", "Her clients →", "prac/p-noor", false],
    ["Attendance", "No-shows 6%", "Around platform average.", "Session health →", "sessions/health", false],
    ["Technical", "Clean 96%", "No recurring issues.", "Session health →", "sessions/health", false],
    ["Standing", "3 validated cases · 12mo", "A pattern banner sits on her open case — conversation, never auto-action.", "Flags & notices →", "content/moderation", true],
    ["Money signals", "Refund rate 2.4% · 0 disputes", "The cancelled walk's refunds cleared cleanly.", "Her ledger →", "financial/ledger/maya", false],
  ]},
};

function WholePicture({ onNavigate, pushToast, attention }) {
  const names = Object.keys(QG_DATA).sort();
  const [who, setWho] = useQgS("Maya R.");
  const [composer, setComposer] = useQgS(false);
  const [q, setQ] = useQgS("");
  const [open, setOpen] = useQgS(false);
  const name = attention ? "Dev P." : who;
  const D = QG_DATA[name];
  const amberSignals = D.cards.filter((c) => c[5]).map((c) => c[2].replace(/\.$/, "").toLowerCase());

  return (
    <div className="cc-card" style={{ marginBottom: 16 }}>
      <div className="cc-card-head" style={{ marginBottom: 4 }}>
        <span className="cc-card-title">The whole picture</span>
        <div style={{ position: "relative" }}>
          <button className="cc-btn sm" onClick={() => setOpen((o) => !o)} disabled={attention} style={attention ? { opacity: .5 } : null}>
            <CCPracUI.Avatar name={name} colour={D.col} size={20} /> {name} <Icon name="chevronDown" size={13} />
          </button>
          {open && (
            <div className="cc-rowmenu" style={{ left: "auto", right: 0, top: 36, minWidth: 220 }} onMouseLeave={() => setOpen(false)}>
              <div className="cc-fsearch" style={{ minWidth: 0, height: 30, margin: "2px 2px 6px" }}><Icon name="search" size={12} color="var(--cc-text-3)" /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" /></div>
              {names.filter((n) => !q || n.toLowerCase().includes(q.toLowerCase())).map((n) => (
                <button key={n} className="cc-rowmenu-item" onClick={() => { setWho(n); setOpen(false); setQ(""); }}>
                  <CCPracUI.Avatar name={n} colour={QG_DATA[n].col} size={20} />{n}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="qg-grid">
        {D.cards.map(([label, value, ctx, link, route, amber]) => (
          <div key={label} className="qg-card">
            <div className="qg-l">{label}</div>
            <div className="qg-v" style={amber ? { color: "var(--cc-amber)" } : null}>{value}</div>
            <div className="qg-c">{ctx}</div>
            <button className="qg-link" onClick={() => onNavigate(route)}>{link}</button>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14 }}>
        <p style={{ flex: 1, textAlign: "center", fontSize: 13, color: "var(--cc-text-3)", margin: 0 }}>Composed from six rooms — managed in each. Quality here is a conversation starter, never a score.</p>
        {D.attention && <button className="cc-btn sm primary" style={{ flexShrink: 0 }} onClick={() => setComposer(true)}>Start a support conversation</button>}
      </div>

      {composer && (
        <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setComposer(false); }}>
          <div className="cc-drawer" style={{ width: 420 }}>
            <div className="cc-drawer-head"><div><h2>Message {name}</h2></div><button className="cc-modal-x" style={{ position: "static" }} onClick={() => setComposer(false)}><Icon name="close" size={16} /></button></div>
            <div className="cc-drawer-body">
              <div className="cc-2fa-label" style={{ marginTop: 0 }}>To</div>
              <span className="cc-togchip on" style={{ display: "inline-flex", marginBottom: 14 }}><CCPracUI.Avatar name={name} colour={D.col} size={20} /> {name}</span>
              <div className="cc-2fa-label">Message</div>
              <textarea className="cc-textarea" rows={6} defaultValue={`Hi ${name.split(" ")[0]} — nothing here is a problem to fix overnight. We noticed ${amberSignals[0] || "a few signals"}, and we'd rather ask how things feel from your side than guess. Anything we can take off your plate? — The Heelar team`} />
            </div>
            <div className="cc-drawer-foot"><button className="cc-btn ghost" onClick={() => setComposer(false)}>Cancel</button><button className="cc-btn primary" onClick={() => { setComposer(false); pushToast("Message sent to " + name); }}>Send message</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

window.CCQualityGrid = { WholePicture };
