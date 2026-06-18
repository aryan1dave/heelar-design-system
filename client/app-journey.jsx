/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Journey detail · NATIVE translation (Phase 4)
// Faithful translation of journey-page-a.jsx + journey-data.jsx onto the
// proven session pattern (.sd / .bs). A journey is the richest offering:
// a 12-week COHORT, APPLICATION-gated, with a PAYMENT PLAN, and uniquely
// it spans TWO sessions across the practitioner's review. The marquee is
// THE ARC — 4 chapters × 12 weeks with three 1:1s. Accent = journey
// terracotta. Reuses window.NIco; join sheet = window.JourneyBookSheet.
//   props: avail = open | soldout | paused | loading · booking = null|step
// ════════════════════════════════════════════════════════════
const { useState: useJNS, useRef: useJNR, useEffect: useJNE } = React;
const JyI = window.NIco;
const JyX = {
  letter:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/></svg>,
  audio:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12h2l3-7 4 16 3-11 2 6h4"/></svg>,
  pen:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18"/><line x1="2" y1="2" x2="7.5" y2="7.5"/></svg>,
  mic:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>,
  thread:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-8.6 8.5 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3A8.6 8.6 0 0 1 11.5 2a8.6 8.6 0 0 1 9.5 9.5z"/></svg>,
  users:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c-.4-2.4-2.2-4-4.5-4"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  recordOff:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  envelope:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/></svg>,
};

const JY = {
  prac:{ name:'Mara Okeke', modality:'Midlife & perimenopause guide', place:'Toronto', tz:'EST · UTC-5', rating:'4.9', reviews:142, portrait:'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=240&h=240&fit=crop' },
  pillar:'Heart',
  title:'After the noise', sub:'twelve weeks into the second half',
  eyebrow:'12-week journey',
  tagline:'A twelve-week guided journey for women navigating the body and identity shifts of midlife. Twelve letters, twelve practices, three private hours with Mara, and a quiet thread of your own.',
  tags:['Midlife','Somatic','Hormone-literate','Self-paced + held','Three 1:1s'],
  weeks:12, chapters:4, oneToOnes:3,
  cohort:{ starts:'Monday 17 June', closes:'enrolment closes 12 June', placesLeft:3, placesTotal:8 },
  price:480, currency:'£',
  plans:[
    { id:'once', label:'Pay in full', sub:'One payment, today', amt:480, best:true },
    { id:'three', label:'Spread it out', sub:'3 monthly payments', amt:170, per:'/mo', total:510 },
  ],
  cancelWindow:'30 days',
  gallery:[
    'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=900&h=1100&fit=crop',
    'https://images.unsplash.com/photo-1531686264889-56fdcabd163f?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1480497490787-505ec076689f?w=600&h=600&fit=crop',
  ],
  intent:'Most of us arrive at midlife having lived for years on someone else’s schedule — the children’s, the work’s, the partner’s, the parents’. The body keeps asking, quieter and quieter, when its turn might be. <strong>This is a twelve-week answer.</strong>',
  pullQuote:'The body doesn’t reorganize itself in a weekend.',
  themes:[
    { h:'Why twelve weeks', b:'I designed it across twelve weeks because the body doesn’t reorganize itself in a weekend. Each week is a letter, a short practice, and a reflection — slow enough to actually land.' },
    { h:'Self-paced, but held', b:'Three of the weeks include a private thirty-minute hour with me — so the arc isn’t just self-paced, it’s held. And I read every reflection you send, usually within three days.' },
    { h:'Not a course', b:'There’s hormone literacy in here, and somatic work, and quiet thinking. No diet plan, no protocol, no five-step framework. This is twelve weeks of returning, slowly, to a life that’s yours.' },
  ],
  // THE ARC — the marquee: 4 chapters × 12 weeks, three 1:1s at 1/6/12
  arc:[
    { id:'ch1', label:'Chapter one', title:'Slowing the noise', summary:'Naming what we’ve been carrying. Letting the body have a say.',
      weeks:[ { n:1, title:'What’s been waiting', call:'First 1:1 with Mara · 30 min' }, { n:2, title:'Tracking sensation, not story' }, { n:3, title:'On the body’s small refusals' } ] },
    { id:'ch2', label:'Chapter two', title:'Hormones, plainly', summary:'What’s actually happening, and how to talk to your body about it.',
      weeks:[ { n:4, title:'Sleep, hunger, the tides' }, { n:5, title:'Heat, mood, and what the breath can do' }, { n:6, title:'A letter to your doctor', call:'Second 1:1 with Mara · 30 min' } ] },
    { id:'ch3', label:'Chapter three', title:'Quiet pleasure', summary:'Returning to appetite — for food, rest, touch, the world.',
      weeks:[ { n:7, title:'The pleasure of slowness' }, { n:8, title:'On strength, gently' }, { n:9, title:'Friendships, thinned and thickened' } ] },
    { id:'ch4', label:'Chapter four', title:'What’s next, in your time', summary:'Composing the second half with the woman you are now.',
      weeks:[ { n:10, title:'What you’re not going back to' }, { n:11, title:'A practice you can keep' }, { n:12, title:'Closing — what you’re carrying forward', call:'Third 1:1 with Mara · 30 min' } ] },
  ],
  typicalWeek:[
    { ic:'letter', day:'Sunday', title:'A letter from Mara arrives', text:'10–12 min read. Sets what we’re sitting with this week.' },
    { ic:'audio', day:'Wednesday', title:'A short audio practice', text:'8–15 min. Guided, in Mara’s voice. Best lain down.' },
    { ic:'pen', day:'Thursday', title:'A reflection prompt', text:'One question, your own time. Three lines or three pages — yours.' },
  ],
  expectations:[
    'Each week arrives Sunday at 8am, your local time — a letter, an audio practice, a single reflection prompt',
    'Mara reads every reflection — most replies arrive within three days',
    'The thread is private — only you and Mara see what you write',
    'Three private hours with Mara at week 1, week 6, and week 12 — scheduled together once you enrol',
    'Nothing is graded, nothing is timed, nothing is required — the arc bends to your week',
  ],
  reactions:[
    { text:'I came to it expecting a course. I left with something closer to a witness. Mara read every reflection I sent — not always quickly, but always with care. Twelve weeks later I’m sleeping again, talking to my doctor without apologising, and quietly happier than I have been in a decade.', name:'Helen', where:'Edinburgh', hour:'finished six weeks ago', when:'two months ago', rating:5, featured:true },
    { text:'The letters were short enough to read on a Sunday morning, deep enough to sit with all week.', name:'Priya', where:'Singapore', hour:'finished', rating:5 },
    { text:'Two months in and I’m still doing the breath practice from week five.', name:'Saskia', where:'Amsterdam', hour:'in chapter three', rating:5 },
  ],
  frame:{
    near:[
      { k:'Before you begin', t:'Find a journal or a notes app that’s only for this. Block thirty minutes a week somewhere quiet. The first letter arrives Sunday at 8am your time — start with that one in hand and the rest of the day soft.' },
      { k:'Have nearby', t:'Whatever you keep for slow rituals — a candle, a cup of tea, a blanket. Headphones for the audio. A door you can close.' },
      { k:'After it closes', t:'The letters remain yours forever — return to any of them, any time. Mara sends a note two months after the last week, asking what’s stayed.' },
    ],
    hold:[
      { ic:'thread', t:'A private thread, only you and Mara', b:'Everything you write in your reflections is seen by Mara alone — never the cohort, never public.' },
      { ic:'mic', t:'Three private hours', b:'Thirty minutes with Mara at weeks 1, 6, and 12 — scheduled together once you’re in.' },
      { ic:'envelope', t:'A note two months after', b:'Mara writes once more after the arc closes, asking what’s stayed with you.' },
      { ic:'recordOff', t:'Your 1:1s are never recorded', b:'What’s said in your private hours stays between you and Mara.' },
    ],
  },
  // application gate
  gate:{ note:'Mara walks this with a small cohort at a time. She reads every application herself before offering a place.', promptLabel:'A few words for Mara — what brings you to this?', placeholder:'A sentence or a paragraph, whatever’s true. Mara reads each one.', chipLabel:'Where are you with this passage?', chips:['Just beginning to feel it','In the thick of it','Looking back, making sense'] },
};
window.JY = JY;

// ─── THE ARC — the marquee: chapters as spans, weeks as the path, 1:1s marked ───
function JourneyArc() {
  const [open, setOpen] = useJNS(0);
  return (
    <section className="jy-arc">
      <div className="sd-sec-eye"><span className="sd-eye-line" />The arc</div>
      <h2 className="sd-h2">Twelve weeks, <em>four chapters</em></h2>
      <p className="sd-pace-lede">A letter, a practice, and a reflection each week — and three private hours with Mara along the way. Tap a chapter to see its weeks.</p>
      <div className="jy-chapters">
        {JY.arc.map((ch,i)=>{
          const isOpen = open===i;
          const oneToOne = ch.weeks.find(w=>w.call);
          return (
            <div key={ch.id} className={"jy-chapter"+(isOpen?' open':'')}>
              <button className="jy-ch-head" onClick={()=>setOpen(isOpen?-1:i)} aria-expanded={isOpen}>
                <span className="jy-ch-span"><span className="jy-span-wk">weeks</span><span className="jy-span-n">{ch.weeks[0].n}–{ch.weeks[ch.weeks.length-1].n}</span></span>
                <span className="jy-ch-info"><span className="jy-ch-label">{ch.label}</span><span className="jy-ch-title">{ch.title}</span></span>
                {oneToOne && <span className="jy-ch-1to1" title="includes a 1:1"><JyX.mic /></span>}
                <span className="jy-ch-chev" aria-hidden>+</span>
              </button>
              <div className="jy-ch-wrap"><div className="jy-ch-inner">
                <p className="jy-ch-summary">{ch.summary}</p>
                <div className="jy-weeks">
                  {ch.weeks.map(w=>(
                    <div key={w.n} className={"jy-week"+(w.call?' has-call':'')}>
                      <span className="jy-week-n">{w.n}</span>
                      <div className="jy-week-body"><span className="jy-week-t">{w.title}</span>{w.call && <span className="jy-week-call"><JyX.mic />{w.call}</span>}</div>
                    </div>
                  ))}
                </div>
              </div></div>
            </div>
          );
        })}
      </div>
      {/* a typical week */}
      <div className="jy-typical">
        <div className="jy-typical-head">A week in the journey</div>
        <div className="jy-typical-row">
          {JY.typicalWeek.map((d,i)=>(
            <div key={i} className="jy-tw"><span className="jy-tw-ic">{JyX[d.ic]()}</span><span className="jy-tw-day">{d.day}</span><span className="jy-tw-t">{d.title}</span><span className="jy-tw-x">{d.text}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyDetail({ avail='open', booking=null, initScroll=null, onClose }) {
  const [scrolled, setScrolled] = useJNS(false);
  const [book, setBook] = useJNS(booking);
  const [openTheme, setOpenTheme] = useJNS(0);
  const [openCare, setOpenCare] = useJNS(0);
  const scRef = useJNR(null);
  useJNE(()=>{ if(!initScroll||!scRef.current) return; const el=scRef.current.querySelector(initScroll); if(el){ scRef.current.scrollTop=el.offsetTop-8; setScrolled(true); } },[initScroll]);
  const p = JY.prac;
  const onScroll = (e)=> setScrolled(e.currentTarget.scrollTop > 220);
  const openBook = ()=> setBook(avail==='soldout'?'soldout':avail==='paused'?null:'overview');
  const stars = (n)=> Array.from({length:5},(_,i)=><JyI.star key={i} style={{width:13,height:13,color:i<n?'#F9A333':'var(--sand-300)'}} />);
  const featured = JY.reactions.find(r=>r.featured);
  const supporting = JY.reactions.filter(r=>!r.featured);
  const c = JY.cohort;

  if (avail==='loading') {
    return (
      <div className="sd jy">
        <div className="sd-scroll"><div className="sd-skel-hero" /><div className="sd-skel-body"><div className="sd-skel-line w55" /><div className="sd-skel-line w90" /><div className="sd-skel-line w80" /><div className="sd-skel-byline"><span className="sd-skel-av" /><span className="sd-skel-line w45" style={{height:13}} /></div><div className="sd-skel-facts">{[0,1,2,3].map(i=><span key={i} className="sd-skel-chip" />)}</div><div className="sd-skel-block" /><div className="sd-skel-ribbon" /></div></div>
        <div className="sd-bookbar"><div className="sd-skel-price" /><div className="sd-skel-btn" /></div>
      </div>
    );
  }

  return (
    <div className="sd jy">
      <div className={"sd-mini"+(scrolled?' vis':'')}>
        <button className="sd-mini-back" onClick={onClose}><JyI.back /></button>
        <div className="sd-mini-info"><span className="sd-mini-title">{JY.title}</span><span className="sd-mini-meta">with {p.name} · {JY.currency}{JY.price}</span></div>
        <button className="sd-mini-save" aria-label="Save"><JyI.save /></button>
      </div>

      <div className="sd-scroll" ref={scRef} onScroll={onScroll}>
        <div className="sd-hero">
          <img className="sd-hero-img" src={JY.gallery[0]} alt="" />
          <span className="sd-hero-scrim" />
          <div className="sd-hero-top"><button className="sd-fab" onClick={onClose}><JyI.back /></button><div className="sd-fab-row"><button className="sd-fab" aria-label="Share"><JyI.share /></button><button className="sd-fab" aria-label="Save"><JyI.save /></button>{window.ReportFab && <window.ReportFab kind="journey" />}</div></div>
          <button className="sd-hero-gallery"><JyI.gallery /> {JY.gallery.length}</button>
          <div className="sd-hero-foot"><span className="sd-hero-pillar">{JY.pillar}</span></div>
        </div>

        <div className="sd-head">
          <div className="sd-eyebrow">{JY.eyebrow}<span className="sd-eye-dot" /><em>guided by {p.name}</em></div>
          <h1 className="sd-title">{JY.title}</h1>
          <div className="jy-subtitle">— {JY.sub}</div>
          <p className="sd-tagline">{JY.tagline}</p>
          <div className="sd-tags">{JY.tags.map((t,i)=><span key={i} className="sd-tag">{t}</span>)}</div>
          <div className="sd-byline"><img className="sd-byline-av" src={p.portrait} alt={p.name} /><div className="sd-byline-text"><span className="sd-byline-name">{p.name}</span><span className="sd-byline-mod">{p.modality} · {p.place}</span></div><div className="sd-byline-rating"><JyI.star style={{width:13,height:13,color:'#F9A333'}} /><strong>{p.rating}</strong><em>· {p.reviews}</em></div></div>
          {/* the cohort card — dates + scarcity */}
          {avail==='open' && (
            <div className="jy-cohort-card">
              <div className="jy-cc-cal"><span className="jy-cc-m">Jun</span><span className="jy-cc-d">17</span></div>
              <div className="jy-cc-info"><div className="jy-cc-when">Cohort begins {c.starts}</div><div className="jy-cc-meta">{c.closes}</div></div>
              <div className="jy-cc-places"><JyX.users /><span><strong>{c.placesLeft}</strong> of {c.placesTotal} left</span></div>
            </div>
          )}
          <div className="sd-facts">
            <div className="sd-fact"><JyI.clock /><span><strong>{JY.weeks} weeks</strong> · {JY.chapters} chapters</span></div>
            <div className="sd-fact"><JyX.mic /><span><strong>{JY.oneToOnes} private hours</strong> with Mara</span></div>
            <div className="sd-fact"><JyX.users /><span><strong>Cohort</strong> · begins together</span></div>
            <div className="sd-fact"><JyX.shield /><span>By application</span></div>
          </div>
        </div>

        {avail==='paused' && <div className="sd-gap"><span className="sd-gap-dot" /><div><div className="sd-gap-t">Mara has paused new journeys</div><div className="sd-gap-s">She’s stepped back from new cohorts for now. Follow to hear when she opens the next one — your place won’t be lost.</div></div></div>}
        {avail==='soldout' && <div className="sd-gap"><span className="sd-gap-dot" /><div><div className="sd-gap-t">Between cohorts right now</div><div className="sd-gap-s">Mara walks this with a small group at a time, and the current group has set out. Leave your name for the next cohort — she opens them a few times a year.</div></div></div>}

        <section className="sd-letter">
          <div className="sd-sec-eye"><span className="sd-eye-line" />What this journey is</div>
          <h2 className="sd-h2">An answer, <em>across twelve weeks</em></h2>
          <p className="sd-letter-intent" dangerouslySetInnerHTML={{ __html: JY.intent }} />
          <div className="sd-letter-img"><img src={JY.gallery[1]} alt="" /><div className="sd-letter-sig"><img src={p.portrait} alt="" /><div><span className="sd-letter-sig-name">Mara</span><span className="sd-letter-sig-where">Toronto · she reads every reflection</span></div></div></div>
          <div className="jy-pull"><span className="jy-pull-mark"><JyI.starN cut="var(--sand-50,#fdfcfa)" /></span><blockquote>{JY.pullQuote}</blockquote></div>
          <ul className="sd-themes">
            {JY.themes.map((t,i)=>(
              <li key={i} className={"sd-theme"+(openTheme===i?' open':'')}><button className="sd-theme-eye" onClick={()=>setOpenTheme(openTheme===i?-1:i)} aria-expanded={openTheme===i}><span className="sd-theme-num">{String(i+1).padStart(2,'0')}</span><span className="sd-theme-name">{t.h}</span><span className="sd-theme-chev" aria-hidden>+</span></button><div className="sd-theme-wrap"><p className="sd-theme-body">{t.b}</p></div></li>
            ))}
          </ul>
        </section>

        {/* THE ARC — the marquee */}
        <JourneyArc />

        {/* what you receive / tenets */}
        <section className="sd-frame">
          <div className="sd-sec-eye centre"><span className="sd-eye-line" />What you walk with</div>
          <h2 className="sd-h2 centre">The shape of the <em>twelve weeks</em></h2>
          <div className="jy-tenets">
            {JY.expectations.map((t,i)=><div key={i} className="jy-tenet"><span className="jy-tenet-tick"><JyI.starN cut="var(--accent-journey-soft,#f6ece8)" /></span><span>{t}</span></div>)}
          </div>
        </section>

        <section className="sd-rx">
          <div className="sd-sec-eye"><span className="sd-eye-line" />From the women who’ve walked it</div>
          <h2 className="sd-h2">Notes from <em>Mara’s journeys</em></h2>
          <article className="sd-rx-feat"><div className="sd-rx-stars">{stars(featured.rating)}</div><p className="sd-rx-quote">“{featured.text}”</p><div className="sd-rx-attr"><span className="sd-rx-av">{featured.name[0]}</span><div><span className="sd-rx-name">{featured.name} · {featured.where}</span><span className="sd-rx-meta">{featured.hour} · {featured.when}</span></div></div></article>
          <div className="sd-rx-row">{supporting.map((r,i)=><article key={i} className="sd-rx-card"><div className="sd-rx-stars sm">{stars(r.rating)}</div><p className="sd-rx-card-q">“{r.text}”</p><div className="sd-rx-attr sm"><span className="sd-rx-av">{r.name[0]}</span><div><span className="sd-rx-name">{r.name} · {r.where}</span><span className="sd-rx-meta">{r.hour}</span></div></div></article>)}</div>
          <button className="sd-rx-all">Read all {p.reviews} reviews of Mara’s work <JyI.arrR /></button>
        </section>

        <section className="sd-frame">
          <div className="sd-sec-eye centre"><span className="sd-eye-line" />How it’s held</div>
          <h2 className="sd-h2 centre">What you’ll need, <em>and how we hold it</em></h2>
          <div className="sd-frame-group"><div className="sd-frame-head">Before, nearby, after</div>
            {JY.frame.near.map((r,i)=><div key={i} className={"sd-frame-acc"+(openCare===i?' open':'')}><button className="sd-frame-acc-head" onClick={()=>setOpenCare(openCare===i?-1:i)} aria-expanded={openCare===i}><span className="sd-frame-k">{r.k}</span><span className="sd-frame-chev" aria-hidden>+</span></button><div className="sd-frame-acc-wrap"><p className="sd-frame-t">{r.t}</p></div></div>)}
          </div>
          <div className="sd-frame-group"><div className="sd-frame-head">How we hold it</div>
            {JY.frame.hold.map((r,i)=><div key={i} className="sd-frame-hold"><span className="sd-frame-ic">{JyX[r.ic]?JyX[r.ic]():JyI[r.ic]()}</span><div><div className="sd-frame-hold-t">{r.t}</div><div className="sd-frame-hold-b">{r.b}</div></div></div>)}
          </div>
        </section>
        <div className="sd-scroll-pad" />
      </div>

      {avail==='open' && <div className="sd-freefirst"><JyI.starN style={{width:13,height:13,color:'var(--accent-journey,#A8553F)'}} />No charge to apply · <em>Mara reviews first — pay only if you’re accepted</em></div>}
      <div className="sd-bookbar">
        <div className="sd-bookbar-price"><span className="sd-price-num">{JY.currency}{JY.price}</span><span className="sd-price-per">or {JY.currency}{JY.plans[1].amt}/mo · {JY.cancelWindow}</span></div>
        <button className="sd-book" onClick={openBook}>{avail==='soldout' ? <>Join the next cohort’s list<JyI.arrR /></> : avail==='paused' ? <>Notify me<JyI.bell /></> : <>Apply to join<JyI.arrR /></>}</button>
      </div>

      {book && window.JourneyBookSheet && <window.JourneyBookSheet open={book} onClose={()=>setBook(null)} />}
    </div>
  );
}

window.JourneyDetail = JourneyDetail;
window.JourneyArc = JourneyArc;
