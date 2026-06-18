/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Circle detail · NATIVE translation (Phase 4)
// Faithful translation of circle-page-a.jsx + circle-data.jsx onto the
// proven session pattern. A circle is a RECURRING MEMBERSHIP (the only
// subscription). Its heart is THE ROOM (the same men returning) + THE
// RHYTHM (monthly, eleven months of gatherings). Join is a bottom sheet:
// about → terms (recurring + cancel-anytime, dignified) → pay → welcome,
// landing in circle home. Accent = circle TEAL. Reuses .sd/.bs + NIco.
//   props: avail = open | full | paused | loading · booking = null|step
// ════════════════════════════════════════════════════════════
const { useState: useRNS, useRef: useRNR, useEffect: useRNE } = React;
const RI = window.NIco;
const CrX = {
  repeat:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>,
  users:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 21s-7-4.5-9.5-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>,
  spaces:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-8.6 8.5 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3A8.6 8.6 0 0 1 11.5 2a8.6 8.6 0 0 1 9.5 9.5z"/></svg>,
  seat:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 11V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M4 11h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM6 18v3M18 18v3"/></svg>,
};
const FACES = ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop','https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop','https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop','https://images.unsplash.com/photo-1463453091185-61582044d556?w=120&h=120&fit=crop','https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop','https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=120&h=120&fit=crop'];

const RC = {
  prac:{ name:'Theo Imoh', modality:'Somatic community practitioner', place:'Lagos', rating:'4.9', reviews:96, portrait:'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=240&h=240&fit=crop' },
  pillar:'Heart',
  title:'A men’s circle on tenderness',
  sub:'and what gets in the way',
  eyebrow:'Monthly circle',
  tagline:'A monthly evening for men learning to feel without performing. The same room of fourteen, every fourth Sunday — eleven months in.',
  tags:['Men’s circle','Somatic','Recurring','Community'],
  cadence:'month', cadenceLabel:'Last Sunday, monthly', duration:'90 min', capacity:14, members:11, open:3, monthsIn:11,
  nextDate:'Sunday, 23 March', nextTime:'18:00 – 19:30 GMT', price:18, currency:'£',
  gallery:[
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&h=1100&fit=crop',
    'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1531686264889-56fdcabd163f?w=600&h=600&fit=crop',
  ],
  intent:'Most rooms for men ask them to perform something — strength, certainty, leadership, recovery. <strong>This is not that room.</strong> This is a room for the slower work — the kind that’s only possible when the same people show up, again and again, and trust enough to soften.',
  themes:[
    { h:'How we gather', b:'I hold the room, I don’t direct it. We open with a slow somatic settling, then a single question I’ve been sitting with that month. From there the conversation finds its own shape. We close on time, every time, with a single line each on what we’re carrying forward.' },
    { h:'No advice, no fixing', b:'There is no advice given in this room. The men who come have learned, over the months, that the most useful thing they can offer each other is attention — patient, embodied, ordinary attention. That is the whole practice.' },
    { h:'The same people, returning', b:'This circle has met for eleven Sundays — the same nine to fourteen men, mostly, returning. Not men in crisis, not building a tribe. Men who would like to feel without performing, and have found it’s harder than it looks.' },
  ],
  // the room — who returns
  room:[
    { n:'Aman', w:'Berlin', c:'9 circles' },{ n:'Sayid', w:'Amsterdam', c:'7 circles' },{ n:'Niko', w:'Oakland', c:'5 circles' },
    { n:'Jude', w:'Manchester', c:'9 circles' },{ n:'Caleb', w:'Cape Town', c:'4 circles' },{ n:'Ife', w:'Lagos', c:'9 circles' },
  ],
  // the rhythm — past gatherings (continuity) + next
  rhythm:[
    { m:'Oct', theme:'What the body’s been holding', state:'past' },
    { m:'Nov', theme:'The conversations we never had', state:'past' },
    { m:'Dec', theme:'Year-end, honestly', state:'past' },
    { m:'Jan', theme:'Starting again — without performance', state:'past' },
    { m:'Feb', theme:'Loneliness, and the friends we have', state:'past' },
    { m:'Mar', theme:'What gets in the way of softening', state:'next' },
    { m:'Apr', theme:'Theo sets this the week before', state:'upcoming' },
  ],
  includes:[
    { ic:'repeat', t:'The monthly sitting', b:'Last Sunday, every month — ninety minutes, held by Theo.' },
    { ic:'spaces', t:'A private circle space', b:'Somewhere to leave a line between meetings — calm, never a feed.' },
    { ic:'envelope', t:'A note after every circle', b:'Theo sends a short line in the days after — one thing to carry.' },
    { ic:'seat', t:'Your seat, held', b:'If life pulls you away for a month, the seat is held for you.' },
  ],
  reactions:[
    { text:'I came in cynical. I have stayed because of one thing — these men listen the way no one in my life has, including me. Theo doesn’t perform facilitation. He just makes the room safe enough that men actually meet each other.', name:'Aman', where:'Berlin', hour:'nine circles in', when:'two months ago', rating:5, featured:true },
    { text:'First circle I’ve kept showing up to. It’s the slowness — Theo doesn’t rush anything.', name:'Marko', where:'Belgrade', hour:'eight circles in', rating:5 },
    { text:'Eleven months in. I’m still surprised what I find here.', name:'Ife', where:'Lagos', hour:'nine circles in', rating:5 },
  ],
  frame:{
    near:[
      { k:'The day of', t:'Eat lightly. Find a quiet hour you won’t be interrupted. Theo sends a prompt the morning of the circle — sit with it for a few minutes before we begin.' },
      { k:'Have nearby', t:'A glass of water. Pen and paper, if you keep them. A door you can close — Theo asks that you join from a private space, not a shared room.' },
      { k:'Afterwards', t:'Don’t schedule anything for an hour after we close. Theo sends a short note in the days that follow — a line to carry into the next month.' },
    ],
    hold:[
      { ic:'heart', t:'All practice is invitational', b:'Silence is honoured as readily as speech. Cameras on gently — off whenever you’d rather just listen.' },
      { ic:'shield', t:'What’s said in the circle stays', b:'By Theo’s word and ours. Never recorded.' },
      { ic:'users', t:'No fixing, no advising', b:'We hold each other by paying attention — patient, embodied, ordinary attention.' },
      { ic:'seat', t:'Pausing &amp; leaving are dignified', b:'If life pulls you away, pause your seat and it’s held for you. Or cancel any time from You · Bookings — you keep access through the month you’ve paid for. No notice, no friction.' },
    ],
  },
  // how a circle gathers — billing stays monthly; cadence is how often they meet
  cadences:{
    monthly:{ word:'Monthly', when:'Last Sunday, monthly', clock:'90 min · last Sunday' },
    biweekly:{ word:'Biweekly', when:'Every other Sunday', clock:'90 min · every other Sunday' },
    weekly:{ word:'Weekly', when:'Every Sunday, weekly', clock:'90 min · every Sunday' },
  },
  // a circle can be application-gated (creator sets applicationQuestions)
  apply:{ expLabel:'Have you sat in a circle before?', chips:['First time','Once or twice','I keep a practice'], promptLabel:'What brings you to this circle?', placeholder:'A few honest words — Theo reads each request himself.' },
};
window.RC = RC;

function CircleDetail({ avail='open', mode='open', rel='prospective', commit=null, cadence='monthly', booking=null, initScroll=null, onClose }) {
  const [scrolled, setScrolled] = useRNS(false);
  const [book, setBook] = useRNS(booking);
  const [openTheme, setOpenTheme] = useRNS(0);
  const [openCare, setOpenCare] = useRNS(0);
  const scRef = useRNR(null);
  useRNE(()=>{ if(!initScroll||!scRef.current) return; const el=scRef.current.querySelector(initScroll); if(el){ scRef.current.scrollTop=el.offsetTop-8; setScrolled(true); } },[initScroll]);
  const p = RC.prac;
  const cad = (RC.cadences && RC.cadences[cadence]) || RC.cadences.monthly;
  const gated = mode==='gated';
  const onScroll = (e)=> setScrolled(e.currentTarget.scrollTop > 220);
  const openBook = ()=> setBook(avail==='full'?'full':avail==='paused'?null:'overview');
  const stars = (n)=> Array.from({length:5},(_,i)=><RI.star key={i} style={{width:13,height:13,color:i<n?'#F9A333':'var(--sand-300)'}} />);
  const featured = RC.reactions.find(r=>r.featured);
  const supporting = RC.reactions.filter(r=>!r.featured);

  if (avail==='loading') {
    return (
      <div className="sd ci">
        <div className="sd-scroll"><div className="sd-skel-hero" /><div className="sd-skel-body"><div className="sd-skel-line w55" /><div className="sd-skel-line w90" /><div className="sd-skel-line w80" /><div className="sd-skel-byline"><span className="sd-skel-av" /><span className="sd-skel-line w45" style={{height:13}} /></div><div className="sd-skel-facts">{[0,1,2,3].map(i=><span key={i} className="sd-skel-chip" />)}</div><div className="sd-skel-block" /><div className="sd-skel-ribbon" /></div></div>
        <div className="sd-bookbar"><div className="sd-skel-price" /><div className="sd-skel-btn" /></div>
      </div>
    );
  }

  return (
    <div className="sd ci">
      <div className={"sd-mini"+(scrolled?' vis':'')}>
        <button className="sd-mini-back" onClick={onClose}><RI.back /></button>
        <div className="sd-mini-info"><span className="sd-mini-title">{RC.title}</span><span className="sd-mini-meta">held by {p.name} · {RC.currency}{RC.price}/mo</span></div>
        <button className="sd-mini-save" aria-label="Save"><RI.save /></button>
      </div>

      <div className="sd-scroll" ref={scRef} onScroll={onScroll}>
        <div className="sd-hero">
          <img className="sd-hero-img" src={RC.gallery[0]} alt="" />
          <span className="sd-hero-scrim" />
          <div className="sd-hero-top"><button className="sd-fab" onClick={onClose}><RI.back /></button><div className="sd-fab-row"><button className="sd-fab" aria-label="Share"><RI.share /></button><button className="sd-fab" aria-label="Save"><RI.save /></button>{window.ReportFab && <window.ReportFab kind="circle" />}</div></div>
          <button className="sd-hero-gallery"><RI.gallery /> {RC.gallery.length}</button>
          <div className="sd-hero-foot"><span className="sd-hero-pillar">{RC.pillar}</span></div>
        </div>

        <div className="sd-head">
          <div className="sd-eyebrow">{RC.eyebrow}<span className="sd-eye-dot" /><em>held by {p.name}</em></div>
          <h1 className="sd-title">{RC.title}</h1>
          <div className="ci-subtitle">{RC.sub}</div>
          <p className="sd-tagline">{RC.tagline}</p>
          <div className="sd-tags">{RC.tags.map((t,i)=><span key={i} className="sd-tag">{t}</span>)}</div>
          <div className="sd-byline"><img className="sd-byline-av" src={p.portrait} alt={p.name} /><div className="sd-byline-text"><span className="sd-byline-name">{p.name}</span><span className="sd-byline-mod">{p.modality} · {p.place}</span></div><div className="sd-byline-rating"><RI.star style={{width:13,height:13,color:'#F9A333'}} /><strong>{p.rating}</strong><em>· {p.reviews}</em></div></div>
          {/* the rhythm card — recurring cadence + next + scarcity */}
          <div className="ci-rhythm-card">
            <span className="ci-rc-ico"><CrX.repeat /></span>
            <div className="ci-rc-info"><div className="ci-rc-when">{cad.when}</div><div className="ci-rc-next">Next sitting · {RC.nextDate}</div></div>
            <div className="ci-rc-seats"><span className="ci-rc-open">{RC.open}</span><span className="ci-rc-open-l">seats open</span></div>
          </div>
          <div className="sd-facts">
            <div className="sd-fact"><CrX.repeat /><span><strong>{cad.word}</strong> · {RC.monthsIn} months in</span></div>
            <div className="sd-fact"><RI.clock /><span><strong>{cad.clock.split(' · ')[0]}</strong> · {cad.clock.split(' · ')[1]}</span></div>
            <div className="sd-fact"><CrX.users /><span><strong>{RC.members} of {RC.capacity}</strong> men</span></div>
            <div className="sd-fact">{gated ? <><RI.shield /><span>By application</span></> : <><RI.video /><span><strong>Online</strong> · Heelar’s room</span></>}</div>
          </div>
        </div>

        {avail==='paused' && <div className="sd-gap"><span className="sd-gap-dot" /><div><div className="sd-gap-t">Theo has paused the circle</div><div className="sd-gap-s">He’s stepped back for now. Follow to hear when the circle gathers again — current members keep their seats.</div></div></div>}
        {avail==='full' && <div className="sd-gap"><span className="sd-gap-dot" /><div><div className="sd-gap-t">The circle is full this season</div><div className="sd-gap-s">All {RC.capacity} seats are held. Theo opens a few each season — add your name and he’ll be in touch when a seat frees for next season.</div></div></div>}

        <section className="sd-letter">
          <div className="sd-sec-eye"><span className="sd-eye-line" />What this circle is</div>
          <h2 className="sd-h2">A room, <em>not a performance</em></h2>
          <p className="sd-letter-intent" dangerouslySetInnerHTML={{ __html: RC.intent }} />
          <div className="sd-letter-img"><img src={RC.gallery[1]} alt="" /><div className="sd-letter-sig"><img src={p.portrait} alt="" /><div><span className="sd-letter-sig-name">Theo</span><span className="sd-letter-sig-where">Lagos · he holds the room, doesn’t direct it</span></div></div></div>
          <ul className="sd-themes">
            {RC.themes.map((t,i)=>(
              <li key={i} className={"sd-theme"+(openTheme===i?' open':'')}><button className="sd-theme-eye" onClick={()=>setOpenTheme(openTheme===i?-1:i)} aria-expanded={openTheme===i}><span className="sd-theme-num">{String(i+1).padStart(2,'0')}</span><span className="sd-theme-name">{t.h}</span><span className="sd-theme-chev" aria-hidden>+</span></button><div className="sd-theme-wrap"><p className="sd-theme-body">{t.b}</p></div></li>
            ))}
          </ul>
        </section>

        {/* THE ROOM — the people who return, drawn as an actual circle */}
        <section className="ci-room">
          <div className="sd-sec-eye"><span className="sd-eye-line" />The room</div>
          <h2 className="sd-h2">The same men, <em>returning</em></h2>
          <p className="sd-pace-lede">Not a member count — the actual room. Theo holds the centre; the men sit around him. One seat is open.</p>
          {(()=>{
            const members = RC.room.map((m,idx)=>({type:'member', ...m, face:FACES[idx%FACES.length]}));
            const ring = [...members]; ring.splice(3,0,{type:'open'}); // open seat near the bottom
            const R = 120, C = 152;
            return (
              <div className="ci-ring" role="img" aria-label="The circle of members around Theo">
                <span className="ci-ring-orbit" />
                <div className="ci-ring-hub">
                  <img src={p.portrait} alt="Theo" />
                  <span className="ci-ring-hub-l">Theo<br /><em>holds the room</em></span>
                </div>
                {ring.map((node,i)=>{
                  const ang = (-90 + i*(360/ring.length)) * Math.PI/180;
                  const style = { left:(C + R*Math.cos(ang))+'px', top:(C + R*Math.sin(ang))+'px' };
                  if (node.type==='open') return (
                    <div className="ci-node open" style={style} key={i}><span className="ci-node-seat"><CrX.seat /></span><span className="ci-node-name">a seat<br />for you</span></div>
                  );
                  return (
                    <div className="ci-node" style={style} key={i}><img src={node.face} alt={node.n} /><span className="ci-node-count">{(node.c||'').replace(' circles','')}</span><span className="ci-node-name">{node.n}</span></div>
                  );
                })}
              </div>
            );
          })()}
          <p className="ci-room-caption">Aman and Ife have sat here nine times; Caleb, four and still arriving. The same men, mostly, <em>returning</em> — month after month.</p>
        </section>

        {/* THE RHYTHM — eleven months of gatherings (continuity) */}
        <section className="ci-rhythm">
          <div className="sd-sec-eye"><span className="sd-eye-line" />The rhythm</div>
          <h2 className="sd-h2">Eleven Sundays <em>so far</em></h2>
          <p className="sd-pace-lede">A single question each month, sat with together. Here’s where the circle has been — and where it’s going next.</p>
          <div className="ci-timeline">
            {RC.rhythm.map((g,i)=>(
              <div key={i} className={"ci-tl-row "+g.state}>
                <span className="ci-tl-dot" /><span className="ci-tl-m">{g.m}</span>
                <span className="ci-tl-theme">{g.theme}{g.state==='next' && <span className="ci-tl-tag">next · you’re invited</span>}</span>
              </div>
            ))}
          </div>
        </section>

        {/* MEMBERSHIP INCLUDES */}
        <section className="sd-frame">
          <div className="sd-sec-eye centre"><span className="sd-eye-line" />Your membership</div>
          <h2 className="sd-h2 centre">What you’re <em>part of</em></h2>
          <div className="sd-frame-group">
            {RC.includes.map((r,i)=><div key={i} className="sd-frame-hold"><span className="sd-frame-ic">{CrX[r.ic]?CrX[r.ic]():RI[r.ic]()}</span><div><div className="sd-frame-hold-t">{r.t}</div><div className="sd-frame-hold-b">{r.b}</div></div></div>)}
          </div>
        </section>

        <section className="sd-rx">
          <div className="sd-sec-eye"><span className="sd-eye-line" />From the room</div>
          <h2 className="sd-h2">Notes from <em>the men who return</em></h2>
          <article className="sd-rx-feat"><div className="sd-rx-stars">{stars(featured.rating)}</div><p className="sd-rx-quote">“{featured.text}”</p><div className="sd-rx-attr"><span className="sd-rx-av">{featured.name[0]}</span><div><span className="sd-rx-name">{featured.name} · {featured.where}</span><span className="sd-rx-meta">{featured.hour} · {featured.when}</span></div></div></article>
          <div className="sd-rx-row">{supporting.map((r,i)=><article key={i} className="sd-rx-card"><div className="sd-rx-stars sm">{stars(r.rating)}</div><p className="sd-rx-card-q">“{r.text}”</p><div className="sd-rx-attr sm"><span className="sd-rx-av">{r.name[0]}</span><div><span className="sd-rx-name">{r.name} · {r.where}</span><span className="sd-rx-meta">{r.hour}</span></div></div></article>)}</div>
        </section>

        <section className="sd-frame">
          <div className="sd-sec-eye centre"><span className="sd-eye-line" />How we hold it</div>
          <h2 className="sd-h2 centre">The room’s <em>agreements</em></h2>
          <div className="sd-frame-group"><div className="sd-frame-head">The day of a circle</div>
            {RC.frame.near.map((r,i)=><div key={i} className={"sd-frame-acc"+(openCare===i?' open':'')}><button className="sd-frame-acc-head" onClick={()=>setOpenCare(openCare===i?-1:i)} aria-expanded={openCare===i}><span className="sd-frame-k">{r.k}</span><span className="sd-frame-chev" aria-hidden>+</span></button><div className="sd-frame-acc-wrap"><p className="sd-frame-t">{r.t}</p></div></div>)}
          </div>
          <div className="sd-frame-group"><div className="sd-frame-head">What holds the room</div>
            {RC.frame.hold.map((r,i)=><div key={i} className="sd-frame-hold"><span className="sd-frame-ic">{CrX[r.ic]?CrX[r.ic]():RI[r.ic]()}</span><div><div className="sd-frame-hold-t">{r.t}</div><div className="sd-frame-hold-b">{r.b}</div></div></div>)}
          </div>
        </section>
        <div className="sd-scroll-pad" />
      </div>

      {avail==='open' && (
        gated
          ? <div className="sd-freefirst"><CrX.heart style={{width:13,height:13,color:'var(--accent-circle,#0E7490)'}} />No charge to apply · <em>Theo reads every request himself</em></div>
          : commit
            ? <div className="sd-freefirst"><CrX.heart style={{width:13,height:13,color:'var(--accent-circle,#0E7490)'}} />Renews monthly · <em>{commit} together, then cancel any time</em></div>
            : <div className="sd-freefirst"><CrX.heart style={{width:13,height:13,color:'var(--accent-circle,#0E7490)'}} />Renews monthly · <em>cancel or pause any time, the seat’s yours</em></div>
      )}
      <div className="sd-bookbar">
        <div className="sd-bookbar-price"><span className="sd-price-num">{RC.currency}{RC.price}</span><span className="sd-price-per">{commit ? 'per month · '+commit+' minimum' : 'per month · cancel anytime'}</span></div>
        <button className="sd-book" onClick={rel==='member-active'||rel==='member-paused' ? (()=>window.heelarEnterCircle&&window.heelarEnterCircle()) : openBook}>{rel==='member-active' ? <>Enter the circle<RI.arrR /></> : rel==='member-paused' ? <>Resume your seat<RI.arrR /></> : rel==='applied' ? <>Application received</> : avail==='full' ? <>Apply for next season<RI.arrR /></> : avail==='paused' ? <>Notify me<RI.bell /></> : gated ? <>Request a seat<RI.arrR /></> : <>Join the circle<RI.arrR /></>}</button>
      </div>

      {book && window.CircleBookSheet && <window.CircleBookSheet open={book} mode={mode} commit={commit} onClose={()=>setBook(null)} />}
    </div>
  );
}

window.CircleDetail = CircleDetail;
