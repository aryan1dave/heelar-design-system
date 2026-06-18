/* global React, Icon, CCPracUI, CCPracFlows2 */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — C5 · CONTENT PERFORMANCE (all streams)
// Overview · Streams · Items (quadrant + drill) · Demand.
// Operator lens, Heelar values: completion over clicks, support over
// pressure, gaps over growth-hacks. Every view ends in an action.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo } = React;
const { PageHead, Avatar } = CCPracUI;

const PERF_MULT = { "7d": 0.28, "30d": 1, "90d": 2.7 };
const pK = (n, m) => { const v = Math.round(n * m); return v >= 1000 ? (v / 1000).toFixed(1) + "k" : v; };

const STREAMS = [
  ["Today feed", 9800, "—", 68, 720, 41], ["Today shelves", 7400, "31%", 74, 660, 38], ["Today hero", 5200, "22%", 70, 410, 52],
  ["Discover tiles", 6100, "18%", 61, 380, 19], ["Discover reel", 8900, "—", 38, 290, 11, "Reel drives volume, 38% completion — browsing, not practising: expected."],
  ["Find search", 3100, "44%", 76, 350, 64], ["Need chips", 1900, "51%", 79, 240, 71], ["Pillar pages", 2400, "27%", 69, 210, 17],
  ["Practice daily", 2800, "—", 83, 460, 9], ["Woven-in", 3600, "—", 91, 510, 22, "Woven-in completes at 91% — practice inside a container is the deepest stream."],
  ["Practitioner profiles", 1700, "39%", 72, 190, 58], ["Direct", 900, "—", 66, 120, 12],
];
const PLACEMENTS = [
  { name: "Beginning with breath", surf: "Today shelf", f: [4200, 1290, 1135, 410, 96], verdict: "quiet reach, 88% completion", act: "raise" },
  { name: "Grief & loss chip", surf: "Find", f: [1100, 560, 440, 130, 84], verdict: "highest booking rate of any stream", act: "protect" },
  { name: "Today hero · Grief, Gently", surf: "Today", f: [5200, 1140, 800, 240, 52], verdict: "open rate softening after day 7", act: "raise" },
  { name: "Evening wind-down", surf: "Today shelf", f: [2600, 640, 380, 110, 14], verdict: "staleness showing — completion slipping", act: "raise" },
];
const REGIONS = [["gems", "Hidden gems", 7], ["carry", "Carrying the platform", 12], ["promise", "Promising more than they give", 5], ["quiet", "Quiet", 31]];
const DOTS = [
  { n: "Evening Stillness", p: "Aaron T.", x: 18, y: 84, t: "var(--cc-circle)", r: "gems" }, { n: "Walking meditation", p: "Nadia Rahman", x: 12, y: 76, t: "var(--cc-circle)", r: "gems" },
  { n: "Foundations of Breath", p: "Maya R.", x: 82, y: 81, t: "var(--cc-course)", r: "carry" }, { n: "Grief, Gently", p: "Leila H.", x: 74, y: 88, t: "var(--cc-journey)", r: "carry" },
  { n: "Cold plunge prep", p: "Leo Marsh", x: 78, y: 31, t: "var(--cc-session)", r: "promise" }, { n: "Morning mobility", p: "Aaron T.", x: 68, y: 26, t: "var(--cc-session)", r: "promise" },
  { n: "Notes on pacing", p: "Maya R.", x: 14, y: 22, t: "var(--cc-journey)", r: "quiet" }, { n: "Box breathing demo", p: "Tomás Lind", x: 24, y: 18, t: "var(--cc-session)", r: "quiet" },
];
const GAPS = [
  { sig: "sleep for new mothers", n: 214, supply: "2 items · 1 practitioner", sev: "var(--cc-warn)" },
  { sig: "men's grief circle", n: 96, supply: "0 items", sev: "var(--cc-amber)" },
  { sig: "morning anxiety", n: 173, supply: "11 items (healthy)", sev: "var(--cc-ok)" },
];
const MATCHED = [["Maya R.", "#0F4E29"], ["Nadia Rahman", "#007038"], ["Leila H.", "#462E8A"], ["Aaron T.", "#A96127"]];

function PerfDrill({ d, onClose, onNavigate, onSupport, pushToast }) {
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 520 }}>
        <div className="cc-drawer-head">
          <div style={{ display: "flex", gap: 11, alignItems: "center" }}>
            <span className="cc-cthumb" style={{ background: "var(--cc-circle-soft)", color: d.t }}>{d.n[0]}</span>
            <div><h2>{d.n}</h2><p><button className="cc-reflink" onClick={() => onNavigate("practitioners/management")}>{d.p}</button> · reach {Math.round(d.x * 5)} · resonance 0.{d.y}</p></div>
          </div>
          <button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button>
        </div>
        <div className="cc-drawer-body">
          <div className="cc-card" style={{ marginBottom: 12 }}>
            <div className="cc-card-head"><span className="cc-card-title">Retention</span><span className="cc-nb" title="Live curves arrive with playback telemetry. Completion ships first.">Telemetry · needs backend</span></div>
            <svg viewBox="0 0 100 40" style={{ width: "100%", height: 90 }} preserveAspectRatio="none">
              <polygon points="0,4 20,7 34,9 36,28 60,31 80,33 100,36 100,40 0,40" fill="var(--cc-accent-soft)" />
              <polyline points="0,4 20,7 34,9 36,28 60,31 80,33 100,36" fill="none" stroke="var(--cc-accent)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              <circle cx="35" cy="18" r="2.6" fill="var(--cc-amber)"><title>−62% at 1:40 — extended silence begins</title></circle>
            </svg>
            <div className="cc-listrow-s">Hover the cliff: −62% at 1:40 — extended silence begins.</div>
          </div>
          <div className="cc-card-grid-2" style={{ marginBottom: 12 }}>
            <div className="cc-card">
              <div className="cc-section-title">Sources</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 64, height: 64, borderRadius: "50%", flexShrink: 0, background: "conic-gradient(var(--cc-circle) 0 38%, var(--cc-accent) 38% 64%, var(--cc-course) 64% 82%, var(--cc-surface-3) 82%)" }} />
                <div style={{ fontSize: 11.5, color: "var(--cc-text-3)", lineHeight: 1.7 }}>Practice daily 38% · Today shelf 26%<br />Woven-in 18% · other 18%</div>
              </div>
            </div>
            <div className="cc-card">
              <div className="cc-section-title">Audience</div>
              {[["New", "41%"], ["Returning", "59%"], ["Free", "72%"], ["Heelar+", "28%"]].map(([k, v]) => <div key={k} className="cc-kv" style={{ padding: "6px 0" }}><span className="cc-kv-k">{k}</span><span className="cc-kv-v">{v}</span></div>)}
            </div>
          </div>
          <div className="cc-card" style={{ display: "flex", gap: 22, flexWrap: "wrap", marginBottom: 12 }}>
            {[["1.2k", "plays"], ["89", "reflections"], ["212", "saves"], ["14", "bookings"]].map(([n, l]) => <span key={l} style={{ fontSize: 12.5, color: "var(--cc-text-3)" }}><b style={{ color: "var(--cc-text)", fontSize: 16, fontWeight: 700, marginRight: 5 }}>{n}</b>{l}</span>)}
          </div>
          <div className="cc-sysline" style={{ display: "flex" }}><Icon name="bolt" size={12} /> Completes at 91% inside ‘Grief, Gently’ vs 64% standalone.</div>
        </div>
        <div className="cc-drawer-foot">
          <button className="cc-btn sm" onClick={() => { pushToast("Featured — added to the desk's rotation"); }}><Icon name="star2" size={13} /> Feature</button>
          <button className="cc-btn sm" onClick={() => onSupport(d.p)}><Icon name="messages" size={13} /> Support</button>
          <button className="cc-btn ghost sm" onClick={() => onNavigate("content/library")}>View in Library</button>
        </div>
      </div>
    </div>
  );
}

function DemandComposer({ gap, onClose, onDone }) {
  const [sel, setSel] = useState(MATCHED.map(([n]) => n));
  const [body, setBody] = useState(`Clients keep looking for ${gap.sig} — if this calls to you, the platform will carry it well. No pressure, ever; the demand is real and waiting.`);
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 430 }}>
        <div className="cc-drawer-head"><div><h2>Invite creators</h2><p>“{gap.sig}” · {gap.n} searches this period</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button></div>
        <div className="cc-drawer-body">
          <div className="cc-2fa-label" style={{ marginTop: 0 }}>Matched practitioners · modality-matched, pre-checked</div>
          {MATCHED.map(([n, c]) => (
            <button key={n} className="cc-rowmenu-item" onClick={() => setSel((p) => p.includes(n) ? p.filter((x) => x !== n) : [...p, n])}>
              <span className={"cc-check" + (sel.includes(n) ? " on" : "")} style={{ width: 15, height: 15 }}>{sel.includes(n) && <Icon name="check" size={10} />}</span>
              <Avatar name={n} colour={c} size={20} />{n}
            </button>
          ))}
          <div className="cc-2fa-label">The invitation</div>
          <textarea className="cc-textarea" rows={4} value={body} onChange={(e) => setBody(e.target.value)} />
        </div>
        <div className="cc-drawer-foot"><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" disabled={!sel.length} style={{ opacity: sel.length ? 1 : .5 }} onClick={() => onDone(sel.length)}>Send invitations</button></div>
      </div>
    </div>
  );
}

function PerformanceRoom({ onNavigate, pushToast }) {
  const [tab, setTab] = useState("overview");
  const [period, setPeriod] = useState("30d");
  const [mode, setMode] = useState("populated");
  const [pillOpen, setPillOpen] = useState(false);
  const [region, setRegion] = useState(null);
  const [drill, setDrill] = useState(null);
  const [composer, setComposer] = useState(null);
  const [gapC, setGapC] = useState(null);
  const [tags, setTags] = useState({});
  const [pulse, setPulse] = useState(null);
  const m = PERF_MULT[period];
  const early = mode === "early";

  const regionAct = (r, d) => {
    if (r === "gems") { setPulse(d.n); pushToast(`‘${d.n}’ featured — in the desk's rotation`); setTimeout(() => setPulse(null), 1500); }
    if (r === "promise") setComposer(d.p);
    if (r === "carry") { setTags((t) => ({ ...t, [d.n]: "Watching" })); pushToast(`Watch tag on ‘${d.n}’ — platform-carrying`); }
    if (r === "quiet") setComposer(d.p);
  };

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Performance" subtitle="Where engagement comes from · what happens inside a piece · what each item deserves · what's missing"
        crumbs={[{ label: "Content & quality" }, { label: "Content", route: "content/library" }, { label: "Performance" }]} onNavigate={onNavigate}
        actions={<div className="cc-period">{["7d", "30d", "90d"].map((p) => <button key={p} className={period === p ? "on" : ""} onClick={() => setPeriod(p)}>{p}</button>)}</div>} />
      {window.CCContent.ContentTabs && <window.CCContent.ContentTabs active="performance" onNavigate={onNavigate} />}

      <div className="cc-tabs" style={{ marginBottom: 16 }}>
        {[["overview", "Overview"], ["streams", "Streams"], ["items", "Items"], ["demand", "Demand"]].map(([k, l]) => <button key={k} className={"cc-tab" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{l}</button>)}
      </div>

      {tab === "overview" && (<>
        <div className="cc-statband" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
          <div className="cc-stat"><div className="cc-stat-label">Plays, reads & watches</div><div className="cc-stat-val">{early ? "412" : pK(48200, m)}</div><div className="cc-stat-sub" style={{ color: "var(--cc-ok)" }}>▲ steady</div></div>
          <div className="cc-stat"><div className="cc-stat-label">Completion</div><div className="cc-stat-val">{early ? "—" : "71%"}</div><div className="cc-stat-sub" style={{ color: "var(--cc-ok)" }}>▲ 3</div></div>
          <div className="cc-stat" title="How far through a piece the typical person gets"><div className="cc-stat-label">Median retention</div><div className="cc-stat-val">{early ? "—" : "64%"}</div><div className="cc-stat-sub">ⓘ typical depth</div></div>
          <div className="cc-stat"><div className="cc-stat-label">Reflections · saves</div><div className="cc-stat-val">{early ? "9 · 31" : `${pK(2100, m)} · ${pK(5400, m)}`}</div><div className="cc-stat-sub">signals of meaning</div></div>
        </div>
        <div className="cc-card-grid-2">
          <div className="cc-card" title="Last-touch within 30 days — directional, not gospel">
            <div className="cc-card-head"><span className="cc-card-title">The bridge</span><span className="cc-listrow-s">ⓘ last-touch · 30d</span></div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "var(--cc-text)" }}>{early ? "3" : Math.round(214 * m)} paid connections</div>
            <div className="cc-listrow-s" style={{ marginTop: 4 }}>began with free content this period</div>
            <div className="cc-sysline" style={{ display: "flex", marginTop: 10 }}><Icon name="payout" size={12} /> Heelar+ engagement share drives the practitioner pool — calculated in <button className="cc-reflink" onClick={() => onNavigate("financial/revenue")}>Financial</button></div>
          </div>
          <div className="cc-card">
            <div className="cc-section-title">Consumption · 90 days</div>
            <svg viewBox="0 0 100 30" style={{ width: "100%", height: 80 }} preserveAspectRatio="none">
              <polyline points="0,24 10,22 20,23 30,19 40,17 50,18 60,14 70,12 80,11 90,8 100,7" fill="none" stroke="var(--cc-accent)" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>
      </>)}

      {tab === "streams" && (<>
        <div className="cc-card" style={{ padding: 0, marginBottom: 16 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="trend" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Streams · where consumption comes from</span></div>
          <div className="cc-dt" style={{ border: "none" }}>
            <div className="cc-dt-head">
              {["Stream", "Volume", "Open rate", "Completion", "Saves", "Bookings"].map((h, i) => <span key={h} className="cc-dt-cell cc-dt-th" style={{ flex: i === 0 ? 1.8 : 1, justifyContent: i === 0 ? "flex-start" : "flex-end" }}>{h}</span>)}
            </div>
            {STREAMS.map(([n, vol, open, comp, saves, book, verdict]) => (
              <React.Fragment key={n}>
                <div className="cc-dt-row">
                  <span className="cc-dt-cell" style={{ flex: 1.8, fontWeight: 600, color: "var(--cc-text)" }}>{n}</span>
                  <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums" }}>{pK(vol, m)}</span>
                  <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", color: "var(--cc-text-3)" }}>{open}</span>
                  <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontWeight: 600, color: comp >= 75 ? "var(--cc-ok)" : comp < 50 ? "var(--cc-warn)" : "var(--cc-text-2)" }}>{comp}%</span>
                  <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums" }}>{pK(saves, m)}</span>
                  <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums" }}>{Math.round(book * m)}</span>
                </div>
                {verdict && <div className="cc-sysline" style={{ display: "flex", padding: "0 16px 10px", color: "var(--cc-warn)" }}><Icon name="bolt" size={12} /> {verdict}</div>}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="cc-card" style={{ padding: 0 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="content" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Placements · the editorial loop</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>operator diagnostics — never creator scoreboards</span></div>
          {PLACEMENTS.map((p) => (
            <div key={p.name} className="cc-listrow" style={{ padding: "11px 16px", alignItems: "center", gap: 14 }}>
              <div style={{ flex: 1.4, minWidth: 0 }}><span className="cc-listrow-t">{p.name}</span><span className="cc-listrow-s">{p.surf} · {p.verdict}</span></div>
              <span style={{ display: "inline-flex", gap: 3, alignItems: "flex-end" }}>
                {p.f.map((v, i) => <span key={i} title={`${["surfaced", "opened", "completed", "saved", "booked"][i]} · ${v.toLocaleString()}`} style={{ width: 13, height: 6 + (v / p.f[0]) * 26, borderRadius: 2, background: i === 4 ? "var(--cc-accent)" : "var(--cc-accent-soft)" }} />)}
              </span>
              {tags[p.name] ? <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}>{tags[p.name]}</span>
                : p.act === "raise" ? <button className="cc-btn sm" onClick={() => onNavigate("content/surfaces/today")}>Raise its Today position <Icon name="arrowRight" size={12} /></button>
                  : <button className="cc-btn sm" onClick={() => { setTags((t) => ({ ...t, [p.name]: "Protected" })); pushToast("Watch tag added — protected placement"); }}>Protect</button>}
            </div>
          ))}
        </div>
      </>)}

      {tab === "items" && (<>
        <div className="cc-card" style={{ marginBottom: 14 }}>
          <div className="cc-card-head"><span className="cc-card-title">Reach × resonance</span><span className="cc-listrow-s">resonance = completion × reflection density{early ? " — appears as the catalog grows" : ""}</span></div>
          <div style={{ position: "relative", height: 240, background: "var(--cc-surface-2)", borderRadius: 12, opacity: early ? .35 : 1 }}>
            {REGIONS.map(([k, l, n], i) => (
              <button key={k} onClick={() => setRegion(region === k ? null : k)} style={{ position: "absolute", border: 0, cursor: "pointer", background: "none", [i % 2 ? "right" : "left"]: 10, [i < 2 ? "top" : "bottom"]: 8, fontSize: 10.5, fontWeight: 700, color: region === k ? "var(--cc-accent)" : "var(--cc-text-4)", fontFamily: "'Inter',sans-serif" }}>{l} ({n})</button>
            ))}
            {!early && DOTS.map((d) => (
              <button key={d.n} title={`${d.n} · ${d.p} · reach ${Math.round(d.x * 5)} · resonance 0.${d.y}`} onClick={() => setDrill(d)}
                className={pulse === d.n ? "cc-breathe" : ""}
                style={{ position: "absolute", left: d.x + "%", bottom: d.y * 0.9 + "%", width: 13, height: 13, borderRadius: "50%", border: "2px solid var(--cc-surface)", background: d.t, opacity: region && region !== d.r ? .18 : .75, cursor: "pointer", transform: "translate(-50%,50%)" }} />
            ))}
            <span style={{ position: "absolute", bottom: 4, left: "46%", fontSize: 9, color: "var(--cc-text-4)" }}>reach →</span>
            <span style={{ position: "absolute", left: 6, top: "44%", fontSize: 9, color: "var(--cc-text-4)", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>resonance →</span>
          </div>
        </div>
        {region && (
          <div className="cc-card" style={{ padding: 0 }}>
            <div className="cc-rsection-head" style={{ cursor: "default" }}><span className="cc-rsection-title">{REGIONS.find((r) => r[0] === region)[1]}</span><button className="cc-reflink" style={{ marginLeft: "auto" }} onClick={() => setRegion(null)}>Clear</button></div>
            {DOTS.filter((d) => d.r === region).map((d) => (
              <div key={d.n} className="cc-listrow" style={{ padding: "10px 16px" }}>
                <span className="cc-roster-dot" style={{ background: d.t }} />
                <div className="cc-listrow-main"><span className="cc-listrow-t">{d.n}</span><span className="cc-listrow-s">{d.p} · reach {Math.round(d.x * 5)} · resonance 0.{d.y}</span></div>
                {tags[d.n] && <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)", marginRight: 8 }}>{tags[d.n]}</span>}
                <button className="cc-btn sm" onClick={() => regionAct(region, d)}>
                  {region === "gems" ? "Feature" : region === "carry" ? "Watch" : "Start a support conversation"}
                </button>
              </div>
            ))}
            {region === "promise" && <p className="cc-privacy-note" style={{ padding: "8px 16px 12px", margin: 0 }}>The conversation, not a notice: “…people open it and drift — the cover may promise something different than the practice gives. Want to talk it through?”</p>}
          </div>
        )}
      </>)}

      {tab === "demand" && (<>
        <div className="cc-card-grid-2" style={{ marginBottom: 14 }}>
          <div className="cc-card">
            <div className="cc-section-title">Top searches</div>
            {[["sleep", 412], ["anxiety", 367], ["sleep for new mothers", 214], ["morning anxiety", 173], ["grief", 151]].map(([t, n]) => <div key={t} className="cc-kv" style={{ padding: "7px 0" }}><span className="cc-kv-k">“{t}”</span><span className="cc-kv-v">{Math.round(n * m)}</span></div>)}
          </div>
          <div className="cc-card">
            <div className="cc-section-title">Need-chip usage</div>
            {[["Anxiety", 88], ["Grief & loss", 64], ["Burnout", 52], ["Big change", 31]].map(([t, p]) => <div key={t} className="cc-rbar"><span className="cc-rbar-k" style={{ width: 90, textAlign: "left", color: "var(--cc-text-2)" }}>{t}</span><span className="cc-rbar-track"><span className="cc-rbar-fill" style={{ width: p + "%", background: "var(--cc-accent)" }} /></span><span className="cc-rbar-v">{p}%</span></div>)}
          </div>
        </div>
        <div className="cc-card" style={{ padding: 0 }}>
          <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="search" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">The gaps · demand vs supply</span></div>
          {GAPS.map((g) => (
            <div key={g.sig} className="cc-listrow" style={{ padding: "11px 16px" }}>
              <span className="cc-roster-dot" style={{ background: g.sev }} />
              <div className="cc-listrow-main"><span className="cc-listrow-t">“{g.sig}”</span><span className="cc-listrow-s">{Math.round(g.n * m)} searches · {g.supply}</span></div>
              {tags[g.sig] ? <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)", marginRight: 6 }}>{tags[g.sig]}</span> : null}
              {g.sev !== "var(--cc-ok)" && <><button className="cc-btn sm" onClick={() => setGapC(g)}>Invite creators <Icon name="arrowRight" size={12} /></button>
                <button className="cc-btn ghost sm" onClick={() => { setTags((t) => ({ ...t, [g.sig]: "Recruitment priority" })); pushToast("Added to Practitioners › Onboarding priorities"); }}>Flag to recruitment</button></>}
            </div>
          ))}
          <p className="cc-privacy-note" style={{ padding: "8px 16px 12px", margin: 0 }}>Demand intelligence becomes supply strategy — recruiting from evidence, not hunches. Demand stays live even pre-content.</p>
        </div>
      </>)}

      {drill && <PerfDrill d={drill} onClose={() => setDrill(null)} onNavigate={onNavigate} pushToast={pushToast} onSupport={(p) => { setDrill(null); setComposer(p); }} />}
      {composer && <CCPracFlows2.MessageComposerModal to={composer} onClose={() => setComposer(null)} onDone={() => { pushToast("Support conversation started with " + composer); setComposer(null); }} />}
      {gapC && <DemandComposer gap={gapC} onClose={() => setGapC(null)} onDone={(n) => { setTags((t) => ({ ...t, [gapC.sig]: "Invited · just now" })); pushToast(`Sent to ${n} practitioners`); setGapC(null); }} />}

      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && [["populated", "Populated"], ["early", "Early platform"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => { setMode(k); setPillOpen(false); }}>{l}</button>)}
      </div>
    </div>
  );
}

window.CCPerf = { PerformanceRoom };
