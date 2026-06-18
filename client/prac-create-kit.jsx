/* eslint-disable */
// ════════════════════════════════════════════════════════════════
// HEELAR — Creator · shared field kit + chrome (mobile authoring)
// Controlled primitives used by every type spec, plus the shared
// flow chrome (top bar · progress rail · footer · review · publish).
// Exported to window for the spec + engine scripts.
// ════════════════════════════════════════════════════════════════
const { useState: useCC } = React;

const CCI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  fwd:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18l6-6-6-6"/></svg>,
  close:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  arrow:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  grip:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></svg>,
  upload:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>,
  image:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>,
  mic:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0014 0M12 19v3"/></svg>,
  film:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="13" height="14" rx="2"/><path d="M22 8l-6 4 6 4z"/></svg>,
  clock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  user:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>,
  users:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c0-3.4 2.9-5 6.5-5s6.5 1.6 6.5 5"/><path d="M17 5.2a3.3 3.3 0 010 6M19 20c0-2.6-.8-4.2-2.4-5"/></svg>,
  globe:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>,
  pin:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  bell:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>,
  shield:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6z"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 000-7.8z"/></svg>,
  doc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h4"/></svg>,
  layers:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 17l9 5 9-5"/></svg>,
  spark:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/></svg>,
  eye:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>,
  txt:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 5h16M4 10h16M4 15h10M4 20h12"/></svg>,
  practice:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2a3 3 0 00-3 3v6h6V5a3 3 0 00-3-3zM5 22h14M8 22v-7M16 22v-7M8 15h8"/></svg>,
  live:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3"/><path d="M5 12a7 7 0 0114 0M2 12a10 10 0 0120 0"/></svg>,
  chevD:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  star:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 18.9 6.1 21.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>,
  envelope:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>,
  pen:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>,
  phone:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.2-1.1a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z"/></svg>,
};

// ─── FIELD WRAPPER ───
function Field({ label, required, opt, hint, children }) {
  return (
    <div className="cc-field">
      {label && (
        <div className="cc-field-label">
          {label}
          {required && <span className="cc-field-req">required</span>}
          {opt && <span className="cc-field-opt">optional</span>}
        </div>
      )}
      {children}
      {hint && <div className="cc-field-hint">{hint}</div>}
    </div>
  );
}

// ─── TEXT ───
function TextInput({ value, onChange, placeholder, title }) {
  return <input className={"cc-input" + (title ? " cc-input-title" : "")} placeholder={placeholder}
    value={value || ""} onChange={(e)=>onChange(e.target.value)} />;
}
// auto-growing textarea — height tracks content so multi-line answers never
// scroll inside a sliver (a mobile-native expectation).
function AutoTextarea({ value, onChange, placeholder, minHeight, className }) {
  const ref = React.useRef(null);
  const fit = (el) => { if (!el) return; el.style.height = "auto"; el.style.height = Math.max(minHeight || 0, el.scrollHeight) + "px"; };
  React.useLayoutEffect(() => { fit(ref.current); }, [value]);
  return <textarea ref={ref} className={className || "cc-textarea"} placeholder={placeholder} rows={1}
    style={minHeight ? { minHeight } : undefined} value={value || ""}
    onChange={(e)=>{ onChange(e.target.value); fit(e.target); }} />;
}
function TextArea(props) { return <AutoTextarea {...props} />; }

// ─── CHIPS ───
function Chips({ options, value, onChange, multi }) {
  const arr = multi ? (value || []) : value;
  const isOn = (id) => multi ? arr.includes(id) : value === id;
  const toggle = (id) => {
    if (multi) onChange(arr.includes(id) ? arr.filter(x=>x!==id) : [...arr, id]);
    else onChange(id);
  };
  return (
    <div className="cc-chips">
      {options.map(o => (
        <button key={o.id} type="button" className={"cc-chip" + (isOn(o.id) ? " on" : "")} onClick={()=>toggle(o.id)}>
          {o.dot && <span className="cdot" style={o.color?{background:o.color,opacity:1}:undefined} />}{o.label}
        </button>
      ))}
    </div>
  );
}

// ─── SEGMENTED ───
function Segmented({ options, value, onChange }) {
  return (
    <div className="cc-seg">
      {options.map(o => (
        <button key={o.id} type="button" className={"cc-seg-opt" + (value===o.id ? " on" : "")} onClick={()=>onChange(o.id)}>{o.label}</button>
      ))}
    </div>
  );
}

// ─── OPTION LIST (radio cards) ───
function OptionList({ options, value, onChange }) {
  return (
    <div className="cc-opts">
      {options.map(o => {
        const Ic = o.icon;
        return (
          <button key={o.id} type="button" className={"cc-opt" + (value===o.id ? " on" : "")} onClick={()=>onChange(o.id)}>
            {Ic && <span className="cc-opt-ic"><Ic /></span>}
            <span className="cc-opt-body">
              <span className="cc-opt-t">{o.title}</span>
              {o.sub && <span className="cc-opt-s">{o.sub}</span>}
            </span>
            <span className="cc-opt-tick"><CCI.check /></span>
          </button>
        );
      })}
    </div>
  );
}

// ─── STEPPER ───
function Stepper({ value, onChange, min=0, max=999, step=1, unit, fmt }) {
  return (
    <div className="cc-stepper">
      <button type="button" className="cc-step-btn" disabled={value<=min} onClick={()=>onChange(Math.max(min, value-step))}>−</button>
      <div className="cc-step-val">
        <div className="cc-step-n">{fmt ? fmt(value) : value}</div>
        {unit && <div className="cc-step-u">{typeof unit==="function"?unit(value):unit}</div>}
      </div>
      <button type="button" className="cc-step-btn" disabled={value>=max} onClick={()=>onChange(Math.min(max, value+step))}>+</button>
    </div>
  );
}

// ─── TOGGLE ROW ───
function ToggleRow({ title, sub, value, onChange }) {
  return (
    <div className="cc-row" onClick={()=>onChange(!value)} style={{cursor:"pointer"}}>
      <div className="cc-row-body">
        <div className="cc-row-t">{title}</div>
        {sub && <div className="cc-row-s">{sub}</div>}
      </div>
      <button type="button" className={"cc-switch" + (value ? " on" : "")} aria-pressed={value}><span className="knob" /></button>
    </div>
  );
}

// ─── MONEY ───
const CUR_SYM = { GBP:"£", USD:"$", EUR:"€", AED:"د.إ" };
function Money({ value, onChange, currency="GBP", onCurrency }) {
  const order = ["GBP","USD","EUR","AED"];
  const cycle = () => onCurrency && onCurrency(order[(order.indexOf(currency)+1) % order.length]);
  return (
    <div className="cc-money">
      <button type="button" className="cc-money-cur" onClick={cycle}>{currency}<CCI.fwd style={{width:13,height:13,opacity:.5}} /></button>
      <div className="cc-money-in">
        <span className="cc-money-sym">{CUR_SYM[currency]}</span>
        <input className="cc-input" type="text" inputMode="numeric" value={value} onChange={(e)=>onChange(e.target.value.replace(/[^\d.]/g,""))} />
      </div>
    </div>
  );
}

// ─── DAY PICKER ───
const DAYS = [["mon","M"],["tue","T"],["wed","W"],["thu","T"],["fri","F"],["sat","S"],["sun","S"]];
function DayPicker({ value, onChange }) {
  const v = value || [];
  return (
    <div className="cc-days">
      {DAYS.map(([id,l]) => (
        <button key={id} type="button" className={"cc-day" + (v.includes(id) ? " on" : "")}
          onClick={()=>onChange(v.includes(id) ? v.filter(x=>x!==id) : [...v,id])}>{l}</button>
      ))}
    </div>
  );
}

// ─── UPLOAD / MEDIA ───
function Upload({ title, sub, filled, icon }) {
  const Ic = icon || CCI.upload;
  return (
    <div className={"cc-upload" + (filled ? " filled" : "")}>
      <div className="cc-upload-ic"><Ic /></div>
      <div className="cc-upload-t">{title}</div>
      {sub && <div className="cc-upload-s">{sub}</div>}
    </div>
  );
}
function Media({ title, sub, quality, icon, progress }) {
  const Ic = icon || CCI.doc;
  return (
    <div>
      <div className="cc-media">
        <div className="cc-media-ic"><Ic /></div>
        <div className="cc-media-body">
          <div className="cc-media-t">{title}</div>
          {sub && <div className="cc-media-s">{sub}</div>}
        </div>
        {quality && <span className="cc-media-q">{quality}</span>}
      </div>
      {progress != null && <div className="cc-prog"><div className="bar" style={{width:`${progress}%`}} /></div>}
    </div>
  );
}

// ─── LIST BUILDER ───
function ListBuilder({ items, onChange, numbered, placeholder, addLabel, subFor }) {
  const set = (i, v) => onChange(items.map((x,j)=> j===i ? (typeof x==="string"?v:{...x,text:v}) : x));
  const rm = (i) => onChange(items.filter((_,j)=>j!==i));
  const add = () => onChange([...items, numbered ? {text:""} : ""]);
  return (
    <div className="cc-list">
      {items.map((it,i) => {
        const text = typeof it==="string" ? it : it.text;
        return (
          <div className="cc-list-item" key={i}>
            {numbered ? <span className="cc-list-num">{i+1}</span> : <span className="cc-list-grip"><CCI.grip /></span>}
            <div style={{flex:"1 1 auto",minWidth:0}}>
              <AutoTextarea className="cc-list-text" placeholder={placeholder} value={text} onChange={(v)=>set(i,v)} />
              {subFor && subFor(it,i) && <div className="cc-list-sub">{subFor(it,i)}</div>}
            </div>
            <button type="button" className="cc-list-rm" onClick={()=>rm(i)}><CCI.x /></button>
          </div>
        );
      })}
      <button type="button" className="cc-add" onClick={add}><CCI.plus />{addLabel || "Add another"}</button>
    </div>
  );
}

// ─── NOTE ───
function Note({ children, heart }) {
  return <div className={"cc-note" + (heart ? " cc-note-heart" : "")}>{children}</div>;
}

// ─── EXPECTATIONS ("what to expect") ───
// The dedicated, app-worthy field: markered lines that mirror the client's
// "shape of our hour" render, auto-grow text, drag-reorder, a tap-to-add
// suggestion tray (beats the blank page), a gentle max, and a live preview.
function ExpectationsField({ items, onChange, suggestions = [], max = 6, toggleLabel = "How a client sees it", previewEyebrow = "the shape of our hour", previewSub = "what to expect", placeholder = "A single sentence about one moment…", suggestLead = "Need a place to <em>begin?</em> Tap one to add it, then make it your own." }) {
  const [showPrev, setShowPrev] = useCC(false);
  const [dragI, setDragI] = useCC(null);
  const listRef = React.useRef(null);
  const drag = React.useRef(null);
  const itemsRef = React.useRef(items); itemsRef.current = items;
  const used = items.map(t => typeof t === "string" ? t : (t.text || ""));
  const filled = used.filter(u => u.trim());
  const set = (i, v) => onChange(items.map((x, j) => j === i ? v : x));
  const rm = (i) => onChange(items.filter((_, j) => j !== i));
  const add = (v = "") => { if (items.length >= max) return; onChange([...items, v]); };
  const remaining = suggestions.filter(s => !used.map(u => u.trim()).includes(s));

  const reorder = (arr, from, to) => { const a = [...arr]; const [x] = a.splice(from, 1); a.splice(to, 0, x); return a; };
  const onGrip = (i) => (e) => {
    e.preventDefault();
    drag.current = i; setDragI(i);
    const move = (ev) => {
      const y = ev.touches ? ev.touches[0].clientY : ev.clientY;
      const rows = listRef.current ? [...listRef.current.querySelectorAll("[data-exp-row]")] : [];
      let t = drag.current;
      rows.forEach((r, idx) => { const b = r.getBoundingClientRect(); if (y >= b.top && y <= b.bottom) t = idx; });
      if (t !== drag.current) { onChange(reorder(itemsRef.current, drag.current, t)); drag.current = t; setDragI(t); }
    };
    const up = () => { drag.current = null; setDragI(null); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
  };

  return (
    <div className="cc-exp">
      <div className="cc-exp-head">
        <span className="cc-exp-count">{filled.length} of {max}</span>
        <button type="button" className="cc-exp-toggle" onClick={()=>setShowPrev(p=>!p)}>
          <CCI.eye />{showPrev ? "Hide preview" : toggleLabel}
        </button>
      </div>
      <div className="cc-exp" ref={listRef}>
        {items.map((it, i) => {
          const text = typeof it === "string" ? it : (it.text || "");
          return (
            <div className={"cc-exp-item" + (dragI === i ? " dragging" : "")} data-exp-row key={i}>
              <span className="cc-exp-grip" onPointerDown={onGrip(i)} onTouchStart={onGrip(i)} aria-label="Drag to reorder"><CCI.grip /></span>
              <span className="cc-exp-dot" />
              <AutoTextarea className="cc-exp-text" value={text} onChange={(v)=>set(i, v)} placeholder={placeholder} />
              <button type="button" className="cc-exp-rm" onClick={()=>rm(i)} aria-label="Remove"><CCI.x /></button>
            </div>
          );
        })}
      </div>
      {items.length < max && (
        <div className="cc-exp-actions"><button type="button" className="cc-exp-add" onClick={()=>add()}><CCI.plus />Add a line</button></div>
      )}
      {remaining.length > 0 && items.length < max && (
        <div className="cc-sug">
          <div className="cc-sug-h" dangerouslySetInnerHTML={{__html: suggestLead}} />
          <div className="cc-sug-list">
            {remaining.slice(0, 3).map((s, k) => (
              <button type="button" className="cc-sug-item" key={k} onClick={()=>add(s)}>
                <span className="cc-sug-add"><CCI.plus /></span>{s}
              </button>
            ))}
          </div>
        </div>
      )}
      {showPrev && (
        <div className="cc-exp-preview">
          <div className="cc-exp-preview-eye">{previewEyebrow} <em>{previewSub}</em></div>
          <ul className="cc-exp-pl">
            {filled.length
              ? filled.map((t, i) => <li className="cc-exp-pli" key={i}>{t}</li>)
              : <li className="cc-exp-pli empty">Your lines appear here, exactly as a client reads them.</li>}
          </ul>
        </div>
      )}
    </div>
  );
}

// ─── CURRICULUM (modules → typed lessons) ───
// The course centerpiece: a module/lesson tree mirroring the consumer course
// page. Each lesson carries a type (video · audio · reading · practice · live),
// an optional duration, and a free-preview flag. Modules collapse; lessons add
// inline; types pick from a small inline menu.
const LESSON_TYPES = [
  { id:"video",    label:"Video",     icon: CCI.film },
  { id:"audio",    label:"Audio",     icon: CCI.mic },
  { id:"text",     label:"Reading",   icon: CCI.txt },
  { id:"practice", label:"Practice",  icon: CCI.practice },
  { id:"live",     label:"Live call", icon: CCI.live },
];
const LT = (id) => LESSON_TYPES.find(t => t.id === id) || LESSON_TYPES[0];

function CurriculumField({ modules, onChange }) {
  const [collapsed, setCollapsed] = useCC({});
  const [typeMenu, setTypeMenu] = useCC(null); // "mi:li"
  const setMod = (mi, patch) => onChange(modules.map((m, i) => i === mi ? { ...m, ...patch } : m));
  const rmMod = (mi) => onChange(modules.filter((_, i) => i !== mi));
  const addMod = () => onChange([...modules, { id:"m"+Date.now(), title:"", summary:"", lessons:[{ id:"l"+Date.now(), type:"video", title:"", duration:"", free:false }] }]);
  const setLesson = (mi, li, patch) => setMod(mi, { lessons: modules[mi].lessons.map((l, j) => j === li ? { ...l, ...patch } : l) });
  const rmLesson = (mi, li) => setMod(mi, { lessons: modules[mi].lessons.filter((_, j) => j !== li) });
  const addLesson = (mi) => setMod(mi, { lessons: [...modules[mi].lessons, { id:"l"+Date.now(), type:"video", title:"", duration:"", free:false }] });
  const toggle = (id) => setCollapsed(c => ({ ...c, [id]: !c[id] }));
  const totalLessons = modules.reduce((n, m) => n + m.lessons.length, 0);

  return (
    <div className="cc-curr">
      <div className="cc-curr-meta">{modules.length} {modules.length === 1 ? "module" : "modules"} · {totalLessons} lessons</div>
      {modules.map((m, mi) => {
        const isCol = collapsed[m.id];
        return (
          <div className="cc-mod" key={m.id}>
            <div className="cc-mod-head">
              <span className="cc-mod-num">{mi + 1}</span>
              <div className="cc-mod-titles">
                <AutoTextarea className="cc-mod-title" value={m.title} onChange={(v)=>setMod(mi, { title:v })} placeholder={"Module " + (mi+1) + " — name it"} />
                <AutoTextarea className="cc-mod-summary" value={m.summary} onChange={(v)=>setMod(mi, { summary:v })} placeholder="One line on what it holds (optional)" />
              </div>
              <button type="button" className={"cc-mod-chev" + (isCol ? " col" : "")} onClick={()=>toggle(m.id)} aria-label={isCol ? "Expand" : "Collapse"}><CCI.chevD /></button>
            </div>
            {!isCol && (
              <div className="cc-lessons">
                {m.lessons.map((l, li) => {
                  const t = LT(l.type); const T = t.icon; const key = mi + ":" + li;
                  return (
                    <div className="cc-lesson" key={l.id}>
                      <div className="cc-lesson-main">
                        <button type="button" className="cc-lesson-type" onClick={()=>setTypeMenu(typeMenu === key ? null : key)} aria-label={"Type: " + t.label}><T /></button>
                        <AutoTextarea className="cc-lesson-title" value={l.title} onChange={(v)=>setLesson(mi, li, { title:v })} placeholder="Lesson title…" />
                        <button type="button" className={"cc-lesson-free" + (l.free ? " on" : "")} onClick={()=>setLesson(mi, li, { free: !l.free })} aria-label="Free preview"><CCI.star /></button>
                        <button type="button" className="cc-lesson-rm" onClick={()=>rmLesson(mi, li)} aria-label="Remove lesson"><CCI.x /></button>
                      </div>
                      <div className="cc-lesson-sub">
                        <span className="cc-lesson-tname">{t.label}</span>
                        <input className="cc-lesson-dur" value={l.duration} onChange={(e)=>setLesson(mi, li, { duration:e.target.value })} placeholder="add time" />
                        {l.free && <span className="cc-lesson-freetag">free preview</span>}
                      </div>
                      {typeMenu === key && (
                        <div className="cc-type-menu" onClick={(e)=>e.stopPropagation()}>
                          {LESSON_TYPES.map(o => { const O = o.icon; return (
                            <button type="button" key={o.id} className={"cc-type-opt" + (l.type === o.id ? " on" : "")} onClick={()=>{ setLesson(mi, li, { type:o.id }); setTypeMenu(null); }}><O />{o.label}</button>
                          ); })}
                        </div>
                      )}
                    </div>
                  );
                })}
                <button type="button" className="cc-add-lesson" onClick={()=>addLesson(mi)}><CCI.plus />Add a lesson</button>
              </div>
            )}
            {!isCol && <button type="button" className="cc-mod-rm" onClick={()=>rmMod(mi)}>Remove module</button>}
          </div>
        );
      })}
      <button type="button" className="cc-add-mod" onClick={addMod}><CCI.plus />Add a module</button>
    </div>
  );
}

// ─── shared drag-reorder (scale-safe: compares clientY to row midpoints) ───
function useDragReorder(items, onChange, listRef, rowSel = "[data-row]") {
  const [dragI, setDragI] = useCC(null);
  const drag = React.useRef(null);
  const ref = React.useRef(items); ref.current = items;
  const reorder = (a, from, to) => { const x = [...a]; const [m] = x.splice(from, 1); x.splice(to, 0, m); return x; };
  const onGrip = (i) => (e) => {
    e.preventDefault();
    drag.current = i; setDragI(i);
    const move = (ev) => {
      const y = ev.touches ? ev.touches[0].clientY : ev.clientY;
      const rows = listRef.current ? [...listRef.current.querySelectorAll(rowSel)] : [];
      let t = drag.current;
      rows.forEach((r, idx) => { const b = r.getBoundingClientRect(); if (y >= b.top && y <= b.bottom) t = idx; });
      if (t !== drag.current) { onChange(reorder(ref.current, drag.current, t)); drag.current = t; setDragI(t); }
    };
    const up = () => { drag.current = null; setDragI(null); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
  };
  return { dragI, onGrip };
}

// ─── RUN OF SHOW (timed agenda with a running clock) ───
const _addMins = (hhmm, add) => { const [h, m] = (hhmm || "0:0").split(":").map(Number); let t = (((h * 60 + m + add) % 1440) + 1440) % 1440; return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); };
const _fmtDur = (m) => { const h = Math.floor(m / 60), mm = m % 60; return (h ? h + "h" : "") + (h && mm ? " " : "") + (mm ? mm + "m" : (h ? "" : "0m")); };
function AgendaField({ items, onChange, start = "09:00" }) {
  const listRef = React.useRef(null);
  const { dragI, onGrip } = useDragReorder(items, onChange, listRef);
  const set = (i, patch) => onChange(items.map((x, j) => j === i ? { ...x, ...patch } : x));
  const rm = (i) => onChange(items.filter((_, j) => j !== i));
  const add = () => onChange([...items, { id: "a" + Date.now(), mins: 15, title: "", note: "" }]);
  const total = items.reduce((s, x) => s + (Number(x.mins) || 0), 0);
  let acc = 0;
  return (
    <div className="cc-ag">
      <div className="cc-ag-meta">Starts {start} · {_fmtDur(total)} planned · ends {_addMins(start, total)}</div>
      <div className="cc-ag-list" ref={listRef}>
        {items.map((it, i) => {
          const clock = _addMins(start, acc); acc += Number(it.mins) || 0;
          return (
            <div className="cc-ag-row" data-row key={it.id}>
              <div className="cc-ag-rail">
                <span className="cc-ag-grip" onPointerDown={onGrip(i)} onTouchStart={onGrip(i)} aria-label="Reorder"><CCI.grip /></span>
                <span className="cc-ag-time">{clock}</span>
              </div>
              <div className={"cc-ag-card" + (dragI === i ? " dragging" : "")}>
                <div className="cc-ag-top">
                  <AutoTextarea className="cc-ag-title" value={it.title} onChange={(v)=>set(i, { title:v })} placeholder="What happens in this stretch…" />
                  <button type="button" className="cc-ag-rm" onClick={()=>rm(i)} aria-label="Remove"><CCI.x /></button>
                </div>
                <AutoTextarea className="cc-ag-note" value={it.note} onChange={(v)=>set(i, { note:v })} placeholder="A note for yourself (optional)" />
                <div className="cc-ag-dur">
                  <button type="button" onClick={()=>set(i, { mins: Math.max(5, (Number(it.mins)||0) - 5) })} aria-label="Less">−</button>
                  <span>{it.mins} min</span>
                  <button type="button" onClick={()=>set(i, { mins: (Number(it.mins)||0) + 5 })} aria-label="More">+</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <button type="button" className="cc-ag-add" onClick={add}><CCI.plus />Add a stretch</button>
    </div>
  );
}

// ─── APPLICATION QUESTIONS ───
function QuestionsField({ items, onChange }) {
  const set = (i, patch) => onChange(items.map((x, j) => j === i ? { ...x, ...patch } : x));
  const rm = (i) => onChange(items.filter((_, j) => j !== i));
  const add = () => onChange([...items, { id: "q" + Date.now(), q: "", hint: "" }]);
  return (
    <div className="cc-list">
      {items.map((it, i) => (
        <div className="cc-q" key={it.id}>
          <span className="cc-q-num">{i + 1}</span>
          <div className="cc-q-body">
            <AutoTextarea className="cc-q-q" value={it.q} onChange={(v)=>set(i, { q:v })} placeholder="Ask a question…" />
            <AutoTextarea className="cc-q-hint" value={it.hint} onChange={(v)=>set(i, { hint:v })} placeholder="A gentle hint under the field (optional)" />
          </div>
          <button type="button" className="cc-list-rm" onClick={()=>rm(i)} aria-label="Remove"><CCI.x /></button>
        </div>
      ))}
      <button type="button" className="cc-add" onClick={add}><CCI.plus />Add a question</button>
    </div>
  );
}

// ─── THE ARC (chapters → numbered weeks, with milestones) ───
// The journey centerpiece. Weeks number continuously across the whole arc
// (chapter boundaries don't reset the count), and any week can be flagged a
// milestone — a 1:1 call, a checkpoint — which surfaces with a star.
function ChaptersField({ chapters, onChange }) {
  const [collapsed, setCollapsed] = useCC({});
  // continuous week index
  let wk = 0;
  const setCh = (ci, patch) => onChange(chapters.map((c, i) => i === ci ? { ...c, ...patch } : c));
  const rmCh = (ci) => onChange(chapters.filter((_, i) => i !== ci));
  const addCh = () => onChange([...chapters, { id:"c"+Date.now(), title:"", summary:"", weeks:[{ id:"w"+Date.now(), title:"", milestone:"" }] }]);
  const setWk = (ci, wi, patch) => setCh(ci, { weeks: chapters[ci].weeks.map((w, j) => j === wi ? { ...w, ...patch } : w) });
  const rmWk = (ci, wi) => setCh(ci, { weeks: chapters[ci].weeks.filter((_, j) => j !== wi) });
  const addWk = (ci) => setCh(ci, { weeks: [...chapters[ci].weeks, { id:"w"+Date.now(), title:"", milestone:"" }] });
  const toggle = (id) => setCollapsed(c => ({ ...c, [id]: !c[id] }));
  const totalWeeks = chapters.reduce((n, c) => n + c.weeks.length, 0);
  return (
    <div className="cc-arc">
      <div className="cc-curr-meta">{chapters.length} chapters · {totalWeeks} weeks</div>
      {chapters.map((c, ci) => {
        const isCol = collapsed[c.id];
        return (
          <div className="cc-chap" key={c.id}>
            <div className="cc-mod-head">
              <span className="cc-chap-num">{["I","II","III","IV","V","VI","VII","VIII"][ci] || (ci+1)}</span>
              <div className="cc-mod-titles">
                <AutoTextarea className="cc-mod-title" value={c.title} onChange={(v)=>setCh(ci, { title:v })} placeholder={"Chapter " + (ci+1) + " — name it"} />
                <AutoTextarea className="cc-mod-summary" value={c.summary} onChange={(v)=>setCh(ci, { summary:v })} placeholder="One line on the turn it holds (optional)" />
              </div>
              <button type="button" className={"cc-mod-chev" + (isCol ? " col" : "")} onClick={()=>toggle(c.id)} aria-label={isCol ? "Expand" : "Collapse"}><CCI.chevD /></button>
            </div>
            {!isCol && (
              <div className="cc-weeks">
                {c.weeks.map((w, wi) => { wk += 1; const n = wk; return (
                  <div className="cc-week" key={w.id}>
                    <div className="cc-week-main">
                      <span className="cc-week-n">wk {n}</span>
                      <AutoTextarea className="cc-week-title" value={w.title} onChange={(v)=>setWk(ci, wi, { title:v })} placeholder="What this week holds…" />
                      <button type="button" className={"cc-week-mile" + (w.milestone ? " on" : "")} onClick={()=>setWk(ci, wi, { milestone: w.milestone ? "" : "1:1 call · 30 min" })} aria-label="Mark a milestone"><CCI.star /></button>
                      <button type="button" className="cc-week-rm" onClick={()=>rmWk(ci, wi)} aria-label="Remove week"><CCI.x /></button>
                    </div>
                    {w.milestone !== "" && w.milestone != null && (
                      <div className="cc-week-mile-row">
                        <CCI.phone />
                        <AutoTextarea className="cc-week-mile-in" value={w.milestone} onChange={(v)=>setWk(ci, wi, { milestone:v })} placeholder="Name the milestone…" />
                      </div>
                    )}
                  </div>
                ); })}
                <button type="button" className="cc-add-lesson" onClick={()=>addWk(ci)}><CCI.plus />Add a week</button>
              </div>
            )}
            {!isCol && <button type="button" className="cc-mod-rm" onClick={()=>rmCh(ci)}>Remove chapter</button>}
          </div>
        );
      })}
      <button type="button" className="cc-add-mod" onClick={addCh}><CCI.plus />Add a chapter</button>
    </div>
  );
}

// ─── THE WEEKLY RHYTHM (what arrives each week) ───
const RHYTHM_TYPES = [
  { id:"letter",     label:"A letter",     icon: CCI.envelope },
  { id:"audio",      label:"Audio practice", icon: CCI.mic },
  { id:"reflection", label:"A reflection", icon: CCI.pen },
  { id:"video",      label:"A video",      icon: CCI.film },
  { id:"reading",    label:"A reading",    icon: CCI.txt },
];
const RT = (id) => RHYTHM_TYPES.find(t => t.id === id) || RHYTHM_TYPES[0];
function RhythmField({ items, onChange }) {
  const [menu, setMenu] = useCC(null);
  const set = (i, patch) => onChange(items.map((x, j) => j === i ? { ...x, ...patch } : x));
  const rm = (i) => onChange(items.filter((_, j) => j !== i));
  const add = () => onChange([...items, { id:"r"+Date.now(), type:"letter", day:"", title:"" }]);
  return (
    <div className="cc-list">
      {items.map((it, i) => { const t = RT(it.type); const T = t.icon; return (
        <div className="cc-rhy" key={it.id}>
          <button type="button" className="cc-rhy-type" onClick={()=>setMenu(menu===i?null:i)} aria-label={"Type: "+t.label}><T /></button>
          <div className="cc-rhy-body">
            <AutoTextarea className="cc-rhy-title" value={it.title} onChange={(v)=>set(i, { title:v })} placeholder="What lands…" />
            <div className="cc-rhy-sub">
              <span className="cc-rhy-tname">{t.label}</span>
              <input className="cc-rhy-day" value={it.day} onChange={(e)=>set(i, { day:e.target.value })} placeholder="which day" />
            </div>
          </div>
          <button type="button" className="cc-list-rm" onClick={()=>rm(i)} aria-label="Remove"><CCI.x /></button>
          {menu===i && (
            <div className="cc-type-menu" onClick={(e)=>e.stopPropagation()}>
              {RHYTHM_TYPES.map(o => { const O = o.icon; return (
                <button type="button" key={o.id} className={"cc-type-opt" + (it.type===o.id ? " on" : "")} onClick={()=>{ set(i, { type:o.id }); setMenu(null); }}><O />{o.label}</button>
              ); })}
            </div>
          )}
        </div>
      ); })}
      <button type="button" className="cc-add" onClick={add}><CCI.plus />Add a weekly touchpoint</button>
    </div>
  );
}

// ─── TIMESTAMPED MARKERS (audio segments / video chapters) ───
function MarkersField({ items, onChange, addLabel = "Add a marker" }) {
  const set = (i, patch) => onChange(items.map((x, j) => j === i ? { ...x, ...patch } : x));
  const rm = (i) => onChange(items.filter((_, j) => j !== i));
  const add = () => onChange([...items, { id:"mk"+Date.now(), at:"", title:"" }]);
  return (
    <div className="cc-list">
      {items.map((it, i) => (
        <div className="cc-mk" key={it.id}>
          <input className="cc-mk-at" value={it.at} onChange={(e)=>set(i, { at:e.target.value })} placeholder="0:00" inputMode="numeric" />
          <AutoTextarea className="cc-mk-title" value={it.title} onChange={(v)=>set(i, { title:v })} placeholder="What begins here…" />
          <button type="button" className="cc-list-rm" onClick={()=>rm(i)} aria-label="Remove"><CCI.x /></button>
        </div>
      ))}
      <button type="button" className="cc-add" onClick={add}><CCI.plus />{addLabel}</button>
    </div>
  );
}

// ─── TIME (native OS wheel) ───
function TimeField({ value, onChange }) {
  return <input type="time" className="cc-input cc-time" value={value || ""} onChange={(e)=>onChange(e.target.value)} />;
}
// ─── DATE (native OS wheel) ───
function DateField({ value, onChange }) {
  return <input type="date" className="cc-input" value={value || ""} onChange={(e)=>onChange(e.target.value)} />;
}

// ─── COVER / HERO IMAGE ───
function ImageField({ value, onChange, ctaLabel }) {
  if (value) return (
    <div className="cc-cover" style={{ backgroundImage: `url(${value})` }}>
      <div className="cc-cover-actions"><button type="button" className="cc-cover-btn"><CCI.image />{ctaLabel || "Change image"}</button></div>
    </div>
  );
  return <Upload title="Add a cover image" sub="A still, warm photograph" icon={CCI.image} />;
}

// ─── PHASE INTRO ───
function PhaseIntro({ eyebrow, question, lede }) {
  return (
    <div className="cc-intro">
      <div className="cc-intro-eyebrow">{eyebrow}</div>
      <h2 className="cc-intro-q" dangerouslySetInnerHTML={{__html: question}} />
      {lede && <p className="cc-intro-lede">{lede}</p>}
    </div>
  );
}

// ─── CHROME: TOP BAR ───
function CreateTop({ title, typeLabel, onBack, onClose }) {
  return (
    <div className="cc-top">
      <button className="cc-top-btn" onClick={onBack} aria-label="Back"><CCI.back /></button>
      <div className="cc-top-doc">
        <div className="cc-top-title">{title ? title : <span className="ph">Untitled {typeLabel?.toLowerCase()}</span>}</div>
        <div className="cc-top-meta"><span className="tdot" />{typeLabel} · draft</div>
      </div>
      <div className="cc-save"><span className="sdot" />Saved</div>
      <button className="cc-top-btn" onClick={onClose} aria-label="Close"><CCI.close /></button>
    </div>
  );
}

// ─── CHROME: PROGRESS RAIL ───
function ProgressRail({ phases, current, onJump }) {
  return (
    <div className="cc-rail">
      <div className="cc-rail-head">
        <div className="cc-rail-eyebrow">phase {phases[current].num} · <b>{phases[current].name}</b></div>
        <div className="cc-rail-count">{current+1} / {phases.length}</div>
      </div>
      <div className="cc-rail-segs">
        {phases.map((p,i) => (
          <button key={p.num} type="button" className={"cc-rail-seg" + (i<current?" done":i===current?" current":"")} onClick={()=>onJump(i)} aria-label={p.name}>
            <span className="fill" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── CHROME: FOOTER NAV ───
function FooterNav({ current, total, onPrev, onNext, nextLabel, isReview, onPublish }) {
  return (
    <div className="cc-foot">
      {current > 0
        ? <button className="cc-back" onClick={onPrev}><CCI.back />Back</button>
        : <button className="cc-back" onClick={onPrev}><CCI.back />Type</button>}
      {isReview
        ? <button className="cc-next publish" onClick={onPublish}><CCI.check />Review &amp; publish</button>
        : <button className="cc-next" onClick={onNext}>{nextLabel || "Save · continue"}<CCI.arrow /></button>}
    </div>
  );
}

// ─── READINESS RING ───
function ReadinessRing({ pct, size=46 }) {
  const r = (size-7)/2, c = 2*Math.PI*r, off = c*(1-pct/100);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="cc-readiness-ring">
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="color-mix(in srgb, var(--cc-accent) 22%, transparent)" strokeWidth="4.5" />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--cc-accent)" strokeWidth="4.5" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={off} transform={`rotate(-90 ${size/2} ${size/2})`} />
      <text x="50%" y="52%" dominantBaseline="middle" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--cc-accent)" fontFamily="var(--font-body)">{pct}</text>
    </svg>
  );
}

// ─── REVIEW BODY ───
function ReviewBody({ readiness, sections, onEdit }) {
  return (
    <>
      <PhaseIntro eyebrow="last step · review" question="One last <em>read-through</em>" lede="Everything you've shaped, in one place. Tap any section to step back and adjust — nothing publishes until you say so." />
      <div className="cc-readiness">
        <ReadinessRing pct={readiness} />
        <div className="cc-readiness-body">
          <div className="cc-readiness-t">{readiness >= 100 ? "Ready when you are" : `${readiness}% shaped`}</div>
          <div className="cc-readiness-s">{readiness >= 100 ? "Everything essential is here." : "A few optional touches left — publish anytime."}</div>
        </div>
      </div>
      <div className="cc-rev-card">
        {sections.map((s,i) => (
          <div className="cc-rev-sec" key={i}>
            <div className="cc-rev-sec-head">
              <div className="cc-rev-sec-t">{s.title}</div>
              <button className="cc-rev-edit" onClick={()=>onEdit(s.phase)}>Edit</button>
            </div>
            {s.rows.map((r,j) => (
              <div className="cc-rev-row" key={j}>
                <div className="cc-rev-k">{r[0]}</div>
                <div className={"cc-rev-v" + (r[2] ? " muted" : "")}>{r[1]}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

// ─── PUBLISH SHEET ───
function PublishSheet({ typeLabel, onClose, onPublish }) {
  const [tier, setTier] = useCC("free");
  const [vis, setVis] = useCC("public");
  return (
    <div className="cc-sheet-scrim" onClick={onClose}>
      <div className="cc-sheet" onClick={(e)=>e.stopPropagation()}>
        <div className="cc-sheet-grip" />
        <h3 className="cc-sheet-h">Send it into the world</h3>
        <p className="cc-sheet-sub">Choose who can find this {typeLabel?.toLowerCase()}, and how. You can change either later.</p>
        <Field label="who can find it">
          <Segmented options={[{id:"free",label:"Open · free"},{id:"plus",label:"Heelar+ only"}]} value={tier} onChange={setTier} />
        </Field>
        <div style={{height:16}} />
        <Field label="visibility">
          <OptionList value={vis} onChange={setVis} options={[
            {id:"public",icon:CCI.globe,title:"Public",sub:"Discoverable across Heelar"},
            {id:"unlisted",icon:CCI.shield,title:"Unlisted",sub:"Only people with the link"},
            {id:"private",icon:CCI.doc,title:"Keep as draft",sub:"No one sees it yet"},
          ]} />
        </Field>
        <button className="cc-sheet-pub" onClick={onPublish}>{vis==="private" ? "Save draft" : "Publish "+ (typeLabel||"")}</button>
        <button className="cc-sheet-cancel" onClick={onClose}>Not yet</button>
      </div>
    </div>
  );
}

Object.assign(window, {
  CCI, Field, TextInput, TextArea, AutoTextarea, Chips, Segmented, OptionList, Stepper, ToggleRow,
  Money, DayPicker, Upload, Media, ListBuilder, Note, ExpectationsField, CurriculumField, AgendaField, QuestionsField, ChaptersField, RhythmField, MarkersField, TimeField, DateField, ImageField, PhaseIntro,
  CreateTop, ProgressRail, FooterNav, ReadinessRing, ReviewBody, PublishSheet,
});
