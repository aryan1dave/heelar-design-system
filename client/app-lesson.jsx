/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Lesson view (LMS leaf) · NATIVE translation of
// client/lesson-view.jsx. Persistent header + a type-aware centre
// stage; the desktop side-rail becomes a native "Contents" bottom-
// sheet drawer (no permanent phone sidebar). You stay INSIDE the
// course and swap the centre. Media plays inline; expand hands off
// to the immersive player (spec 18) — never rebuilt here.
// Reuses window.LV_COURSE / LV_MODS / LV_STAGE / LV_TEXT.
// ════════════════════════════════════════════════════════════
const { useState: useLzS } = React;

const LzI = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  prev:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6 5v14M20 5v14l-11-7z"/></svg>,
  next:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M18 5v14M4 5v14l11-7z"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  list:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>,
  expand:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  video:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>,
  audio:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
  text:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 5h16M4 10h16M4 15h11M4 20h7"/></svg>,
  practice:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/></svg>,
  live:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3"/><path d="M2 20c.4-3 2.8-5 6-5"/><path d="M15 5a5 5 0 0 1 0 8M18 3a8 8 0 0 1 0 12"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  download:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner,#fff)"/></svg>,
};
const LzTL = { video:'Video', audio:'Audio', text:'Reading', practice:'Practice', live:'Live circle', locked:'Live circle' };

function lzFlat() { const a=[]; window.LV_MODS.forEach(m=>m.lessons.forEach(l=>a.push({...l, mod:m.n, modTitle:m.title}))); return a; }

// ── the contents rail (rendered inside the drawer) ──
function LzRail({ activeId, onPick }) {
  const c = window.LV_COURSE;
  return (
    <>
      <div className="lv-drawer-head">
        <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=120&h=120&fit=crop" alt="" />
        <div><div className="t">{c.title}</div><div className="m">7 of 18 done · 38%</div></div>
        <button className="close" onClick={()=>onPick(null)} aria-label="Close"><LzI.x /></button>
      </div>
      <div className="lv-rail">
        {window.LV_MODS.map(m=>(
          <div key={m.n}>
            <div className="lv-rmod-head"><span className="n">Module {m.n}</span> · {m.title}</div>
            {m.lessons.map(l=>{
              const cur = l.id===activeId;
              const st = cur ? 'current' : l.state==='done' ? 'done' : l.state==='live-ahead' ? 'live-ahead' : m.n===4 && l.state==='ahead' ? 'locked' : 'ahead';
              const TI = LzI[l.type] || LzI.video;
              const lockedRow = st==='locked';
              return (
                <button key={l.id} className={"lv-rlesson "+st} onClick={()=>!lockedRow && onPick(l.id)} disabled={lockedRow}>
                  <span className={"lv-rl-dot "+st}>{st==='done'?<LzI.check />:st==='current'?<LzI.play />:st==='live-ahead'?<LzI.live />:st==='locked'?<LzI.lock />:<LzI.lock />}</span>
                  <span className="lv-rl-mid"><span className="lv-rl-title">{l.title}</span><span className="lv-rl-meta"><TI />{LzTL[l.type]} · {l.dur}</span></span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}

function LzSkeleton() {
  return (
    <div className="lv">
      <div className="lv-head"><div className="lv-sk" style={{width:96,height:34,borderRadius:100}} /><div style={{flex:1}}><div className="lv-sk" style={{width:'45%',height:11,marginBottom:7}} /><div className="lv-sk" style={{width:'68%',height:15}} /></div><div className="lv-sk" style={{width:34,height:34,borderRadius:'50%'}} /></div>
      <div className="lv-stage dark" style={{padding:18}}>
        <div className="lv-sk" style={{width:'100%',aspectRatio:'16/9',borderRadius:16,marginTop:0}} />
        <div className="lv-sk" style={{width:'70%',height:22,borderRadius:8,margin:'18px 0 10px'}} />
        <div className="lv-sk" style={{width:'40%',height:14,borderRadius:8}} />
      </div>
      <div className="lv-bar"><div className="lv-sk" style={{width:54,height:40,borderRadius:14}} /><div className="lv-sk" style={{width:90,height:46,borderRadius:100}} /><div className="lv-sk" style={{flex:1,height:50,borderRadius:100}} /></div>
    </div>
  );
}

function LessonView({ type='video', last=false, loading=false, drawer=false, done=false, withdrawn=false, offline=false, immersive=false }) {
  if (loading) return <LzSkeleton />;
  const c = window.LV_COURSE, lessons = lzFlat();
  const pickId = { video:'1.1', audio:'1.2', text:'2.3', practice:'2.4', live:'2.5', locked:'4.3', complete:'4.5' }[type] || '2.4';
  const initId = last ? '4.5' : pickId;
  const initStage = last ? 'complete' : type;

  const [dOpen, setDOpen] = useLzS(drawer);
  const [picked, setPicked] = useLzS(initId);
  const [stageType, setStageType] = useLzS(initStage);
  const [playing, setPlaying] = useLzS(false);
  const [isDone, setIsDone] = useLzS(done);
  const [launch, setLaunch] = useLzS(immersive ? { title: (lessons.find(l=>l.id===initId)||lessons[0]).title, cover: window.LV_STAGE.video.cover } : null); // {title, cover}

  const lesson = lessons.find(l=>l.id===picked) || lessons[0];
  const idx = lessons.findIndex(l=>l.id===picked);
  const next = lessons[idx+1] || lessons[idx];
  const nextLabel = `${next.id} · ${next.title}`;
  const TI = LzI[lesson.type] || LzI.video;
  const s = window.LV_STAGE[lesson.type] || {};
  const completable = ['video','audio','text','practice'].includes(stageType);

  const onPick = (id)=>{ if(id==null){ setDOpen(false); return; } const l=lessons.find(x=>x.id===id); setPicked(id); setStageType(l.type); setPlaying(false); setIsDone(l.state==='done'); setDOpen(false); };
  const goImmersive = (title, cover)=> setLaunch({ title, cover });

  // progress ring (38%)
  const R=15, CIRC=2*Math.PI*R, off=CIRC*(1-0.38);

  return (
    <div className="lv">
      {/* persistent header */}
      <div className="lv-head">
        <button className="lv-back"><LzI.back />Course</button>
        <div className="lv-head-mid">
          <div className="lv-crumb"><span className="t"><TI />{LzTL[lesson.type]}</span><span className="sep">·</span>{lesson.dur}</div>
          <div className="lv-head-title">{lesson.title}</div>
        </div>
        <svg className="lv-head-prog" viewBox="0 0 34 34"><circle className="lv-ring-bg" cx="17" cy="17" r={R} /><circle className="lv-ring-fg lv-ring" cx="17" cy="17" r={R} strokeDasharray={CIRC} strokeDashoffset={off} /><text className="lv-head-pct" x="17" y="20.5" textAnchor="middle">38%</text></svg>
      </div>

      {withdrawn && (
        <div className="lv-withdrawn">
          <span className="dot" />
          <div className="tx"><strong>Marc has taken this course down to rework it.</strong> You can finish what's here until Sun 8 Jun, and your progress stays yours. A refund for the unfinished part — £48.00 — is already on its way to your card.</div>
        </div>
      )}

      {/* ── type-aware stage ── */}
      {stageType==='video' && (
        <div className="lv-stage dark">
          <div className="lv-video">
            <div className="lv-video-frame">
              <img src={s.cover} alt="" />
              {!playing && <button className="lv-video-play" onClick={()=>setPlaying(true)} aria-label="Play"><LzI.play /></button>}
              <button className="lv-video-expand" onClick={()=>goImmersive(lesson.title, s.cover)} aria-label="Expand to player"><LzI.expand /></button>
              <div className="lv-video-ctrl">
                <div className="lv-vc-bar"><div className="lv-vc-fill" style={{width:s.pct+'%'}} /></div>
                <div className="lv-vc-row"><button className="pp" onClick={()=>setPlaying(p=>!p)}>{playing?<LzI.pause />:<LzI.play />}</button><span className="lv-vc-time">{s.elapsed} / {s.total}</span></div>
              </div>
            </div>
          </div>
          <div className="lv-stage-cap"><div className="lv-cap-title">{lesson.title}</div><div className="lv-cap-by"><img src={c.portrait} alt="" />with {c.who}{offline && <> · <span style={{display:'inline-flex',alignItems:'center',gap:4}}><LzI.download style={{width:13,height:13}} />downloaded</span></>}</div></div>
          <div style={{flex:1}} />
        </div>
      )}

      {stageType==='audio' && (
        <div className="lv-stage calm"><div className="lv-center"><div className="lv-audio">
          <div className="lv-audio-orb"><img src={s.cover} alt="" /><button className="lv-audio-expand" onClick={()=>goImmersive(lesson.title, s.cover)} aria-label="Expand to player"><LzI.expand /></button></div>
          <div className="lv-audio-kicker">Audio practice</div>
          <div className="lv-audio-title">{lesson.title}</div>
          <div className="lv-audio-by">with {c.who}</div>
          <div className="lv-audio-bar"><div className="lv-audio-fill" style={{width:s.pct+'%'}} /></div>
          <div className="lv-audio-time"><span>{s.elapsed}</span><span>{s.total}</span></div>
          <div className="lv-audio-ctrls"><button className="skip"><LzI.prev /></button><button className="pp" onClick={()=>setPlaying(p=>!p)}>{playing?<LzI.pause />:<LzI.play />}</button><button className="skip"><LzI.next /></button></div>
        </div></div></div>
      )}

      {stageType==='text' && (
        <div className="lv-stage read"><div className="lv-read">
          <div className="lv-read-cover"><img src={s.cover} alt="" /></div>
          <div className="lv-read-kicker">Reading · {lesson.dur}</div>
          <h1>{lesson.title}</h1>
          <div className="lv-read-by"><img src={c.portrait} alt="" />by <em>{c.who}</em></div>
          {window.LV_TEXT.map((p,i)=><p key={i}>{p}</p>)}
        </div></div>
      )}

      {stageType==='practice' && (
        <div className="lv-stage calm"><div className="lv-center"><div className="lv-practice">
          <div className="lv-practice-card"><img src={s.cover} alt="" /><button className="lv-practice-play" onClick={()=>goImmersive(lesson.title, s.cover)}><LzI.play />Play guidance · 12 min</button></div>
          <div className="lv-practice-kicker">Practice</div>
          <div className="lv-practice-title">{lesson.title}</div>
          <div className="lv-practice-steps">
            <div className="lv-practice-step"><span className="n">1</span>Stand softly, feet hip-width, and let your arms hang.</div>
            <div className="lv-practice-step"><span className="n">2</span>Breathe in for four, and let the exhale be twice as long.</div>
            <div className="lv-practice-step"><span className="n">3</span>Repeat for ten rounds — Marc counts you through the audio.</div>
          </div>
        </div></div></div>
      )}

      {stageType==='live' && (
        <div className="lv-stage dark"><div className="lv-center"><div className="lv-live">
          <div className="lv-live-glow"><img src={c.portrait} alt="" /></div>
          <div className="lv-live-kicker"><span className="d" />Live circle · inside the course</div>
          <h2>{lesson.title.replace('Live circle · ','')}</h2>
          <div className="lv-live-when">Saturday 31 May · 7:00pm GMT</div>
          <div className="lv-live-sub">Not a recording — a scheduled hour where the cohort breathes together. The room opens 10 minutes before.</div>
          <button className="lv-live-cta"><LzI.cal />Opens in 3 days</button>
          <button className="lv-live-add">Add to calendar</button>
        </div></div></div>
      )}

      {stageType==='locked' && (
        <div className="lv-stage dark"><div className="lv-center"><div className="lv-live">
          <div className="lv-live-glow locked"><LzI.lock /></div>
          <div className="lv-live-kicker"><span className="d" />Not yet</div>
          <h2>{lesson.title.replace('Live circle · ','')}</h2>
          <div className="lv-live-when">Unlocks Sat 14 Jun · 7:00pm GMT</div>
          <div className="lv-live-sub">This circle is part of the final module — it opens with its scheduled date. Keep moving through the path and it'll be ready when the time comes.</div>
          <button className="lv-live-cta"><LzI.cal />Add to calendar</button>
        </div></div></div>
      )}

      {stageType==='complete' && (
        <div className="lv-stage dark"><div className="lv-center"><div className="lv-complete">
          <div className="lv-complete-seal"><LzI.star /></div>
          <div className="lv-complete-kicker">The arc is walked</div>
          <h1>You've completed <em>Breath &amp; Body</em></h1>
          <p>Eighteen lessons, four modules, two circles. You've earned your credential — a record of the work you did, not a grade.</p>
          <button className="lv-complete-cta"><LzI.star style={{width:15,height:15}} />View your credential</button>
        </div></div></div>
      )}

      {/* ── thumb-zone: Contents · Mark done · a quiet Up next ── */}
      <div className="lv-bar">
        <button className="lv-bar-contents" onClick={()=>setDOpen(true)} aria-label="Contents"><LzI.list /></button>
        {completable && (
          <button className={"lv-bar-done"+(isDone?' checked':'')} onClick={()=>setIsDone(d=>!d)}><span className="tk"><LzI.check /></span>{isDone?'Done':'Mark done'}</button>
        )}
        <button className="lv-bar-next" onClick={()=>onPick(next.id)}>
          <div className="mid"><span className="l">{stageType==='complete' ? 'Course complete' : 'Up next'}</span>{!completable && <span className="t">{stageType==='complete' ? 'Back to My Learning' : nextLabel}</span>}</div>
          <span className="go"><LzI.arrR /></span>
        </button>
      </div>

      {/* ── contents drawer (the rail) ── */}
      <div className={"lv-drawer-scrim"+(dOpen?' open':'')} onClick={()=>setDOpen(false)}>
        <div className="lv-drawer" onClick={e=>e.stopPropagation()}>
          <div className="lv-drawer-grip" />
          <LzRail activeId={picked} onPick={onPick} />
        </div>
      </div>

      {/* ── expand → immersive player handoff ── */}
      {launch && (
        <div className="lv-launch" onClick={()=>{ setLaunch(null); setPlaying(true); }}>
          <div className="lv-launch-orb"><img src={launch.cover} alt="" /></div>
          <span className="lv-launch-eye"><span className="b" />opening the player</span>
          <div className="lv-launch-t">{launch.title}</div>
          <div className="lv-launch-sub">going fully immersive · the course holds your place · tap to continue</div>
        </div>
      )}
    </div>
  );
}
window.LessonView = LessonView;
