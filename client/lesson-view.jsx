/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Lesson view (LMS leaf). Persistent header + rail; a
// type-aware centre stage. Stay in the course, swap the centre.
// states: video · audio · text · practice · live · complete · loading.
// ════════════════════════════════════════════════════════════
const { useState: useLvS } = React;
const VIco = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  prev:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6 5v14M20 5v14l-11-7z"/></svg>,
  next:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M18 5v14M4 5v14l11-7z"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  list:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>,
  video:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>,
  audio:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
  text:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 5h16M4 10h16M4 15h11M4 20h7"/></svg>,
  practice:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/></svg>,
  live:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3"/><path d="M2 20c.4-3 2.8-5 6-5"/><path d="M15 5a5 5 0 0 1 0 8M18 3a8 8 0 0 1 0 12"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};
const TL = { video:'Video', audio:'Audio', text:'Reading', practice:'Practice', live:'Live circle' };

// flatten lessons; compute index helpers
function flat() { const a=[]; window.LV_MODS.forEach(m=>m.lessons.forEach(l=>a.push({...l, mod:m.n, modTitle:m.title}))); return a; }

function Rail({ activeId, onPick }) {
  const c = window.LV_COURSE;
  return (
    <div className="lv-rail">
      <div className="lv-rail-head">
        <div className="lv-rail-course"><img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=120&h=120&fit=crop" alt="" /><div><div className="lv-rail-course-t">{c.title}</div><div className="lv-rail-course-m">7 of 18 · 38%</div></div></div>
      </div>
      <div className="lv-rail-mods">
        {window.LV_MODS.map(m => (
          <div key={m.n} className="lv-rmod">
            <div className="lv-rmod-head"><span className="lrm-n">Module {m.n}</span> · {m.title}</div>
            {m.lessons.map(l => {
              const cur = l.id === activeId;
              const st = cur ? 'current' : l.state === 'done' ? 'done' : l.state === 'live-ahead' ? 'live-ahead' : 'ahead';
              const TI = VIco[l.type] || VIco.video;
              return (
                <button key={l.id} className={"lv-rlesson " + (cur ? 'current' : l.state === 'done' ? 'done' : 'ahead')} onClick={() => onPick(l.id)}>
                  <span className={"lv-rl-dot " + st}>{st==='done'?<VIco.check />:st==='current'?<VIco.play />:st==='live-ahead'?<VIco.live />:<VIco.lock />}</span>
                  <span className="lv-rl-mid"><span className="lv-rl-title">{l.title}</span><span className="lv-rl-meta"><TI />{TL[l.type]} · {l.dur}</span></span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function UpNext({ next, done }) {
  return (
    <div className="lv-upnext">
      <button className={"lv-upnext-done" + (done ? ' checked' : '')}><VIco.check />{done ? 'Done' : 'Mark done'}</button>
      <div className="lv-upnext-mid"><div className="lv-upnext-l">{done ? 'Lesson complete · up next' : 'Up next'}</div><div className="lv-upnext-t">{next}</div></div>
      <button className="lv-upnext-btn">{done ? 'Continue' : 'Next'}<VIco.arrR /></button>
    </div>
  );
}

function Stage({ type, lesson, last, done }) {
  const c = window.LV_COURSE, s = window.LV_STAGE[type] || {};
  if (last) return (
    <div className="lv-stage live-stage">
      <div className="lv-center"><div className="lv-complete">
        <div className="lv-complete-seal"><VIco.star /></div>
        <div className="lv-complete-kicker">The arc is walked</div>
        <h1>You've completed <em>Breath &amp; Body</em></h1>
        <p>Eighteen lessons, four modules, two circles. You've earned your credential — a record of the work you did, not a grade.</p>
        <button className="lv-complete-cta"><VIco.star style={{width:15,height:15}} />View your credential</button>
      </div></div>
    </div>
  );
  if (type === 'video') return (
    <div className="lv-stage dark">
      <div className="lv-video">
        <div className="lv-video-frame"><img src={s.cover} alt="" /><span className="lv-video-play"><VIco.play /></span>
          <div className="lv-video-ctrl"><div className="lv-vc-bar"><div className="lv-vc-fill" style={{width:s.pct+'%'}} /></div><div className="lv-vc-row"><VIco.play /><span className="lv-vc-time">{s.elapsed} / {s.total}</span></div></div>
        </div>
      </div>
      <div className="lv-stage-cap"><div className="lv-cap-title">{lesson.title}</div><div className="lv-cap-by"><img src={c.portrait} alt="" />with {c.who}</div></div>
      <UpNext next="2.5 · Live circle · breathing together" done={done} />
    </div>
  );
  if (type === 'audio') return (
    <div className="lv-stage calm">
      <div className="lv-center"><div className="lv-audio">
        <div className="lv-audio-orb"><img src={s.cover} alt="" /></div>
        <div className="lv-audio-kicker">Audio practice</div>
        <div className="lv-audio-title">{lesson.title}</div>
        <div className="lv-audio-by">with {c.who}</div>
        <div className="lv-audio-bar"><div className="lv-audio-fill" style={{width:s.pct+'%'}} /></div>
        <div className="lv-audio-time"><span>{s.elapsed}</span><span>{s.total}</span></div>
        <div className="lv-audio-ctrls"><button className="lac-skip"><VIco.prev /></button><button className="lac-play"><VIco.pause /></button><button className="lac-skip"><VIco.next /></button></div>
      </div></div>
      <div className="lv-foot"><UpNext next="2.5 · Live circle · breathing together" /></div>
    </div>
  );
  if (type === 'text') return (
    <div className="lv-stage read">
      <div className="lv-read">
        <div className="lv-read-cover"><img src={s.cover} alt="" /></div>
        <div className="lv-read-kicker">Reading · 7 min</div>
        <h1>{lesson.title}</h1>
        <div className="lv-read-by"><img src={c.portrait} alt="" />by <em>{c.who}</em></div>
        {window.LV_TEXT.map((p,i) => <p key={i}>{p}</p>)}
        <UpNext next="2.4 · A morning practice" />
      </div>
    </div>
  );
  if (type === 'practice') return (
    <div className="lv-stage calm">
      <div className="lv-center"><div className="lv-practice">
        <div className="lv-practice-card"><img src={s.cover} alt="" /><span className="lv-practice-play"><VIco.play />Play guidance · 12 min</span></div>
        <div className="lv-practice-kicker">Practice</div>
        <div className="lv-practice-title">{lesson.title}</div>
        <div className="lv-practice-steps">
          <div className="lv-practice-step"><span className="lps-n">1</span>Stand softly, feet hip-width, and let your arms hang.</div>
          <div className="lv-practice-step"><span className="lps-n">2</span>Breathe in for four, and let the exhale be twice as long.</div>
          <div className="lv-practice-step"><span className="lps-n">3</span>Repeat for ten rounds — Marc counts you through the audio.</div>
        </div>
      </div></div>
      <div className="lv-foot"><UpNext next="2.5 · Live circle · breathing together" /></div>
    </div>
  );
  if (type === 'live') return (
    <div className="lv-stage live-stage">
      <div className="lv-center"><div className="lv-live">
        <div className="lv-live-glow"><img src={c.portrait} alt="" /></div>
        <div className="lv-live-kicker"><span className="llk-dot" />Live circle · inside the course</div>
        <h2>{lesson.title.replace('Live circle · ','')}</h2>
        <div className="lv-live-when">Saturday 31 May · 7:00pm GMT</div>
        <div className="lv-live-sub">Not a recording — a scheduled hour where the cohort breathes together. The room opens 10 minutes before.</div>
        <button className="lv-live-cta far"><VIco.cal />Opens in 3 days</button>
        <button className="lv-live-add">Add to calendar</button>
      </div></div>
    </div>
  );
  if (type === 'locked') return (
    <div className="lv-stage live-stage">
      <div className="lv-center"><div className="lv-live">
        <div className="lv-live-glow" style={{ display:'grid', placeItems:'center', background:'rgba(255,255,255,.08)' }}><VIco.lock style={{ width:40, height:40, stroke:'rgba(255,255,255,.6)' }} /></div>
        <div className="lv-live-kicker"><span className="llk-dot" />Not yet</div>
        <h2>{lesson.title.replace('Live circle · ','')}</h2>
        <div className="lv-live-when">Unlocks Sat 14 Jun · 7:00pm GMT</div>
        <div className="lv-live-sub">This circle is part of the final module — it opens with its scheduled date. Keep moving through the path and it'll be ready when the time comes.</div>
        <button className="lv-live-cta far"><VIco.cal />Add to calendar</button>
      </div></div>
    </div>
  );
  return null;
}

function LessonView({ viewport = 'desktop', type = 'video', last = false, loading = false, drawer = false, done = false, withdrawn = false, preview = false }) {
  const isMobile = viewport === 'mobile';
  const lessons = flat();
  // pick a representative lesson per type for the demo
  const pickId = { video:'1.1', audio:'1.2', text:'2.3', practice:'2.4', live:'2.5', locked:'4.3' }[type] || '2.4';
  const activeId = last ? '4.5' : pickId;
  const lesson = lessons.find(l => l.id === activeId) || lessons[0];
  const [dOpen, setDOpen] = useLvS(drawer);
  const [picked, setPicked] = useLvS(activeId);
  const TI = VIco[lesson.type] || VIco.video;

  if (loading) return (
    <div className={"lv-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="lv-header"><div className="lv-sk" style={{width:120,height:34,borderRadius:100}} /><div style={{flex:1}}><div className="lv-sk" style={{width:'40%',height:13,marginBottom:6}} /><div className="lv-sk" style={{width:'25%',height:11}} /></div></div>
      <div className="lv-body">
        <div className="lv-stage dark"><div className="lv-sk" style={{width:'100%',maxWidth:980,margin:'0 auto',aspectRatio:'16/9',borderRadius:18}} /></div>
        {!isMobile && <div className="lv-rail" style={{padding:16}}>{[0,1,2,3,4].map(i=><div key={i} className="lv-sk" style={{height:46,marginBottom:10}} />)}</div>}
      </div>
    </div>
  );

  return (
    <div className={"lv-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="lv-header">
        <button className="lv-back"><VIco.back />Course</button>
        <div className="lv-head-mid">
          <div className="lv-head-crumb"><span className="lhc-type"><TI />{TL[lesson.type]}</span><span className="lhc-sep">·</span>{lesson.dur}<span className="lhc-sep">·</span>module {lesson.mod} of 4</div>
          <div className="lv-head-title">{lesson.title}</div>
        </div>
        <div className="lv-head-prog"><span className="lv-head-bar"><span className="lv-head-bar-fill" style={{width:'38%'}} /></span><span className="lv-head-pct">38%</span></div>
      </div>

      {withdrawn && (
        <div className="lv-withdrawn">
          <span className="lvw-dot" />
          <div className="lvw-text"><strong>Marc has taken this course down to rework it.</strong> You can finish what’s here until Sun 8 Jun, and your progress stays yours. A refund for the unfinished part — £48.00 — is already on its way to your card.</div>
          <button className="lvw-btn">Details in My Learning<VIco.arrR /></button>
        </div>
      )}

      <div className="lv-body">
        <Stage type={last ? 'video' : (type === 'locked' ? 'locked' : lesson.type)} lesson={lesson} last={last} done={done} />
        {!isMobile && <Rail activeId={picked} onPick={setPicked} />}
      </div>

      {isMobile && (
        <div className="lv-mobar">
          <button className="lv-mobar-contents" onClick={() => setDOpen(true)}><VIco.list />Contents</button>
          <span className="lv-mobar-pos"><strong>Lesson 8</strong> of 18</span>
          <button className="lv-mobar-next">Up next<VIco.arrR /></button>
        </div>
      )}
      {isMobile && (
        <div className={"lv-drawer-scrim" + (dOpen ? ' open' : '')} onClick={() => setDOpen(false)}>
          <div className="lv-drawer" onClick={e=>e.stopPropagation()}>
            <div className="lv-drawer-grip" />
            <div className="lv-drawer-head">{window.LV_COURSE.title} · contents</div>
            <Rail activeId={picked} onPick={(id)=>{setPicked(id);setDOpen(false);}} />
          </div>
        </div>
      )}
    </div>
  );
}
Object.assign(window, { LessonView });
