/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Workshop detail · NATIVE translation (Phase 4)
// Faithful translation of workshop-page-a.jsx + workshop-data.jsx,
// reusing the proven SESSION pattern (.sd / .bs classes, the pace bar,
// the bottom sheet). Workshop = a group, seats-based offering; accent
// is ORANGE. Booking is a bottom sheet with TWO variants (standard +
// application-gated). Reuses window.NIco; sheet = window.WorkshopBookSheet.
//   props: avail = open | soldout | paused | loading
//          mode  = open | gated     ·   booking = null|step|state
// ════════════════════════════════════════════════════════════
const { useState: useWNS, useRef: useWNR, useEffect: useWNE } = React;
const WI = window.NIco;
const WkX = {
  users:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/></svg>,
};

const WK = {
  prac:{ name:'Yara Halabi', modality:'Somatic grief practitioner', place:'Cairo', tz:'EET · UTC+2', rating:'4.9', reviews:184, portrait:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=240&h=240&fit=crop' },
  pillar:'Heart',
  title:'Returning to the body after loss',
  eyebrow:'Online workshop',
  tagline:'A two-hour evening for grief that doesn’t have language yet. Held online, in a small room of fourteen, by application.',
  tags:['Somatic','Grief work','Group practice','Trauma-informed'],
  durationLabel:'2 hours', price:42, currency:'£', capacity:14, seatsLeft:5,
  date:{ dow:'Wednesday', d:'12', month:'March', time:'19:00 – 21:00', tz:'GMT' },
  languages:'English & Arabic',
  gallery:[
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&h=1100&fit=crop',
    'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1531686264889-56fdcabd163f?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?w=600&h=600&fit=crop',
  ],
  intent:'Grief lives in the body before it lives in words. This evening is for the slow grief — the kind that arrives in waves long after the world has moved on. <strong>We don’t process anything here. We just spend two hours letting the body know it’s allowed to be where it is.</strong>',
  themes:[
    { h:'How we begin', b:'We open quietly. Names if you want, or not. Yara guides a short settling — body in chair, feet on floor, breath finding its own rhythm. There is no demand to be ready; the work begins where you actually are.' },
    { h:'Why a group', b:'Grief is privately felt, but it is also collectively held. Fourteen is small enough that no one disappears, large enough that you are not alone with your own attention.' },
    { h:'What you’ll leave with', b:'A felt sense that the body remembered how to be where it is. A short morning-after note from Yara with one thing to carry. And — sometimes — the willingness to come back another time.' },
  ],
  // the agenda — the workshop's run-of-show → the pace bar (proportional minutes)
  agenda:[
    { n:'Arriving', mins:'00–15', len:15, desc:'Names if you want. Yara guides a short settling. There’s no demand to be ready.' },
    { n:'Tracking sensation', mins:'15–40', len:25, desc:'Noticing what’s in the body without explaining it. We don’t process; we attend.' },
    { n:'Held silence', mins:'40–1:30', len:50, desc:'The longest section. Breath, small movement, frequent rests, together in quiet.' },
    { n:'Pendulating', mins:'1:30–1:50', len:20, desc:'Coming back gently. The body returns to safety without bypassing what came up.' },
    { n:'Closing', mins:'1:50–2:00', len:10, desc:'A single question from Yara. Brief, in your own time — one thing to carry.' },
  ],
  reactions:[
    { text:'I came in expecting to talk about loss. Instead I spent two hours noticing the way my chest had been holding something I didn’t even know was there. Yara is the rarest kind of facilitator — she made the room safe enough to let it come up.', name:'Sara', where:'London', hour:'second workshop with Yara', when:'a month ago', rating:5, featured:true },
    { text:'I cried for fifteen minutes and Yara never made it a thing. That mattered.', name:'David', where:'Berlin', hour:'first workshop', rating:5 },
    { text:'I felt held in a way I haven’t online before. The fourteen of us became a small kindness for each other.', name:'Lina', where:'Beirut', hour:'third workshop', rating:5 },
  ],
  frame:{
    near:[
      { k:'Before', t:'Eat lightly an hour before. Find a place you won’t be interrupted for two hours. A blanket nearby. Tissues, if you’d like — many people find they appear unexpectedly.' },
      { k:'Have nearby', t:'A glass of water. A journal if you keep one, though writing is optional. A blanket. Bare feet. Soft, quiet clothes.' },
      { k:'After', t:'Don’t drive immediately. No social engagements that evening if you can avoid it. Yara sends a short note the morning after with one thing to carry.' },
    ],
    hold:[
      { ic:'notes', t:'A short application — five questions', b:'Yara reads each one personally, so the room stays intimate and well-held.' },
      { ic:'shield', t:'Heelar’s standard consent', b:'Signed once on first booking. Nothing recorded, here.' },
      { ic:'recordOff', t:'Yara doesn’t record', b:'What happens in the room stays in the room.' },
      { ic:'envelope', t:'A morning-after note', b:'A short letter from Yara the day after — a single thing to carry.' },
    ],
  },
};
window.WK = WK;

// ─── the pace bar (workshop agenda) — same proportional ribbon idiom ───
function WkPaceBar() {
  const M = WK.agenda;
  const total = M.reduce((a,m)=>a+m.len,0);
  const [active, setActive] = useWNS(0);
  const a = M[active];
  const fmt = (min)=> min===0 ? '0' : min%60===0 ? (min/60)+'h' : min<60 ? String(min) : Math.floor(min/60)+':'+String(min%60).padStart(2,'0');
  let acc = 0; const bounds = [0, ...M.map(m=>(acc+=m.len))];
  return (
    <section className="sd-pace">
      <div className="sd-sec-eye"><span className="sd-eye-line" />How the evening runs</div>
      <h2 className="sd-h2">Two hours, in <em>five movements</em></h2>
      <p className="sd-pace-lede">All practice is invitational — nothing is required. Tap each part to see what we do, and for how long.</p>
      <div className="sd-pace-ribbon" role="tablist" aria-label="The shape of the evening">
        {M.map((m,i)=>(
          <button key={i} role="tab" aria-selected={i===active} className={"sd-seg"+(i===active?' on':'')} style={{flexGrow:m.len}} onClick={()=>setActive(i)}><span className="sd-seg-num">{String(i+1).padStart(2,'0')}</span></button>
        ))}
      </div>
      <div className="sd-pace-scale">{bounds.map((b,i)=><span key={i} className="sd-tick" style={{left:(b/total*100)+'%'}}>{fmt(b)}</span>)}</div>
      <div className="sd-pace-card" key={active}>
        <div className="sd-pace-card-eye"><span className="sd-pace-card-num">{String(active+1).padStart(2,'0')}</span><span className="sd-pace-card-of">of 05</span><span className="sd-pace-card-mins">{a.mins} · {a.len} min</span></div>
        <div className="sd-pace-card-name">{a.n}</div>
        <p className="sd-pace-card-desc">{a.desc}</p>
      </div>
    </section>
  );
}

function WorkshopDetail({ avail='open', mode='gated', booking=null, initScroll=null, onClose }) {
  const [scrolled, setScrolled] = useWNS(false);
  const [book, setBook] = useWNS(booking);
  const [openTheme, setOpenTheme] = useWNS(0);
  const [openCare, setOpenCare] = useWNS(0);
  const scRef = useWNR(null);
  useWNE(()=>{ if(!initScroll||!scRef.current) return; const el=scRef.current.querySelector(initScroll); if(el){ scRef.current.scrollTop=el.offsetTop-8; setScrolled(true); } },[initScroll]);
  const p = WK.prac;
  const onScroll = (e)=> setScrolled(e.currentTarget.scrollTop > 220);
  const openBook = ()=> setBook(avail==='soldout'?'waitlist':avail==='paused'?null:'seats');
  const stars = (n)=> Array.from({length:5},(_,i)=><WI.star key={i} style={{width:13,height:13,color:i<n?'#F9A333':'var(--sand-300)'}} />);
  const featured = WK.reactions.find(r=>r.featured);
  const supporting = WK.reactions.filter(r=>!r.featured);
  const pct = Math.round((WK.capacity-WK.seatsLeft)/WK.capacity*100);

  if (avail==='loading') {
    return (
      <div className="sd wk">
        <div className="sd-scroll"><div className="sd-skel-hero" /><div className="sd-skel-body"><div className="sd-skel-line w55" /><div className="sd-skel-line w90" /><div className="sd-skel-line w80" /><div className="sd-skel-byline"><span className="sd-skel-av" /><span className="sd-skel-line w45" style={{height:13}} /></div><div className="sd-skel-facts">{[0,1,2,3].map(i=><span key={i} className="sd-skel-chip" />)}</div><div className="sd-skel-block" /><div className="sd-skel-ribbon" /></div></div>
        <div className="sd-bookbar"><div className="sd-skel-price" /><div className="sd-skel-btn" /></div>
      </div>
    );
  }

  return (
    <div className="sd wk">
      <div className={"sd-mini"+(scrolled?' vis':'')}>
        <button className="sd-mini-back" onClick={onClose}><WI.back /></button>
        <div className="sd-mini-info"><span className="sd-mini-title">{WK.title}</span><span className="sd-mini-meta">with {p.name} · {WK.currency}{WK.price}/seat</span></div>
        <button className="sd-mini-save" aria-label="Save"><WI.save /></button>
      </div>

      <div className="sd-scroll" ref={scRef} onScroll={onScroll}>
        <div className="sd-hero">
          <img className="sd-hero-img" src={WK.gallery[0]} alt="" />
          <span className="sd-hero-scrim" />
          <div className="sd-hero-top"><button className="sd-fab" onClick={onClose}><WI.back /></button><div className="sd-fab-row"><button className="sd-fab" aria-label="Share"><WI.share /></button><button className="sd-fab" aria-label="Save"><WI.save /></button>{window.ReportFab && <window.ReportFab kind="workshop" />}</div></div>
          <button className="sd-hero-gallery"><WI.gallery /> {WK.gallery.length}</button>
          <div className="sd-hero-foot"><span className="sd-hero-pillar">{WK.pillar}</span></div>
        </div>

        <div className="sd-head">
          <div className="sd-eyebrow">{WK.eyebrow}<span className="sd-eye-dot" /><em>with {p.name}</em></div>
          <h1 className="sd-title">{WK.title}</h1>
          <p className="sd-tagline">{WK.tagline}</p>
          <div className="sd-tags">{WK.tags.map((t,i)=><span key={i} className="sd-tag">{t}</span>)}</div>
          <div className="sd-byline"><img className="sd-byline-av" src={p.portrait} alt={p.name} /><div className="sd-byline-text"><span className="sd-byline-name">{p.name}</span><span className="sd-byline-mod">{p.modality}</span></div><div className="sd-byline-rating"><WI.star style={{width:13,height:13,color:'#F9A333'}} /><strong>{p.rating}</strong><em>· {p.reviews}</em></div></div>
          {/* the event card — date + scarcity (workshop-specific) */}
          <div className="wk-event">
            <div className="wk-event-cal"><span className="wk-event-m">{WK.date.month.slice(0,3)}</span><span className="wk-event-d">{WK.date.d}</span></div>
            <div className="wk-event-info"><div className="wk-event-when">{WK.date.dow} · {WK.date.time}</div><div className="wk-event-meta">{WK.durationLabel} · online · {WK.date.tz}</div>
              <div className="wk-event-seats"><span className="wk-seats-left"><em>{WK.seatsLeft} seats</em> left of {WK.capacity}</span><span className="wk-meter"><span className="wk-meter-fill" style={{width:pct+'%'}} /></span></div>
            </div>
          </div>
          <div className="sd-facts">
            <div className="sd-fact"><WI.clock /><span><strong>{WK.durationLabel}</strong></span></div>
            <div className="sd-fact"><WkX.users /><span><strong>Group of {WK.capacity}</strong></span></div>
            <div className="sd-fact"><WI.video /><span><strong>Online</strong> Heelar’s room</span></div>
            <div className="sd-fact"><WkX.shield /><span>{mode==='gated'?'By application':'Open booking'}</span></div>
          </div>
        </div>

        {avail==='paused' && <div className="sd-gap"><span className="sd-gap-dot" /><div><div className="sd-gap-t">Yara is resting right now</div><div className="sd-gap-s">Not running this workshop until she returns. Follow to hear when the next evening opens — your place won’t be lost.</div></div></div>}
        {avail==='soldout' && <div className="sd-gap"><span className="sd-gap-dot" /><div><div className="sd-gap-t">This gathering is full</div><div className="sd-gap-s">All {WK.capacity} seats are taken. Join the waitlist — if a place frees up, you’re first in line.</div></div></div>}

        <section className="sd-letter">
          <div className="sd-sec-eye"><span className="sd-eye-line" />What this evening is</div>
          <h2 className="sd-h2">An invitation, <em>not a processing</em></h2>
          <p className="sd-letter-intent" dangerouslySetInnerHTML={{ __html: WK.intent }} />
          <div className="sd-letter-img"><img src={WK.gallery[1]} alt="" /><div className="sd-letter-sig"><img src={p.portrait} alt="" /><div><span className="sd-letter-sig-name">Yara</span><span className="sd-letter-sig-where">Cairo · she reads every application</span></div></div></div>
          <ul className="sd-themes">
            {WK.themes.map((t,i)=>(
              <li key={i} className={"sd-theme"+(openTheme===i?' open':'')}><button className="sd-theme-eye" onClick={()=>setOpenTheme(openTheme===i?-1:i)} aria-expanded={openTheme===i}><span className="sd-theme-num">{String(i+1).padStart(2,'0')}</span><span className="sd-theme-name">{t.h}</span><span className="sd-theme-chev" aria-hidden>+</span></button><div className="sd-theme-wrap"><p className="sd-theme-body">{t.b}</p></div></li>
            ))}
          </ul>
        </section>

        <WkPaceBar />

        <section className="sd-rx">
          <div className="sd-sec-eye"><span className="sd-eye-line" />What landed afterwards</div>
          <h2 className="sd-h2">Notes from <em>Yara’s rooms</em></h2>
          <article className="sd-rx-feat"><div className="sd-rx-stars">{stars(featured.rating)}</div><p className="sd-rx-quote">“{featured.text}”</p><div className="sd-rx-attr"><span className="sd-rx-av">{featured.name[0]}</span><div><span className="sd-rx-name">{featured.name} · {featured.where}</span><span className="sd-rx-meta">{featured.hour} · {featured.when}</span></div></div></article>
          <div className="sd-rx-row">{supporting.map((r,i)=><article key={i} className="sd-rx-card"><div className="sd-rx-stars sm">{stars(r.rating)}</div><p className="sd-rx-card-q">“{r.text}”</p><div className="sd-rx-attr sm"><span className="sd-rx-av">{r.name[0]}</span><div><span className="sd-rx-name">{r.name} · {r.where}</span><span className="sd-rx-meta">{r.hour}</span></div></div></article>)}</div>
          <button className="sd-rx-all">Read all {p.reviews} reviews of Yara’s work <WI.arrR /></button>
        </section>

        <section className="sd-frame">
          <div className="sd-sec-eye centre"><span className="sd-eye-line" />The frame around the work</div>
          <h2 className="sd-h2 centre">What you’ll need, <em>and how we hold it</em></h2>
          <div className="sd-frame-group"><div className="sd-frame-head">Before, nearby, after</div>
            {WK.frame.near.map((r,i)=><div key={i} className={"sd-frame-acc"+(openCare===i?' open':'')}><button className="sd-frame-acc-head" onClick={()=>setOpenCare(openCare===i?-1:i)} aria-expanded={openCare===i}><span className="sd-frame-k">{r.k}</span><span className="sd-frame-chev" aria-hidden>+</span></button><div className="sd-frame-acc-wrap"><p className="sd-frame-t">{r.t}</p></div></div>)}
          </div>
          <div className="sd-frame-group"><div className="sd-frame-head">How we hold it</div>
            {WK.frame.hold.map((r,i)=><div key={i} className="sd-frame-hold"><span className="sd-frame-ic">{WI[r.ic]()}</span><div><div className="sd-frame-hold-t">{r.t}</div><div className="sd-frame-hold-b">{r.b}</div></div></div>)}
          </div>
        </section>
        <div className="sd-scroll-pad" />
      </div>

      {avail==='open' && mode==='gated' && <div className="sd-freefirst"><WI.starN style={{width:13,height:13,color:'var(--accent-workshop,#A96127)'}} />No charge to apply — Yara reviews first, you <em>pay only if accepted</em></div>}
      <div className="sd-bookbar">
        <div className="sd-bookbar-price"><span className="sd-price-num">{WK.currency}{WK.price}</span><span className="sd-price-per">per seat</span></div>
        <button className="sd-book" onClick={openBook}>{avail==='soldout' ? <>Join the waitlist<WI.arrR /></> : avail==='paused' ? <>Notify me<WI.bell /></> : mode==='gated' ? <>Apply for a seat<WI.arrR /></> : <>Hold your seat<WI.arrR /></>}</button>
      </div>

      {book && window.WorkshopBookSheet && <window.WorkshopBookSheet open={book} mode={mode} onClose={()=>setBook(null)} />}
    </div>
  );
}

window.WorkshopDetail = WorkshopDetail;
window.WkPaceBar = WkPaceBar;
