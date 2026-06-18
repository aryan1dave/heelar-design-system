/* global React, Icon, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — C2a bodies · COURSE / CIRCLE / JOURNEY
// Type-shaped offering management bodies. Oversight, never authorship.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo } = React;
const { Avatar } = CCPracUI;

const OKV = ({ k, v, vStyle }) => <div className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v" style={{ fontSize: 12.5, maxWidth: 260, textAlign: "right", ...vStyle }}>{v}</span></div>;
const OCardHead = ({ t, right }) => <div className="cc-card-head"><span className="cc-card-title">{t}</span>{right}</div>;
const ODot = ({ c }) => <span className="cc-roster-dot" style={{ background: c }} />;

// ─── COURSE ───
function CourseBody({ d, onNavigate, pushToast, openTemplate }) {
  const [open, setOpen] = useState({ 1: true });
  const [allOpen, setAllOpen] = useState(false);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const learners = d.learners.filter((l) => !q || l.name.toLowerCase().includes(q.toLowerCase()));
  const pages = Math.max(1, Math.ceil(learners.length / 10));
  const rows = learners.slice((page - 1) * 10, page * 10);
  const isOpen = (i) => allOpen || !!open[i];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="cc-card" style={{ padding: 0 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="content" size={16} color="var(--cc-course)" /><span className="cc-rsection-title">Curriculum</span><span className="cc-rsection-count">{d.modules.reduce((s, m) => s + m.lessons.length, 0)} lessons</span>
          <button className="cc-reflink" style={{ marginLeft: "auto" }} onClick={() => setAllOpen((o) => !o)}>{allOpen ? "Collapse all" : "Expand all"}</button></div>
        {d.modules.map((m, i) => (
          <div key={m.title}>
            <button className="cc-listrow" style={{ width: "100%", border: "none", background: "none", padding: "11px 16px", cursor: "pointer", textAlign: "left" }} onClick={() => setOpen((o) => ({ ...o, [i + 1]: !isOpen(i + 1) }))}>
              <Icon name="chevron" size={14} color="var(--cc-text-4)" style={{ transform: isOpen(i + 1) ? "rotate(90deg)" : "none", transition: "transform .15s" }} />
              <div className="cc-listrow-main"><span className="cc-listrow-t">Module {i + 1} · {m.title}</span><span className="cc-listrow-s">{m.lessons.length} lessons · {m.mins} min</span></div>
            </button>
            {isOpen(i + 1) && m.lessons.map((l) => (
              <div key={l[0]} className="cc-listrow" style={{ padding: "8px 16px 8px 44px" }}>
                <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{l[0]}</span></div>
                {l[2] && <span className="cc-sesschip" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)", marginRight: 8 }}>Free preview</span>}
                <span style={{ fontSize: 11.5, color: "var(--cc-text-4)", fontVariantNumeric: "tabular-nums" }}>{l[1]} min</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="cc-card-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
        <div className="cc-card"><OCardHead t="Release" /><div className="cc-care" style={{ margin: 0, background: "var(--cc-course-soft)", borderColor: "transparent", color: "var(--cc-course)" }}><Icon name="clock" size={15} />{d.release}</div></div>
        <div className="cc-card"><OCardHead t="Price" /><div style={{ fontSize: 17, fontWeight: 700, color: "var(--cc-text)", fontVariantNumeric: "tabular-nums" }}>{d.price}</div><div className="cc-listrow-s" style={{ marginTop: 5 }}>{d.refund}</div></div>
        <div className="cc-card"><OCardHead t="Certificate" /><div className="cc-listrow-s" style={{ marginBottom: 8 }}>Issues a verifiable credential on completion</div><OKV k="Template" v={d.certificate} /><button className="cc-reflink" onClick={() => openTemplate("Certificate · " + d.certificate)}>View template <Icon name="arrowRight" size={12} /></button></div>
      </div>
      <div className="cc-card">
        <OCardHead t="Touchpoints" />
        <div className="cc-kv"><span className="cc-kv-k" style={{ display: "flex", gap: 8, alignItems: "center" }}><ODot c="var(--cc-ok)" />Welcome letter</span><button className="cc-reflink" onClick={() => openTemplate("Welcome letter")}>Preview <Icon name="arrowRight" size={12} /></button></div>
        <div className="cc-kv"><span className="cc-kv-k" style={{ display: "flex", gap: 8, alignItems: "center" }}><ODot c={d.midpoint ? "var(--cc-ok)" : "var(--cc-text-4)"} />Midpoint reflection</span><span className="cc-kv-v" style={{ fontSize: 12 }}>{d.midpoint ? "On" : "Off"}</span></div>
      </div>
      <div className="cc-card" style={{ padding: 0 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="clients" size={16} color="var(--cc-course)" /><span className="cc-rsection-title">Learners</span><span className="cc-rsection-count">{d.enrolled} enrolled · {d.completion}% completion</span>
          <div className="cc-fsearch" style={{ marginLeft: "auto", minWidth: 0, width: 180, height: 30 }}><Icon name="search" size={13} color="var(--cc-text-3)" /><input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search…" /></div></div>
        {rows.map((l) => (
          <div key={l.name} className="cc-listrow" style={{ padding: "10px 16px" }}>
            <Avatar name={l.name} colour={l.col} size={26} />
            <button className="cc-reflink" style={{ fontSize: 12.5, fontWeight: 600, color: "var(--cc-text)" }} onClick={() => onNavigate("client/" + (l.cid || "c-01"))}>{l.name}</button>
            <span className="cc-listrow-s" style={{ width: 88 }}>{l.enrolled}</span>
            <div className="cc-segment-bar" style={{ flex: 1, maxWidth: 130, marginBottom: 0 }}><span style={{ width: `${l.pct}%`, background: l.pct < 25 ? "var(--cc-warn)" : "var(--cc-course)" }} /></div>
            <span style={{ fontSize: 11.5, color: "var(--cc-text-3)", width: 34, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{l.pct}%</span>
            <span className="cc-listrow-s" style={{ width: 130 }}>{l.pos}</span>
            <span className="cc-listrow-s" style={{ width: 70, textAlign: "right" }}>{l.last}</span>
          </div>
        ))}
        {learners.length === 0 && <div className="cc-dt-empty">No learners match “{q}”.</div>}
        {learners.length > 10 && (
          <div className="cc-pager" style={{ padding: "10px 16px" }}>
            <span className="cc-pager-info">{(page - 1) * 10 + 1}–{Math.min(page * 10, learners.length)} of {learners.length}</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="cc-btn ghost sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)} style={{ opacity: page === 1 ? .4 : 1 }}><Icon name="chevron" size={14} style={{ transform: "rotate(180deg)" }} /></button>
              <span className="cc-pager-page">{page} / {pages}</span>
              <button className="cc-btn ghost sm" disabled={page === pages} onClick={() => setPage((p) => p + 1)} style={{ opacity: page === pages ? .4 : 1 }}><Icon name="chevron" size={14} /></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CIRCLE ───
function CircleBody({ d, onNavigate, pushToast, queue }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="cc-card-grid-2">
        <div className="cc-card">
          <OCardHead t="Recurring" right={<span className="cc-pill sm" style={{ background: "var(--cc-circle-soft)", color: "var(--cc-circle)" }}>Application-gated</span>} />
          <OKV k="Rhythm" v={d.rhythm} />
          <OKV k="Price" v={d.price} />
          <OKV k="Started" v={d.started + " · ongoing"} />
          <OKV k="Async space" v="On · weekly seeded prompt" />
        </div>
        <div className="cc-card">
          <OCardHead t="Recurring revenue" right={<button className="cc-reflink" onClick={() => onNavigate("financial/revenue")}>View in Financial <Icon name="arrowRight" size={12} /></button>} />
          <div style={{ fontSize: 19, fontWeight: 700, color: "var(--cc-text)", fontVariantNumeric: "tabular-nums" }}>{d.revenue}</div>
          <div className="cc-listrow-s" style={{ marginTop: 5 }}>renews monthly</div>
        </div>
      </div>
      {queue}
      <div className="cc-card" style={{ padding: 0 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="groups" size={16} color="var(--cc-circle)" /><span className="cc-rsection-title">Members</span><span className="cc-rsection-count">{d.members.length} members · {d.members.filter((m) => m.paused).length} paused</span></div>
        {d.members.map((m) => (
          <div key={m.name} className="cc-listrow" style={{ padding: "10px 16px", opacity: m.paused ? .7 : 1 }}>
            <Avatar name={m.name} colour={m.col} size={26} />
            <button className="cc-reflink" style={{ fontSize: 12.5, fontWeight: 600, color: "var(--cc-text)" }} onClick={() => onNavigate("client/" + (m.cid || "c-01"))}>{m.name}</button>
            {m.paused ? <span className="cc-pill sm" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>Paused</span> : <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>Active</span>}
            <span className="cc-listrow-s" style={{ width: 90 }}>joined {m.joined}</span>
            <span className="cc-listrow-s" style={{ width: 100 }}>{m.lastAtt}</span>
            <span style={{ display: "inline-flex", gap: 2, marginLeft: "auto" }} title={`Attendance pattern · last ${m.pattern.length} gatherings`}>
              {m.pattern.map((p, i) => <span key={i} style={{ width: 7, height: 14, borderRadius: 2, background: p ? "var(--cc-circle)" : "var(--cc-surface-3)" }} />)}
            </span>
          </div>
        ))}
      </div>
      <div className="cc-card" style={{ padding: 0 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="sessions" size={16} color="var(--cc-circle)" /><span className="cc-rsection-title">Gatherings</span></div>
        {d.gatherings.map((g) => (
          <button key={g[0]} className="cc-listrow" style={{ width: "100%", border: "none", background: "none", padding: "10px 16px", cursor: "pointer", textAlign: "left" }} onClick={() => onNavigate("sess/c-risk")}>
            <div className="cc-listrow-main"><span className="cc-listrow-t" style={{ fontWeight: 500 }}>{g[0]}</span><span className="cc-listrow-s">{g[1]}</span></div>
            <Icon name="arrowRight" size={14} color="var(--cc-text-4)" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── JOURNEY ───
function JourneyBody({ d, onNavigate, pushToast, draft }) {
  const [week, setWeek] = useState(d.currentWeek);
  const phaseOf = (w) => d.phases.find((p) => w >= p[1] && w <= p[2]);
  const els = d.weeks[week] || d.weeks[d.currentWeek];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="cc-card">
        <OCardHead t={`The arc · ${d.totalWeeks} weeks`} right={<span className="cc-listrow-s">{draft ? "not started" : `cohort in week ${d.currentWeek} · ${phaseOf(d.currentWeek)[0]}`}</span>} />
        <div style={{ display: "flex", gap: 4, alignItems: "flex-end" }}>
          {Array.from({ length: d.totalWeeks }).map((_, i) => {
            const w = i + 1; const cur = !draft && w === d.currentWeek; const past = !draft && w < d.currentWeek;
            const ph = phaseOf(w); const edge = d.phases.some((p) => p[1] === w && w > 1);
            return (
              <button key={i} title={`Week ${w} · ${ph[0]} · ${(d.weeks[w] || []).length || 4} elements`}
                onClick={() => setWeek(w)}
                style={{ flex: 1, height: w === week ? 24 : 15, borderRadius: 4, border: "none", cursor: "pointer", padding: 0,
                  background: cur ? "var(--cc-journey)" : past ? "var(--cc-journey-soft)" : "var(--cc-surface-3)",
                  boxShadow: w === week ? "0 0 0 2px var(--cc-surface), 0 0 0 4px var(--cc-accent)" : "none",
                  marginLeft: edge ? 7 : 0 }} />
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          {d.phases.map(([n, a, b]) => <span key={n} style={{ fontSize: 10.5, color: "var(--cc-text-4)", fontStyle: "italic" }}>{n} · wks {a}–{b}</span>)}
        </div>
      </div>
      <div className="cc-card" style={{ padding: 0 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="content" size={16} color="var(--cc-journey)" /><span className="cc-rsection-title">Week {week} elements</span><span className="cc-rsection-count">{els.length}</span><span className="cc-listrow-s" style={{ marginLeft: "auto" }}>{phaseOf(week)[0]}</span></div>
        {els.map(([kind, title, sub, src]) => (
          <div key={title} className="cc-listrow" style={{ padding: "10px 16px" }}>
            <span className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)", width: 76, justifyContent: "center" }}>{kind}</span>
            <div className="cc-listrow-main">
              {src ? <button className="cc-reflink" style={{ fontSize: 12.5, fontWeight: 600, color: "var(--cc-text)" }} onClick={() => onNavigate(src)}>{title} <Icon name="arrowRight" size={11} /></button> : <span className="cc-listrow-t" style={{ fontWeight: 500 }}>{title}</span>}
              <span className="cc-listrow-s">{draft ? "—" : sub}</span>
            </div>
          </div>
        ))}
        <p className="cc-privacy-note" style={{ padding: "10px 16px", margin: 0 }}>Responses are private to each participant.</p>
      </div>
      <div className="cc-card-grid-2">
        <div className="cc-card">
          <OCardHead t="Cohort" right={<span className="cc-pill sm" style={{ background: "var(--cc-journey-soft)", color: "var(--cc-journey)" }}>Application-gated</span>} />
          <OKV k="Shape" v="Cohort · everyone moves together" />
          <OKV k="Cadence" v="Weekly" />
          <OKV k="Began" v={draft ? "Opens when published" : d.began} />
          <OKV k="Size" v={draft ? "—" : `${d.participants.length} participants`} />
        </div>
        <div className="cc-card">
          <OCardHead t="Price" />
          <div style={{ fontSize: 17, fontWeight: 700, color: "var(--cc-text)", fontVariantNumeric: "tabular-nums" }}>{d.price}</div>
          <div className="cc-listrow-s" style={{ marginTop: 5 }}>{d.refund}</div>
        </div>
      </div>
      <div className="cc-card" style={{ padding: 0 }}>
        <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="clients" size={16} color="var(--cc-journey)" /><span className="cc-rsection-title">Participants</span>{!draft && <span className="cc-rsection-count">{d.participants.length} · {d.participants.filter((p) => p.behind).length} catching up</span>}</div>
        {draft ? <div className="cc-dt-empty">Enrollment opens when published.</div> : d.participants.map((p) => (
          <div key={p.name} className="cc-listrow" style={{ padding: "10px 16px" }}>
            <Avatar name={p.name} colour={p.col} size={26} />
            <button className="cc-reflink" style={{ fontSize: 12.5, fontWeight: 600, color: "var(--cc-text)" }} onClick={() => onNavigate("client/" + (p.cid || "c-01"))}>{p.name}</button>
            <span style={{ fontSize: 12, fontWeight: 600, color: p.behind ? "var(--cc-amber)" : "var(--cc-text-2)", width: 120 }}>{p.behind ? `wk ${p.week} · catching up` : `wk ${p.week}`}</span>
            <div className="cc-segment-bar" style={{ flex: 1, maxWidth: 110, marginBottom: 0 }} title={`${p.done} of ${p.of} elements this week`}><span style={{ width: `${(p.done / p.of) * 100}%`, background: p.behind ? "var(--cc-warn)" : "var(--cc-journey)" }} /></div>
            <span style={{ fontSize: 11.5, color: "var(--cc-text-3)", width: 50, fontVariantNumeric: "tabular-nums" }}>{p.done} of {p.of}</span>
            <span className="cc-listrow-s" style={{ width: 70, textAlign: "right" }}>{p.last}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

window.CCOffering2 = { CourseBody, CircleBody, JourneyBody };
