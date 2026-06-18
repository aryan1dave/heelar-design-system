/* global React, Icon, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — C1 · CONTENT LIBRARY
// The browse layer for everything on the platform: 8 types, every
// state, filter → drill. Oversight, never authorship — there is no
// Edit affordance on a practitioner's work, anywhere.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo, useEffect, useRef } = React;
const { PageHead, Avatar } = CCPracUI;

// ─── meta ───
const CT_META = {
  Session: ["var(--cc-session)", "var(--cc-session-soft)"], Course: ["var(--cc-course)", "var(--cc-course-soft)"],
  Workshop: ["var(--cc-workshop)", "var(--cc-workshop-soft)"], Circle: ["var(--cc-circle)", "var(--cc-circle-soft)"],
  Journey: ["var(--cc-journey)", "var(--cc-journey-soft)"], Audio: ["var(--cc-text-3)", "var(--cc-surface-3)"],
  Video: ["var(--cc-text-3)", "var(--cc-surface-3)"], Blog: ["var(--cc-text-3)", "var(--cc-surface-3)"],
};
const CT_STATUS = {
  draft: ["Draft", "var(--cc-text-4)", "transparent", true], scheduled: ["Scheduled", "var(--cc-text-2)", "var(--cc-surface-3)"],
  published: ["Published", "var(--cc-ok)", "var(--cc-accent-soft)"], archived: ["Archived", "var(--cc-text-4)", "var(--cc-surface-3)"],
  cancelled: ["Cancelled", "var(--cc-amber)", "var(--cc-amber-soft)"],
};
const PILLARS = { Heart: "#6F5CA7", Body: "#F9A333", Mind: "#0E7490", Soul: "#0F4E29" };
const PRACS = ["Maya R.", "Aaron T.", "Leila H.", "Noor S.", "Daniel Reyes", "Aisha Bello", "Tomás Lind", "Nadia Rahman", "Jon Park", "Leo Marsh", "Grace Liu"];
const PCOL = { "Maya R.": "#0F4E29", "Aaron T.": "#A96127", "Leila H.": "#462E8A", "Noor S.": "#B0552F", "Daniel Reyes": "#A96127", "Aisha Bello": "#462E8A", "Tomás Lind": "#0E7490", "Nadia Rahman": "#007038", "Jon Park": "#6F5CA7", "Leo Marsh": "#B0552F", "Grace Liu": "#0E7490" };

// ─── data generator (248 rows; curated must-includes lead) ───
const NAMES = {
  Session: ["Breathwork for sleep", "Somatic grounding 1:1", "Releasing the held", "Nervous-system reset", "Grief held gently", "Morning breath practice", "Body dialogue", "Rest & restore", "The long exhale", "Returning to centre", "Anxiety unwound", "Inner stillness session"],
  Course: ["Foundations of Breath", "The Listening Body", "Boundaries that Hold", "Sleep, Restored", "Meeting the Inner Child", "The Grounded Morning", "Working with Anger", "A Year of Stillness", "The Soft Discipline", "Roots & Rhythm", "Unclenching"],
  Workshop: ["Sound bath — deep rest", "Cold exposure 101", "Forest breath walk", "Evening wind-down", "Writing the wound", "The art of rest", "Voice unlocked", "Stretch & still", "Grounding for busy minds", "Breath & ice"],
  Circle: ["Evening Stillness — Yin circle", "Anxiety & calm circle", "Grief circle", "Morning pages circle", "New parents circle", "Men's breath circle", "Sunday stillness", "The 6am sit"],
  Journey: ["Grief, Gently — a 6-week journey", "Returning to the Body", "Better sleep journey", "90 days of breath", "The unhurried month"],
  Audio: ["Body scan — releasing the held", "Evening Stillness", "Rain on leaves — sleep", "The long exhale (guided)", "Morning grounding", "Loving-kindness 12", "Breath for focus", "Yoga nidra — deep rest", "Walking meditation", "Ocean breath", "Soft landing — after work", "4-7-8 for sleep"],
  Video: ["Breath basics — posture", "Cold plunge prep", "Gentle yin — hips", "Somatic shaking explained", "Morning mobility", "The physiology of sigh", "Vagus nerve toning", "Stretch for sleep", "Box breathing demo"],
  Blog: ["On grief", "Why rest is productive", "The myth of the morning person", "Holding space, honestly", "What breath taught me", "Notes on burnout", "A practitioner's winter", "On crying in public", "Small rituals", "The slow return"],
};
const COUNTS = { Session: 38, Course: 22, Workshop: 31, Circle: 14, Journey: 9, Audio: 56, Video: 43, Blog: 35 };
const AGES = ["2h ago", "5h ago", "Yesterday", "2d ago", "3d ago", "5d ago", "1w ago", "2w ago", "3w ago", "1mo ago", "2mo ago"];

const sig = (type, i) => {
  switch (type) {
    case "Session": return `1:1 · ${[45, 60, 75, 90][i % 4]} min · £${[45, 60, 80, 95][i % 4]}`;
    case "Course": return `${4 + (i % 5)} modules · ${20 + (i * 7) % 90} enrolled · ${45 + (i * 9) % 50}% complete`;
    case "Workshop": return `${["Sat 14 Jun", "Thu 19 Jun", "Sun 22 Jun", "Tue 24 Jun"][i % 4]} · ${2 + (i % 9)} of ${[12, 14, 16, 20][i % 4]} booked`;
    case "Circle": return `${8 + (i * 3) % 26} members · monthly · ${["Thursdays", "Sundays", "Tuesdays", "Mondays"][i % 4]}`;
    case "Journey": return `${[6, 8, 12, 4][i % 4]} weeks · cohort of ${6 + (i % 8)} · wk ${1 + (i % 5)}`;
    case "Audio": return `${6 + (i % 18)} min · ${(0.3 + (i * 0.17) % 2.4).toFixed(1)}k plays`;
    case "Video": return `${8 + (i % 22)} min · ${120 + (i * 83) % 1400} plays`;
    case "Blog": return `${(0.2 + (i * 0.13) % 1.9).toFixed(1)}k reads · ${i % 3 ? "public" : "private"}`;
    default: return "";
  }
};
const CURATED = [
  { id: "c2v", name: "Vagus nerve toning", type: "Video", prac: "Aaron T.", status: "published", signal: "Encoding failed · 2h ago", amber: true, pillar: "Body", tier: "free", updated: "2h ago" },
  { id: "c2w", name: "Forest breath walk", type: "Workshop", prac: "Noor S.", status: "cancelled", signal: "Cancelled · refunds issued", pillar: "Body", tier: "free", updated: "5h ago" },
  { id: "c2j", name: "The unhurried month", type: "Journey", prac: "Leila H.", status: "draft", signal: "12 weeks · draft", pillar: "Soul", tier: "hplus", updated: "Yesterday" },
  { id: "c2b", name: "The slow return", type: "Blog", prac: "Maya R.", status: "scheduled", statusExtra: "18 Jun", signal: "— · public", pillar: "Mind", tier: "free", updated: "Yesterday" },
  { id: "c2c", name: "Evening Stillness — Yin circle", type: "Circle", prac: "Aaron T.", status: "published", signal: "23 members · monthly · Thursdays · application", pillar: "Body", tier: "free", updated: "2d ago" },
  { id: "c2a", name: "Yoga nidra — deep rest", type: "Audio", prac: "Maya R.", status: "published", signal: "24 min · 2.1k plays", pillar: "Soul", tier: "hplus", updated: "2d ago" },
  { id: "c2s", name: "Breathwork for sleep", type: "Session", prac: "Maya R.", status: "published", signal: "1:1 · 60 min · £45", pillar: "Body", tier: "free", updated: "3d ago" },
  { id: "c2co", name: "Foundations of Breath", type: "Course", prac: "Maya R.", status: "published", signal: "4 modules · 84 enrolled · 61% complete", pillar: "Mind", tier: "free", updated: "3d ago" },
];
const ALL_ITEMS = (() => {
  const rows = [...CURATED];
  const statuses = ["published", "published", "published", "published", "draft", "published", "scheduled", "published", "archived", "published"];
  Object.entries(COUNTS).forEach(([type, n]) => {
    const have = CURATED.filter((c) => c.type === type).length;
    for (let i = 0; i < n - have; i++) {
      const st = statuses[(i * 3 + type.length) % statuses.length];
      rows.push({
        id: type.toLowerCase() + i, name: NAMES[type][i % NAMES[type].length], type,
        prac: PRACS[(i * 5 + type.length) % PRACS.length], status: st,
        statusExtra: st === "scheduled" ? ["14 Jun", "18 Jun", "21 Jun"][i % 3] : null,
        signal: st === "draft" ? sig(type, i).replace(/·[^·]*$/, "· draft") : sig(type, i),
        pillar: Object.keys(PILLARS)[(i + type.length) % 4], tier: (i * 7 + type.length) % 5 === 0 ? "hplus" : "free",
        updated: AGES[(i * 2 + type.length) % AGES.length],
      });
    }
  });
  return rows.map((r, i) => ({ ...r, sortIdx: i }));
})();
const AGE_ORDER = Object.fromEntries(AGES.map((a, i) => [a, i]));

// ─── shared chrome ───
const ROOMS = [["library", "Library"], ["surfaces", "App surfaces"], ["moderation", "Flags & notices"], ["performance", "Performance"]];
function ContentTabs({ active, onNavigate }) {
  return (
    <div className="cc-tabs" style={{ marginBottom: 18 }}>
      {ROOMS.map(([k, l]) => <button key={k} className={"cc-tab" + (active === k ? " on" : "")} onClick={() => onNavigate("content/" + (k === "library" ? "library" : k))}>{l}</button>)}
    </div>
  );
}
const CtStatus = ({ r }) => { const [l, t, s, outline] = CT_STATUS[r.status]; return <span className="cc-pill sm" style={{ background: s, color: t, border: outline ? "1px solid var(--cc-border-2)" : "none" }}>{l}{r.statusExtra ? ` · ${r.statusExtra}` : ""}</span>; };
const Thumb = ({ r }) => { const [tone, soft] = CT_META[r.type]; return <span className="cc-cthumb" style={{ background: soft, color: tone }}>{r.name[0]}</span>; };

// ─── dropdown (multi or single) ───
function Drop({ label, multi, options, value, onChange, searchable, avatars }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const ref = useRef(null);
  useEffect(() => { if (!open) return; const f = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }; document.addEventListener("mousedown", f); return () => document.removeEventListener("mousedown", f); }, [open]);
  const sel = multi ? value : (value ? [value] : []);
  const opts = searchable ? options.filter((o) => o.toLowerCase().includes(q.toLowerCase())) : options;
  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button className="cc-fselect" style={{ display: "inline-flex", alignItems: "center", gap: 7 }} onClick={() => setOpen((o) => !o)}>
        {label}{sel.length > 0 && <span className="cc-tab-count">{multi ? sel.length : "1"}</span>}<Icon name="chevronDown" size={13} color="var(--cc-text-4)" />
      </button>
      {open && (
        <div className="cc-rowmenu" style={{ left: 0, right: "auto", minWidth: 210, maxHeight: 280, overflowY: "auto" }}>
          {searchable && <div className="cc-fsearch" style={{ minWidth: 0, height: 32, margin: "2px 2px 6px" }}><Icon name="search" size={13} color="var(--cc-text-3)" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" autoFocus /></div>}
          {opts.map((o) => {
            const on = sel.includes(o);
            return (
              <button key={o} className="cc-rowmenu-item" onClick={() => { multi ? onChange(on ? value.filter((x) => x !== o) : [...value, o]) : (onChange(on ? "" : o), setOpen(false)); }}>
                <span className={"cc-check" + (on ? " on" : "")} style={{ width: 15, height: 15 }}>{on && <Icon name="check" size={10} />}</span>
                {avatars && <Avatar name={o} colour={PCOL[o] || "#0F4E29"} size={20} />}
                {PILLARS[o] && <span className="cc-roster-dot" style={{ background: PILLARS[o] }} />}
                {o}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── flag panel ───
function FlagContentPanel({ item, onClose, onDone }) {
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  return (
    <div className="cc-scrim" style={{ justifyContent: "flex-end", display: "flex", alignItems: "stretch", padding: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-drawer" style={{ width: 410 }}>
        <div className="cc-drawer-head"><div><h2>Flag for review</h2><p>Sends to Flags & notices · the practitioner is notified</p></div><button className="cc-modal-x" style={{ position: "static" }} onClick={onClose}><Icon name="close" size={16} /></button></div>
        <div className="cc-drawer-body">
          <div className="cc-listrow" style={{ border: "1px solid var(--cc-border)", borderRadius: 10, padding: "10px 12px", marginBottom: 16 }}>
            <Thumb r={item} /><div className="cc-listrow-main"><span className="cc-listrow-t">{item.name}</span><span className="cc-listrow-s">{item.prac} · {item.type}</span></div>
          </div>
          <div className="cc-2fa-label" style={{ marginTop: 0 }}>Reason</div>
          <div className="cc-radiogroup">
            {["Safety concern", "Misleading claims", "Off-brand quality", "Rights / licensing", "Other"].map((r) => (
              <button key={r} className={"cc-radiocard" + (reason === r ? " on" : "")} style={{ padding: "9px 13px" }} onClick={() => setReason(r)}><span className="cc-radio" /><span className="cc-radiocard-t" style={{ fontSize: 12.5 }}>{r}</span></button>
            ))}
          </div>
          <div className="cc-2fa-label">Note (optional)</div>
          <textarea className="cc-textarea" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What should the reviewer look at?" />
          <div className="cc-audit-note" style={{ marginTop: 14 }}><Icon name="doc" size={15} />Logged, and the practitioner is told their item is under review — never a silent action.</div>
        </div>
        <div className="cc-drawer-foot"><button className="cc-btn ghost" onClick={onClose}>Cancel</button><button className="cc-btn primary" disabled={!reason} style={{ opacity: reason ? 1 : .5 }} onClick={onDone}>Flag it</button></div>
      </div>
    </div>
  );
}

// ─── library filter cache (back preserves filters) ───
const LIB_CACHE = {};

// ─── LIBRARY ───
function ContentLibrary({ onNavigate, pushToast }) {
  const [mode, setMode] = useState(LIB_CACHE.mode ?? "populated");
  const [pillOpen, setPillOpen] = useState(false);
  const [type, setType] = useState(LIB_CACHE.type ?? "All");
  const [search, setSearch] = useState(LIB_CACHE.search ?? "");
  const [status, setStatus] = useState(LIB_CACHE.status ?? []);
  const [pillar, setPillar] = useState(LIB_CACHE.pillar ?? []);
  const [tier, setTier] = useState(LIB_CACHE.tier ?? "");
  const [prac, setPrac] = useState(LIB_CACHE.prac ?? "");
  const [sort, setSort] = useState(LIB_CACHE.sort ?? { key: "updated", dir: "desc" });
  const [page, setPage] = useState(LIB_CACHE.page ?? 1);
  const [sel, setSel] = useState([]);
  const [featured, setFeatured] = useState({});
  const [flagged, setFlagged] = useState({});
  const [flagItem, setFlagItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const firstRun = useRef(true);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 800); return () => clearTimeout(t); }, []);
  useEffect(() => { Object.assign(LIB_CACHE, { mode, type, search, status, pillar, tier, prac, sort, page }); }, [mode, type, search, status, pillar, tier, prac, sort, page]);
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return; }
    setLoading(true); setPage(1); setSel([]);
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, [type, status, pillar, tier, prac, mode]);

  const base = mode === "early" ? ALL_ITEMS.slice(0, 14) : ALL_ITEMS;
  const counts = useMemo(() => { const c = { All: base.length }; base.forEach((r) => { c[r.type] = (c[r.type] || 0) + 1; }); return c; }, [base]);
  const pracCount = useMemo(() => new Set(base.map((r) => r.prac)).size, [base]);

  const filtered = useMemo(() => {
    let rows = base.filter((r) =>
      (type === "All" || r.type === type) &&
      (!status.length || status.includes(CT_STATUS[r.status][0])) &&
      (!pillar.length || pillar.includes(r.pillar)) &&
      (!tier || r.tier === (tier === "Heelar+" ? "hplus" : "free")) &&
      (!prac || r.prac === prac) &&
      (!search || r.name.toLowerCase().includes(search.toLowerCase()) || r.prac.toLowerCase().includes(search.toLowerCase()))
    );
    const m = sort.dir === "asc" ? 1 : -1;
    rows = [...rows].sort((a, b) => sort.key === "name" ? a.name.localeCompare(b.name) * m : sort.key === "prac" ? a.prac.localeCompare(b.prac) * m : (AGE_ORDER[a.updated] - AGE_ORDER[b.updated]) * (sort.dir === "desc" ? 1 : -1));
    return rows;
  }, [base, type, status, pillar, tier, prac, search, sort]);

  const pageSize = 25;
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const anyFilter = type !== "All" || status.length || pillar.length || tier || prac || search;
  const chips = [...status.map((s) => ({ l: s, x: () => setStatus(status.filter((y) => y !== s)) })), ...pillar.map((p) => ({ l: p, x: () => setPillar(pillar.filter((y) => y !== p)) })), ...(tier ? [{ l: tier, x: () => setTier("") }] : []), ...(prac ? [{ l: prac, x: () => setPrac("") }] : [])];
  const clearAll = () => { setType("All"); setStatus([]); setPillar([]); setTier(""); setPrac(""); setSearch(""); };
  const th = (key, label) => (
    <button className={"cc-sortth" + (sort.key === key ? " on" : "")} onClick={() => setSort((s) => ({ key, dir: s.key === key && s.dir === "desc" ? "asc" : "desc" }))}>{label}{sort.key === key && <Icon name="chevronDown" size={12} style={{ transform: sort.dir === "asc" ? "rotate(180deg)" : "none" }} />}</button>
  );

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Library" subtitle={anyFilter ? `Showing ${filtered.length} of ${base.length}` : `${base.length} items · ${pracCount} practitioners`}
        crumbs={[{ label: "Content & quality" }, { label: "Content" }, { label: "Library" }]} onNavigate={onNavigate} />
      <ContentTabs active="library" onNavigate={onNavigate} />

      {mode === "early" && <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}><Icon name="content" size={15} />The library grows as practitioners publish — {base.length} items so far.</div>}

      {/* 1 · type rail */}
      <div className="cc-fpills" style={{ marginBottom: 4 }}>
        {["All", "Session", "Course", "Workshop", "Circle", "Journey", "Audio", "Video", "Blog"].map((t) => (
          <button key={t} className={"cc-fpill" + (type === t ? " on fill" : "")} onClick={() => setType(t)}>
            {t === "All" ? "All" : (t === "Audio" || t === "Video") ? t : t + "s"} <span className="cc-fpill-count">{counts[t] || 0}</span>
          </button>
        ))}
      </div>

      {/* 2 · filter bar */}
      <div className="cc-filterbar" style={{ paddingBottom: chips.length ? 4 : 14 }}>
        <div className="cc-fsearch" style={{ maxWidth: 280 }}><Icon name="search" size={16} color="var(--cc-text-3)" /><input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search by name or practitioner…" /></div>
        <Drop label="Status" multi options={Object.values(CT_STATUS).map((s) => s[0])} value={status} onChange={setStatus} />
        <Drop label="Pillar" multi options={Object.keys(PILLARS)} value={pillar} onChange={setPillar} />
        <Drop label="Tier" options={["Free", "Heelar+"]} value={tier} onChange={setTier} />
        <Drop label="Practitioner" options={PRACS} value={prac} onChange={setPrac} searchable avatars />
      </div>
      {chips.length > 0 && (
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", margin: "0 0 12px" }}>
          {chips.map((c) => <button key={c.l} className="cc-togchip on" onClick={c.x}>{c.l} <Icon name="close" size={11} /></button>)}
          {chips.length >= 2 && <button className="cc-btn ghost sm" onClick={clearAll}>Clear all</button>}
        </div>
      )}

      {/* 3 · table */}
      {loading ? (
        <div className="cc-dt">{Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="cc-dt-row" style={{ padding: "12px", gap: 14 }}>
            <div className="cc-skel" style={{ width: 40, height: 40, borderRadius: 8 }} />
            <div style={{ flex: 1 }}><div className="cc-skel" style={{ height: 12, width: `${34 + i * 5}%`, marginBottom: 7 }} /><div className="cc-skel" style={{ height: 10, width: "22%" }} /></div>
            <div className="cc-skel" style={{ width: 90, height: 20, borderRadius: 100 }} />
          </div>
        ))}</div>
      ) : filtered.length === 0 ? (
        <div className="cc-wl-empty">
          <div className="ico"><Icon name="content" size={22} /></div>
          <h3>{search ? `No items match “${search}”` : "Nothing matches these filters"}</h3>
          <p>{search ? "Try a practitioner's name?" : "Loosen a filter or clear them all."}</p>
          <button className="cc-btn sm" onClick={clearAll}>Clear all</button>
        </div>
      ) : (<>
        <div className="cc-dt">
          <div className="cc-dt-head">
            <span className="cc-dt-cell cc-dt-check"><button className={"cc-check" + (pageRows.length && pageRows.every((r) => sel.includes(r.id)) ? " on" : "")} onClick={() => { const all = pageRows.every((r) => sel.includes(r.id)); setSel(all ? sel.filter((x) => !pageRows.find((r) => r.id === x)) : [...new Set([...sel, ...pageRows.map((r) => r.id)])]); }}>{pageRows.length && pageRows.every((r) => sel.includes(r.id)) && <Icon name="check" size={12} />}</button></span>
            <span className="cc-dt-cell cc-dt-th" style={{ flex: 2.4 }}>{th("name", "Name")}</span>
            <span className="cc-dt-cell cc-dt-th" style={{ width: 96, flex: "none" }}>Type</span>
            <span className="cc-dt-cell cc-dt-th" style={{ flex: 1.8 }}>Signal</span>
            <span className="cc-dt-cell cc-dt-th" style={{ width: 130, flex: "none" }}>Status</span>
            <span className="cc-dt-cell cc-dt-th" style={{ width: 86, flex: "none" }}>{th("prac", "By")}</span>
            <span className="cc-dt-cell cc-dt-th" style={{ width: 78, flex: "none" }}>{th("updated", "Updated")}</span>
          </div>
          {pageRows.map((r) => {
            const [tone, soft] = CT_META[r.type];
            const isSel = sel.includes(r.id);
            return (
              <div key={r.id} className={"cc-dt-row click cc-crow" + (isSel ? " sel" : "")} onClick={() => onNavigate("content/item/" + r.id)}>
                <span className="cc-dt-cell cc-dt-check" onClick={(e) => e.stopPropagation()}>
                  <button className={"cc-check" + (isSel ? " on" : "")} onClick={() => setSel(isSel ? sel.filter((x) => x !== r.id) : [...sel, r.id])}>{isSel && <Icon name="check" size={12} />}</button>
                </span>
                <span className="cc-dt-cell" style={{ flex: 2.4, gap: 11 }}>
                  <Thumb r={r} />
                  <span style={{ minWidth: 0 }}>
                    <span className="cc-cellname-name" style={{ display: "block" }}>{r.name}</span>
                    <span className="cc-cellname-sub">{r.prac}</span>
                  </span>
                </span>
                <span className="cc-dt-cell" style={{ width: 96, flex: "none" }}><span className="cc-sesschip" style={{ background: soft, color: tone }}>{r.type}</span></span>
                <span className="cc-dt-cell" style={{ flex: 1.8, fontSize: 12, color: r.amber ? "var(--cc-amber)" : "var(--cc-text-3)", fontWeight: r.amber ? 600 : 400, fontVariantNumeric: "tabular-nums" }}>{r.signal}</span>
                <span className="cc-dt-cell" style={{ width: 130, flex: "none", gap: 6 }}>{flagged[r.id] && <span className="cc-roster-dot" style={{ background: "var(--cc-amber)" }} title="Flagged for review" />}<CtStatus r={r} /></span>
                <span className="cc-dt-cell" style={{ width: 86, flex: "none", gap: 6 }}>
                  <span className="cc-roster-dot" style={{ background: PILLARS[r.pillar] }} title={r.pillar} />
                  {r.tier === "hplus" && <span className="cc-tier hplus" style={{ height: 18, padding: "0 7px", fontSize: 10 }}>H+</span>}
                </span>
                <span className="cc-dt-cell" style={{ width: 78, flex: "none", fontSize: 11.5, color: "var(--cc-text-4)", position: "relative" }}>
                  {r.updated}
                  <span className="cc-qtrio" onClick={(e) => e.stopPropagation()}>
                    <button className="cc-iconbtn" style={{ width: 28, height: 28 }} title="View the live page" onClick={() => pushToast("Opens the live page")}><Icon name="arrowRight" size={14} style={{ transform: "rotate(-45deg)" }} /></button>
                    <button className="cc-iconbtn" style={{ width: 28, height: 28, color: featured[r.id] ? "var(--cc-accent)" : undefined }} title={featured[r.id] ? "Unfeature" : "Feature on Discover"} onClick={() => { setFeatured((f) => ({ ...f, [r.id]: !f[r.id] })); pushToast(featured[r.id] ? "Removed from Discover" : "Featured on Discover"); }}><Icon name="star2" size={14} fill={featured[r.id] ? "currentColor" : "none"} /></button>
                    <button className="cc-iconbtn" style={{ width: 28, height: 28 }} title="Flag for review" onClick={() => setFlagItem(r)}><Icon name="flag" size={13} /></button>
                  </span>
                </span>
              </div>
            );
          })}
        </div>
        <div className="cc-pager">
          <span className="cc-pager-info">{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length}</span>
          <div style={{ display: "flex", gap: 6 }}>
            <button className="cc-btn ghost sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)} style={{ opacity: page === 1 ? .4 : 1 }}><Icon name="chevron" size={14} style={{ transform: "rotate(180deg)" }} /></button>
            <span className="cc-pager-page">{page} / {pages}</span>
            <button className="cc-btn ghost sm" disabled={page === pages} onClick={() => setPage((p) => p + 1)} style={{ opacity: page === pages ? .4 : 1 }}><Icon name="chevron" size={14} /></button>
          </div>
        </div>
      </>)}

      {/* bulk bar */}
      {sel.length > 0 && (
        <div className="cc-bulkfloat">
          <span className="cc-bulk-count">{sel.length} selected</span>
          <button className="cc-btn sm" onClick={() => { setFeatured((f) => { const n = { ...f }; sel.forEach((id) => { n[id] = true; }); return n; }); pushToast(`${sel.length} featured on Discover`); setSel([]); }}><Icon name="star2" size={13} /> Feature</button>
          <button className="cc-btn sm" onClick={() => pushToast("CSV downloaded")}><Icon name="doc" size={13} /> Export CSV</button>
          <button className="cc-btn ghost sm" onClick={() => setSel([])}>Cancel</button>
        </div>
      )}

      {flagItem && <FlagContentPanel item={flagItem} onClose={() => setFlagItem(null)} onDone={() => { setFlagged((f) => ({ ...f, [flagItem.id]: true })); pushToast("Sent to Flags & notices"); setFlagItem(null); }} />}

      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && [["populated", "Populated"], ["early", "Early platform"]].map(([k, l]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => { setMode(k); setPillOpen(false); }}>{l}</button>)}
      </div>
    </div>
  );
}

// ─── scaffolds (honest next-build pages) ───
function ContentScaffold({ room, onNavigate }) {
  const label = { moderation: ["Moderation", "Flagged queue + reports & safety — one room for \u201csomething needs review\u201d."], editorial: ["Editorial", "Feed configuration, banners, shelves, and quotes — curation, not authorship."], performance: ["Performance", "Content analytics with genuine-engagement framing and content → booking conversion."], checkin: ["Check-in", "Daily check-in configuration — config only."] }[room];
  return (
    <div className="cc-page cc-rise">
      <PageHead title={label[0]} subtitle={label[1]} crumbs={[{ label: "Content & quality" }, { label: "Content", route: "content/library" }, { label: label[0] }]} onNavigate={onNavigate} />
      <ContentTabs active={room} onNavigate={onNavigate} />
      <div className="cc-wl-empty"><div className="ico"><Icon name="content" size={22} /></div><h3>{label[0]} — next build</h3><p>{room === "moderation" ? "C3 in the build queue. Items you flag from the Library land here." : room === "editorial" ? "C4 in the build queue." : room === "performance" ? "C5 in the build queue." : "Final item in the Content queue."}</p></div>
    </div>
  );
}
function ContentItemScaffold({ id, onNavigate, pushToast }) {
  const r = ALL_ITEMS.find((x) => x.id === id) || ALL_ITEMS[0];
  const [tone, soft] = CT_META[r.type];
  return (
    <div className="cc-page cc-rise">
      <PageHead crumbs={[{ label: "Content & quality" }, { label: "Library", route: "content/library" }, { label: r.name }]} onNavigate={onNavigate}
        title={r.name} subtitle={<span style={{ display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}><span className="cc-sesschip" style={{ background: soft, color: tone }}>{r.type}</span><CtStatus r={r} /><span className="cc-roster-dot" style={{ background: PILLARS[r.pillar] }} title={r.pillar} />{r.tier === "hplus" && <span className="cc-tier hplus" style={{ height: 18, padding: "0 7px", fontSize: 10 }}>H+</span>}</span>}
        actions={<>
          <button className="cc-btn sm" onClick={() => pushToast("Featured on Discover")}><Icon name="star2" size={14} /> Feature</button>
          <button className="cc-btn sm" onClick={() => pushToast("Flag panel opens from the Library row")}><Icon name="flag" size={13} /> Flag</button>
          <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => pushToast("Restrict / unpublish — typed-reason + audited, in C2")}><Icon name="lock" size={14} /> Restrict</button>
        </>} />
      <div className="cc-card" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16, padding: "13px 16px" }}>
        <Thumb r={r} />
        <button className="cc-reflink" style={{ fontSize: 13 }} onClick={() => onNavigate("practitioners/management")}><b style={{ color: "var(--cc-text)", fontWeight: 600 }}>{r.prac}</b> <Icon name="arrowRight" size={12} /></button>
        <span className="cc-listrow-s" style={{ marginLeft: "auto", fontVariantNumeric: "tabular-nums" }}>{r.signal}</span>
      </div>
      {r.amber && <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}><Icon name="alert" size={16} />Encoding failed 2 hours ago — playback is unavailable until re-encoded. Re-encode + playback health is a flagged Operations build-need.</div>}
      {r.status === "cancelled" && <div className="cc-care"><Icon name="close" size={15} />Cancelled — refunds issued to all booked. Full outcome lives on the linked session.</div>}
      <div className="cc-wl-empty"><div className="ico"><Icon name="content" size={22} /></div><h3>Type-shaped detail — next build (C2)</h3><p>{r.type === "Audio" || r.type === "Video" ? "Media config, encoding state, plays, and the woven-in map (blast radius) land here." : r.type === "Blog" ? "The post read-view, tags, visibility, and reads land here." : "Full config read-out, rosters, and oversight actions land here."}</p></div>
    </div>
  );
}

window.CCContent = { ContentLibrary, ContentScaffold, ContentItemScaffold, ALL_ITEMS, CT_META, CT_STATUS, PILLARS, ContentTabs };
