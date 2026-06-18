/* global React, Icon, CCPracUI, CCCms, CCCms2, CCContent */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — C4 · POOLS & RHYTHM + the App-surfaces room
// Pools: Featured · Quotes (approval) · Breathe · Imagery (asset layer).
// Rhythm: the five dials, cold-start intents, eligibility → Flags.
// ════════════════════════════════════════════════════════════════
const { useState } = React;
const { PageHead } = CCPracUI;

function CmsPoolsTab({ pushToast }) {
  const [featured, setFeatured] = useState([["Grief, Gently", "Heart"], ["Foundations of Breath", "Mind"], ["Evening Stillness", "Body"], ["Morning grounding", "Body"], ["The slow return", "Soul"]]);
  const [undo, setUndo] = useState(null);
  const [quotes, setQuotes] = useState([{ t: "The wound is the place where the light enters you.", by: "submitted by Leila H.", state: "pending" }, { t: "Slow is a direction.", by: "submitted by Maya R.", state: "pending" }]);
  const [breathe, setBreathe] = useState([["Box breathing", true], ["4-7-8", true], ["Long exhale", false]]);
  const balance = { Heart: 1, Body: 2, Mind: 1, Soul: 1 };
  return (
    <div className="cc-card-grid-2" style={{ alignItems: "start" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Featured pool</span><span className="cc-listrow-s">feeds Discover + shelves</span></div>
          <div style={{ display: "flex", height: 8, borderRadius: 4, overflow: "hidden", gap: 2, marginBottom: 4 }}>
            {Object.entries(balance).map(([p, n]) => <span key={p} title={`${p} · ${n}`} style={{ flex: n, background: { Heart: "#6F5CA7", Body: "#F9A333", Mind: "#0E7490", Soul: "#0F4E29" }[p] }} />)}
          </div>
          <div className="cc-listrow-s" style={{ marginBottom: 8 }}>Pillar balance — Body is carrying more than its share</div>
          {featured.map(([n, p]) => (
            <div key={n} className="cc-listrow"><span className="cc-roster-dot" style={{ background: { Heart: "#6F5CA7", Body: "#F9A333", Mind: "#0E7490", Soul: "#0F4E29" }[p] }} /><span className="cc-listrow-t" style={{ flex: 1, fontWeight: 500 }}>{n}</span>
              <button className="cc-btn ghost sm" onClick={() => { setFeatured((x) => x.filter((y) => y[0] !== n)); setUndo([n, p]); pushToast("Unfeatured — undo available"); }}>Unfeature</button></div>
          ))}
          {undo && <button className="cc-btn sm" style={{ marginTop: 8 }} onClick={() => { setFeatured((x) => [...x, undo]); setUndo(null); }}><Icon name="return" size={13} /> Undo unfeature “{undo[0]}”</button>}
        </div>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Breathe pool</span><span className="cc-listrow-s">rest / activate</span></div>
          {breathe.map(([n, on], i) => (
            <div key={n} className="cc-listrow"><span className="cc-listrow-t" style={{ flex: 1, fontWeight: 500 }}>{n}</span>
              <button className="cc-btn ghost sm" onClick={() => setBreathe((p) => p.map((x, j) => j === i ? [x[0], !x[1]] : x))}>{on ? "Rest" : "Activate"}</button>
              <span className="cc-pill sm" style={{ background: on ? "var(--cc-accent-soft)" : "var(--cc-surface-3)", color: on ? "var(--cc-ok)" : "var(--cc-text-3)" }}>{on ? "Active" : "Resting"}</span></div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Quotes · approval queue</span><span className="cc-rsection-count">{quotes.filter((q) => q.state === "pending").length}</span></div>
          {quotes.map((q, i) => (
            <div key={i} className="cc-listrow" style={{ display: "block" }}>
              <div style={{ fontFamily: "'Lora',Georgia,serif", fontStyle: "italic", fontSize: 14, color: "var(--cc-text)", lineHeight: 1.5 }}>“{q.t}”</div>
              <div className="cc-listrow-s" style={{ margin: "4px 0 8px" }}>{q.by}</div>
              {q.state === "pending" ? <span style={{ display: "inline-flex", gap: 6 }}>
                <button className="cc-btn sm primary" onClick={() => setQuotes((p) => p.map((x, j) => j === i ? { ...x, state: "approved" } : x))}>Approve</button>
                <button className="cc-btn ghost sm" onClick={() => setQuotes((p) => p.map((x, j) => j === i ? { ...x, state: "declined" } : x))}>Decline, kindly</button>
              </span> : <span className="cc-pill sm" style={{ background: q.state === "approved" ? "var(--cc-accent-soft)" : "var(--cc-surface-3)", color: q.state === "approved" ? "var(--cc-ok)" : "var(--cc-text-3)" }}>{q.state}</span>}
            </div>
          ))}
        </div>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Imagery · the asset layer</span><span className="cc-listrow-s">focal point + alt required</span></div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
            {[["Forest light", "#2f5d3a"], ["Morning sand", "#cdb89a"], ["Pale dunes", "#e8e0d0"], ["Deep water", "#1f4e5f"]].map(([n, c]) => (
              <div key={n} style={{ width: 86 }}><div style={{ height: 54, borderRadius: 9, background: c, position: "relative" }}><span className="cms-focal-dot" style={{ left: "50%", top: "42%" }} /></div><div style={{ fontSize: 10.5, color: "var(--cc-text-3)", marginTop: 4 }}>{n} · alt ✓</div></div>
            ))}
          </div>
          <button className="cc-btn sm" onClick={() => pushToast("Upload → set the focal point → alt text required before save")}><Icon name="doc" size={13} /> Upload image</button>
          <p className="cc-privacy-note" style={{ margin: "10px 0 0" }}>One image, every crop — the focal point keeps the subject in frame on app-tall and web-wide. Renditions derive automatically.</p>
        </div>
      </div>
    </div>
  );
}

function CmsRhythmTab({ onNavigate }) {
  const CMS_DIALS = [
    ["Freshness", "how quickly new work reaches feeds", 60, null],
    ["Depth over reach", "favour completion over clicks", 75, null],
    ["Variety", "how often the feed changes register", 45, null],
    ["Locality", "weight for your-timezone live offerings", 50, "Locality favours offerings live in the person's own timezone — a 19:00 session shows first to people for whom it's actually evening. Travel and VPNs never override the account's home timezone."],
    ["Quiet hours", "how hard evenings wind down", 70, "Quiet hours soften what surfaces late at night in the person's local time — calmer registers after 21:00, no high-energy or urgency-shaped content. It shapes ranking only; it never blocks anything they search for."],
  ];
  const [vals, setVals] = useState(CMS_DIALS.map((d) => d[2]));
  const [intent, setIntent] = useState("Settle");

  // feed-health readout — derived from the dials, gauge-like, updates live
  const fresh = vals[0], depth = vals[1], variety = vals[2], local = vals[3];
  const pillarSpread = [
    { p: "Heart", tone: "var(--cc-circle)", v: 26 + Math.round((variety - 45) * 0.1), t: 25 },
    { p: "Body", tone: "var(--cc-workshop)", v: 24, t: 25 },
    { p: "Mind", tone: "var(--cc-course)", v: 28 - Math.round((depth - 75) * 0.08), t: 25 },
    { p: "Soul", tone: "var(--cc-accent)", v: 22, t: 25 },
  ];
  const underDisc = Math.max(2, Math.round(18 - fresh * 0.14));
  const zeroImp = Math.max(0, Math.round(11 - fresh * 0.1));
  const varietyIdx = (0.55 + variety / 250).toFixed(2);
  const freshDist = [["< 7 days", Math.round(fresh * 0.5)], ["7–30 days", 38], ["30–90 days", Math.max(8, 50 - Math.round(fresh * 0.4))], ["> 90 days", Math.max(2, 14 - Math.round(fresh * 0.1))]];

  const Gauge = ({ label, value, target, tone, fmt }) => {
    const off = target != null ? Math.abs(value - target) : 0;
    const warn = target != null && off > 6;
    return (
      <div className="cc-fh-gauge">
        <div className="cc-fh-gauge-top"><span className="cc-fh-gauge-l">{label}</span><span className="cc-fh-gauge-v" style={{ color: warn ? "var(--cc-amber)" : "var(--cc-text)" }}>{fmt ? fmt(value) : value}{target != null && <span className="cc-fh-gauge-t"> / {target}% target</span>}</span></div>
        <div className="cc-fh-track"><span style={{ width: Math.min(100, value) + "%", background: warn ? "var(--cc-amber)" : tone || "var(--cc-accent)" }} />{target != null && <span className="cc-fh-target" style={{ left: target + "%" }} />}</div>
      </div>
    );
  };

  return (
    <div className="cc-card-grid-2" style={{ alignItems: "start" }}>
      <div>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">The five dials</span><span className="cc-listrow-s">the feed engine's temperament</span></div>
          {CMS_DIALS.map(([n, ex, , tip], i) => (
            <div key={n} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span className="cc-listrow-t" style={{ fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 5 }}>{n}{tip && <span className="cc-info" title={tip}>ⓘ</span>}</span>
                <span style={{ fontSize: 11.5, color: "var(--cc-text-3)", fontVariantNumeric: "tabular-nums" }}>{vals[i]}</span>
              </div>
              <input type="range" min="0" max="100" value={vals[i]} onChange={(e) => setVals((p) => p.map((v, j) => j === i ? +e.target.value : v))} style={{ width: "100%", accentColor: "var(--cc-accent)" }} />
              <div className="cc-listrow-s">{ex}</div>
            </div>
          ))}
          <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)", marginBottom: 0 }}><Icon name="check" size={14} />Preview re-rhythms live — dials apply platform-wide, never per person.</div>
        </div>
        {/* the law */}
        <p className="cc-rhythm-law"><Icon name="shield" size={13} /> Tuning is global and audited — Heelar runs no hidden feed experiments.</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {/* feed-health readout */}
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Feed health</span><span className="cc-listrow-s">updates as you tune</span></div>
          <div className="cc-fh-sub">Pillar spread vs target</div>
          {pillarSpread.map((p) => <Gauge key={p.p} label={p.p} value={p.v} target={p.t} tone={p.tone} fmt={(x) => x + "%"} />)}
          <div className="cc-fh-sub" style={{ marginTop: 12 }}>Freshness distribution</div>
          <div className="cc-fh-dist">{freshDist.map(([l, v]) => <div key={l} className="cc-fh-distcol"><div className="cc-fh-distbar" style={{ height: Math.max(4, v * 1.4) }} title={`${l}: ${v}%`} /><span className="cc-fh-distlbl">{l}</span></div>)}</div>
          <div className="cc-fh-mini">
            <div><div className="cc-fh-mini-v" style={{ color: underDisc > 12 ? "var(--cc-amber)" : "var(--cc-text)" }}>{underDisc}%</div><div className="cc-fh-mini-l">Under-discovery <span className="cc-info" title="Share of eligible items that reached fewer than 50 people this week. Higher freshness usually lowers it.">ⓘ</span></div></div>
            <div><div className="cc-fh-mini-v" style={{ color: zeroImp > 6 ? "var(--cc-amber)" : "var(--cc-text)" }}>{zeroImp}</div><div className="cc-fh-mini-l">Zero-impression items</div></div>
            <div><div className="cc-fh-mini-v">{varietyIdx}</div><div className="cc-fh-mini-l">Variety index <span className="cc-info" title="0–1 — how much a typical feed changes register between consecutive items. Driven by the Variety dial.">ⓘ</span></div></div>
          </div>
        </div>

        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Cold start · per intent</span><span className="cc-listrow-s">a brand-new person's first feed</span></div>
          <div className="cc-seg2" style={{ marginBottom: 10 }}>{["Settle", "Release", "Understand", "Rest"].map((x) => <button key={x} type="button" className={intent === x ? "on" : ""} onClick={() => setIntent(x)}>{x}</button>)}</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {({ Settle: ["Morning grounding", "Box breathing demo", "Beginning with breath"], Release: ["Body scan — releasing the held", "Somatic shaking explained", "The long exhale"], Understand: ["On grief", "The physiology of sigh", "Foundations of Breath"], Rest: ["Yoga nidra", "Rain on leaves", "Evening Stillness"] })[intent].map((x) => <span key={x} className="cc-togchip on">{x}</span>)}
          </div>
        </div>
        <div className="cc-card">
          <div className="cc-card-head"><span className="cc-card-title">Eligibility</span><span className="cc-listrow-s">what the engine may surface</span></div>
          <div className="cc-kv"><span className="cc-kv-k">Eligible items</span><span className="cc-kv-v">241 of 248</span></div>
          <div className="cc-kv"><span className="cc-kv-k">Excluded</span><span className="cc-kv-v" style={{ fontSize: 12 }}>1 restricted · 1 in notice (new-featuring pause) · 5 resting</span></div>
          <button className="cc-reflink" style={{ marginTop: 8 }} onClick={() => onNavigate("content/moderation")}>Why — Flags & notices <Icon name="arrowRight" size={12} /></button>
        </div>
      </div>
    </div>
  );
}

// ─── the room ───
function AppSurfaces({ onNavigate, pushToast, tab, editor }) {
  const [mode, setMode] = useState("populated");
  const [pillOpen, setPillOpen] = useState(false);
  const sub = tab || "desk";
  return (
    <div className="cc-page cc-rise">
      <PageHead title={sub === "desk" && !editor ? "Editorial desk" : "App surfaces"} subtitle={sub === "desk" && !editor ? "What's live on the app — and what the signals suggest you rotate next" : "The CMS — what the app and web app present, previewed from real published data"}
        crumbs={[{ label: "Content & quality" }, { label: "Content", route: "content/library" }, { label: sub === "desk" && !editor ? "Editorial desk" : "App surfaces" }]} onNavigate={onNavigate}
        actions={!editor && <div className="cc-period">{[["desk", "The desk"], ["surfaces", "All surfaces"], ["pools", "Pools"], ["rhythm", "Rhythm"]].map(([k, l]) => <button key={k} className={sub === k ? "on" : ""} onClick={() => onNavigate(k === "desk" ? "content/surfaces" : k === "surfaces" ? "content/surfaces/all" : "content/" + k)}>{l}</button>)}</div>} />
      {window.CCContent.ContentTabs && <window.CCContent.ContentTabs active="surfaces" onNavigate={onNavigate} />}
      {editor ? <CCCms2.SurfaceEditor surface={editor} onNavigate={onNavigate} pushToast={pushToast} />
        : sub === "desk" ? <window.CCDesk.EditorialDesk onNavigate={onNavigate} pushToast={pushToast} />
        : sub === "pools" ? <CmsPoolsTab pushToast={pushToast} />
        : sub === "rhythm" ? <CmsRhythmTab onNavigate={onNavigate} />
        : <CCCms.SurfacesIndex onNavigate={onNavigate} mode={mode} sub={(k) => onNavigate("content/" + k)} />}
      {!editor && sub === "surfaces" && (
        <div className="cc-statebar" style={{ padding: "5px 6px" }}>
          <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
          {pillOpen && [["populated", "Populated"], ["early", "Early platform"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => { setMode(k); setPillOpen(false); }}>{l}</button>)}
        </div>
      )}
    </div>
  );
}

window.CCCms3 = { AppSurfaces };
