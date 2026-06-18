/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Course detail · NATIVE translation (Phase 4)
// Faithful translation of course-page-a.jsx + course-data.jsx onto the
// proven session pattern. A course is SELF-PACED (no time-slot). The
// centrepiece is the CURRICULUM with FREE PREVIEW lessons — tap a free
// lesson → an immersive player that bridges into enrolment. Booking is a
// bottom sheet: overview → plan → pay → start learning (lands in course
// home). Course accent = PURPLE. Reuses .sd/.bs + window.NIco.
//   props: avail = open | closed | paused | loading · booking = null|step
// ════════════════════════════════════════════════════════════
const { useState: useCNS, useRef: useCNR, useEffect: useCNE } = React;
const CI = window.NIco;
const CcX = {
  video:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,
  audio:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12h2l3-6 4 12 3-9 3 6h3"/></svg>,
  text:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 5h16M4 10h16M4 15h10M4 20h12"/></svg>,
  practice:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2a3 3 0 0 0-3 3v6h6V5a3 3 0 0 0-3-3zM5 22h14M8 22v-7M16 22v-7M8 15h8"/></svg>,
  live:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3"/><path d="M5 12a7 7 0 0 1 14 0M2 12a10 10 0 0 1 20 0"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>,
  inf:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 8a4 4 0 1 0 0 8c2 0 3-1.5 5-4s3-4 5-4a4 4 0 1 1 0 8c-2 0-3-1.5-5-4S9 8 7 8z"/></svg>,
  cert:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/></svg>,
  layers:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
  level:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 18h4M3 12h10M3 6h16"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  expand:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>,
};
const TYPE_IC = { video:CcX.video, audio:CcX.audio, text:CcX.text, practice:CcX.practice, live:CcX.live };

const CO = {
  prac:{ name:'Eira Lindqvist', modality:'Somatic teacher', place:'Stockholm', rating:'4.9', reviews:287, portrait:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240&h=240&fit=crop' },
  pillar:'Body',
  title:'The body before the breath',
  sub:'Eight weeks back into yourself',
  eyebrow:'Self-paced course',
  tagline:'A self-paced return to the body — its appetites, its tirednesses, its small daily intelligences. Eighteen lessons across four modules, two free to try before you enrol.',
  tags:['Somatic','Self-paced','Daily practice','Beginner-welcome'],
  weeks:8, lessons:18, hours:'5.5 hours', level:'Some practice',
  price:240, currency:'£',
  plans:[
    { id:'once', label:'Pay once', sub:'One payment, today', amt:240, per:null, best:true },
    { id:'three', label:'Spread over 3 months', sub:'3 monthly payments · cancel anytime', amt:82, per:'/mo' },
    { id:'six', label:'Spread over 6 months', sub:'6 monthly payments · cancel anytime', amt:42, per:'/mo' },
  ],
  gallery:[
    'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&h=1100&fit=crop',
    'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=600&fit=crop',
  ],
  intent:'We are most of us living a few inches above our own bodies. Not from a lack of care — from a lack of practice. This course is eight weeks of small, daily-doable returns. <strong>The body remembers; you just have to give it the time of day.</strong>',
  themes:[
    { h:'How it’s paced', b:'Eighteen lessons, four short modules, paced so a busy week can still hold them. Most lessons sit between five and fifteen minutes; a handful of audio practices sit a little longer.' },
    { h:'Nothing is graded', b:'Eira guides the whole arc — three live calls along the way, the rest pre-recorded so you can return to them in your own time. There is no exam. The point is the practice, and the practice is what you do when no one is watching.' },
    { h:'A gentle door', b:'If you’ve never done somatic work before, this is a gentle door. If you have, you’ll recognize the lineage — the slow, attentive kind, with daily-doable returns instead of weekend intensives.' },
  ],
  modules:[
    { t:'Arriving in the body', s:'The first return. Why we left, and what it costs.', lessons:[
      { num:'1.1', type:'video', title:'Why we left, why we return', dur:'9 min', free:true },
      { num:'1.2', type:'audio', title:'A first listening', dur:'14 min' },
      { num:'1.3', type:'text', title:'What “in your body” actually means', dur:'6 min read' },
      { num:'1.4', type:'practice', title:'Where in your day you’ve been gone', dur:'5 min' },
      { num:'1.5', type:'live', title:'Welcome circle — meet Eira', dur:'60 min' },
    ]},
    { t:'Listening to what’s there', s:'Sensation before story. Slowing what’s loud, hearing what’s quiet.', lessons:[
      { num:'2.1', type:'video', title:'Hunger, fatigue, and the bell of attention', dur:'12 min' },
      { num:'2.2', type:'audio', title:'The five-breath check-in', dur:'8 min' },
      { num:'2.3', type:'text', title:'On not labelling sensation', dur:'5 min read' },
      { num:'2.4', type:'audio', title:'A morning practice', dur:'18 min', free:true },
      { num:'2.5', type:'practice', title:'The body’s small refusals', dur:'5 min' },
    ]},
    { t:'Daily-doable returns', s:'How to weave this into a day that won’t slow down for you.', lessons:[
      { num:'3.1', type:'video', title:'Re-arriving at meals', dur:'11 min' },
      { num:'3.2', type:'audio', title:'A walking practice', dur:'15 min' },
      { num:'3.3', type:'text', title:'Tiredness as information', dur:'6 min read' },
      { num:'3.4', type:'live', title:'The middle-week check-in', dur:'60 min' },
    ]},
    { t:'Carrying it forward', s:'What to do when you forget. How the practice keeps holding.', lessons:[
      { num:'4.1', type:'video', title:'What to do when you forget', dur:'8 min' },
      { num:'4.2', type:'audio', title:'The longer practice', dur:'22 min' },
      { num:'4.3', type:'text', title:'A pocket reminder', dur:'4 min read' },
      { num:'4.4', type:'live', title:'Closing — what you’re taking with you', dur:'60 min' },
    ]},
  ],
  reactions:[
    { text:'I’ve taken three courses like this before. None of them stayed. Eira’s did. Six months later I’m still doing the morning practice. The lessons are short, slow, and never feel like homework.', name:'Sara', where:'London', hour:'completed eight weeks ago', when:'six months ago', rating:5, featured:true },
    { text:'I expected it to feel like school. It felt like a long letter from someone who knew me.', name:'Lucas', where:'Berlin', hour:'in module three', rating:5 },
    { text:'The two free lessons were already worth the price. The eighteen others have been a gift.', name:'Asha', where:'Mumbai', hour:'completed', rating:5 },
  ],
  receive:[
    { ic:'inf', t:'Lifetime access', b:'Yours to keep — learn at your own pace, return any time.' },
    { ic:'live', t:'Three live calls with Eira', b:'A welcome circle, a mid-week check-in, and a closing.' },
    { ic:'cert', t:'A verifiable credential', b:'Finish every lesson and the final reflection — a record of the work, not a grade.' },
    { ic:'envelope', t:'A gentle cadence', b:'A welcome on day 0, a settling-in note, a halfway check-in, a return note at two months.' },
  ],
};
window.CO = CO;
CO.freeCount = CO.modules.flatMap(m=>m.lessons).filter(l=>l.free).length;
CO.firstFree = (()=>{ for(const m of CO.modules){ for(const l of m.lessons){ if(l.free) return {...l, module:m.t}; } } })();
CO.secondFree = (()=>{ let seen=false; for(const m of CO.modules){ for(const l of m.lessons){ if(l.free){ if(seen) return {...l, module:m.t}; seen=true; } } } })();

// ─── the FREE LESSON PREVIEW player — type-aware, the bridge into enrolment ───
function CoursePreview({ lesson, state='play', onClose, onEnrol }) {
  const [playing, setPlaying] = useCNS(true);
  const [ended, setEnded] = useCNS(state==='ended');
  const type = lesson.type;
  const TEXT_EXCERPT = [
    'There is a difference between knowing where your body is and being in it. Most of us, most of the time, know — the way you know a city from a map.',
    'To be in the body is something else. It is the felt weight of the feet on the floor, the small tiredness behind the eyes you had been overriding since lunch, the breath that has been shallow for so long it stopped asking.',
    'This lesson is about the gap between those two — and the cheapest, slowest way across it.',
  ];
  return (
    <div className={"cp-player"+(type==='text'?' is-text':'')}>
      <img className="cp-bg" src={CO.gallery[0]} alt="" />
      <span className="cp-veil" />
      <div className="cp-top">
        <button className="cp-close" onClick={onClose}><CcX.x /></button>
        <span className="cp-free">{type==='live'?'A look inside':'Free preview'}</span>
      </div>

      <div className="cp-centre">
        {ended ? (
          <div className="cp-end">
            <span className="cp-end-mark"><CI.starN style={{width:30,height:30,color:'#fff'}} /></span>
            <div className="cp-end-title">That’s the free preview</div>
            <div className="cp-end-sub">If Eira’s pace suits you, there are eighteen more lessons inside — yours to keep.</div>
            <button className="cp-end-replay" onClick={()=>{ setEnded(false); setPlaying(true); }}>Replay this lesson</button>
          </div>
        ) : type==='audio' ? (
          <div className="cp-wave">{[...Array(34)].map((_,i)=><span key={i} style={{height:(24+62*Math.abs(Math.sin(i*0.9)))+'%', opacity: i/34<0.32?1:.4}} />)}</div>
        ) : type==='text' ? (
          <div className="cp-read">
            <div className="cp-read-eye"><CcX.text />{lesson.dur}</div>
            <h3 className="cp-read-title">{lesson.title}</h3>
            {TEXT_EXCERPT.map((p,i)=><p key={i} className="cp-read-p">{p}</p>)}
            <div className="cp-read-fade"><span className="cp-read-lock"><CcX.lock />The rest of this reading unlocks when you enrol</span></div>
          </div>
        ) : type==='practice' ? (
          <div className="cp-practice">
            <span className="cp-practice-ic"><CcX.practice /></span>
            <div className="cp-practice-eye">A practice · {lesson.dur}</div>
            <div className="cp-practice-prompt">“Where in your day did you leave your body behind? Name one moment — the meeting, the commute, the scroll. Just notice it.”</div>
            <div className="cp-practice-note">A taste of the prompt. The full guided practice — with Eira’s voice — unlocks when you enrol.</div>
          </div>
        ) : type==='live' ? (
          <div className="cp-live">
            <span className="cp-live-ic"><CcX.live /></span>
            <div className="cp-live-eye">A live call · not pre-recorded</div>
            <div className="cp-live-title">{lesson.title}</div>
            <div className="cp-live-note">This one happens live with Eira and the cohort — a welcome circle you join in real time. Can’t make it? It’s recorded for you. Joining opens when you enrol.</div>
          </div>
        ) : (
          <button className="cp-play" onClick={()=>setPlaying(p=>!p)}>{playing?<CcX.pause />:<CcX.play />}</button>
        )}
      </div>

      <div className="cp-foot">
        {(type==='video'||type==='audio') && !ended && (
          <>
            <div className="cp-scrub"><span className="cp-scrub-fill" style={{width:'32%'}} /></div>
            <div className="cp-times"><span>{type==='audio'?'5:48':'2:54'}</span><span>{lesson.dur}</span></div>
          </>
        )}
        <div className="cp-meta"><span className="cp-meta-type">{(TYPE_IC[type]||CcX.video)()}Lesson {lesson.num} · {lesson.module}</span></div>
        {!ended && <div className="cp-title">{lesson.title}</div>}
        <div className="cp-unlock">
          <div className="cp-unlock-text"><strong>A free preview.</strong> The full course unlocks when you enrol.</div>
          <button className="cp-unlock-btn" onClick={onEnrol}>Enrol · {CO.currency}{CO.price}<CI.arrR /></button>
        </div>
      </div>
    </div>
  );
}

// ─── inline mini-player — a free VIDEO/AUDIO lesson, framed & playable in place ───
function CoMiniPreview({ lesson, onExpand }) {
  const [playing, setPlaying] = useCNS(false);
  const audio = lesson.type==='audio';
  return (
    <div className={"co-mini"+(playing?' playing':'')+(audio?' audio':'')}>
      <img className="co-mini-bg" src={CO.gallery[0]} alt="" />
      <span className="co-mini-veil" />
      {playing && <button className="co-mini-fs" onClick={onExpand} aria-label="Open fullscreen"><CcX.expand /></button>}
      {audio && playing && <div className="co-mini-wave">{[...Array(28)].map((_,i)=><span key={i} style={{height:(22+60*Math.abs(Math.sin(i*0.9)))+'%', opacity:i/28<0.24?1:.45}} />)}</div>}
      <button className="co-mini-play" onClick={()=>setPlaying(p=>!p)} aria-label={playing?'Pause':'Play'}>{playing?<CcX.pause />:<CcX.play />}</button>
      <div className="co-mini-foot">
        <div className="co-mini-label">{(TYPE_IC[lesson.type]||CcX.video)()}Free {audio?'listen':'preview'} · Lesson {lesson.num}</div>
        <div className="co-mini-title">{lesson.title}</div>
        {playing
          ? <div className="co-mini-bar"><span className="co-mini-scrub"><span style={{width:'24%'}} /></span><span className="co-mini-time">2:08 · {lesson.dur}</span></div>
          : <div className="co-mini-hint">Tap to {audio?'listen':'play'} here · {lesson.dur}</div>}
      </div>
    </div>
  );
}

// ─── free-lesson card — for non-media free lessons (text / practice / live) ───
function CoFreeCard({ lesson, onOpen }) {
  const verb = lesson.type==='text' ? 'Read a free lesson' : lesson.type==='practice' ? 'Try a free practice' : lesson.type==='live' ? 'Look inside a live call' : 'Open a free lesson';
  return (
    <button className={"co-freecard "+lesson.type} onClick={onOpen}>
      <span className="co-freecard-ic">{(TYPE_IC[lesson.type]||CcX.text)()}</span>
      <span className="co-freecard-info">
        <span className="co-freecard-verb">{verb}</span>
        <span className="co-freecard-title">{lesson.title}</span>
        <span className="co-freecard-meta">Lesson {lesson.num} · {lesson.dur} · free</span>
      </span>
      <span className="co-freecard-go"><CI.arrR /></span>
    </button>
  );
}

function CourseDetail({ avail='open', booking=null, initScroll=null, demoPreview=null, freeMode='mixed', credential=true, onClose }) {
  const FREE_COUNTS = { mixed:2, audio:2, text:2, live:2, one:1, none:0 };
  const freeCount = FREE_COUNTS[freeMode] != null ? FREE_COUNTS[freeMode] : 2;
  const NUMWORD = ['No','One','Two','Three'];
  const freeWord = NUMWORD[freeCount] || freeCount;
  const receiveItems = credential ? CO.receive : CO.receive.filter(r=>r.ic!=='cert');
  const [scrolled, setScrolled] = useCNS(false);
  const [book, setBook] = useCNS(booking);
  const demoLesson = demoPreview ? (()=>{ const all=CO.modules.flatMap(m=>m.lessons.map(l=>({...l,module:m.t}))); if(demoPreview==='ended'){ const v=all.find(l=>l.type==='video'); return {...v,_ended:true}; } return all.find(l=>l.type===demoPreview)||all[0]; })() : null;
  const [preview, setPreview] = useCNS(demoLesson);
  const [openMod, setOpenMod] = useCNS(0);
  const [openTheme, setOpenTheme] = useCNS(0);
  const scRef = useCNR(null);
  useCNE(()=>{ if(!initScroll||!scRef.current) return; const el=scRef.current.querySelector(initScroll); if(el){ scRef.current.scrollTop=el.offsetTop-8; setScrolled(true); } },[initScroll]);
  const p = CO.prac;
  const onScroll = (e)=> setScrolled(e.currentTarget.scrollTop > 220);
  const openBook = ()=> setBook(avail==='closed'?'closed':avail==='paused'?null:'overview');
  const openPreview = (l)=> setPreview(l);
  const stars = (n)=> Array.from({length:5},(_,i)=><CI.star key={i} style={{width:13,height:13,color:i<n?'#F9A333':'var(--sand-300)'}} />);
  const featured = CO.reactions.find(r=>r.featured);
  const supporting = CO.reactions.filter(r=>!r.featured);

  if (avail==='loading') {
    return (
      <div className="sd co">
        <div className="sd-scroll"><div className="sd-skel-hero" /><div className="sd-skel-body"><div className="sd-skel-line w55" /><div className="sd-skel-line w90" /><div className="sd-skel-line w80" /><div className="sd-skel-byline"><span className="sd-skel-av" /><span className="sd-skel-line w45" style={{height:13}} /></div><div className="sd-skel-facts">{[0,1,2,3].map(i=><span key={i} className="sd-skel-chip" />)}</div><div className="sd-skel-block" /><div className="sd-skel-ribbon" /></div></div>
        <div className="sd-bookbar"><div className="sd-skel-price" /><div className="sd-skel-btn" /></div>
      </div>
    );
  }

  return (
    <div className="sd co">
      <div className={"sd-mini"+(scrolled?' vis':'')}>
        <button className="sd-mini-back" onClick={onClose}><CI.back /></button>
        <div className="sd-mini-info"><span className="sd-mini-title">{CO.title}</span><span className="sd-mini-meta">with {p.name} · {CO.currency}{CO.price}</span></div>
        <button className="sd-mini-save" aria-label="Save"><CI.save /></button>
      </div>

      <div className="sd-scroll" ref={scRef} onScroll={onScroll}>
        <div className="sd-hero">
          <img className="sd-hero-img" src={CO.gallery[0]} alt="" />
          <span className="sd-hero-scrim" />
          <div className="sd-hero-top"><button className="sd-fab" onClick={onClose}><CI.back /></button><div className="sd-fab-row"><button className="sd-fab" aria-label="Share"><CI.share /></button><button className="sd-fab" aria-label="Save"><CI.save /></button>{window.ReportFab && <window.ReportFab kind="course" />}</div></div>
          <button className="sd-hero-gallery"><CI.gallery /> {CO.gallery.length}</button>
          <div className="sd-hero-foot"><span className="sd-hero-pillar">{CO.pillar}</span></div>
        </div>

        <div className="sd-head">
          <div className="sd-eyebrow">{CO.eyebrow}<span className="sd-eye-dot" /><em>with {p.name}</em></div>
          <h1 className="sd-title">{CO.title}</h1>
          <div className="co-subtitle">{CO.sub}</div>
          <p className="sd-tagline">{CO.tagline}</p>
          <div className="sd-tags">{CO.tags.map((t,i)=><span key={i} className="sd-tag">{t}</span>)}</div>
          <div className="sd-byline"><img className="sd-byline-av" src={p.portrait} alt={p.name} /><div className="sd-byline-text"><span className="sd-byline-name">{p.name}</span><span className="sd-byline-mod">{p.modality} · {p.place}</span></div><div className="sd-byline-rating"><CI.star style={{width:13,height:13,color:'#F9A333'}} /><strong>{p.rating}</strong><em>· {p.reviews}</em></div></div>
          <div className="sd-facts">
            <div className="sd-fact"><CI.clock /><span><strong>{CO.weeks} weeks</strong></span></div>
            <div className="sd-fact"><CcX.layers /><span><strong>{CO.lessons} lessons</strong></span></div>
            <div className="sd-fact"><CcX.inf /><span><strong>Lifetime</strong> access</span></div>
            <div className="sd-fact"><CcX.level /><span>{CO.level}</span></div>
          </div>
        </div>

        {avail==='paused' && <div className="sd-gap"><span className="sd-gap-dot" /><div><div className="sd-gap-t">Eira is resting right now</div><div className="sd-gap-s">Enrolment is closed while she steps back. Follow to hear when it reopens — the two free lessons stay open meanwhile.</div></div></div>}
        {avail==='closed' && <div className="sd-gap"><span className="sd-gap-dot" /><div><div className="sd-gap-t">Enrolment is closed for now</div><div className="sd-gap-s">Eira opens this course in seasons, with a live cohort each time. The two free lessons stay open — add your name to hear when the next intake opens.</div></div></div>}

        {/* FREE PREVIEW — the centrepiece bridge (adapts to content type + count) */}
        {(()=>{
          const byNum=(n)=>{ for(const m of CO.modules){ for(const l of m.lessons){ if(l.num===n) return {...l, module:m.t}; } } };
          const presets={ mixed:['1.1','2.4'], audio:['2.4','1.3'], text:['1.3','1.4'], live:['1.5','1.1'], one:['1.1'], none:[] };
          const freeList=(presets[freeMode]||presets.mixed).map(byNum).filter(Boolean);
          const media=(l)=> l && (l.type==='video'||l.type==='audio');
          const toCurric=()=>{ const el=scRef.current&&scRef.current.querySelector('.co-curric'); if(el) scRef.current.scrollTo({top:el.offsetTop-8, behavior:'smooth'}); };
          if (freeList.length===0) return (
            <section className="co-preview-cta">
              <div className="co-pc-none">
                <div className="co-pc-eye"><CI.starN style={{width:13,height:13}} />What’s inside</div>
                <div className="co-pc-title">No free lesson on this one</div>
                <div className="co-pc-sub">Eira hasn’t opened a free lesson for this course — but the whole path is laid out below, and the first 7 days are fully refundable if it isn’t right for you.</div>
                <button className="co-pc-none-link" onClick={toCurric}>See everything inside<CI.arrR /></button>
              </div>
            </section>
          );
          return (
            <section className="co-preview-cta">
              <div className="co-pc-eye"><CI.starN style={{width:13,height:13}} />Eira recommends starting here</div>
              <div className="co-pc-title">{freeList.length>1?`${freeList.length} lessons`:'One lesson'}, <em>free to try</em></div>
              <div className="co-pc-sub">No account needed. Feel the pace and Eira’s voice before you decide.</div>
              <div className="co-pc-list">
                {media(freeList[0])
                  ? <CoMiniPreview lesson={freeList[0]} onExpand={()=>openPreview(freeList[0])} />
                  : <CoFreeCard lesson={freeList[0]} onOpen={()=>openPreview(freeList[0])} />}
                {freeList.slice(1).map((l,i)=>(
                  <button key={i} className="co-pc-lesson" onClick={()=>openPreview(l)}>
                    <span className="co-pc-play">{media(l)?<CcX.play />:(TYPE_IC[l.type]||CcX.text)()}</span>
                    <span className="co-pc-info"><span className="co-pc-l-title">{l.title}</span><span className="co-pc-l-meta">{(TYPE_IC[l.type]||CcX.video)()}Lesson {l.num} · {l.dur}</span></span>
                    <span className="co-pc-free">Free</span>
                  </button>
                ))}
              </div>
            </section>
          );
        })()}

        <section className="sd-letter">
          <div className="sd-sec-eye"><span className="sd-eye-line" />What this course is</div>
          <h2 className="sd-h2">A return, <em>at your own pace</em></h2>
          <p className="sd-letter-intent" dangerouslySetInnerHTML={{ __html: CO.intent }} />
          <div className="sd-letter-img"><img src={CO.gallery[1]} alt="" /><div className="sd-letter-sig"><img src={p.portrait} alt="" /><div><span className="sd-letter-sig-name">Eira</span><span className="sd-letter-sig-where">Stockholm · she guides the whole arc</span></div></div></div>
          <ul className="sd-themes">
            {CO.themes.map((t,i)=>(
              <li key={i} className={"sd-theme"+(openTheme===i?' open':'')}><button className="sd-theme-eye" onClick={()=>setOpenTheme(openTheme===i?-1:i)} aria-expanded={openTheme===i}><span className="sd-theme-num">{String(i+1).padStart(2,'0')}</span><span className="sd-theme-name">{t.h}</span><span className="sd-theme-chev" aria-hidden>+</span></button><div className="sd-theme-wrap"><p className="sd-theme-body">{t.b}</p></div></li>
            ))}
          </ul>
        </section>

        {/* THE CURRICULUM — modules accordion, free lessons playable */}
        <section className="co-curric">
          <div className="sd-sec-eye"><span className="sd-eye-line" />The path</div>
          <h2 className="sd-h2">{CO.modules.length} modules · <em>{CO.lessons} lessons</em></h2>
          <p className="sd-pace-lede">Each module builds gently on the last — no prerequisites. {freeCount>0 ? `The ${freeCount===1?'free lesson is':freeWord.toLowerCase()+' free lessons are'} open; the rest unlock when you enrol.` : 'Every lesson unlocks when you enrol.'}</p>
          <div className="co-mods">
            {CO.modules.map((m,i)=>{
              const free = m.lessons.filter(l=>l.free).length;
              return (
                <div key={i} className={"co-mod"+(openMod===i?' open':'')}>
                  <button className="co-mod-head" onClick={()=>setOpenMod(openMod===i?-1:i)} aria-expanded={openMod===i}>
                    <span className="co-mod-n">{i+1}</span>
                    <span className="co-mod-info"><span className="co-mod-t">{m.t}</span><span className="co-mod-meta">{m.lessons.length} lessons{free?` · ${free} free`:''}</span></span>
                    <span className="co-mod-chev"><CI.arrR /></span>
                  </button>
                  <div className="co-mod-wrap"><div className="co-mod-lessons">
                    {m.lessons.map((l,j)=>(
                      l.free ? (
                        <button key={j} className="co-lesson free" onClick={()=>openPreview({...l, module:m.t})}>
                          <span className="co-lesson-ic free">{(TYPE_IC[l.type]||CcX.video)()}</span>
                          <span className="co-lesson-info"><span className="co-lesson-t">{l.title}</span><span className="co-lesson-meta">{l.num} · {l.dur}</span></span>
                          <span className="co-lesson-play"><CcX.play /></span>
                        </button>
                      ) : (
                        <div key={j} className="co-lesson">
                          <span className="co-lesson-ic">{(TYPE_IC[l.type]||CcX.video)()}</span>
                          <span className="co-lesson-info"><span className="co-lesson-t">{l.title}</span><span className="co-lesson-meta">{l.num} · {l.dur}</span></span>
                          <span className="co-lesson-lock"><CcX.lock /></span>
                        </div>
                      )
                    ))}
                  </div></div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="sd-rx">
          <div className="sd-sec-eye"><span className="sd-eye-line" />What stayed with them</div>
          <h2 className="sd-h2">Notes from <em>Eira’s students</em></h2>
          <article className="sd-rx-feat"><div className="sd-rx-stars">{stars(featured.rating)}</div><p className="sd-rx-quote">“{featured.text}”</p><div className="sd-rx-attr"><span className="sd-rx-av">{featured.name[0]}</span><div><span className="sd-rx-name">{featured.name} · {featured.where}</span><span className="sd-rx-meta">{featured.hour} · {featured.when}</span></div></div></article>
          <div className="sd-rx-row">{supporting.map((r,i)=><article key={i} className="sd-rx-card"><div className="sd-rx-stars sm">{stars(r.rating)}</div><p className="sd-rx-card-q">“{r.text}”</p><div className="sd-rx-attr sm"><span className="sd-rx-av">{r.name[0]}</span><div><span className="sd-rx-name">{r.name} · {r.where}</span><span className="sd-rx-meta">{r.hour}</span></div></div></article>)}</div>
          <button className="sd-rx-all">Read all {p.reviews} reviews of Eira’s work <CI.arrR /></button>
        </section>

        {/* what you receive */}
        <section className="sd-frame">
          <div className="sd-sec-eye centre"><span className="sd-eye-line" />What you receive</div>
          <h2 className="sd-h2 centre">Yours to keep, <em>at your own pace</em></h2>
          <div className="sd-frame-group">
            {receiveItems.map((r,i)=><div key={i} className="sd-frame-hold"><span className="sd-frame-ic">{CcX[r.ic]?CcX[r.ic]():CI.envelope()}</span><div><div className="sd-frame-hold-t">{r.t}</div><div className="sd-frame-hold-b">{r.b}</div></div></div>)}
          </div>
        </section>
        <div className="sd-scroll-pad" />
      </div>

      <div className="sd-bookbar">
        <div className="sd-bookbar-price"><span className="sd-price-num">{CO.currency}{CO.price}</span><span className="sd-price-per">or {CO.currency}82/mo · lifetime</span></div>
        <button className="sd-book" onClick={openBook}>{avail==='closed' ? <>Notify me<CI.bell /></> : avail==='paused' ? <>Notify me<CI.bell /></> : <>Enrol<CI.arrR /></>}</button>
      </div>

      {preview && <CoursePreview lesson={preview} state={preview._ended?'ended':'play'} onClose={()=>setPreview(null)} onEnrol={()=>{ setPreview(null); setBook('overview'); }} />}
      {book && window.CourseBookSheet && <window.CourseBookSheet open={book} onClose={()=>setBook(null)} />}
    </div>
  );
}

window.CourseDetail = CourseDetail;
window.CoursePreview = CoursePreview;
