/* global React, Icon, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — C4 · APP SURFACES (the CMS) — frame
// Surfaces index · the three-zone editor (slot stack / preview /
// panels: history · schedule · review&publish · presence). The CMS
// manages presentation; previews composite REAL published data.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo, useEffect } = React;
const { PageHead } = CCPracUI;

// ─── surfaces index data ───
const CMS_SURFACES = [
  { id: "today", name: "Today", plat: ["App", "Web"], status: ["fallback", "Fallback active — hero destination unavailable"], thumb: ["#A96127", "#0F4E29", "#462E8A"] },
  { id: "discover", name: "Discover", plat: ["App"], algo: true, thumb: ["#1a1710", "#462E8A", "#0E7490"] },
  { id: "find", name: "Find", plat: ["App", "Web"], status: ["live", "Live · published 5d ago by Niki"], thumb: ["#0F4E29", "#0E7490", "#A96127"] },
  { id: "practice", name: "Practice", plat: ["App"], status: ["resting", "1 shelf resting — too few matches"], thumb: ["#0E7490", "#6F5CA7", "#0F4E29"] },
  { id: "bazaar", name: "Bazaar landing", plat: ["App", "Web"], status: ["live", "Live · published 2d ago by Rajiv"], thumb: ["#B0552F", "#A96127", "#0F4E29"] },
  { id: "heart", name: "Heart", plat: ["App", "Web"], status: ["scheduled", "Live · 1 scheduled change — Fri 06:00"], thumb: ["#6F5CA7", "#462E8A", "#A96127"] },
  { id: "body", name: "Body", plat: ["App", "Web"], status: ["live", "Live · published 1w ago by Aryan"], thumb: ["#B0552F", "#0F4E29", "#0E7490"] },
  { id: "mind", name: "Mind", plat: ["App", "Web"], status: ["live", "Live · published 3d ago by Rajiv"], thumb: ["#0E7490", "#1a1710", "#6F5CA7"] },
  { id: "soul", name: "Soul", plat: ["App", "Web"], status: ["live", "Live · published 6d ago by Niki"], thumb: ["#0F4E29", "#6F5CA7", "#B0552F"] },
  { id: "offerings", name: "Offerings (web)", plat: ["Web"], buildtime: true, status: ["live", "Slots confirmed at build"], thumb: ["#462E8A", "#0F4E29", "#A96127"] },
];

// ─── Today config (real published data, continuity names) ───
const TODAY_CFG = {
  hero: { variants: [
    { aud: "Everyone", title: "Grief, Gently", sub: "A 12-week journey with Leila H. — held weekly, gently.", img: "Forest light", dest: "Journey · Grief, Gently", until: "21 Jun", priority: 1 },
    { aud: "New", title: "Beginning with breath", sub: "Your first sit — five minutes, no experience needed.", img: "Morning sand", dest: "Audio · Morning grounding", until: "—", priority: 2 },
  ], fallbackFrom: "Sunday stillness (restricted via Flags & notices)", },
  shelves: [
    { id: "sh1", name: "Grief, gently", mode: "Hand-picked", n: 6, sched: "until 21 Jun", aud: "Everyone", status: "Live", items: ["Grief, Gently", "On grief", "Body scan — releasing the held", "Grief circle", "The slow return"] },
    { id: "sh2", name: "Beginning with breath", mode: "Rule", n: 14, sched: "always", aud: "New", status: "Live", items: ["Breath basics", "Morning grounding", "4-7-8 for sleep", "Foundations of Breath", "Box breathing demo"] },
    { id: "sh3", name: "Evening wind-down", mode: "Rule", n: 9, sched: "after 17:00", aud: "Everyone", status: "Live", items: ["Yoga nidra", "Rain on leaves", "Evening Stillness", "Soft landing", "Sleep, Restored"] },
  ],
  checkin: { moods: ["Calm", "Heavy", "Tender", "Hopeful", "Frayed", "Quiet"], bodies: ["Chest", "Shoulders", "Stomach", "Jaw", "Hands"], intents: ["Settle", "Release", "Be held", "Understand", "Rest"] },
};
const FIND_CFG = {
  chips: [
    { id: "anx", label: "Anxiety", maps: { mods: ["Breathwork", "Somatic therapy"], tags: ["anxiety", "nervous system"], pillars: ["Body", "Mind"] }, pracs: 14, items: 31 },
    { id: "burn", label: "Burnout", maps: { mods: ["Meditation", "Yoga therapy"], tags: ["burnout", "rest"], pillars: ["Mind"] }, pracs: 11, items: 24 },
    { id: "grief", label: "Grief & loss", maps: { mods: ["Somatic therapy", "Sound healing"], tags: ["grief"], pillars: ["Heart"] }, pracs: 9, items: 18 },
    { id: "heart", label: "Heartbreak", maps: { mods: ["Meditation"], tags: ["heartbreak"], pillars: ["Heart"] }, pracs: 7, items: 12 },
    { id: "lone", label: "Loneliness", maps: { mods: ["Circles"], tags: ["connection"], pillars: ["Heart", "Soul"] }, pracs: 8, items: 15 },
    { id: "change", label: "Big change", maps: { mods: ["Hypnotherapy", "Coaching"], tags: ["transitions"], pillars: ["Mind", "Soul"] }, pracs: 10, items: 20 },
    { id: "noise", label: "After the Noise", maps: { mods: [], tags: [], pillars: [] }, pracs: 0, items: 0, failing: true },
  ],
  suggested: { mode: "Rule", rule: "vetted + active + responsive", count: 12 },
  noresults: { set: "Suggested practitioners", shelf: "Beginning with breath" },
};

const CmsStatusChip = ({ s }) => {
  const map = { live: ["var(--cc-text-3)", "transparent", false], scheduled: ["var(--cc-warn)", "var(--cc-amber-soft)", true], fallback: ["var(--cc-amber)", "var(--cc-amber-soft)", true], resting: ["var(--cc-text-3)", "var(--cc-surface-3)", true] };
  const [tone, bg, chip] = map[s[0]];
  return chip ? <span className="cc-pill sm" style={{ background: bg, color: tone }}>{s[1]}</span> : <span style={{ fontSize: 11.5, color: tone }}>{s[1]}</span>;
};

// mini live-render thumb
const CmsThumb = ({ t }) => (
  <div className="cms-thumb">
    <span style={{ background: t[0], height: 26 }} />
    <span style={{ display: "flex", gap: 3 }}>{[0, 1, 2, 3].map((i) => <i key={i} style={{ flex: 1, height: 8, borderRadius: 2, background: "var(--cc-surface-3)" }} />)}</span>
    <span style={{ background: t[1], height: 12, width: "70%" }} />
    <span style={{ background: t[2], height: 12 }} />
  </div>
);

// ─── INDEX ───
function SurfacesIndex({ onNavigate, sub, mode }) {
  const list = mode === "early" ? CMS_SURFACES.slice(0, 4) : CMS_SURFACES;
  return (
    <div>
      {mode === "early" && <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}><Icon name="content" size={15} />Early platform — one starter shelf on Today; surfaces light up as the catalogue grows.</div>}
      <div className="cms-grid">
        {list.map((s) => (
          <div key={s.id} className="cc-card" style={{ display: "flex", gap: 14, alignItems: "stretch" }}>
            <CmsThumb t={s.thumb} />
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span className="cc-card-title" style={{ fontSize: 14 }}>{s.name}</span>
                {s.plat.map((p) => <span key={p} className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{p}</span>)}
                {s.buildtime && <span className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>Slots confirmed at build</span>}
              </div>
              <div style={{ marginTop: 7, flex: 1 }}>
                {s.algo
                  ? <span style={{ fontSize: 12, color: "var(--cc-text-3)" }}>Algorithmic per user — tuned via <button className="cc-reflink" onClick={() => sub("pools")}>Pools</button> · <button className="cc-reflink" onClick={() => sub("rhythm")}>Rhythm</button></span>
                  : <CmsStatusChip s={s.status} />}
              </div>
              {!s.algo && <button className="cc-btn sm" style={{ alignSelf: "flex-start", marginTop: 10 }} onClick={() => onNavigate(s.id === "find" ? "content/surfaces/find" : s.id === "today" ? "content/surfaces/today" : "content/surfaces/" + s.id)}>Open <Icon name="arrowRight" size={13} /></button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PREVIEW (real published data + draft overlay) ───
function Preview({ surface, persona, device, drafted, fallback, sel, shelves }) {
  const heroV = persona === "New" ? TODAY_CFG.hero.variants[1] : TODAY_CFG.hero.variants[0];
  const showFallback = fallback && surface === "today";
  const W = device === "App" ? 280 : 420;
  return (
    <div className="cms-prevwrap">
      <div className="cms-prev" style={{ width: W }}>
        {drafted && <span className="cms-watermark">draft</span>}
        {surface === "today" ? (<>
          <div id="pv-hero" className={"cms-pv-hero" + (sel === "hero" ? " sel" : "")} style={{ background: showFallback ? "#6F5CA7" : persona === "New" ? "#0E7490" : "#462E8A" }}>
            <span className="cms-pv-eyebrow">{showFallback ? "Previous hero · fallback" : "This week"}</span>
            <b>{showFallback ? "Returning to the Body" : heroV.title}</b>
            <span>{showFallback ? "A journey with Aisha Bello" : heroV.sub}</span>
          </div>
          <div className="cms-pv-row">{["Heart", "Body", "Mind", "Soul"].map((g) => <span key={g} className="cms-pv-door">{g}</span>)}</div>
          <div id="pv-checkin" className={"cms-pv-checkin" + (sel === "checkin" ? " sel" : "")}>How are you arriving today?</div>
          {shelves.map((sh) => (
            <div key={sh.id} id={"pv-" + sh.id} className={"cms-pv-shelf" + (sel === sh.id ? " sel" : "")}>
              <b>{sh.name}</b>
              <div className="cms-pv-items">{sh.items.slice(0, 4).map((it) => <span key={it}>{it}</span>)}</div>
            </div>
          ))}
          <div className="cms-pv-feed">Your feed · per-person rhythm</div>
        </>) : (<>
          <div className="cms-pv-checkin" style={{ marginTop: 0 }}>What brings you here?</div>
          <div id="pv-chips" className={"cms-pv-row" + (sel === "chips" ? " sel" : "")} style={{ flexWrap: "wrap" }}>
            {FIND_CFG.chips.filter((c) => !c.failing).map((c) => <span key={c.id} className="cms-pv-door" style={{ flex: "none" }}>{c.label}</span>)}
          </div>
          <div id="pv-sugg" className={"cms-pv-shelf" + (sel === "sugg" ? " sel" : "")}>
            <b>Practitioners you might sit with</b>
            <div className="cms-pv-items">{["Maya R.", "Leila H.", "Aria Thompson", "Aaron T."].map((p) => <span key={p}>{p}</span>)}</div>
          </div>
          <div className="cms-pv-feed">Search · product</div>
        </>)}
      </div>
      <div className="cms-pv-caption">Showing: {surface === "today" ? (persona === "New" ? "New-user hero variant" : persona === "Heelar+" ? "Everyone variant (no H+ override)" : "Everyone variant") : "published config"} · {device} · real published data{drafted ? " + your draft" : ""}</div>
    </div>
  );
}

// ─── panels ───
function HistoryPanel({ onClose, onRestore }) {
  const [open, setOpen] = useState(0);
  const rows = [["Tue 14:02 · Aryan · 3 changes", ["Reordered shelves — 'Grief, gently' to position 1", "Hero: new New-user variant", "Shelf 'Evening wind-down' — schedule after 17:00"]], ["Mon 09:40 · Rajiv · 1 change", ["Hero image — focal point moved"]], ["Fri 16:21 · Niki · 2 changes", ["Added shelf 'Beginning with breath'", "Check-in: added mood 'Frayed'"]]];
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 420 }}>
        <div className="cc-drawer-head"><div><h2>History</h2><p>Last 50 publishes · restore never overwrites</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button></div>
        <div className="cc-drawer-body">
          {rows.map(([t, list], i) => (
            <div key={i} className="cc-card" style={{ padding: 0, marginBottom: 10 }}>
              <button className="cc-rsection-head" style={{ width: "100%", border: "none", background: "none" }} onClick={() => setOpen(open === i ? -1 : i)}>
                <Icon name="clock" size={14} color="var(--cc-text-3)" /><span className="cc-rsection-title" style={{ fontSize: 12.5 }}>{t}</span>
                <Icon name="chevronDown" size={14} color="var(--cc-text-4)" style={{ marginLeft: "auto", transform: open === i ? "rotate(180deg)" : "none" }} />
              </button>
              {open === i && <div style={{ padding: "0 16px 12px" }}>
                {list.map((l) => <div key={l} className="cc-sysline" style={{ display: "flex" }}><Icon name="check" size={11} /> {l}</div>)}
                <button className="cc-btn sm" style={{ marginTop: 10 }} onClick={() => onRestore(t)}>Restore</button>
              </div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function SchedulePanel({ onClose, onDone }) {
  const [day, setDay] = useState("Friday");
  return (
    <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-modal">
        <div className="cc-modal-head"><div className="cc-modal-icon" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="clock" size={18} /></div><div><h2>Schedule this publish</h2><p>Goes live exactly then — editable or cancellable until it does.</p></div></div>
        <div className="cc-modal-body">
          <div className="cc-seg2">{["Tonight", "Friday", "Monday"].map((d) => <button key={d} type="button" className={day === d ? "on" : ""} onClick={() => setDay(d)}>{d}</button>)}</div>
          <div className="cc-kv" style={{ marginTop: 12 }}><span className="cc-kv-k">Time</span><span className="cc-kv-v">06:00 GST — {day} for your members in Dubai</span></div>
        </div>
        <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" onClick={() => onDone(day)}>Schedule</button></div>
      </div>
    </div>
  );
}
function ReviewPanel({ changes, onDiscardOne, onClose, onPublish }) {
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 430 }}>
        <div className="cc-drawer-head"><div><h2>Review & publish</h2><p>{changes.length} change{changes.length === 1 ? "" : "s"} · each discardable</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button></div>
        <div className="cc-drawer-body">
          {changes.map((c) => (
            <div key={c} className="cc-listrow" style={{ border: "1px solid var(--cc-border)", borderRadius: 10, padding: "10px 12px", marginBottom: 8 }}>
              <Icon name="check" size={14} color="var(--cc-ok)" />
              <span className="cc-listrow-t" style={{ flex: 1, fontWeight: 500, fontSize: 12.5 }}>{c}</span>
              <button className="cc-btn ghost sm" onClick={() => onDiscardOne(c)}><Icon name="close" size={12} /></button>
            </div>
          ))}
          <div className="cc-audit-note"><Icon name="doc" size={15} />Publishes under your name — the version lands in History.</div>
        </div>
        <div className="cc-drawer-foot"><button className="cc-btn ghost" onClick={onClose}>Keep drafting</button><button className="cc-btn primary" disabled={!changes.length} style={{ opacity: changes.length ? 1 : .5 }} onClick={onPublish}>Publish all</button></div>
      </div>
    </div>
  );
}

window.CCCms = { SurfacesIndex, Preview, HistoryPanel, SchedulePanel, ReviewPanel, TODAY_CFG, FIND_CFG };
