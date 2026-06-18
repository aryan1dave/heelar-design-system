/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Course home v3 · "continue, then the path"
// Sequential course: a cinematic Continue hero (next lesson) + a
// peek at what follows + collapsible module path to roam.
// States: progress · fresh · complete · loading.
// ════════════════════════════════════════════════════════════
const { useState: useChS } = React;
const CIco = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  share:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  chev:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  video:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>,
  audio:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
  text:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 5h16M4 10h16M4 15h11M4 20h7"/></svg>,
  practice:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/></svg>,
  live:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3"/><path d="M2 20c.4-3 2.8-5 6-5"/><path d="M15 5a5 5 0 0 1 0 8M18 3a8 8 0 0 1 0 12"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  starLine:(p={})=><svg viewBox="0 0 1024 1024" fill="none" stroke="currentColor" strokeWidth="30" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};
const TL = { video:'Video', audio:'Audio', text:'Reading', practice:'Practice', live:'Live circle' };
const VERB = { video:'Watch', audio:'Listen', text:'Read', practice:'Practise', live:'Join' };
// type-aware "up next" variants (edge cases: next isn't always a video)
const NEXTS = {
  practice:{ n:'2.4', title:'A morning practice', type:'practice', dur:'12 min', blurb:'A short standing practice to carry the breath into your day.' },
  audio:   { n:'2.4', title:'Yoga nidra for the breath body', type:'audio', dur:'22 min', blurb:'Lie back — Marc guides a long, slow scan of the breath.' },
  text:    { n:'2.3', title:'Reading the nervous system', type:'text', dur:'7 min read', blurb:'A short field guide to what your breath is telling you.' },
  live:    { n:'2.5', title:'Live circle · breathing together', type:'live', dur:'Sat 31 May · 7pm', blurb:'A scheduled hour where the cohort breathes as one — join from here when it’s time.' },
};
const HERO_IMG = {
  practice:'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=1000&h=620&fit=crop',
  video:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1000&h=620&fit=crop',
  audio:'https://images.unsplash.com/photo-1511295742362-92c96b1cf484?w=1000&h=620&fit=crop',
  text:'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1000&h=620&fit=crop',
  live:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=1000&h=620&fit=crop',
};
const THUMB = {
  video:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=160&h=160&fit=crop',
  audio:'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=160&h=160&fit=crop',
  text:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=160&h=160&fit=crop',
  practice:'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=160&h=160&fit=crop',
  live:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=160&h=160&fit=crop',
};

function ModRow({ m, open, onToggle }) {
  const total = m.lessons.length, done = m.lessons.filter(x=>x.state==='done').length;
  return (
    <div className={"ch-mod " + m.state + (open ? ' open' : '')}>
      <button className="ch-mod-head" onClick={onToggle}>
        <span className="ch-mod-num">{m.state === 'done' ? <CIco.check /> : m.n}</span>
        <span className="ch-mod-info">
          <span className="ch-mod-eyebrow">{m.state==='current'?'You are here':m.state==='done'?'Complete':'Up ahead'}</span>
          <span className="ch-mod-title">{m.title}</span>
        </span>
        <span className="ch-mod-right"><span className="ch-mod-count">{done}/{total}</span><span className="ch-mod-chev"><CIco.chev /></span></span>
      </button>
      <div className="ch-mod-lessons">
        {m.lessons.map(l => { const TI = CIco[l.type] || CIco.video; return (
          <button key={l.id} className={"ch-lesson " + l.state} disabled={l.state==='gone'}>
            <span className={"ch-l-dot " + l.state}>{l.state==='done'?<CIco.check />:l.state==='next'?<CIco.play />:l.state==='live'?<CIco.live />:<CIco.lock />}</span>
            <span className="ch-l-mid">
              <span className="ch-l-title">{l.title}</span>
              <span className="ch-l-meta">{l.state==='gone' ? <span className="ch-l-gone">{l.note}</span> : <><span className={"ch-l-type "+l.type}><TI />{TL[l.type]}</span>· {l.dur}{l.free && <span className="ch-l-free">Free</span>}</>}</span>
            </span>
            {l.state==='next' && <span className="ch-l-tag">Up next</span>}
            {l.state==='gone' && <span className="ch-l-tag gone">Unavailable</span>}
          </button>
        ); })}
      </div>
    </div>
  );
}

function CourseHome({ viewport = 'desktop', mode = 'progress', nextType = 'practice', preview = false }) {
  const isMobile = viewport === 'mobile';
  const c = window.CH_COURSE, nx = (window.NEXTS && window.NEXTS[nextType]) || NEXTS[nextType] || NEXTS.practice;
  const fresh = mode==='fresh', complete = mode==='complete', loading = mode==='loading', withdrawn = mode==='withdrawn';
  const pct = complete?100:fresh?0:c.pct, done = complete?c.total:fresh?0:c.done;
  const [open, setOpen] = useChS(fresh ? 'm1' : 'm2');
  const NxI = CIco[nx.type] || CIco.play;

  if (loading) return (
    <div className={"ch-host"+(isMobile?' is-mobile':'')}>
      <div className="ch-page" style={{ paddingTop:64 }}>
        <div className="ch-sk" style={{ height:34, width:'55%', marginBottom:20 }} />
        <div className="ch-sk" style={{ height:420, borderRadius:26 }} />
        <div style={{ display:'flex', flexDirection:'column', gap:12, marginTop:30 }}>{[0,1,2,3].map(i=><div key={i} className="ch-sk" style={{ height:72, borderRadius:18 }} />)}</div>
      </div>
    </div>
  );

  return (
    <div className={"ch-host"+(isMobile?' is-mobile':'')}>
      <div className="ch-topbar">
        <button className="ch-back"><CIco.back />My Learning</button>
        <div className="ch-host-tools"><button className="ch-tool"><CIco.heart /></button><button className="ch-tool"><CIco.share /></button></div>
      </div>
      <div className="ch-id">
        <div className="ch-id-eye"><span className="che-dot" />Course<span className="che-sep">·</span>with {c.who}</div>
        <div className="ch-id-title">{c.title}</div>
        <div className="ch-id-row">
          <span className="ch-id-prac"><img src={c.portrait} alt="" /><span>{c.whoMod}</span></span>
          <span className="ch-id-prog">
            <span className="ch-id-bar"><span className="ch-id-bar-fill" style={{ width:pct+'%' }} /></span>
            <span className="ch-id-prog-t"><strong>{done} of {c.total}</strong> · {pct}%</span>
          </span>
        </div>
      </div>

      <div className="ch-page">
        {withdrawn && (
          <div className="ch-withdrawn">
            <span className="ch-withdrawn-mark"><CIco.starLine /></span>
            <div className="ch-withdrawn-body">
              <div className="ch-withdrawn-t">{c.who} has taken this course down to rework it</div>
              <p className="ch-withdrawn-p">You can finish what's here until <strong>14 July</strong>, and your progress stays yours. A refund for the unfinished part — <strong>£32</strong> — is already on its way.</p>
            </div>
          </div>
        )}
        {/* CONTINUE HERO */}
        <div className={"ch-hero" + (complete ? ' complete' : '')}>
          <div className="ch-hero-bg"><img src={complete ? c.cover : fresh ? HERO_IMG.video : (HERO_IMG[nx.type]||HERO_IMG.practice)} alt="" /></div>
          <div className="ch-hero-aura" />
          <span className="ch-hero-badge"><span className="chb-dot" />{complete?'Course complete':fresh?'Begin here':'Continue · Module 2'}</span>
          {!complete && <span className="ch-hero-play"><NxI fill={nx.type==='video'||nx.type==='audio'||nx.type==='practice'?'currentColor':'none'} stroke={nx.type==='text'||nx.type==='live'?'currentColor':'none'} /></span>}
          <div className="ch-hero-body">
            {complete ? (
              <>
                <div className="ch-hero-eye">The arc is walked</div>
                <div className="ch-hero-title">You finished <em>Breath &amp; Body</em></div>
                <div className="ch-hero-meta">All 18 lessons behind you. It stays yours to return to, any time.</div>
                <button className="ch-hero-cta"><CIco.play />Replay a lesson</button>
              </>
            ) : (
              <>
                <div className="ch-hero-eye"><span className="ch-hero-type">{fresh?<CIco.video />:<NxI />}{fresh?'Video · Lesson 1.1':`${TL[nx.type]} · Lesson ${nx.n}`}</span></div>
                <div className="ch-hero-title">{fresh ? 'Why we hold the breath' : nx.title}</div>
                <div className="ch-hero-meta">{fresh ? '8 min · a calm way in — no streak to keep' : `${nx.dur} · ${nx.blurb}`}</div>
                <button className="ch-hero-cta"><NxI fill={nx.type==='text'||nx.type==='live'?'none':'currentColor'} stroke={nx.type==='text'||nx.type==='live'?'currentColor':'none'} />{fresh?'Begin the course':VERB[nx.type]}</button>
              </>
            )}
          </div>
        </div>

        {/* ABOUT */}
        <div className="ch-about">
          <div className="ch-about-eye">About this course</div>
          <p>{c.about}</p>
          <div className="ch-about-facts">
            <span><strong>{c.total}</strong> lessons</span>
            <span><strong>4</strong> modules</span>
            <span>{c.hours}</span>
            <span>{c.level}</span>
            <span className="caf-cred"><CIco.starLine style={{ width:13, height:13 }} />Credential on completion</span>
          </div>
        </div>

        {/* THEN peek */}
        {!complete && (
          <div className="ch-then">
            <div className="ch-then-l">Then comes</div>
            <div className="ch-then-row">
              <button className="ch-then-card">
                <span className="ch-then-thumb live"><img src={THUMB.live} alt="" /></span>
                <span className="ch-then-info"><span className="ch-then-t">Live circle · breathing together</span><span className="ch-then-m live"><CIco.live />Sat 31 May · 7pm</span></span>
              </button>
              <button className="ch-then-card">
                <span className="ch-then-thumb"><img src={THUMB.video} alt="" /></span>
                <span className="ch-then-info"><span className="ch-then-t">When breath catches</span><span className="ch-then-m"><CIco.video />Video · 9 min</span></span>
              </button>
            </div>
          </div>
        )}

        {/* THE PATH */}
        <div className="ch-path">
          <div className="ch-path-head"><h2>The <em>path</em></h2><span className="cph-meta">4 modules · {c.total} lessons · sequential</span></div>
          <div className="ch-mods">
            {window.CH_MODULES.map(m => <ModRow key={m.id} m={m} open={open===m.id} onToggle={() => setOpen(open===m.id?null:m.id)} />)}
          </div>
        </div>

        {/* CREDENTIAL */}
        <div className={"ch-cred"+(complete?'':' locked')}>
          <span className="ch-cred-seal">{complete?<CIco.star />:<CIco.starLine />}</span>
          <div className="ch-cred-info">
            <div className="ch-cred-eye">{complete?'Earned':'At the end of the path'}</div>
            <div className="ch-cred-t">{complete?<>Your <em>credential</em> is ready</>:<>A <em>verifiable credential</em></>}</div>
            <div className="ch-cred-p">{complete?`“${c.credential}” — a record of the work you did, not a grade.`:'Finish the path and earn a record of the work — not a score, not a grade.'}</div>
          </div>
          {complete && <button className="ch-cred-btn">View credential</button>}
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { CourseHome });
