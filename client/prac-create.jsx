/* eslint-disable */
// ════════════════════════════════════════════════════════════════
// HEELAR — Creator · engine + type picker
//   <PracCreate type? phase? picker? sheet? dark? sample? />
// Entered from the app's middle "Create" tab. Picks a type, then runs
// that type's phased authoring flow, ending in a shared review +
// publish sheet. Specs come from the offerings + content spec files.
// ════════════════════════════════════════════════════════════════
const { useState: useEng } = React;

// type glyphs (mirror the library's TypeSelectionModal marks)
const TYPE_GLYPH = {
  session:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/></svg>,
  course:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M9 7h7M9 11h5"/></svg>,
  workshop:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v3M5 6l2 2M19 6l-2 2M3 13h3M21 13h-3"/><path d="M9 13a3 3 0 016 0c0 2.5-3 4-3 4s-3-1.5-3-4z"/></svg>,
  circle:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="18" cy="9" r="1.3" fill="currentColor"/><circle cx="18" cy="15" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/><circle cx="6" cy="15" r="1.3" fill="currentColor"/><circle cx="6" cy="9" r="1.3" fill="currentColor"/></svg>,
  journey:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 18c2-6 4-9 8-9s6 3 8 9"/><circle cx="4" cy="18" r="1.4" fill="currentColor"/><circle cx="12" cy="9" r="1.4" fill="currentColor"/><circle cx="20" cy="18" r="1.4" fill="currentColor"/></svg>,
  audio:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 12h2M9 7v10M14 4v16M19 9v6M21.5 11v2"/></svg>,
  video:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="13" height="14" rx="2"/><path d="M22 8l-6 4 6 4z"/></svg>,
  blog:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M16 3a2.83 2.83 0 114 4L7.5 19.5 2 22l1.5-5.5z"/></svg>,
};

function allSpecs(){ return { ...window.CREATE_SPECS_OFFERINGS, ...window.CREATE_SPECS_CONTENT }; }

// ─── TYPE PICKER ───
function TypePicker({ onPick, onClose }) {
  const SPECS = allSpecs();
  const { CCI } = window;
  const Row = ({ k }) => {
    const s = SPECS[k]; const G = TYPE_GLYPH[k];
    return (
      <button className="cc-pick" style={{["--pk-accent"]:s.accent, ["--pk-soft"]:s.soft}} onClick={()=>onPick(k)}>
        <span className="cc-pick-ic"><G /></span>
        <span className="cc-pick-body">
          <span className="cc-pick-t">{s.label}</span>
          <span className="cc-pick-s">{s.tagline}</span>
        </span>
        <span className="cc-pick-go"><CCI.fwd /></span>
      </button>
    );
  };
  return (
    <div className="cc-picker">
      <div className="cc-picker-top">
        <div style={{width:38}} />
        <button className="cc-top-btn" onClick={onClose} aria-label="Close"><window.CCI.close /></button>
      </div>
      <div className="cc-picker-scroll">
        <div className="cc-picker-h">
          <div className="cc-picker-eyebrow">create</div>
          <h1 className="cc-picker-q">What would you<br/>like to <span style={{fontStyle:"italic"}}>offer</span>?</h1>
        </div>
        <div className="cc-picker-group">
          <div className="cc-picker-group-t">People book, enroll, or subscribe</div>
          <div className="cc-picker-list">
            {["session","course","workshop","circle","journey"].map(k=><Row key={k} k={k} />)}
          </div>
        </div>
        <div className="cc-picker-group">
          <div className="cc-picker-group-t">People watch, listen, or read — anytime</div>
          <div className="cc-picker-list">
            {["audio","video","blog"].map(k=><Row key={k} k={k} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── THE FLOW ───
function CreatorFlow({ spec, startPhase=0, openSheet=false, onExit, sample }) {
  const { CreateTop, ProgressRail, FooterNav, ReviewBody, PublishSheet } = window;
  const [pi, setPi] = useEng(startPhase);
  const [data, setData] = useEng(() => ({ ...spec.initial }));
  const [sheet, setSheet] = useEng(openSheet);
  const set = (f,v) => setData(d => ({ ...d, [f]: v }));

  const build = spec.phases;
  const phases = [
    ...build.map((p,i)=>({ ...p, num:String(i+1).padStart(2,"0") })),
    { num:String(build.length+1).padStart(2,"0"), name:"Review", review:true },
  ];
  const cur = phases[pi];
  const doneCount = build.filter(p => p.done(data)).length;
  const readiness = Math.round((doneCount / build.length) * 100);

  return (
    <div className="cc" style={{["--cc-accent"]:spec.accent, ["--cc-soft"]:spec.soft}}>
      <CreateTop title={data.title} typeLabel={spec.label} onBack={()=>pi>0?setPi(pi-1):onExit&&onExit()} onClose={()=>onExit&&onExit()} />
      <ProgressRail phases={phases} current={pi} onJump={setPi} />
      <div className="cc-body"><div className="cc-body-inner">
        {cur.review
          ? <ReviewBody readiness={readiness} sections={spec.summary(data)} onEdit={setPi} />
          : cur.render(data, set)}
      </div></div>
      <FooterNav current={pi} total={phases.length}
        isReview={cur.review}
        onPrev={()=>pi>0?setPi(pi-1):onExit&&onExit()}
        onNext={()=>setPi(Math.min(phases.length-1, pi+1))}
        onPublish={()=>setSheet(true)} />
      {sheet && <PublishSheet typeLabel={spec.label} onClose={()=>setSheet(false)} onPublish={()=>setSheet(false)} />}
      {sample && <div className="cc-sample"><span className="pdot" />{sample}</div>}
    </div>
  );
}

// ─── PUBLIC COMPONENT ───
function PracCreate({ type=null, phase=0, picker=false, sheet=false, dark=false, sample }) {
  const SPECS = allSpecs();
  const [chosen, setChosen] = useEng(picker ? null : type);
  const wrap = (node) => <div className={dark ? "dark" : ""} style={{position:"absolute",inset:0}}>{node}</div>;

  if (!chosen) {
    return wrap(<TypePicker onPick={setChosen} onClose={()=>{}} />);
  }
  const spec = SPECS[chosen];
  return wrap(<CreatorFlow key={chosen} spec={spec} startPhase={phase} openSheet={sheet} sample={sample} onExit={()=>picker?setChosen(null):null} />);
}

Object.assign(window, { PracCreate, TypePicker, CreatorFlow, TYPE_GLYPH });
