/* global React, Icon, CCPracUI, CCPracDetail */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — REVIEWS & QUALITY (self-contained brief)
// Tab 1: stat strip · filters · two-pane list/detail · flag panel ·
// disabled Hide (enforcement lives in Flags & notices) · message panel ·
// hidden/restore loop. Tab 2: distribution · aspects · may-need-support.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo, useEffect } = React;
const { PageHead, Avatar } = CCPracUI;

const RV_PRACS = { "Maya R.": ["p-maya", "#0F4E29"], "Noor S.": ["p-noor", "#B0552F"], "Aaron T.": ["p-aaron", "#A96127"], "Dev P.": ["p-dev", "#0E7490"], "Leila H.": ["p-leila", "#462E8A"] };

const RV_SEED = [
  { id: 1, stars: 5, title: "She heard things I hadn't said", client: "Dana K.", session: "Somatic grounding — 1:1", prac: "Maya R.", ago: "2d ago", date: "14 Jun, 09:12", states: ["replied"], aspects: [5.0, 4.0, 4.5],
    body: "I booked this hour after months of carrying something I couldn't name. Maya didn't rush to name it either — she just made room.\n\nBy the end I understood what my shoulders had been doing all year. I left lighter, and slept properly for the first time in weeks.",
    reply: { date: "15 Jun", body: "Thank you, Dana — that hour mattered to me too." } },
  { id: 2, stars: 5, title: "The workshop felt like exhaling", client: "Lena P.", session: "Breath for burnout", prac: "Noor S.", ago: "3d ago", date: "13 Jun, 18:40", states: ["pinned"], aspects: [5.0, 4.5, 5.0],
    body: "Ninety minutes that undid about ninety days of clench. Noor paces the room like she can hear everyone's nervous system at once." },
  { id: 3, stars: 4, title: null, client: "Tom H.", session: "Evening yin circle", prac: "Aaron T.", ago: "4d ago", date: "12 Jun, 21:05", states: [], aspects: [4.5, 4.0, 4.0],
    body: "I came in skeptical and left wanting the next one in the calendar. The circle format works better than I expected — quiet, no pressure to share, but the option held open." },
  { id: 4, stars: 2, title: "Started 15 minutes late", client: "Priya M.", session: "Morning reset — 1:1", prac: "Dev P.", ago: "5d ago", date: "11 Jun, 08:55", states: ["flagged"], aspects: [3.5, 4.0, 1.5], flagReason: "Abusive language",
    body: "The session itself was fine once it started, but I sat in an empty room for fifteen minutes wondering if I'd been forgotten.\n\nHonestly, only an idiot runs a morning reset and can't read a clock. Be on time or don't bother." },
  { id: 5, stars: 5, title: "Week 3 changed something", client: "Sofia R.", session: "Grief, Gently — journey", prac: "Leila H.", ago: "6d ago", date: "10 Jun, 17:22", states: ["replied"], aspects: [5.0, 4.5, 4.5],
    body: "I won't pretend I understand what shifted, but week 3's checkpoint cracked something open that needed cracking. Leila held it exactly right.",
    reply: { date: "11 Jun", body: "I'm honoured to be walking it with you, Sofia." } },
  { id: 6, stars: 4, title: "Good, wanted more time for questions", client: "Marcus W.", session: "Foundations of breath — course", prac: "Maya R.", ago: "1w ago", date: "6 Jun, 12:30", states: [], aspects: [4.5, 5.0, 4.5],
    body: "The modules are beautifully built and the live call was warm, but twelve of us in forty-five minutes meant questions got squeezed. One more call per module would make this perfect." },
  { id: 7, stars: 5, title: "Gentle and unhurried", client: "Aisha B.", session: "Body scan — audio", prac: "Aaron T.", ago: "1w ago", date: "5 Jun, 22:15", states: [], aspects: [5.0, 4.5, 5.0],
    body: "I listen most evenings now. His voice never performs calm at you — it just is calm." },
  { id: 8, stars: 3, title: "Connection kept dropping", client: "Omar F.", session: "Evening yin circle", prac: "Aaron T.", ago: "1w ago", date: "4 Jun, 20:50", states: ["replied"], aspects: [4.5, 4.0, 3.0],
    body: "Aaron's guidance was lovely when I could hear it — the audio cut out three times in the first half hour. Hard to settle when you keep being yanked back.",
    reply: { date: "5 Jun", body: "I'm so sorry — we've fixed the audio setup since." } },
  { id: 9, stars: 2, title: null, client: "Jules D.", session: "Somatic grounding — 1:1", prac: "Maya R.", ago: "5w ago", date: "2 May, 10:18", states: ["hidden"], aspects: [2.0, 2.5, 3.0], hiddenLine: "Hidden after the notice ladder · reason: privacy breach · 2 May",
    body: "The session didn't work for me, and I think people should know she works out of the flat above the bakery on Elm Road — knock loudly." },
  { id: 10, stars: 5, title: "I rebooked before I left the room", client: "Hana S.", session: "In-person breathwork", prac: "Noor S.", ago: "2w ago", date: "30 May, 11:45", states: [], aspects: [5.0, 5.0, 4.5],
    body: "The Glasshouse session was the first time breathwork made physical sense to me. I rebooked before I left the room — that's the review." },
];

const Stars = ({ n, size = 14 }) => (
  <span className="rv-stars" style={{ fontSize: size }}>{[1, 2, 3, 4, 5].map((i) => <span key={i} className={i <= Math.round(n) ? "on" : ""}>★</span>)}</span>
);
const RvPill = ({ s }) => {
  const map = { flagged: ["Flagged", "rv-pill flagged"], hidden: ["Hidden", "rv-pill hidden"], pinned: ["Pinned", "rv-pill pinned"], replied: ["Replied", "rv-pill replied"] };
  const [l, c] = map[s]; return <span className={c}>{l}</span>;
};
const listTitle = (r) => r.title || r.body.split(" ").slice(0, 6).join(" ") + "…";

// ─── 420px side panel ───
function RvPanel({ title, foot, children, onClose }) {
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 420 }}>
        <div className="cc-drawer-head"><div><h2>{title}</h2></div><button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button></div>
        <div className="cc-drawer-body">{children}</div>
        <div className="cc-drawer-foot">{foot}</div>
      </div>
    </div>
  );
}

function FlagPanel({ r, onClose, onDone }) {
  const [reason, setReason] = useState("");
  return (
    <RvPanel title="Flag this review" onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" disabled={!reason} style={{ opacity: reason ? 1 : .5 }} onClick={onDone}>Flag it</button></>}>
      <div className="cc-card" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, background: "var(--cc-surface-2)", boxShadow: "none" }}>
        <Stars n={r.stars} /><span style={{ fontSize: 13, fontWeight: 600, color: "var(--cc-text)", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{listTitle(r)}</span><span style={{ fontSize: 12, color: "var(--cc-text-3)" }}>{r.client}</span>
      </div>
      <div className="cc-2fa-label" style={{ marginTop: 0 }}>Reason</div>
      <select className="cc-input" value={reason} onChange={(e) => setReason(e.target.value)}>
        <option value="">Choose a reason…</option>
        {["Abusive language", "Off-platform contact", "Spam or fake", "Privacy breach", "Other"].map((o) => <option key={o}>{o}</option>)}
      </select>
      <div className="cc-2fa-label">Note (optional)</div>
      <textarea className="cc-textarea" rows={3} placeholder="What should the reviewer look at?" />
      <p style={{ fontSize: 13, color: "var(--cc-text-2)", lineHeight: 1.55, marginTop: 12 }}>{r.client} will be notified and given the chance to amend — three notices before any action.</p>
    </RvPanel>
  );
}

function MessagePanel({ prac, template, onClose, onDone }) {
  const [body, setBody] = useState(template);
  return (
    <RvPanel title={`Message ${prac}`} onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" onClick={onDone}>Send message</button></>}>
      <div className="cc-2fa-label" style={{ marginTop: 0 }}>To</div>
      <span className="cc-togchip on" style={{ display: "inline-flex", marginBottom: 14 }}><Avatar name={prac} colour={(RV_PRACS[prac] || ["", "#0F4E29"])[1]} size={20} /> {prac}</span>
      <div className="cc-2fa-label">Message</div>
      <textarea className="cc-textarea" rows={6} value={body} onChange={(e) => setBody(e.target.value)} />
    </RvPanel>
  );
}

// ─── Tab 1 — Reviews ───
function ReviewsTab({ reviews, setReviews, onNavigate, pushToast, early }) {
  const [sel, setSel] = useState(1);
  const [q, setQ] = useState("");
  const [rating, setRating] = useState("All");
  const [state, setState] = useState("All");
  const [pracF, setPracF] = useState("All");
  const [sort, setSort] = useState("Newest");
  const [panel, setPanel] = useState(null); // flag | message
  const [restoreC, setRestoreC] = useState(false);

  const filters = [];
  if (rating !== "All") filters.push(["Rating " + rating, () => setRating("All")]);
  if (state !== "All") filters.push([state, () => setState("All")]);
  if (pracF !== "All") filters.push([pracF, () => setPracF("All")]);
  if (q) filters.push(["“" + q + "”", () => setQ("")]);

  const rows = useMemo(() => {
    let r = reviews.filter((x) => {
      if (rating !== "All" && x.stars !== +rating) return false;
      if (state !== "All") {
        const s = state.toLowerCase();
        if (s === "unreplied") { if (x.reply || x.states.includes("hidden")) return false; }
        else if (!x.states.includes(s)) return false;
      }
      if (pracF !== "All" && x.prac !== pracF) return false;
      if (q) { const t = (listTitle(x) + x.body + x.client + x.prac).toLowerCase(); if (!t.includes(q.toLowerCase())) return false; }
      return true;
    });
    if (sort === "Oldest") r = [...r].reverse();
    if (sort === "Lowest rating") r = [...r].sort((a, b) => a.stars - b.stars);
    if (sort === "Highest rating") r = [...r].sort((a, b) => b.stars - a.stars);
    return r;
  }, [reviews, q, rating, state, pracF, sort]);

  const cur = reviews.find((x) => x.id === sel) || rows[0];
  const stats = [
    ["Average rating", early ? "—" : "4.7", early ? null : ["▲ 0.1", "green"], early && "Not enough reviews yet"],
    ["Reviews this month", early ? "—" : "212", early ? null : ["▲ 38", "green"], early && "Not enough reviews yet"],
    ["Flagged awaiting review", early ? "—" : "3", null, early && "Not enough reviews yet", !early],
    ["Reply rate", early ? "—" : "68%", null, early ? "Not enough reviews yet" : null, false, "Reviews that received a practitioner reply."],
  ];

  const flagIt = () => {
    setReviews((p) => p.map((x) => x.id === cur.id ? { ...x, states: [...new Set([...x.states, "flagged"])] } : x));
    setPanel(null); pushToast("Sent to Flags & notices");
  };
  const restore = () => {
    setReviews((p) => p.map((x) => x.id === cur.id ? { ...x, states: x.states.filter((s) => s !== "hidden") } : x));
    setRestoreC(false); pushToast("Review restored");
  };

  return (
    <div>
      {/* Zone A */}
      <div className="cc-statband" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        {stats.map(([l, v, chip, sub, amber, tip]) => (
          <div key={l} className="cc-stat" title={tip || undefined}>
            <div className="cc-stat-label">{l}{tip ? " ⓘ" : ""}</div>
            <div className="cc-stat-val" style={amber ? { color: "var(--cc-amber)" } : null}>{v}{chip && <span className="rv-trend">{chip[0]}</span>}</div>
            {sub && <div className="cc-stat-sub">{sub}</div>}
          </div>
        ))}
      </div>

      {/* Zone B */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: filters.length ? 8 : 16 }}>
        <div className="cc-fsearch" style={{ width: 280, minWidth: 0 }}><Icon name="search" size={14} color="var(--cc-text-3)" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by client, practitioner or words…" /></div>
        {[["Rating", rating, setRating, ["All", "5", "4", "3", "2", "1"]], ["State", state, setState, ["All", "Flagged", "Hidden", "Pinned", "Replied", "Unreplied"]], ["Practitioner", pracF, setPracF, ["All", ...Object.keys(RV_PRACS)]]].map(([l, v, set, opts]) => (
          <select key={l} className="cc-input" style={{ width: l === "Practitioner" ? 160 : 120, height: 38 }} value={v} onChange={(e) => set(e.target.value)}>
            {opts.map((o) => <option key={o}>{o}</option>)}
          </select>
        ))}
        {filters.length > 0 && <button className="cc-reflink" onClick={() => { setQ(""); setRating("All"); setState("All"); setPracF("All"); }}>Clear all</button>}
      </div>
      {filters.length > 0 && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
          {filters.map(([l, clear]) => <span key={l} className="cc-togchip on">{l} <button style={{ border: 0, background: 0, color: "inherit", cursor: "pointer", padding: 0 }} onClick={clear}><Icon name="close" size={11} /></button></span>)}
        </div>
      )}

      {/* Zone C */}
      <div className="rv-grid">
        <div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
            <select className="cc-input" style={{ width: 150, height: 32, fontSize: 12 }} value={sort} onChange={(e) => setSort(e.target.value)}>
              {["Newest", "Oldest", "Lowest rating", "Highest rating"].map((o) => <option key={o}>{o === "Newest" ? "Newest first" : o}</option>)}
            </select>
          </div>
          <div className="rv-list cc-card" style={{ padding: 0 }}>
            {rows.length === 0 ? <div className="cc-dt-empty" style={{ padding: 30 }}>No reviews match — try a practitioner's name</div> : rows.map((r) => (
              <button key={r.id} className={"rv-row" + (cur && cur.id === r.id ? " sel" : "")} onClick={() => setSel(r.id)}>
                <span className="rv-row-1"><Stars n={r.stars} /><span className="rv-row-t">{listTitle(r)}</span><span className="rv-row-d">{r.ago}</span></span>
                <span className="rv-row-2">{r.client} on “{r.session}” with {r.prac}</span>
                {(r.states.length > 0 || r.reply) ? <span className="rv-row-3">{r.states.map((s) => <RvPill key={s} s={s} />)}{r.reply && !r.states.includes("replied") && <RvPill s="replied" />}</span> : null}
              </button>
            ))}
            <div className="rv-foot">1,847 reviews</div>
          </div>
        </div>

        {/* detail */}
        {cur && (
          <div className="cc-card" style={{ padding: 24 }}>
            {cur.states.includes("hidden") && <div className="rv-banner">{cur.hiddenLine}</div>}
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 8 }}>
              <Stars n={cur.stars} size={18} />
              <span style={{ fontSize: 16, fontWeight: 600, color: "var(--cc-text)", fontFamily: "'Poppins',sans-serif", flex: 1 }}>{cur.title || "(untitled)"}</span>
              <span style={{ display: "inline-flex", gap: 5 }}>{cur.states.map((s) => <RvPill key={s} s={s} />)}</span>
            </div>
            <div style={{ fontSize: 13, color: "var(--cc-text-3)", marginBottom: 16 }}>
              {cur.client} · after “<button className="rv-link" onClick={() => onNavigate("sess/s-done")}>{cur.session}</button>” with <button className="rv-link" onClick={() => onNavigate("prac/" + (RV_PRACS[cur.prac] || ["p-maya"])[0])}>{cur.prac}</button> · {cur.date}
            </div>
            <div style={{ maxWidth: 680, color: cur.states.includes("hidden") ? "var(--cc-text-4)" : "var(--cc-text)", fontSize: 14, lineHeight: 1.65 }}>
              {cur.body.split("\n\n").map((p, i) => <p key={i} style={{ margin: "0 0 12px" }}>{p}</p>)}
            </div>
            <div style={{ margin: "16px 0" }}>
              {[["Empathy", cur.aspects[0]], ["Knowledge", cur.aspects[1]], ["Punctuality", cur.aspects[2]]].map(([l, v]) => (
                <div key={l} className="rv-aspect"><span className="rv-aspect-l">{l}</span><span className="rv-aspect-track"><span className="rv-aspect-fill" style={{ width: (v / 5) * 100 + "%" }} /></span><span className="rv-aspect-v">{v.toFixed(1)}</span></div>
              ))}
            </div>
            {cur.reply && (
              <div className="rv-reply">
                <div style={{ fontSize: 12, color: "var(--cc-text-3)", marginBottom: 5 }}>{cur.prac} replied · {cur.reply.date}</div>
                <div style={{ fontSize: 14, color: "var(--cc-text)", lineHeight: 1.55 }}>{cur.reply.body}</div>
              </div>
            )}
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 20, flexWrap: "wrap" }}>
              {cur.states.includes("hidden") ? (
                <button className="cc-btn sm" onClick={() => setRestoreC(true)}>Restore</button>
              ) : (<>
                <button className="cc-btn ghost sm" style={{ color: "var(--cc-amber)" }} onClick={() => setPanel("flag")}><Icon name="flag" size={13} /> Flag for review</button>
                <span title="Hiding is an enforcement outcome — it unlocks at the end of the notice ladder in Flags & notices." style={{ display: "inline-flex" }}>
                  <button className="cc-btn ghost sm" disabled style={{ opacity: .4, cursor: "not-allowed" }}>Hide</button>
                </span>
                <button className="cc-btn ghost sm" onClick={() => setPanel("message")}><Icon name="messages" size={13} /> Message practitioner</button>
              </>)}
            </div>
          </div>
        )}
      </div>

      {panel === "flag" && <FlagPanel r={cur} onClose={() => setPanel(null)} onDone={flagIt} />}
      {panel === "message" && <MessagePanel prac={cur.prac} onClose={() => setPanel(null)} onDone={() => { setPanel(null); pushToast("Message sent to " + cur.prac); }}
        template={`Hi ${cur.prac.split(" ")[0]} — a recent review mentioned punctuality. No concern from our side; just checking everything's okay with your scheduling. — The Heelar team`} />}
      {restoreC && (
        <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setRestoreC(false); }}>
          <div className="cc-modal" style={{ maxWidth: 400 }}>
            <div className="cc-modal-head"><div className="cc-modal-icon" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="return" size={18} /></div><div><h2>Restore this review to public view?</h2></div></div>
            <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={() => setRestoreC(false)}>Cancel</button><button className="cc-btn primary" onClick={restore}>Restore</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Tab 2 — Quality ───
function QualityTab({ pushToast, early, anomaly }) {
  const [reached, setReached] = useState([]);
  const [msg, setMsg] = useState(null);
  const [held, setHeld] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [holdC, setHoldC] = useState(false);
  const [disInput, setDisInput] = useState(false);
  const [disReason, setDisReason] = useState("");
  const DIST = [["5 stars", 1212, 66], ["4 stars", 388, 21], ["3 stars", 148, 8], ["2 stars", 62, 3], ["1 star", 37, 2]];
  const SUPPORT = [
    ["Dev P.", "punctuality mentions in 4 of his last 9 reviews; average slipped 4.6 → 4.1. His calendar may not reflect his real availability.", [4.7, 4.7, 4.6, 4.6, 4.5, 4.5, 4.4, 4.3, 4.3, 4.2, 4.1, 4.1], null],
    ["Aaron T.", "three reviews this month mention audio issues. Likely his setup, not his practice.", [4.8, 4.8, 4.8, 4.7, 4.8, 4.7, 4.6, 4.6, 4.5, 4.6, 4.5, 4.5], null],
    ["Leila H.", "ratings steady at 4.9, but rebooking fell 64% → 41% over eight weeks. Something the stars aren't saying — worth a gentle check-in.", [64, 62, 60, 58, 55, 52, 50, 47, 45, 43, 42, 41], "Hi Leila — nothing wrong on our side at all. We just noticed fewer returning bookings lately and wanted to ask how things feel from where you sit. — The Heelar team"],
  ];
  if (early) return (
    <div>
      <div className="cc-card-grid-2" style={{ opacity: .35, pointerEvents: "none" }}>
        <div className="cc-card" style={{ height: 200 }} /><div className="cc-card" style={{ height: 200 }} />
      </div>
      <p style={{ textAlign: "center", fontSize: 13, color: "var(--cc-text-3)", marginTop: 20 }}>Quality patterns appear as reviews arrive.</p>
    </div>
  );
  return (
    <div>
      {/* A1 · the three signal tiles */}
      <div className="cc-statband" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
        <div className="cc-stat" title="Completed sessions that received a review. Low isn't bad — but a fall is a signal.">
          <div className="cc-stat-label">Review rate ⓘ</div><div className="cc-stat-val">31%</div>
        </div>
        <div className="cc-stat" title="Clients who book the same practitioner again within 60 days. The truest quality signal — quiet clients vote with their calendars.">
          <div className="cc-stat-label">Rebooking rate ⓘ</div><div className="cc-stat-val">57%<span className="rv-trend">▲ 2</span></div>
        </div>
        <div className="cc-stat" title="Velocity and pattern checks on incoming reviews. Anomalies appear below.">
          <div className="cc-stat-label">Review integrity ⓘ</div>
          <div className="cc-stat-val" style={{ color: anomaly && !held && !dismissed ? "var(--cc-amber)" : "var(--cc-ok)" }}>{anomaly && !held && !dismissed ? "1 pattern" : "Clear"}</div>
        </div>
      </div>
      <div className="cc-card-grid-2" style={{ marginBottom: 16 }}>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Rating distribution</span></div>
          {DIST.map(([l, n, p]) => (
            <div key={l} className="rv-aspect"><span className="rv-aspect-l" style={{ width: 56 }}>{l}</span><span className="rv-aspect-track" style={{ flex: 1, width: "auto" }}><span className="rv-aspect-fill" style={{ width: p + "%" }} /></span><span className="rv-aspect-v" style={{ width: 86 }}>{n.toLocaleString()} · {p}%</span></div>
          ))}
        </div>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">What clients feel</span></div>
          {[["Empathy", 4.8], ["Knowledge", 4.7], ["Punctuality", 4.5]].map(([l, v]) => (
            <div key={l} className="rv-aspect"><span className="rv-aspect-l">{l}</span><span className="rv-aspect-track" style={{ flex: 1, width: "auto" }}><span className="rv-aspect-fill" style={{ width: (v / 5) * 100 + "%" }} /></span><span className="rv-aspect-v">{v.toFixed(1)}</span></div>
          ))}
          <p style={{ fontSize: 12, color: "var(--cc-text-3)", margin: "12px 0 0" }}>Heelar reviews rate the relationship, not just the service.</p>
        </div>
      </div>

      <div className="cc-card" style={{ marginBottom: 16 }}>
        <div className="cc-card-head"><span className="cc-card-title">May need support</span></div>
        <p style={{ fontSize: 13, color: "var(--cc-text-3)", margin: "0 0 12px" }}>Patterns framed for care, not ranking.</p>
        {SUPPORT.map(([name, signal, spark, tmpl]) => {
          const mn = Math.min(...spark), mx = Math.max(...spark);
          return (
          <div key={name} className="cc-listrow" style={{ padding: "12px 0", gap: 13 }}>
            <Avatar name={name} colour={(RV_PRACS[name] || ["", "#462E8A"])[1]} size={32} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <span style={{ fontSize: 14, fontWeight: 500, color: "var(--cc-text)" }}>{name}</span>
              <span style={{ display: "block", fontSize: 13, color: "var(--cc-text-2)", marginTop: 2, lineHeight: 1.5 }}>{signal}</span>
            </div>
            <span className="rv-spark">{spark.map((v, i) => <span key={i} style={{ height: ((v - mn) / (mx - mn || 1)) * 75 + 25 + "%", background: i === spark.length - 1 ? "var(--cc-amber)" : "var(--cc-surface-3)" }} />)}</span>
            {reached.includes(name)
              ? <span style={{ fontSize: 12, color: "var(--cc-text-4)", display: "inline-flex", alignItems: "center", gap: 5 }}><Icon name="check" size={13} color="var(--cc-ok)" /> Reached out · just now</span>
              : <button className="cc-btn ghost sm" onClick={() => setMsg([name, signal, tmpl])}>Start a support conversation</button>}
          </div>
        );})}
      </div>

      {/* A3 · review integrity (the gaming check) */}
      <div className="cc-card" style={{ marginBottom: 6 }}>
        <div className="cc-card-head"><span className="cc-card-title">Review integrity</span>{anomaly && !held && !dismissed && <span className="rv-pill flagged">1 pattern</span>}</div>
        {(!anomaly || dismissed) ? (
          <p style={{ fontSize: 13, color: "var(--cc-text-3)", display: "flex", gap: 8, alignItems: "center", margin: 0 }}><Icon name="check" size={14} color="var(--cc-ok)" /> No unusual patterns this period — velocity, account-age and pairing checks all quiet.</p>
        ) : (
          <div className="cc-listrow" style={{ padding: "4px 0", gap: 11, flexWrap: "wrap" }}>
            <span className="cc-roster-dot" style={{ background: "var(--cc-amber)" }} />
            <span style={{ flex: 1, minWidth: 220, fontSize: 13, color: "var(--cc-text)" }}>Six 5★ reviews for Dev P. in 48 hours, four from accounts under a week old.</span>
            {held ? <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>Held · just now</span> : (
              <span style={{ display: "inline-flex", gap: 7, alignItems: "center", flexWrap: "wrap" }}>
                <button className="cc-btn ghost sm" onClick={() => setHoldC(true)}>Hold from public averages</button>
                {disInput ? (
                  <span style={{ display: "inline-flex", gap: 6 }}>
                    <input className="cc-input" style={{ width: 170, height: 32, fontSize: 12 }} autoFocus value={disReason} onChange={(e) => setDisReason(e.target.value)} placeholder="Why is this fine?" />
                    <button className="cc-btn sm" disabled={!disReason.trim()} style={{ opacity: disReason.trim() ? 1 : .5 }} onClick={() => { setDismissed(true); pushToast("Dismissed — explanation recorded"); }}>Dismiss</button>
                  </span>
                ) : <button className="cc-btn ghost sm" onClick={() => setDisInput(true)}>Dismiss — explained</button>}
              </span>
            )}
          </div>
        )}
      </div>
      <p style={{ fontSize: 12, color: "var(--cc-text-4)", margin: "0 0 16px", paddingLeft: 4 }}>Always reviewed by a human. Holding affects math, never speech.</p>

      <p style={{ textAlign: "center", fontSize: 13, color: "var(--cc-text-3)" }}>68% of reviews receive a practitioner reply — connection, not reputation management.</p>

      {holdC && (
        <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setHoldC(false); }}>
          <div className="cc-modal" style={{ maxWidth: 420 }}>
            <div className="cc-modal-head"><div className="cc-modal-icon" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}><Icon name="lock" size={18} /></div><div><h2>Hold from public averages?</h2><p>Holds these six from rating calculations while you look — the reviews stay visible, nothing is deleted.</p></div></div>
            <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={() => setHoldC(false)}>Cancel</button><button className="cc-btn primary" onClick={() => { setHeld(true); setHoldC(false); pushToast("Held from averages"); }}>Hold</button></div>
          </div>
        </div>
      )}

      {msg && <MessagePanel prac={msg[0]} onClose={() => setMsg(null)} onDone={() => { setReached((p) => [...p, msg[0]]); pushToast("Message sent to " + msg[0]); setMsg(null); }}
        template={msg[2] || `Hi ${msg[0].split(" ")[0]} — we noticed ${msg[1].split(";")[0].split(".")[0]}. No concern from our side — just checking in, and here to help if anything would make it easier. — The Heelar team`} />}
    </div>
  );
}

// ─── the room ───
function ReviewsRoom({ onNavigate, pushToast }) {
  const [tab, setTab] = useState("reviews");
  const [reviews, setReviews] = useState(RV_SEED);
  const [mode, setMode] = useState("populated");
  const [pillOpen, setPillOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 800); return () => clearTimeout(t); }, []);
  const early = mode === "early";

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Reviews & quality" subtitle={early ? "Reviews will gather here as sessions complete" : "1,847 reviews · 4.7 average"}
        crumbs={[{ label: "Content & quality" }, { label: "Reviews & quality" }]} onNavigate={onNavigate}
        actions={<div className="cc-tabs" style={{ marginBottom: 0, border: "none" }}>
          {[["reviews", "Reviews"], ["quality", "Quality"]].map(([k, l]) => <button key={k} className={"cc-tab" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{l}</button>)}
        </div>} />

      {loading ? (
        <div>
          <div className="cc-statband" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>{[0, 1, 2, 3].map((i) => <div key={i} className="cc-skel" style={{ height: 76, borderRadius: 13 }} />)}</div>
          <div className="rv-grid">
            <div>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="cc-skel" style={{ height: 64, borderRadius: 10, marginBottom: 8 }} />)}</div>
            <div className="cc-skel" style={{ height: 380, borderRadius: 13 }} />
          </div>
        </div>
      ) : tab === "reviews"
        ? <ReviewsTab reviews={reviews} setReviews={setReviews} onNavigate={onNavigate} pushToast={pushToast} early={early} />
        : <QualityTab pushToast={pushToast} early={early} anomaly={mode === "anomaly"} />}

      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && [["populated", "Populated (default)"], ["early", "Early platform"], ["anomaly", "Integrity anomaly"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => { setMode(k); setPillOpen(false); }}>{l}</button>)}
      </div>
    </div>
  );
}

window.CCReviews = { ReviewsRoom };
