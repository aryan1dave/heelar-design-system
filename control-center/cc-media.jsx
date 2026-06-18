/* global React, Icon, CCPracUI, CCContent, CCMediaBodies, CCOffering */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — C2b · MEDIA + BLOG DETAIL frame
// Shared header + oversight reused from C2a; type bodies from
// cc-media-bodies.jsx. Oversight, never authorship.
// ════════════════════════════════════════════════════════════════
const { useState, useEffect } = React;
const { PageHead, Avatar } = CCPracUI;
const { AudioBody, VideoBody, BlogBody } = CCMediaBodies;

const MT_META = { Audio: ["var(--cc-circle)", "var(--cc-circle-soft)"], Video: ["var(--cc-session)", "var(--cc-session-soft)"], Blog: ["var(--cc-journey)", "var(--cc-journey-soft)"] };
const MT_STATUS = { published: ["Published", "var(--cc-ok)", "var(--cc-accent-soft)"], scheduled: ["Scheduled · 18 Jun", "var(--cc-text-2)", "var(--cc-surface-3)"], unpublished: ["Unpublished", "var(--cc-amber)", "var(--cc-amber-soft)"], restricted: ["Restricted", "var(--cc-warn)", "var(--cc-amber-soft)"] };

const WOVEN_J = { label: "Grief, Gently", type: "Journey", tone: "var(--cc-journey)", soft: "var(--cc-journey-soft)", route: "content/item/journey0" };
const WOVEN_C = { label: "Foundations of Breath", type: "Course", tone: "var(--cc-course)", soft: "var(--cc-course-soft)", route: "content/item/c2co" };
const MEDIA = {
  Audio: {
    name: "Evening Stillness — a body scan", prac: "Aaron T.", pCol: "#A96127", pillar: "#F9A333", pillarName: "Body", tier: "hplus", updated: "2d ago", duration: "12:00",
    background: "Forest", bell: true, guidance: "Fully guided", access: "Heelar+ only",
    woven: [{ ...WOVEN_J, pos: "journey · week 2, element 1" }, { ...WOVEN_C, pos: "course · module 1, lesson 3" }],
  },
  Video: {
    name: "What a somatic hour feels like", prac: "Maya R.", pCol: "#0F4E29", pillar: "#F9A333", pillarName: "Body", tier: "free", updated: "5d ago", duration: "18 min",
    captions: ["English", "French", "German", "Japanese"], warning: "grief",
    woven: [{ ...WOVEN_C, pos: "course · module 1, lesson 1 (free preview)" }],
    failedName: "Vagus nerve toning", failedPrac: "Aaron T.", failedCol: "#A96127",
  },
  Blog: {
    name: "Why your body remembers what your mind forgets", prac: "Leila H.", pCol: "#462E8A", pillar: "#6F5CA7", pillarName: "Heart", tier: "free", updated: "Yesterday",
    tags: ["grief", "somatics", "memory"],
    paras: [
      "There is a kind of remembering that doesn't live in words. It lives in the shoulders that rise when a certain door opens, in the breath that shortens at a particular time of year, in the hands that won't quite settle.",
      "We tend to treat these as glitches — things to override, manage, breathe through. But the body isn't malfunctioning. It's keeping a record, faithfully, of what mattered and what hurt.",
      "The work, gently, is not to erase the record. It's to sit beside it long enough that it no longer has to shout…",
    ],
    woven: [{ ...WOVEN_J, pos: "journey · week 4 reading" }],
  },
};
const MTYPES = ["Audio", "Video", "Blog"];
const VARIANTS = { Audio: [["default", "Published"], ["standalone", "Standalone"]], Video: [["default", "Published"], ["failed", "Encoding failed"]], Blog: [["public", "Public"], ["private", "Private"], ["scheduled", "Scheduled"]] };

function MediaDetail({ row, onNavigate, pushToast }) {
  const initType = row && MTYPES.includes(row.type) ? row.type : "Audio";
  const initVar = row && row.id === "c2v" ? "failed" : row && row.type === "Blog" ? (row.status === "scheduled" ? "scheduled" : "public") : "default";
  const [type, setType] = useState(initType);
  const [variant, setVariant] = useState(initVar);
  const [pillOpen, setPillOpen] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [panel, setPanel] = useState(null);
  const [audit, setAudit] = useState(null);
  const [statusOverride, setStatusOverride] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { setLoading(true); const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, [type, variant]);

  const base = MEDIA[type];
  const failed = type === "Video" && variant === "failed";
  const d = failed ? { ...base, name: base.failedName, prac: base.failedPrac, pCol: base.failedCol, woven: [] } : variant === "standalone" ? { ...base, woven: [] } : base;
  const status = statusOverride || (type === "Blog" && variant === "scheduled" ? "scheduled" : "published");
  const [tone, soft] = MT_META[type];
  const [sl, st, ss] = MT_STATUS[status];
  const item = { name: d.name, prac: d.prac, woven: d.woven.map((w) => ({ label: `${w.label} — ${w.pos}`, route: w.route })), nav: onNavigate };

  const onAction = (kind, reason) => {
    setPanel(null);
    if (kind === "unpublish") setStatusOverride("unpublished");
    if (kind === "restrict") setStatusOverride("restricted");
    setAudit(`${kind === "flag" ? "Flagged" : kind === "restrict" ? "Restricted" : "Unpublished"} by Aryan · just now · reason: ${reason}`);
    pushToast(kind === "flag" ? "Sent to Moderation — practitioner notified" : `${kind === "restrict" ? "Restricted" : "Unpublished"} · ${d.prac} notified · audited`);
  };

  return (
    <div className="cc-page cc-rise">
      <PageHead crumbs={[{ label: "Content & quality" }, { label: "Library", route: "content/library" }, { label: d.name }]} onNavigate={onNavigate} title=" " />
      <div className="cc-card" style={{ marginTop: -8, marginBottom: 16, display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
        <span className="cc-cthumb" style={{ width: 96, height: 96, borderRadius: 12, fontSize: 34, background: soft, color: tone }}>{d.name[0]}</span>
        <div style={{ flex: 1, minWidth: 240 }}>
          <div className="cc-prof-name" style={{ fontSize: 20 }}>{d.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", margin: "7px 0" }}>
            <button className="cc-roster-chip" style={{ cursor: "pointer" }} onClick={() => onNavigate("practitioners/management")}><Avatar name={d.prac} colour={d.pCol} size={18} />{d.prac}</button>
            <span className="cc-sesschip" style={{ background: soft, color: tone }}>{type}</span>
            <span className="cc-pill sm" style={{ background: ss, color: st }}>{sl}</span>
            <span className="cc-roster-dot" style={{ background: d.pillar }} title={d.pillarName} />
            {d.tier === "hplus" && <span className="cc-tier hplus" style={{ height: 18, padding: "0 7px", fontSize: 10 }}>H+</span>}
            <span className="cc-listrow-s">Updated {d.updated}</span>
          </div>
          {audit && <div className="cc-sysline"><Icon name="doc" size={12} /> {audit}</div>}
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <button className="cc-btn sm" style={featured ? { color: "var(--cc-accent)", borderColor: "var(--cc-accent)" } : null} onClick={() => { setFeatured((f) => !f); pushToast(featured ? "Removed from Discover" : "Featured on Discover"); }}><Icon name="star2" size={14} fill={featured ? "currentColor" : "none"} /> {featured ? "Featured" : "Feature"}</button>
          <button className="cc-btn sm" onClick={() => setPanel("flag")}><Icon name="flag" size={13} /> Flag</button>
          <button className="cc-btn sm" onClick={() => setPanel("restrict")}><Icon name="lock" size={14} /> Restrict</button>
          <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => setPanel("unpublish")}><Icon name="close" size={14} /> Unpublish</button>
        </div>
      </div>

      {loading ? (
        <div>{[0, 1, 2].map((i) => <div key={i} className="cc-skel" style={{ height: 110, borderRadius: 13, marginBottom: 14 }} />)}</div>
      ) : (<>
        {type === "Audio" && <AudioBody d={d} onNavigate={onNavigate} />}
        {type === "Video" && <VideoBody d={d} onNavigate={onNavigate} failed={failed} pushToast={pushToast} />}
        {type === "Blog" && <BlogBody d={d} onNavigate={onNavigate} pushToast={pushToast} variant={variant === "default" ? "public" : variant} />}
      </>)}

      {panel && <CCOffering.OversightPanel kind={panel} item={item} onClose={() => setPanel(null)} onDone={onAction} />}

      <div className="cc-statebar" style={{ padding: "5px 6px", flexWrap: "wrap", maxWidth: "calc(100vw - 40px)" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && MTYPES.map((t) => <button key={t} className={type === t ? "on" : ""} onClick={() => { setType(t); setVariant(VARIANTS[t][0][0]); setStatusOverride(null); setAudit(null); }}>{t}</button>)}
        {pillOpen && <span style={{ width: 1, height: 16, background: "var(--cc-border-2)" }} />}
        {pillOpen && VARIANTS[type].map(([v, l]) => <button key={v} className={variant === v ? "on" : ""} onClick={() => { setVariant(v); setStatusOverride(null); setAudit(null); }}>{l}</button>)}
      </div>
    </div>
  );
}

window.CCMedia = { MediaDetail };
