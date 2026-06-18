/* global React, Icon, CCPracUI, CCContent */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — THE EDITORIAL DESK (replaces the surfaces
// index as the room's landing). The Insight-Timer-editor model:
// the system reads the algorithm's signals and PROPOSES rotations;
// the editor applies, swaps from the whole catalogue, boosts
// practitioners. Every action: instant + undo + audited.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo, useRef, useEffect } = React;
const { PageHead, Avatar } = CCPracUI;

const DESK_PRACS = [["Maya R.", "#0F4E29"], ["Leila H.", "#462E8A"], ["Aaron T.", "#A96127"], ["Noor S.", "#B0552F"], ["Nadia Rahman", "#007038"], ["Jon Park", "#6F5CA7"], ["Grace Liu", "#0E7490"]];
const DSpark = ({ d, down }) => { const m = Math.max(...d); return <span title={down ? "taps trending down" : "taps trending up"} style={{ display: "inline-flex", alignItems: "flex-end", gap: 1.5, width: 38, height: 15 }}>{d.map((v, i) => <span key={i} style={{ flex: 1, height: `${(v / m) * 100}%`, borderRadius: 1, background: i === d.length - 1 ? (down ? "var(--cc-amber)" : "var(--cc-ok)") : "var(--cc-surface-3)" }} />)}</span>; };

// searchable swap picker (whole catalogue + practitioners)
function DeskPicker({ onPick, onClose, pracs }) {
  const [q, setQ] = useState("");
  const items = (window.CCContent.ALL_ITEMS || []).filter((r) => r.status === "published" && (!q || r.name.toLowerCase().includes(q.toLowerCase()) || r.prac.toLowerCase().includes(q.toLowerCase()))).slice(0, 6);
  const pr = DESK_PRACS.filter(([n]) => !q || n.toLowerCase().includes(q.toLowerCase())).slice(0, 4);
  return (
    <div className="cc-rowmenu" style={{ left: "auto", right: 0, top: 34, minWidth: 290, maxHeight: 340, overflowY: "auto" }} onMouseLeave={onClose}>
      <div className="cc-fsearch" style={{ minWidth: 0, height: 32, margin: "2px 2px 6px" }}><Icon name="search" size={13} color="var(--cc-text-3)" /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search all content & practitioners…" /></div>
      <div className="cc-menu-label">Content · {(window.CCContent.ALL_ITEMS || []).length} in the library</div>
      {items.map((r) => <button key={r.id} className="cc-rowmenu-item" onClick={() => onPick(r.name, r.prac)}><Icon name="content" size={14} />{r.name} <span style={{ color: "var(--cc-text-4)", fontSize: 11 }}>· {r.prac} · {r.type}</span></button>)}
      {pracs !== false && <div className="cc-menu-label">Practitioners</div>}
      {pracs !== false && pr.map(([n, c]) => <button key={n} className="cc-rowmenu-item" onClick={() => onPick(n, "practitioner")}><Avatar name={n} colour={c} size={18} />{n}</button>)}
    </div>
  );
}

const SUGG_SEED = [
  { id: "rotate", icon: "bolt", title: "Rotate the hero — it's been up 9 days", body: "Taps are down 18% this week; heroes refresh best inside 7 days. ‘Sleep, Restored’ is surging — 81% completion, Mind pillar.", cta: "Make it the hero", applies: { hero: ["Sleep, Restored", "Maya R."] } },
  { id: "boost", icon: "user", title: "Boost Leila H. — under-discovered", body: "4.9 average across 41 reviews, but bottom-quartile impressions. A 7-day gentle boost would surface her to matching intents.", cta: "Boost for 7 days", applies: { boost: "Leila H." } },
  { id: "stale", icon: "clock", title: "‘Evening wind-down’ is going stale", body: "3 of its 9 items are older than 60 days and completion is slipping. The rule has 4 fresh matches ready.", cta: "Refresh with fresh matches", applies: { shelf: "Evening wind-down" } },
  { id: "pillar", icon: "trend", title: "Heart is underweight this week", body: "1 of 9 featured placements is Heart, against a 4-pillar balance target. ‘On grief’ (Leila H.) reads strongest right now.", cta: "Feature ‘On grief’", applies: { featured: ["On grief", "Leila H."] } },
  { id: "quotes", icon: "messages", title: "2 practitioner quotes await approval", body: "“The wound is the place where the light enters you.” — Leila H. · “Slow is a direction.” — Maya R.", cta: "Approve both", applies: { quotes: true } },
  { id: "solstice", icon: "sun", title: "Friday is the solstice", body: "A ‘longest light’ takeover usually lands beautifully — schedule a hero for the weekend now and it rotates itself.", cta: "Schedule for Fri 06:00", applies: { schedule: true } },
];

function EditorialDesk({ onNavigate, pushToast }) {
  const [hero, setHero] = useState({ name: "Grief, Gently", by: "Leila H.", days: 9, down: true });
  const [featured, setFeatured] = useState([["Foundations of Breath", "Maya R."], ["Evening Stillness", "Aaron T."], ["Morning grounding", "Nadia Rahman"], ["Cold exposure 101", "Leo Marsh"], ["The slow return", "Maya R."]]);
  const [shelves, setShelves] = useState([{ name: "Grief, gently", n: 6, age: "fresh", spark: [4, 5, 6, 6, 7, 8], down: false }, { name: "Beginning with breath", n: 14, age: "fresh", spark: [6, 6, 7, 7, 8, 8], down: false }, { name: "Evening wind-down", n: 9, age: "3 items >60d", spark: [8, 7, 6, 5, 4, 4], down: true }]);
  const [boosts, setBoosts] = useState([{ name: "Noor S.", ends: "3d" }]);
  const [suggs, setSuggs] = useState(SUGG_SEED);
  const [feed, setFeed] = useState([{ t: "Hero rotated to ‘Grief, Gently’", who: "Rajiv", when: "9d ago" }]);
  const [picker, setPicker] = useState(null); // 'hero' | 'featured-i' | 'boost'
  const [undoState, setUndoState] = useState(null);
  const [scheduled, setScheduled] = useState(null);

  const log = (t, undo) => { setFeed((p) => [{ t, who: "Aryan", when: "just now", undo: !!undo }, ...p].slice(0, 8)); if (undo) setUndoState({ fn: undo }); };

  const applySugg = (s) => {
    setSuggs((p) => p.filter((x) => x.id !== s.id));
    const a = s.applies;
    if (a.hero) { const prev = { ...hero }; setHero({ name: a.hero[0], by: a.hero[1], days: 0, down: false }); log(`Hero rotated to ‘${a.hero[0]}’`, () => setHero(prev)); pushToast("Live on Today — hero rotated"); }
    else if (a.boost) { setBoosts((p) => [...p, { name: a.boost, ends: "7d" }]); log(`Boosted ${a.boost} · 7 days, gentle weighting`, () => setBoosts((p) => p.filter((b) => b.name !== a.boost))); pushToast(`${a.boost} boosted — surfaced to matching intents`); }
    else if (a.shelf) { setShelves((p) => p.map((sh) => sh.name === a.shelf ? { ...sh, age: "fresh", n: sh.n + 1, down: false, spark: [4, 5, 6, 6, 7, 8] } : sh)); log(`‘${a.shelf}’ refreshed — 4 fresh matches in, 3 stale out`); pushToast("Shelf refreshed"); }
    else if (a.featured) { setFeatured((p) => [a.featured, ...p.slice(0, 4)]); log(`‘${a.featured[0]}’ featured — pillar balance`); pushToast("Featured — Heart rebalanced"); }
    else if (a.quotes) { log("2 quotes approved — live in rotation"); pushToast("Quotes approved"); }
    else if (a.schedule) { setScheduled("Fri 06:00"); log("‘Longest light’ hero scheduled · Fri 06:00 GST"); pushToast("Scheduled — rotates itself Friday 06:00"); }
  };

  return (
    <div>
      {/* THIS WEEK — what's live, with rotation pressure */}
      <div className="cc-card-grid-2" style={{ gridTemplateColumns: "minmax(0,1.2fr) minmax(0,1fr)", marginBottom: 16 }}>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Live on the app right now</span>{scheduled && <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-warn)" }}>Next: ‘Longest light’ · {scheduled}</span>}</div>
          {/* hero row */}
          <div className="cc-listrow" style={{ position: "relative" }}>
            <span className="cc-cthumb" style={{ background: "var(--cc-journey-soft)", color: "var(--cc-journey)" }}>{hero.name[0]}</span>
            <div className="cc-listrow-main">
              <span className="cc-listrow-t">Hero · {hero.name} <span style={{ fontWeight: 400, color: "var(--cc-text-4)", fontSize: 11 }}>· {hero.by}</span></span>
              <span className="cc-listrow-s" style={hero.days > 7 ? { color: "var(--cc-amber)" } : null}>{hero.days === 0 ? "rotated just now" : `up ${hero.days} days${hero.days > 7 ? " — heroes refresh best inside 7" : ""}`}</span>
            </div>
            <DSpark d={hero.down ? [8, 7, 7, 6, 5, 4] : [4, 5, 6, 6, 7, 8]} down={hero.down} />
            <button className="cc-btn sm" style={{ marginLeft: 8 }} onClick={() => setPicker(picker === "hero" ? null : "hero")}>Swap <Icon name="chevronDown" size={12} /></button>
            {picker === "hero" && <DeskPicker pracs={false} onClose={() => setPicker(null)} onPick={(n, by) => { const prev = { ...hero }; setHero({ name: n, by, days: 0, down: false }); setPicker(null); log(`Hero rotated to ‘${n}’`, () => setHero(prev)); pushToast("Live on Today — hero rotated"); }} />}
          </div>
          {/* featured row */}
          <div className="cc-listrow" style={{ alignItems: "flex-start", position: "relative" }}>
            <span className="cc-cthumb" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}>★</span>
            <div className="cc-listrow-main">
              <span className="cc-listrow-t">Featured rotation <span style={{ fontWeight: 400, color: "var(--cc-text-4)", fontSize: 11 }}>· feeds Discover + Today</span></span>
              <span style={{ display: "flex", gap: 5, flexWrap: "wrap", marginTop: 6 }}>{featured.map(([n], i) => <span key={n + i} className="cc-togchip" style={{ fontSize: 10.5 }}>{n}</span>)}</span>
            </div>
            <button className="cc-btn sm" onClick={() => setPicker(picker === "feat" ? null : "feat")}>Add <Icon name="chevronDown" size={12} /></button>
            {picker === "feat" && <DeskPicker pracs={false} onClose={() => setPicker(null)} onPick={(n, by) => { setFeatured((p) => [[n, by], ...p.slice(0, 4)]); setPicker(null); log(`‘${n}’ featured`); pushToast("Featured"); }} />}
          </div>
          {/* shelves */}
          {shelves.map((sh) => (
            <div key={sh.name} className="cc-listrow">
              <span className="cc-cthumb" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{sh.name[0]}</span>
              <div className="cc-listrow-main">
                <span className="cc-listrow-t">Shelf · {sh.name}</span>
                <span className="cc-listrow-s" style={sh.down ? { color: "var(--cc-amber)" } : null}>{sh.n} items · {sh.age}</span>
              </div>
              <DSpark d={sh.spark} down={sh.down} />
              <button className="cc-btn ghost sm" style={{ marginLeft: 8 }} onClick={() => onNavigate("content/surfaces/today")}>Open</button>
            </div>
          ))}
          <div className="cc-sysline" style={{ display: "flex", marginTop: 8 }}><Icon name="doc" size={12} /> Deep editing (variants, scheduling, check-in options) lives in each surface — <button className="cc-reflink" onClick={() => onNavigate("content/surfaces/all")}>All surfaces</button></div>
        </div>

        {/* THE DESK — suggestions */}
        <div className="cc-card" style={{ background: "var(--cc-surface-2)", boxShadow: "none" }}>
          <div className="cc-card-head"><span className="cc-card-title">The desk suggests</span><span className="cc-listrow-s">from live signals — freshness · completion · discovery gaps · pillar balance</span></div>
          {suggs.length === 0 && <div className="cc-wl-empty" style={{ padding: 26 }}><div className="ico"><Icon name="check" size={20} /></div><h3>Nothing to suggest</h3><p>The app is fresh. New signals surface here daily.</p></div>}
          {suggs.map((s) => (
            <div key={s.id} className="cc-card" style={{ padding: "12px 14px", marginBottom: 9 }}>
              <div style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
                <Icon name={s.icon} size={15} color="var(--cc-accent)" style={{ marginTop: 2 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="cc-listrow-t" style={{ fontSize: 12.5 }}>{s.title}</div>
                  <div className="cc-listrow-s" style={{ marginTop: 3, lineHeight: 1.5 }}>{s.body}</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 9 }}>
                    <button className="cc-btn sm primary" onClick={() => applySugg(s)}>{s.cta}</button>
                    <button className="cc-btn ghost sm" onClick={() => setSuggs((p) => p.filter((x) => x.id !== s.id))}>Not now</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* boosts + the audit feed */}
      <div className="cc-card-grid-2">
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Practitioner boosts</span><div style={{ position: "relative" }}><button className="cc-btn sm" onClick={() => setPicker(picker === "boost" ? null : "boost")}>Boost someone <Icon name="chevronDown" size={12} /></button>
            {picker === "boost" && <DeskPicker onClose={() => setPicker(null)} onPick={(n, by) => { if (by !== "practitioner") return; setBoosts((p) => [...p, { name: n, ends: "7d" }]); setPicker(null); log(`Boosted ${n} · 7 days`); pushToast(`${n} boosted`); }} />}</div></div>
          {boosts.length === 0 ? <div className="cc-listrow-s">No active boosts.</div> : boosts.map((b) => (
            <div key={b.name} className="cc-listrow">
              <Avatar name={b.name} colour={(DESK_PRACS.find((p) => p[0] === b.name) || ["", "#0F4E29"])[1]} size={26} />
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{b.name}</span><span className="cc-listrow-s">gentle weighting · ends in {b.ends}</span></div>
              <button className="cc-btn ghost sm" onClick={() => { setBoosts((p) => p.filter((x) => x.name !== b.name)); log(`Boost ended early — ${b.name}`); }}>End now</button>
            </div>
          ))}
          <p className="cc-privacy-note" style={{ margin: "10px 0 0" }}>Boosts nudge ranking for matching intents — never a takeover, never pay-to-win. All boosts are audited and time-boxed.</p>
        </div>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Desk activity</span><span className="cc-listrow-s">everything is undoable + audited</span></div>
          {feed.map((f, i) => (
            <div key={i} className="cc-listrow" style={{ padding: "8px 0" }}>
              <span className="cc-roster-dot" style={{ background: i === 0 && f.when === "just now" ? "var(--cc-ok)" : "var(--cc-text-4)" }} />
              <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500, fontSize: 12.5 }}>{f.t}</span><span className="cc-listrow-s">{f.who} · {f.when}</span></div>
              {i === 0 && f.undo && undoState && <button className="cc-btn ghost sm" onClick={() => { undoState.fn(); setUndoState(null); setFeed((p) => p.slice(1)); pushToast("Undone"); }}><Icon name="return" size={12} /> Undo</button>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.CCDesk = { EditorialDesk };
