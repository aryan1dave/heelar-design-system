/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Journey progress map. Time-paced + held. The spine
// around the lesson view (don't rebuild the player).
// states: mid · enrolled · oneToOne · live · caughtup · behind · complete · loading
// ════════════════════════════════════════════════════════════
const { useState: useJmS } = React;
const JI = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  msg:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-1.2 4.3 8.6 8.6 0 0 1-7.4 4.2 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3 8.6 8.6 0 0 1 4.2-7.4A8.4 8.4 0 0 1 11.5 2a8.6 8.6 0 0 1 8.5 8.5z"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  letter:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  practice:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/></svg>,
  reflect:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 4l6 6L8 22H2v-6z"/><path d="M13 5l6 6"/></svg>,
  session:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4 3.7-6 8-6s7.5 2 8 6"/></svg>,
  live:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3"/><path d="M2 20c.4-3 2.8-5 6-5"/><path d="M15 5a5 5 0 0 1 0 8M18 3a8 8 0 0 1 0 12"/></svg>,
  reading:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 5h16M4 10h16M4 15h11M4 20h7"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  rest:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 0 0 9 9 9 9 0 0 1-9-9zM3 12a9 9 0 0 1 9-9 9 9 0 0 0-9 9z"/><circle cx="12" cy="12" r="9"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  starLine:(p={})=><svg viewBox="0 0 1024 1024" fill="none" stroke="currentColor" strokeWidth="34" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};
const COVER = { letter:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900&h=400&fit=crop' };
const elIcon = (t) => JI[t] || JI.letter;

// the legible arc
function Arc({ curWeek }) {
  const ch = window.JM_CHAPTERS, wks = window.JM_WEEKS, total = window.JM_COURSE.weeks;
  return (
    <div className="jm-arc">
      <div className="jm-arc-head"><h2>The arc</h2><span className="jah-meta">{total} weeks · 4 chapters</span></div>
      <div className="jm-chapter-labels">
        {ch.map(c => (
          <div key={c.n} className={"jm-chlabel" + (c.weeks.includes(curWeek) ? '' : ' dim')} style={{ '--span': c.weeks.length }}>
            <div className="jm-chlabel-n">Ch {c.n}</div>
            <div className="jm-chlabel-t">{c.title}</div>
          </div>
        ))}
      </div>
      <div className="jm-weeks-track">
        {wks.map(w => {
          const st = w.n < curWeek ? 'done' : w.n === curWeek ? 'current' : (w.state==='soon'?'soon':'future');
          return (
            <div key={w.n} className={"jm-wk " + st}>
              <div className="jm-wk-bar" />
              <div className="jm-wk-num">{w.n}</div>
              {w.n === curWeek && <span className="jm-wk-tick"><JI.check /></span>}
            </div>
          );
        })}
      </div>
      <div className="jm-arc-legend">
        <span className="jm-leg"><span className="jl-d done" />Behind · revisit anytime</span>
        <span className="jm-leg"><span className="jl-d cur" />This week</span>
        <span className="jm-leg"><span className="jl-d fut" />Arriving</span>
      </div>
    </div>
  );
}

function Thread() {
  const t = window.JM_THREAD;
  return (
    <button className="jm-thread">
      <span className="jm-thread-av"><img src={t.portrait} alt="" /><span className="jta-lock"><JI.lock /></span></span>
      <span className="jm-thread-info"><span className="jm-thread-l">Your private thread · only you &amp; {t.with}</span><span className="jm-thread-msg">“{t.last}”</span></span>
      <span className="jm-thread-when">{t.when}</span>
      <span className="jm-thread-arrow"><JI.arrR /></span>
    </button>
  );
}

// CD-26 · read-in affordance for the reflection + its reception (logical props)
function JMReadIn(){
  const [on,setOn]=useJmS(false);
  return (<>
    <button className="jm-readin" onClick={()=>setOn(v=>!v)}><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/></svg>{on?'Showing originals':'Read in your language'}</button>
    {on && <div className="jm-readin-note"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>Machine-rendered so you can follow along. Mara wrote her reply in her own words — the original is what stands; yours stays in yours.</div>}
  </>);
}

function NowWeek({ week, fresh }) {
  const items = week.items || [];
  const doneN = items.filter(it => it.done).length;
  const nextIdx = items.findIndex(it => !it.done);
  return (
    <div className="jm-now">
      <div className="jm-now-top">
        <img src={COVER.letter} alt="" />
        {fresh && <div className="jm-fresh-tag"><span className="jne-dot" />Just arrived · Sunday 8am</div>}
        <div className="jm-now-eye"><span className="jne-dot" />This week · week {week.n}</div>
        <div className="jm-now-wk">{week.title}</div>
        <div className="jm-now-arrived">A folio of {items.length} — read, practise, reflect, in any order</div>
      </div>
      {items.length>0 && doneN<items.length && (
        <div className="jm-folio-prog"><span className="jm-folio-prog-bar">{items.map((it,i)=><span key={i} className={"jfp-seg"+(it.done?' done':'')} />)}</span><span className="jm-folio-prog-l">{doneN} of {items.length} this week · <em>nothing’s due, your pace</em></span></div>
      )}
      <div className="jm-folio">
        {items.map((it,i) => { const I = elIcon(it.type); const isNext = i===nextIdx; return (
          <button key={i} className={"jm-el"+(it.done?' is-done':'')+(isNext?' is-next':'')}>
            <span className={"jm-el-ico " + it.type}><I /></span>
            <span className="jm-el-mid"><span className="jm-el-t">{it.t}</span><span className="jm-el-m">{it.done?'done':it.meta}{isNext && <span className="jm-el-next">Next</span>}</span></span>
            {it.done ? <span className="jm-el-doneck"><JI.check /></span> : <span className="jm-el-go"><JI.arrR /></span>}
          </button>
        ); })}
      </div>
      <div className="jm-now-cta">
        <span className="jm-now-cta-txt">{nextIdx>=0 ? <>Next · <strong>{items[nextIdx].t}</strong></> : <>This week’s folio is <strong>complete</strong> — beautifully.</>}</span>
        <button className="jm-now-btn">{nextIdx>=0?'Continue this week':'Revisit'}<JI.arrR /></button>
      </div>
    </div>
  );
}

function WeekRow({ w, mode }) {
  const future = w.state === 'future' || w.state === 'soon';
  const ch = window.JM_CHAPTERS.find(c => c.weeks.includes(w.n));
  return (
    <button className={"jm-wkrow " + (future ? 'future' : 'done')}>
      <span className="jm-wkrow-badge"><span className="jwb-l">Wk</span><span className="jwb-n">{w.n}</span></span>
      <span className="jm-wkrow-info">
        <span className="jm-wkrow-ch">Chapter {ch?.n} · {ch?.title}</span>
        <span className="jm-wkrow-t">{w.title}</span>
        <span className="jm-wkrow-m">
          {w.oneToOne && <span className="jm-wkrow-tags"><span className="jm-wkrow-tag s11"><JI.session />1:1 hour</span></span>}
          {w.live && <span className="jm-wkrow-tags"><span className="jm-wkrow-tag live"><JI.live />Live circle</span></span>}
          {!w.oneToOne && !w.live && (future ? 'a letter & a practice' : `${(w.items||[]).length} elements · done`)}
        </span>
      </span>
      <span className="jm-wkrow-right">
        {future ? <><span className="jm-wkrow-arrives">{w.arrives}</span><span className="jm-wkrow-lock"><JI.lock /></span></>
                : <span className="jm-wkrow-revisit">Revisit</span>}
      </span>
    </button>
  );
}

function JourneyMap({ viewport='desktop', mode='mid', shape='cohort', preview=false }) {
  const isMobile = viewport==='mobile';
  const solo = shape==='solo';
  const c = window.JM_COURSE, wks = window.JM_WEEKS;
  const curWeek = mode==='complete' ? 12 : mode==='enrolled' ? 0 : (mode==='oneToOne'||mode==='oneToOneBooked'||mode==='oneToOneMissed') ? 6 : mode==='live' ? 9 : 5;
  const here = wks.find(w => w.n === (curWeek||5)) || wks[4];
  const chap = window.JM_CHAPTERS.find(ch => ch.weeks.includes(curWeek||1)) || window.JM_CHAPTERS[0];

  const Chrome = (
    <>
      <div className="jm-top">
        <button className="jm-back"><JI.back />My Learning</button>
        <button className="jm-tool"><JI.msg /></button>
      </div>
      <div className="jm-id">
        <div className="jm-id-eye"><span className="jie-dot" />Journey<span className="jie-sep">·</span>{solo?'A held 1:1 path · your own pace':c.cadence}</div>
        <div className="jm-id-title">After the <em>Noise</em></div>
        <div className="jm-id-row">
          <span className="jm-id-prac"><img src={c.portrait} alt="" /><span>guided by {c.who}</span></span>
          {mode!=='enrolled' && <span className="jm-id-where">Chapter <strong>{chap.n} of 4</strong> · week {curWeek} of 12</span>}
          {mode==='enrolled' && <span className="jm-id-where">Enrolled {c.enrolled}</span>}
        </div>
      </div>
    </>
  );

  if (mode==='loading') return (
    <div className={"jm-host"+(isMobile?' is-mobile':'')}>{Chrome}
      <div className="jm-page"><div className="jm-sk" style={{height:150,marginBottom:22}} /><div className="jm-sk" style={{height:320,marginBottom:22}} /><div className="jm-sk" style={{height:70}} /></div>
    </div>
  );

  return (
    <div className={"jm-host"+(isMobile?' is-mobile':'')}>{Chrome}
      <div className="jm-page">
        {/* just enrolled */}
        {mode==='enrolled' ? (
          <div className="jm-await">
            <div className="jm-await-img"><img src={c.cover} alt="" />
              <div className="jm-await-eye">The path ahead</div>
              <div className="jm-await-t">Your first letter is <em>on its way</em></div>
              <div className="jm-await-s">Twelve weeks, walked together. There's nothing to do yet — just let the arc settle, and meet Mara when the first letter arrives.</div>
            </div>
            <div className="jm-await-foot"><JI.cal /><span>Week 1 arrives <strong>Sunday 26 January, 8am</strong> your time</span></div>
          </div>
        ) : mode==='caughtup' ? (
          <div className="jm-banner rest">
            <span className="jm-banner-ico"><JI.rest /></span>
            <div><div className="jm-banner-t">You're <em>{solo?'at your own pace':'with the rhythm'}</em></div><div className="jm-banner-s">{solo?'Everything Mara has opened for you is behind you — beautifully. There’s no cohort to keep up with; the next chapter opens when you’re ready, and Mara paces it with you.':'Everything released is behind you — beautifully. Week 6 arrives Sunday 8 June. Rest in the pause; it\u2019s part of the walk.'}</div></div>
            <button className="jm-banner-btn">Revisit week 5</button>
          </div>
        ) : mode==='paused' ? (
          <div className="jm-banner hold">
            <span className="jm-banner-ico"><JI.rest /></span>
            <div><div className="jm-banner-t">Mara has <em>paused the cohort</em> this week</div><div className="jm-banner-s">She’s holding the next letter a few days — sometimes the path needs to breathe. Week 6 now arrives <strong>Sunday 15 June</strong>. Nothing’s lost; your place is kept.</div></div>
            <button className="jm-banner-btn">Revisit week 5</button>
          </div>
        ) : mode==='held' ? (
          <div className="jm-banner hold">
            <span className="jm-banner-ico"><JI.reflect /></span>
            <div><div className="jm-banner-t">Mara is <em>reading your checkpoint</em></div><div className="jm-banner-s">You’ve shared your week-5 reflection — your next week opens once Mara responds. She reads each one herself, so it’s worth the wait. Nothing for you to do.</div></div>
            <button className="jm-banner-btn">Revisit week 5</button>
          </div>
        ) : mode==='heldLate' ? (
          <div className="jm-banner hold">
            <span className="jm-banner-ico"><JI.reflect /></span>
            <div><div className="jm-banner-t">Still with <em>Mara</em> — and we’ve nudged her</div><div className="jm-banner-s">Your checkpoint has been waiting a few days, so we’ve sent Mara a gentle nudge. Your place holds, and your next week opens the moment she responds — you’re not in a queue you can’t see.</div></div>
            <button className="jm-banner-btn">Message Mara</button>
          </div>
        ) : mode==='closing' ? (
          <div className="jm-now">
            <div className="jm-now-top"><img src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=900&h=400&fit=crop" alt="" />
              <div className="jm-now-eye"><span className="jne-dot" />The closing · week 12</div>
              <div className="jm-now-wk">A quieter return</div>
              <div className="jm-now-arrived">The last movement — a final letter, and the last gathering on Thursday</div>
            </div>
            <div className="jm-folio">
              <button className="jm-el is-next"><span className="jm-el-ico live"><JI.live /></span><span className="jm-el-mid"><span className="jm-el-t">The last gathering · together</span><span className="jm-el-m">Thu 7pm GMT · opens 10 min before<span className="jm-el-next">Thursday</span></span></span><span className="jm-el-go"><JI.cal /></span></button>
              <button className="jm-el"><span className="jm-el-ico letter"><JI.letter /></span><span className="jm-el-mid"><span className="jm-el-t">The final letter · what you carry</span><span className="jm-el-m">read · 6 min</span></span><span className="jm-el-go"><JI.arrR /></span></button>
            </div>
            <div className="jm-now-cta"><span className="jm-now-cta-txt">The arc closes <strong>gently</strong> — nothing ends abruptly.</span><button className="jm-now-btn">Add Thursday to calendar<JI.cal /></button></div>
          </div>
        ) : mode==='closed' ? (
          <div className="jm-banner rest">
            <span className="jm-banner-ico"><JI.star /></span>
            <div><div className="jm-banner-t">This journey has <em>closed</em></div><div className="jm-banner-s">Twelve weeks, walked. Everything you received — every letter, practice and recording — remains yours to return to, always. Your credential is in your saved &amp; credentials.</div></div>
            <button className="jm-banner-btn">View what remains</button>
          </div>
        ) : mode==='reflected' ? (
          <div className="jm-now">
            <div className="jm-now-top"><img src={COVER.letter} alt="" />
              <div className="jm-now-eye"><span className="jne-dot" />This week · week 5</div>
              <div className="jm-now-wk">The tender middle</div>
              <div className="jm-now-arrived">You shared a reflection — and it didn’t go into a void</div>
            </div>
            <div className="jm-reflthread">
              <JMReadIn />
              <div className="jm-rt-you"><span className="jm-rt-l">Your reflection · 2 days ago</span><p>“The body-scan undid something. I cried and it was good.”</p></div>
              <div className="jm-rt-recv"><JI.check />Mara received this</div>
              <div className="jm-rt-reply"><img src={c.portrait} alt="" /><div><span className="jm-rt-who">Mara replied</span><p>“That’s the work, Maya — letting it move. I’m right here for the next part.”</p></div></div>
            </div>
          </div>
        ) : mode==='behind' ? (
          <div className="jm-banner behind">
            <span className="jm-banner-ico"><JI.letter /></span>
            <div><div className="jm-banner-t">Three letters are <em>waiting</em></div><div className="jm-banner-s">The path keeps your place — nothing's lost. Pick up wherever feels right; weeks 3, 4 and 5 are open whenever you are.</div></div>
            <button className="jm-banner-btn">Open week 3</button>
          </div>
        ) : mode==='complete' ? (
          <div className="jm-now"><div className="jm-now-top" style={{minHeight:200}}>
            <img src={c.cover} alt="" />
            <div className="jm-now-eye"><span className="jne-dot" />The arc, walked</div>
            <div className="jm-now-wk">You reached the quiet</div>
            <div className="jm-now-arrived">Twelve weeks, twelve letters, three hours with Mara — complete. The path stays open to revisit.</div>
          </div></div>
        ) : mode==='oneToOne' ? (
          <div className="jm-now">
            <div className="jm-now-top"><img src={c.cover} alt="" />
              <div className="jm-now-eye"><span className="jne-dot" />This week · week 6</div>
              <div className="jm-now-wk">A private hour</div>
              <div className="jm-now-arrived">The mid-arc point — an hour with Mara, just the two of you</div>
            </div>
            <div className="jm-folio">
              <button className="jm-el"><span className="jm-el-ico session"><JI.session /></span><span className="jm-el-mid"><span className="jm-el-t">Your mid-arc hour with Mara</span><span className="jm-el-m">1:1 · 60 min · choose a time</span></span><span className="jm-el-go"><JI.cal /></span></button>
              <button className="jm-el"><span className="jm-el-ico letter"><JI.letter /></span><span className="jm-el-mid"><span className="jm-el-t">A letter before we meet</span><span className="jm-el-m">read · 4 min</span></span><span className="jm-el-go"><JI.arrR /></span></button>
            </div>
            <div className="jm-now-cta"><span className="jm-now-cta-txt"><strong>Book your hour</strong> — Mara holds Tuesday & Thursday evenings.</span><button className="jm-now-btn">Schedule the 1:1<JI.arrR /></button></div>
          </div>
        ) : mode==='oneToOneBooked' ? (
          <div className="jm-now">
            <div className="jm-now-top"><img src={c.cover} alt="" />
              <div className="jm-now-eye"><span className="jne-dot" />This week · week 6</div>
              <div className="jm-now-wk">A private hour</div>
              <div className="jm-now-arrived">Booked — Thursday 12 June, 7pm. Mara will open the room shortly before.</div>
            </div>
            <div className="jm-folio">
              <button className="jm-el is-next"><span className="jm-el-ico session"><JI.session /></span><span className="jm-el-mid"><span className="jm-el-t">Your mid-arc hour with Mara</span><span className="jm-el-m">Thu 12 Jun · 7pm · 60 min<span className="jm-el-next">Booked</span></span></span><span className="jm-el-go"><JI.cal /></span></button>
              <button className="jm-el is-done"><span className="jm-el-ico letter"><JI.letter /></span><span className="jm-el-mid"><span className="jm-el-t">A letter before we meet</span><span className="jm-el-m">done</span></span><span className="jm-el-doneck"><JI.check /></span></button>
            </div>
            <div className="jm-now-cta"><span className="jm-now-cta-txt">Opens <strong>10 min before</strong> · you can reschedule up to 24h ahead.</span><button className="jm-now-btn">Reschedule<JI.cal /></button></div>
          </div>
        ) : mode==='oneToOneMissed' ? (
          <div className="jm-now">
            <div className="jm-now-top"><img src={c.cover} alt="" />
              <div className="jm-now-eye"><span className="jne-dot" />This week · week 6</div>
              <div className="jm-now-wk">A private hour</div>
              <div className="jm-now-arrived">Thursday’s hour passed — life happens. Mara’s held the space; let’s find another time.</div>
            </div>
            <div className="jm-miss"><span className="jm-miss-ico"><JI.letter /></span><div><div className="jm-miss-t">You missed Thursday’s hour — no shame</div><div className="jm-miss-s">Nothing’s lost, and the arc waits. Mara keeps Tuesday & Thursday evenings open for you.</div></div></div>
            <div className="jm-now-cta"><span className="jm-now-cta-txt"><strong>Find another time</strong> — your hour is still yours.</span><button className="jm-now-btn">Rebook the 1:1<JI.arrR /></button></div>
          </div>
        ) : mode==='live' ? (
          <div className="jm-now">
            <div className="jm-now-top"><img src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=900&h=400&fit=crop" alt="" />
              <div className="jm-now-eye"><span className="jne-dot" />This week · week 9</div>
              <div className="jm-now-wk">Live circle · together</div>
              <div className="jm-now-arrived">A scheduled hour where the whole cohort gathers</div>
            </div>
            <div className="jm-folio">
              <button className="jm-el"><span className="jm-el-ico live"><JI.live /></span><span className="jm-el-mid"><span className="jm-el-t">Live circle · breathing together</span><span className="jm-el-m">Sun 29 Jun · 7pm GMT · opens 10 min before</span></span><span className="jm-el-go"><JI.cal /></span></button>
              <button className="jm-el"><span className="jm-el-ico letter"><JI.letter /></span><span className="jm-el-mid"><span className="jm-el-t">A letter · letting it move</span><span className="jm-el-m">read</span></span><span className="jm-el-go"><JI.arrR /></span></button>
            </div>
            <div className="jm-now-cta"><span className="jm-now-cta-txt"><strong>Sunday 29 June, 7pm</strong> — add it to your calendar.</span><button className="jm-now-btn">Add to calendar<JI.cal /></button></div>
          </div>
        ) : (
          <NowWeek week={here} fresh={mode==='arrived'} />
        )}

        {mode!=='enrolled' && mode!=='complete' && <Arc curWeek={curWeek||5} />}

        <Thread />

        {/* past + future weeks (skip for enrolled/complete framing simplicity) */}
        {mode!=='enrolled' && (<>
          {wks.filter(w => w.n < (curWeek||5)).length>0 && <>
            <div className="jm-sec-l">Behind you · revisit anytime</div>
            <div className="jm-wklist">{wks.filter(w => w.n < (curWeek||5)).slice(-3).map(w => <WeekRow key={w.n} w={{...w,state:'done'}} />)}</div>
          </>}
          <div className="jm-sec-l">Arriving</div>
          <div className="jm-wklist">{wks.filter(w => w.n > (curWeek||5)).slice(0,4).map(w => <WeekRow key={w.n} w={{...w,state:w.state==='soon'?'soon':'future'}} />)}</div>
        </>)}

        {/* horizon */}
        <div className={"jm-horizon" + (mode==='complete'?' reached':'')}>
          <span className="jm-horizon-star">{mode==='complete'?<JI.star />:<JI.starLine />}</span>
          <div className="jm-horizon-info">
            <div className="jm-horizon-l">{mode==='complete'?'The horizon, reached':'The horizon'}</div>
            <div className="jm-horizon-t">{mode==='complete'?<>Your <em>credential</em> is ready</>:<>Week 12 · <em>the last letter</em></>}</div>
            <div className="jm-horizon-s">{mode==='complete'?'A record of the whole arc you walked — not a grade.':'The arc closes with a final hour and a credential — a record of the work, not a grade.'}</div>
          </div>
          {mode==='complete' && <button className="jm-horizon-btn">View credential</button>}
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { JourneyMap });
