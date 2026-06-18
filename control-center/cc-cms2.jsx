/* global React, Icon, CCPracUI, CCCms */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — C4 · CMS composers + the two editors
// Today (deep exemplar) · Find (the model generalizes). Composers
// slide over the stack; the preview stays. Rails: required alt,
// contrast guard, no urgency fields, chip-emptiness blocks save.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo, useEffect } = React;
const { PageHead } = CCPracUI;
const { Preview, HistoryPanel, SchedulePanel, ReviewPanel, TODAY_CFG, FIND_CFG } = CCCms;

const CmsField = ({ l, hint, children }) => <label className="cc-field"><span className="cc-field-label">{l}{hint && <span className="cc-field-hint">{hint}</span>}</span>{children}</label>;
const CMS_IMAGERY = [["Forest light", "#2f5d3a"], ["Morning sand", "#cdb89a"], ["Pale dunes", "#e8e0d0"], ["Deep water", "#1f4e5f"]];

// ─── HERO COMPOSER ───
function HeroComposer({ onBack, addDraft, pushToast }) {
  const [tab, setTab] = useState(0);
  const [img, setImg] = useState("Forest light");
  const [focal, setFocal] = useState({ x: 50, y: 40 });
  const [alt, setAlt] = useState("Dappled forest light through a slow morning mist");
  const [title, setTitle] = useState("Grief, Gently");
  const [sub, setSub] = useState("A 12-week journey with Leila H. — held weekly, gently.");
  const lowContrast = img === "Pale dunes";
  const ok = alt.trim().length > 0;
  const drag = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setFocal({ x: Math.round(((e.clientX - r.left) / r.width) * 100), y: Math.round(((e.clientY - r.top) / r.height) * 100) });
  };
  const col = (CMS_IMAGERY.find((i) => i[0] === img) || CMS_IMAGERY[0])[1];
  return (
    <div className="cc-card cms-composer">
      <div className="cc-card-head"><button className="cc-reflink" onClick={onBack}><Icon name="chevron" size={13} style={{ transform: "rotate(180deg)" }} /> Back to stack</button><span className="cc-card-title">Hero</span></div>
      <div className="cc-seg2" style={{ marginBottom: 12 }}>{["Everyone", "New", "Heelar+"].map((v, i) => <button key={v} type="button" className={tab === i ? "on" : ""} onClick={() => setTab(i)}>{v}{i < 2 ? ` · p${i + 1}` : ""}</button>)}</div>
      <CmsField l="Image · from the Imagery pool">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{CMS_IMAGERY.map(([n, c]) => <button key={n} type="button" className={"cc-togchip" + (img === n ? " on" : "")} onClick={() => setImg(n)}><span className="cc-roster-dot" style={{ background: c }} /> {n}</button>)}</div>
      </CmsField>
      <CmsField l="Focal point" hint="drag — one image, both crops">
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <div className="cms-focal" style={{ background: col }} onClick={drag}>
            <span className="cms-focal-dot" style={{ left: focal.x + "%", top: focal.y + "%" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div className="cms-crop tall" style={{ background: col, backgroundPosition: `${focal.x}% ${focal.y}%` }}><span>app</span></div>
            <div className="cms-crop wide" style={{ background: col, backgroundPosition: `${focal.x}% ${focal.y}%` }}><span>web</span></div>
          </div>
        </div>
      </CmsField>
      <CmsField l="Alt text · required"><input className="cc-input" value={alt} onChange={(e) => setAlt(e.target.value)} />{!ok && <span className="cc-char" style={{ color: "var(--cc-amber)", textAlign: "left" }}>Required — accessibility is not optional.</span>}</CmsField>
      <CmsField l={`Title · ${title.length}/48`}>
        <input className="cc-input" maxLength={48} value={title} onChange={(e) => setTitle(e.target.value)} />
        {lowContrast && <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)", marginTop: 6, alignSelf: "flex-start" }}>Low contrast — consider the scrim or another focal area</span>}
      </CmsField>
      <CmsField l={`Sub · ${sub.length}/90`}><input className="cc-input" maxLength={90} value={sub} onChange={(e) => setSub(e.target.value)} /></CmsField>
      <CmsField l="Destination"><select className="cc-input"><option>Journey · Grief, Gently</option><option>Audio · Morning grounding</option><option>Practitioner · Leila H.</option><option>Shelf · Beginning with breath</option></select></CmsField>
      <CmsField l="Schedule"><select className="cc-input"><option>Until 21 Jun</option><option>Always</option><option>Custom…</option></select></CmsField>
      <p className="cc-privacy-note" style={{ margin: "4px 0 12px" }}>Heroes never carry countdowns or scarcity — by design.</p>
      <button className="cc-btn primary sm" disabled={!ok} style={{ opacity: ok ? 1 : .5 }} onClick={() => { addDraft(`Hero: ${["Everyone", "New", "Heelar+"][tab]} variant — "${title}"`); onBack(); }}>Save to draft</button>
    </div>
  );
}

// ─── SHELF COMPOSER ───
function ShelfComposer({ shelf, onBack, addDraft }) {
  const [mode, setMode] = useState(shelf ? shelf.mode : "Rule");
  const [name, setName] = useState(shelf ? shelf.name : "New shelf");
  const [picked, setPicked] = useState(shelf ? shelf.items.slice(0, 4) : []);
  const [q, setQ] = useState("");
  const [types, setTypes] = useState(["Audio", "Course"]);
  const [pillars, setPillars] = useState(["Heart"]);
  const [moods, setMoods] = useState([]);
  const [intentions, setIntentions] = useState(["Settle"]);
  const [recency, setRecency] = useState(60);
  const [aud, setAud] = useState("Everyone");
  const narrow = pillars.length + moods.length + intentions.length;
  const count = Math.max(0, types.length * 6 + Math.round(recency / 30) - 2 - moods.length * 2 - Math.max(0, narrow - 2));
  const RULE_MOODS = ["Anxious", "Heavy", "Restless", "Tender", "Foggy", "Depleted"];
  const RULE_INTENTS = ["Settle", "Release", "Understand", "Rest"];
  const POOL = ["Yoga nidra — deep rest", "Ocean breath", "The Listening Body", "On grief", "Walking meditation", "Sleep, Restored"];
  return (
    <div className="cc-card cms-composer">
      <div className="cc-card-head"><button className="cc-reflink" onClick={onBack}><Icon name="chevron" size={13} style={{ transform: "rotate(180deg)" }} /> Back to stack</button><span className="cc-card-title">Shelf</span></div>
      <CmsField l="Name"><input className="cc-input" value={name} onChange={(e) => setName(e.target.value)} /></CmsField>
      <CmsField l="Mode"><div className="cc-seg2">{["Hand-picked", "Rule"].map((m) => <button key={m} type="button" className={mode === m ? "on" : ""} onClick={() => setMode(m)}>{m}</button>)}</div></CmsField>
      {mode === "Hand-picked" ? (<>
        <CmsField l="Items" hint="from the Library">
          <div className="cc-fsearch" style={{ minWidth: 0, marginBottom: 8 }}><Icon name="search" size={14} color="var(--cc-text-3)" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the Library…" /></div>
          {q && POOL.filter((p) => p.toLowerCase().includes(q.toLowerCase()) && !picked.includes(p)).slice(0, 3).map((p) => <button key={p} className="cc-rowmenu-item" onClick={() => { setPicked((x) => [...x, p]); setQ(""); }}><Icon name="check" size={13} />{p}</button>)}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{picked.map((p) => <span key={p} className="cc-togchip on">{p} <button style={{ border: 0, background: 0, color: "inherit", cursor: "pointer", padding: 0 }} onClick={() => setPicked((x) => x.filter((y) => y !== p))}><Icon name="close" size={11} /></button></span>)}</div>
        </CmsField>
      </>) : (<>
        <p className="cc-rule-grammar-l">The full rule grammar — a shelf is whatever these chips describe. Leave a row empty to mean “any”.</p>
        <CmsField l="Type"><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{["Audio", "Video", "Course", "Blog", "Session", "Workshop", "Circle", "Journey"].map((t) => <button key={t} type="button" className={"cc-togchip" + (types.includes(t) ? " on" : "")} onClick={() => setTypes((x) => x.includes(t) ? x.filter((y) => y !== t) : [...x, t])}>{t}</button>)}</div></CmsField>
        <CmsField l="Pillar"><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{["Heart", "Body", "Mind", "Soul"].map((t) => <button key={t} type="button" className={"cc-togchip" + (pillars.includes(t) ? " on" : "")} onClick={() => setPillars((x) => x.includes(t) ? x.filter((y) => y !== t) : [...x, t])}>{t}</button>)}</div></CmsField>
        <CmsField l="Mood" hint="how someone feels coming in"><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{RULE_MOODS.map((t) => <button key={t} type="button" className={"cc-togchip" + (moods.includes(t) ? " on" : "")} onClick={() => setMoods((x) => x.includes(t) ? x.filter((y) => y !== t) : [...x, t])}>{t}</button>)}</div></CmsField>
        <CmsField l="Intention" hint="what they're reaching for"><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{RULE_INTENTS.map((t) => <button key={t} type="button" className={"cc-togchip" + (intentions.includes(t) ? " on" : "")} onClick={() => setIntentions((x) => x.includes(t) ? x.filter((y) => y !== t) : [...x, t])}>{t}</button>)}</div></CmsField>
        <CmsField l="Freshness window"><div className="cc-seg2">{[[30, "30d"], [60, "60d"], [90, "90d"], [0, "Any"]].map(([r, l]) => <button key={l} type="button" className={recency === r ? "on" : ""} onClick={() => setRecency(r)}>{l}</button>)}</div></CmsField>
        <CmsField l="Sort"><select className="cc-input"><option>Genuine engagement</option><option>Newest</option><option>Completion</option></select></CmsField>
        <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)", marginBottom: 10 }}><Icon name="check" size={14} />Matches {count} items right now</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>{POOL.slice(0, 5).map((p) => <span key={p} className="cc-togchip">{p}</span>)}</div>
        {count < 5 && <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)", marginBottom: 10 }}><Icon name="alert" size={14} />Under 5 matches — this shelf will rest if it drops below 3.</div>}
      </>)}
      <CmsField l="Placement"><select className="cc-input"><option>Today</option><option>Heart</option><option>Body</option><option>Mind</option><option>Soul</option></select></CmsField>
      <CmsField l="Audience"><div className="cc-seg2">{["Everyone", "New", "Heelar+"].map((a) => <button key={a} type="button" className={aud === a ? "on" : ""} onClick={() => setAud(a)}>{a}</button>)}</div></CmsField>
      <button className="cc-btn primary sm" onClick={() => { addDraft(`Shelf "${name}" — ${mode === "Rule" ? `rule · ${count} matches` : `${picked.length} hand-picked`}`); onBack(); }}>Save to draft</button>
    </div>
  );
}

// ─── CHECK-IN OPTIONS · per-locale vocabulary (CD-26 item 2) ───
function CheckinComposer({ onBack, addDraft }) {
  const EN = TODAY_CFG.checkin;
  // each locale's option set is authored independently — not translated.
  const [byLoc, setByLoc] = useState({
    en: EN,
    ar: { moods: ["مرهَق", "هادئ"], bodies: ["الكتفان"], intents: [] },
  });
  const [locale, setLocale] = useState("en");
  const [draft, setDraft] = useState("");
  const [target, setTarget] = useState("moods");
  const L = { moods: "Moods", bodies: "Body areas", intents: "Intentions" };
  const LOCALES = [{ id: "en", label: "English", tag: "reference" }, { id: "ar", label: "العربية", rtl: true }];
  const lc = LOCALES.find((x) => x.id === locale);
  const isRef = locale === "en";
  const lists = byLoc[locale] || { moods: [], bodies: [], intents: [] };
  const setLists = (fn) => setByLoc((p) => ({ ...p, [locale]: fn(p[locale]) }));
  const missingCount = ["moods", "bodies", "intents"].filter((k) => !(byLoc.ar[k] || []).length).length;
  return (
    <div className="cc-card cms-composer">
      <div className="cc-card-head"><button className="cc-reflink" onClick={onBack}><Icon name="chevron" size={13} style={{ transform: "rotate(180deg)" }} /> Back to stack</button><span className="cc-card-title">Check-in options</span></div>

      {/* locale tab row — each set edited independently, never auto-translated */}
      <div style={{ display: "flex", gap: 6, alignItems: "center", marginBlockEnd: 12, flexWrap: "wrap" }}>
        {LOCALES.map((x) => {
          const incomplete = x.id === "ar" && missingCount > 0;
          return (
            <button key={x.id} type="button" className={"cc-togchip" + (locale === x.id ? " on" : "")} onClick={() => setLocale(x.id)} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span dir={x.rtl ? "rtl" : "ltr"}>{x.label}</span>
              {x.tag && <span style={{ fontSize: 10, opacity: .6 }}>· {x.tag}</span>}
              {incomplete && <span title="some sets fall back to English" style={{ inlineSize: 6, blockSize: 6, borderRadius: "50%", background: "var(--cc-amber)" }} />}
            </button>
          );
        })}
        <button type="button" className="cc-togchip" style={{ opacity: .7 }} onClick={() => addDraft("Locale requested for check-in vocabulary")}>+ locale</button>
      </div>
      {!isRef && <p className="cc-privacy-note" style={{ marginBlockStart: 0, marginBlockEnd: 12 }}>Write each option in the Arabic register — don’t translate the English. “Frayed” has no literal Arabic; reach for the feeling, not the word. The English set shows beside each row as a reference.</p>}

      {Object.entries(L).map(([k, label]) => {
        const opts = lists[k] || [];
        const fallback = !isRef && opts.length === 0;
        return (
          <CmsField key={k} l={label}>
            <div dir={lc.rtl ? "rtl" : "ltr"} style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {opts.map((m) => <span key={m} className="cc-togchip on">{m} <button style={{ border: 0, background: 0, color: "inherit", cursor: "pointer", padding: 0 }} onClick={() => setLists((s) => ({ ...s, [k]: s[k].filter((x) => x !== m) }))}><Icon name="close" size={11} /></button></span>)}
              {fallback && <span className="cc-togchip" style={{ borderStyle: "dashed", color: "var(--cc-amber)", borderColor: "var(--cc-amber-line)" }}>— falls back to English</span>}
            </div>
            {!isRef && <div className="cc-locref" style={{ fontSize: 11, color: "var(--cc-text-4)", marginBlockStart: 6, textAlign: "start" }}>en · {(EN[k] || []).join(" · ")}</div>}
          </CmsField>
        );
      })}

      <div style={{ display: "flex", gap: 6 }}>
        <select className="cc-input" style={{ inlineSize: 120 }} value={target} onChange={(e) => setTarget(e.target.value)}>{Object.entries(L).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        <input className="cc-input" dir={lc.rtl ? "rtl" : "ltr"} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={isRef ? "Add an option…" : "أضِف خيارًا…"} />
        <button className="cc-btn sm primary" disabled={!draft.trim()} style={{ opacity: draft.trim() ? 1 : .5 }} onClick={() => { setLists((s) => ({ ...s, [target]: [...(s[target] || []), draft.trim()] })); setDraft(""); }}>Add</button>
      </div>
      <p className="cc-privacy-note" style={{ marginBlock: "12px 0" }}>This edits the options clients choose from, per language. What anyone selects is private to them — always.</p>
      <button className="cc-btn primary sm" style={{ marginBlockStart: 12 }} onClick={() => { addDraft(`Check-in: ${lc.label} options updated`); onBack(); }}>Save {isRef ? "" : lc.label + " "}to draft</button>
    </div>
  );
}

// ─── FIND · NEED-CHIP COMPOSER ───
function ChipsComposer({ onBack, addDraft }) {
  const [chips, setChips] = useState(FIND_CFG.chips);
  const [sel, setSel] = useState("anx");
  const [drag, setDrag] = useState(null);
  const c = chips.find((x) => x.id === sel);
  const empty = !c.maps.mods.length && !c.maps.tags.length;
  const zero = c.pracs === 0;
  const blocked = empty || zero;
  const toggle = (k, v) => setChips((p) => p.map((x) => x.id === sel ? { ...x, maps: { ...x.maps, [k]: x.maps[k].includes(v) ? x.maps[k].filter((y) => y !== v) : [...x.maps[k], v] }, pracs: x.pracs || 6, items: x.items || 11, failing: false } : x));
  return (
    <div className="cc-card cms-composer">
      <div className="cc-card-head"><button className="cc-reflink" onClick={onBack}><Icon name="chevron" size={13} style={{ transform: "rotate(180deg)" }} /> Back to stack</button><span className="cc-card-title">Need chips</span></div>
      <CmsField l="Chips" hint="drag to order · click to edit">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {chips.map((ch) => (
            <button key={ch.id} draggable className={"cc-togchip" + (sel === ch.id ? " on" : "")}
              style={ch.failing ? { borderColor: "var(--cc-amber)", color: "var(--cc-amber)" } : null}
              onDragStart={() => setDrag(ch.id)} onDragOver={(e) => e.preventDefault()}
              onDrop={() => { setChips((p) => { const a = [...p]; const f = a.findIndex((x) => x.id === drag), t = a.findIndex((x) => x.id === ch.id); a.splice(t, 0, a.splice(f, 1)[0]); return a; }); }}
              onClick={() => setSel(ch.id)}>{ch.label}</button>
          ))}
          <button className="cc-togchip" onClick={() => { const l = prompt ? "New need" : "New need"; setChips((p) => [...p, { id: "n" + p.length, label: l, maps: { mods: [], tags: [], pillars: [] }, pracs: 0, items: 0, failing: true }]); }}>+ Add</button>
        </div>
      </CmsField>
      <CmsField l={`Mapping — “${c.label}”`} hint="modalities · tags · pillars">
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>{["Breathwork", "Somatic therapy", "Meditation", "Sound healing", "Yoga therapy", "Hypnotherapy"].map((m) => <button key={m} type="button" className={"cc-togchip" + (c.maps.mods.includes(m) ? " on" : "")} onClick={() => toggle("mods", m)}>{m}</button>)}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{["Heart", "Body", "Mind", "Soul"].map((m) => <button key={m} type="button" className={"cc-togchip" + (c.maps.pillars.includes(m) ? " on" : "")} onClick={() => toggle("pillars", m)}>{m}</button>)}</div>
      </CmsField>
      <div className="cc-care" style={blocked ? { borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)" } : { background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}>
        <Icon name={blocked ? "alert" : "check"} size={14} />Currently surfaces {c.pracs} practitioners · {c.items} items
      </div>
      {blocked && <p className="cc-privacy-note" style={{ margin: "8px 0" }}>A chip can never point at emptiness — someone in pain is on the other side of it.</p>}
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button className="cc-btn primary sm" disabled={blocked} style={{ opacity: blocked ? .45 : 1, cursor: blocked ? "not-allowed" : "pointer" }} onClick={() => { addDraft(`Need chips: "${c.label}" mapping updated`); onBack(); }}>Save to draft</button>
        <button className="cc-btn ghost sm" onClick={() => { setChips((p) => p.filter((x) => x.id !== sel)); setSel("anx"); }}>Retire chip</button>
      </div>
    </div>
  );
}
function SuggestedComposer({ onBack, addDraft }) {
  const [mode, setMode] = useState("Rule");
  return (
    <div className="cc-card cms-composer">
      <div className="cc-card-head"><button className="cc-reflink" onClick={onBack}><Icon name="chevron" size={13} style={{ transform: "rotate(180deg)" }} /> Back to stack</button><span className="cc-card-title">Practitioners you might sit with</span></div>
      <CmsField l="Mode"><div className="cc-seg2">{["Rule", "Curated"].map((m) => <button key={m} type="button" className={mode === m ? "on" : ""} onClick={() => setMode(m)}>{m}</button>)}</div></CmsField>
      {mode === "Rule" ? (
        <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}><Icon name="check" size={14} />vetted + active + responsive · 12 practitioners qualify right now</div>
      ) : (
        <CmsField l="Picked"><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{["Maya R.", "Leila H.", "Aria Thompson"].map((p) => <span key={p} className="cc-togchip on">{p}</span>)}</div></CmsField>
      )}
      <button className="cc-btn primary sm" style={{ marginTop: 10 }} onClick={() => { addDraft("Suggested practitioners — " + mode.toLowerCase() + " mode"); onBack(); }}>Save to draft</button>
    </div>
  );
}

// ─── the slot stack + editor frame ───
function CmsSlotCard({ icon, title, sub, badges, locked, edited, onOpen, draggable, dragProps, caret }) {
  return (
    <div className={"cc-card cms-slot" + (locked ? " locked" : "")} {...(dragProps || {})} onClick={!locked || caret ? onOpen : undefined} style={{ cursor: (!locked || caret) ? "pointer" : "default" }}>
      {draggable && <Icon name="grip" size={14} color="var(--cc-text-4)" />}
      {locked && <Icon name="lock" size={13} color="var(--cc-text-4)" />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="cc-listrow-t" style={{ fontSize: 12.5 }}>{title}{edited && <span className="cc-roster-dot" style={{ background: "var(--cc-warn)", marginLeft: 7 }} title="Draft changes" />}</div>
        <div className="cc-listrow-s">{sub}</div>
      </div>
      {(badges || []).map((b) => <span key={b} className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{b}</span>)}
      {(!locked || caret) && <Icon name="chevron" size={14} color="var(--cc-text-4)" />}
    </div>
  );
}

function SurfaceEditor({ surface, onNavigate, pushToast }) {
  const isToday = surface === "today";
  const [persona, setPersona] = useState("Returning-Body");
  const [device, setDevice] = useState("App");
  const [changes, setChanges] = useState([]);
  const [composer, setComposer] = useState(null);
  const [panel, setPanel] = useState(null); // history | schedule | review
  const [scheduled, setScheduled] = useState(null);
  const [published, setPublished] = useState(null);
  const [shelves, setShelves] = useState(TODAY_CFG.shelves);
  const [drag, setDrag] = useState(null);
  const [state, setState] = useState(isToday ? "fallback" : "clean"); // clean | fallback | presence
  const [pillOpen, setPillOpen] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const addDraft = (c) => setChanges((p) => [...p, c]);
  const fallback = isToday && state === "fallback";
  const presence = state === "presence" && !readonly;

  const reorder = (fromId, toId) => {
    setShelves((p) => { const a = [...p]; const f = a.findIndex((x) => x.id === fromId), t = a.findIndex((x) => x.id === toId); a.splice(t, 0, a.splice(f, 1)[0]); return a; });
    addDraft("Reordered shelves — '" + shelves.find((s) => s.id === fromId).name + "' moved");
  };

  return (
    <div>
      {/* top bar */}
      <div className="cc-card" style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 14, padding: "11px 16px" }}>
        <b style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "var(--cc-text)" }}>{isToday ? "Today" : "Find"}</b>
        <div className="cc-seg2">{["New", "Returning-Body", "Heelar+"].map((p) => <button key={p} type="button" className={persona === p ? "on" : ""} onClick={() => setPersona(p)}>{p}</button>)}</div>
        <div className="cc-seg2">{["App", "Desktop"].map((d) => <button key={d} type="button" className={device === d ? "on" : ""} onClick={() => setDevice(d)}>{d}</button>)}</div>
        <button className="cc-btn ghost sm" onClick={() => setPanel("history")}><Icon name="clock" size={13} /> History</button>
        <span style={{ marginLeft: "auto" }}>
          {changes.length === 0
            ? (scheduled ? <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-warn)" }}>Goes live {scheduled} 06:00 · <button style={{ border: 0, background: 0, color: "inherit", cursor: "pointer", fontWeight: 700 }} onClick={() => setPanel("schedule")}>Edit</button> · <button style={{ border: 0, background: 0, color: "inherit", cursor: "pointer", fontWeight: 700 }} onClick={() => { setScheduled(null); pushToast("Scheduled publish cancelled"); }}>Cancel</button></span>
              : <span style={{ fontSize: 11.5, color: "var(--cc-text-3)" }}>{published || "Live · published 2d ago by Rajiv"}</span>)
            : <span style={{ display: "inline-flex", gap: 6, alignItems: "center", background: "var(--cc-amber-soft)", borderRadius: 100, padding: "5px 6px 5px 12px" }}>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: "var(--cc-warn)" }}>{changes.length} unpublished change{changes.length > 1 ? "s" : ""}</span>
              <button className="cc-btn sm primary" onClick={() => setPanel("review")}>Review & publish</button>
              <button className="cc-btn sm" onClick={() => setPanel("schedule")}>Schedule…</button>
              <button className="cc-btn ghost sm" onClick={() => { setChanges([]); pushToast("Draft discarded"); }}>Discard</button>
            </span>}
        </span>
      </div>

      {presence && (
        <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>
          <Icon name="user" size={15} /><span style={{ flex: 1 }}><b>Rajiv is editing</b> — opened 4m ago.</span>
          <button className="cc-btn sm" onClick={() => setReadonly(true)}>View read-only</button>
          <button className="cc-btn sm" onClick={() => { setState("clean"); pushToast("Draft handed across — Rajiv was told, nothing silently overwritten"); }}>Take over</button>
        </div>
      )}
      {fallback && (
        <div className="cc-care" style={{ borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>
          <Icon name="alert" size={15} /><span style={{ flex: 1 }}><b>Fallback active — showing the previous hero.</b> The set hero's destination ({TODAY_CFG.hero.fallbackFrom}) became unavailable. The app never broke.</span>
          <button className="cc-btn sm" onClick={() => setComposer("hero")}>Review fallback</button>
        </div>
      )}

      <div className="cms-editor">
        {/* stack / composer */}
        <div style={{ pointerEvents: presence && !readonly ? "none" : "auto", opacity: presence && !readonly ? .55 : 1 }}>
          {composer === "hero" && <HeroComposer onBack={() => setComposer(null)} addDraft={addDraft} pushToast={pushToast} />}
          {composer && composer.startsWith("shelf") && <ShelfComposer shelf={shelves.find((s) => s.id === composer.slice(6)) || null} onBack={() => setComposer(null)} addDraft={addDraft} />}
          {composer === "checkin" && <CheckinComposer onBack={() => setComposer(null)} addDraft={addDraft} />}
          {composer === "chips" && <ChipsComposer onBack={() => setComposer(null)} addDraft={addDraft} />}
          {composer === "sugg" && <SuggestedComposer onBack={() => setComposer(null)} addDraft={addDraft} />}
          {!composer && (isToday ? (<>
            <CmsSlotCard title={fallback ? "Hero — fallback active" : `Hero — “Grief, Gently” · until 21 Jun`} sub={fallback ? "showing the previous hero" : "2 variants · Everyone + New"} badges={["Everyone", "New"]} edited={changes.some((c) => c.startsWith("Hero"))} onOpen={() => setComposer("hero")} />
            <CmsSlotCard title="Gateways" sub="4 pillar doors — fixed module" badges={["product"]} locked />
            <CmsSlotCard title="Check-in — product · options" sub="what clients choose from" locked caret onOpen={() => setComposer("checkin")} />
            {shelves.map((sh) => (
              <CmsSlotCard key={sh.id} draggable title={`${sh.name}`} sub={`${sh.mode} · ${sh.n} items · ${sh.sched} · ${sh.aud}`} badges={[sh.status]} edited={changes.some((c) => c.includes(sh.name))}
                dragProps={{ draggable: true, onDragStart: () => setDrag(sh.id), onDragOver: (e) => e.preventDefault(), onDrop: () => drag && drag !== sh.id && reorder(drag, sh.id) }}
                onOpen={() => setComposer("shelf-" + sh.id)} />
            ))}
            <button className="cc-btn sm" style={{ width: "100%", justifyContent: "center" }} onClick={() => setComposer("shelf-new")}>+ Add shelf</button>
            <CmsSlotCard title="Feed — engine" sub="tuned in Rhythm →" locked caret onOpen={() => onNavigate("content/rhythm")} />
          </>) : (<>
            <CmsSlotCard title="Need chips" sub={`${FIND_CFG.chips.length} chips · “After the Noise” failing the safeguard`} edited={changes.some((c) => c.startsWith("Need"))} onOpen={() => setComposer("chips")} />
            <CmsSlotCard title="Practitioners you might sit with" sub="Rule · vetted + active + responsive · 12" onOpen={() => setComposer("sugg")} />
            <CmsSlotCard title="No-results fallback" sub="Suggested practitioners + 'Beginning with breath'" onOpen={() => setComposer("sugg")} />
            <CmsSlotCard title="Search — product" sub="not configurable" locked />
            <CmsSlotCard title="Saved & recents — product" sub="not configurable" locked />
          </>))}
        </div>
        <Preview surface={surface} persona={persona} device={device} drafted={changes.length > 0} fallback={fallback} sel={composer === "hero" ? "hero" : composer === "checkin" ? "checkin" : composer === "chips" ? "chips" : composer === "sugg" ? "sugg" : composer && composer.startsWith("shelf-") ? composer.slice(6) : null} shelves={shelves} />
      </div>

      {panel === "history" && <HistoryPanel onClose={() => setPanel(null)} onRestore={(t) => { setPanel(null); pushToast("Restored as a new publish — nothing is overwritten"); }} />}
      {panel === "schedule" && <SchedulePanel onClose={() => setPanel(null)} onDone={(d) => { setScheduled(d); setChanges([]); setPanel(null); pushToast(`Scheduled — goes live ${d} 06:00 GST`); }} />}
      {panel === "review" && <ReviewPanel changes={changes} onDiscardOne={(c) => setChanges((p) => p.filter((x) => x !== c))} onClose={() => setPanel(null)} onPublish={() => { setChanges([]); setPanel(null); setPublished("Live · published by Aryan · just now"); pushToast(`Live on ${isToday ? "Today" : "Find"}`); }} />}

      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && [["clean", "Clean"], ...(isToday ? [["fallback", "Fallback active"]] : []), ["presence", "Rajiv editing"]].map(([k, l]) => <button key={k} className={state === k ? "on" : ""} onClick={() => { setState(k); setReadonly(false); setPillOpen(false); }}>{l}</button>)}
      </div>
    </div>
  );
}

window.CCCms2 = { SurfaceEditor };
