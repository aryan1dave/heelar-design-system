/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Circle home. Living room, not a feed. Rhythm-led;
// the room is faces; bounded interaction (prompt + lines + light
// reactions, no threads/DMs). Works with OR without async space.
// states: between · soon · joined · after · nospace · quiet · seat · loading
// ════════════════════════════════════════════════════════════
const { useState: useCiS } = React;const CIc = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  msg:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-1.2 4.3 8.6 8.6 0 0 1-7.4 4.2 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3 8.6 8.6 0 0 1 4.2-7.4A8.4 8.4 0 0 1 11.5 2a8.6 8.6 0 0 1 8.5 8.5z"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  video:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 14c1.5-1.5 3-3.3 3-5.5A4.5 4.5 0 0 0 12 6 4.5 4.5 0 0 0 2 8.5c0 4 6 8.5 10 11 1.3-.8 3-2 4.5-3.3"/></svg>,
  heartF:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 21s-7-4.5-9.5-9A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>,
  leaf:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 8-4 13-9 14-2 .4-4-.5-5-2"/><path d="M9 17c2-4 5-6 8-7"/></svg>,
  moon:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 14.5A8 8 0 0 1 9.5 5a7 7 0 1 0 9.5 9.5z"/></svg>,
  seat:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 19v-3h12v3M5 16v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M8 9V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3"/></svg>,
  rest:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M8 13s1.5 2 4 2 4-2 4-2"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  people:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3"/><path d="M2 20c.4-3 2.8-5 6-5"/><circle cx="17" cy="8" r="3"/><path d="M22 20c-.4-3-2.8-5-6-5"/></svg>,
  line:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 7h16M4 12h12M4 17h8"/></svg>,
  chevD:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
};

// V5 #3/#4 — report a line, and the quiet-removal states
const CI_REPORT_REASONS = ['Cruel or harassing', 'Sharing private details', 'Spam or selling', 'Off the circle’s purpose', 'Something else'];
function CiReport({ who, onClose }) {
  const [reason, setReason] = useCiS(null);
  const [sent, setSent] = useCiS(false);
  return (
    <div className="ci-sheet-scrim" onClick={onClose}><div className="ci-sheet" onClick={e=>e.stopPropagation()}>
      <div className="ci-sheet-grip"><span /></div>
      {sent ? (
        <div className="ci-report-done"><span className="ci-report-done-ic"><CIc.leaf /></span><div className="ci-report-done-t">Thank you — we’ll look at this carefully</div><div className="ci-report-done-s">A person reads every report. {who.split(' ')[0]} won’t know it was you. Witnessing the room is a kindness.</div><button className="ci-sheet-btn" onClick={onClose}>Close</button></div>
      ) : (<>
        <div className="ci-sheet-t">Report this line</div>
        <div className="ci-sheet-s">Reports help us keep the circle safe — they’re read by a person, never automated, and never shown to the author as yours.</div>
        <div className="ci-report-reasons">{CI_REPORT_REASONS.map(r=><button key={r} className={"ci-report-reason"+(reason===r?' on':'')} onClick={()=>setReason(r)}>{r}</button>)}</div>
        <button className="ci-sheet-btn" disabled={!reason} style={{opacity:reason?1:.5}} onClick={()=>setSent(true)}>Send report</button>
      </>)}
    </div></div>
  );
}

function Room({ withYou=true }) {
  const c = window.CR;
  return (
    <div className="ci-room">
      <div className="ci-room-head"><span className="ci-room-h">The room</span><span className="ci-room-sub">the same {c.members.length}–14 who return</span></div>
      <div className="ci-faces">
        <div className="ci-face host"><img src={c.portrait} alt="" /><span className="ci-face-n">{c.who.split(' ')[0]}</span></div>
        {withYou && <div className="ci-face you"><img src={window.cav(47)} alt="" /><span className="ci-face-n">You</span></div>}
        {c.members.map(m => <div key={m.n} className="ci-face"><img src={m.img} alt="" /><span className="ci-face-n">{m.n}</span></div>)}
        {Array.from({length:c.open}).map((_,i) => <div key={i} className="ci-face open"><span className="ci-face-open"><CIc.seat /></span><span className="ci-face-n">open</span></div>)}
      </div>
      <div className="ci-room-foot"><CIc.leaf />{c.open} of {c.seats} seats open · {c.running} together</div>
    </div>
  );
}

function Container() {
  const c = window.CR;
  return (
    <div className="ci-container">
      <div className="ci-note">
        <div className="ci-note-av"><img src={c.portrait} alt="" /></div>
        <div><div className="ci-note-eye">After the circle · from {c.who.split(' ')[0]}<span className="cne-when">· {c.note.when}</span></div><div className="ci-note-body">“{c.note.body}”</div></div>
      </div>
      <div className="ci-ritual"><div className="ci-ritual-eye"><CIc.moon />We open</div><div className="ci-ritual-t">{c.rituals.opening}</div></div>
      <div className="ci-ritual"><div className="ci-ritual-eye"><CIc.leaf />We close</div><div className="ci-ritual-t">{c.rituals.closing}</div></div>
    </div>
  );
}

function Space({ quiet=false, removed=false, authorRemoved=false, readOnly=null }) {
  const c = window.CR;
  const [reportWho, setReportWho] = useCiS(null);
  const [readIn, setReadIn] = useCiS(false);
  if (authorRemoved) return (
    <div className="ci-space">
      <div className="ci-prompt">
        <div className="ci-prompt-eye"><img src={c.portrait} alt="" />Theo's prompt · this month</div>
        <div className="ci-prompt-q">{c.prompt}</div>
      </div>
      <div className="ci-removed-author">
        <span className="ci-removed-ic"><CIc.leaf /></span>
        <div><div className="ci-removed-t">Your line was removed</div><div className="ci-removed-s">A line you left didn’t sit with the circle’s one guideline — <em>we witness, we don’t advise</em>. It’s only gone from the room, quietly; nothing is shown to anyone. If this doesn’t feel right, talk to us — we’d rather understand.</div><button className="ci-removed-link">Read the guideline · talk to us</button></div>
      </div>
      <div className="ci-addline"><span className="ci-addline-av"><img src={window.cav(47)} alt="" /></span><span className="ci-addline-input">Leave a line, if you'd like…</span><button className="ci-addline-btn">Share</button></div>
    </div>
  );
  if (quiet) return (
    <div className="ci-space"><div className="ci-prompt">
      <div className="ci-prompt-eye"><img src={c.portrait} alt="" />Theo's prompt · this month</div>
      <div className="ci-prompt-q">{c.prompt}</div>
    </div>
      <div className="ci-quiet">
        <div className="ci-quiet-ico"><CIc.rest /></div>
        <div className="ci-quiet-t">Quiet here, for now</div>
        <div className="ci-quiet-s">No one's left a line yet this month — and that's perfectly fine. The prompt will wait. Showing up to read is enough.</div>
      </div>
      <div className="ci-addline"><span className="ci-addline-av"><img src={window.cav(47)} alt="" /></span><span className="ci-addline-input">Leave a line, if you'd like…</span><button className="ci-addline-btn">Share</button></div>
    </div>
  );
  return (
    <div className="ci-space">
      <div className="ci-prompt">
        <div className="ci-prompt-eye"><img src={c.portrait} alt="" />Theo's prompt · this month</div>
        <div className="ci-prompt-q">{c.prompt}</div>
      </div>
      <button className="ci-readin" onClick={()=>setReadIn(v=>!v)}><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/></svg>{readIn?'Showing originals':'Read in your language'}</button>
      {readIn && <div className="ci-readin-note"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>Machine-rendered so you can follow along. Everyone wrote in their own words — what you’re witnessing is the original.</div>}
      <div className="ci-lines">
        <div className="ci-voicenote">
          <span className="ci-vn-av"><img src={c.portrait} alt="" /></span>
          <div className="ci-vn-body">
            <div className="ci-vn-eye">{c.who.split(' ')[0]}’s voice note · every other Friday</div>
            <div className="ci-vn-player"><button className="ci-vn-play"><CIc.play style={{width:14,height:14}} /></button><span className="ci-vn-wave">{[5,9,6,11,7,12,6,10,5,9,7,11,6,8,5].map((h,i)=><span key={i} style={{height:h}} />)}</span><span className="ci-vn-dur">3:04</span></div>
          </div>
        </div>
        <div className="ci-ritual-card">
          <span className="ci-ritual-ic"><CIc.moon style={{width:18,height:18}} /></span>
          <div><div className="ci-ritual-card-t">A short ritual on the new moon</div><div className="ci-ritual-card-s">Yours alone — light a candle, name one thing you’re letting go. Here only tonight; gone by morning.</div></div>
        </div>
        {c.lines.map((l,i) => (
          <React.Fragment key={i}>
            {i===0 && (
              <div className="ci-line">
                <window.FormerMember label={false} size={38} />
                <div className="ci-line-body">
                  <div className="ci-line-who"><span style={{fontStyle:'italic',color:'var(--fg-4)'}}>A former member</span></div>
                  <div className="ci-line-txt">Eight months in this room changed how I breathe. Thank you, all of you.</div>
                </div>
              </div>
            )}
            {i===1 && <div className="ci-newsince"><span>new since your last visit</span></div>}
            {(removed && i===1) ? (
          <div className="ci-line removed"><div className="ci-line-removed"><CIc.leaf />This line was removed from the room.</div></div>
        ) : (
          <div className={"ci-line" + (l.mine ? ' mine' : '')}>
            <span className="ci-line-av"><img src={l.img} alt="" /></span>
            <div className="ci-line-body">
              <div className="ci-line-who">{l.mine ? <span className="clw-you">You</span> : l.who}{!l.mine && <button className="ci-line-more" aria-label="More" onClick={()=>setReportWho(l.who)}><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></button>}</div>
              <div className="ci-line-txt">{l.line}</div>
              <div className="ci-line-react">
                <button className={"ci-react-btn" + (l.mine?'':' ')}>{l.mine ? <><CIc.heart />with you</> : <><CIc.heartF style={{color:'var(--circle)'}} />{l.react}</>}</button>
                {!l.mine && <span className="ci-react-with">{l.react} here with {l.who.split(' ')[0]}</span>}
              </div>
            </div>
          </div>
        )}
          </React.Fragment>
        ))}
      </div>
      {readOnly
        ? <div className={"ci-readonly"+(readOnly==='closed'?' closed':'')}><CIc.leaf /><span>{readOnly==='closed' ? <>The space stays readable — <strong>you can read along</strong>. New lines have closed with the circle.</> : <>You’re paused — <strong>you can read along</strong>. Posting and gatherings resume with you.</>}</span></div>
        : (<>
            <div className="ci-addline"><span className="ci-addline-av"><img src={window.cav(47)} alt="" /></span><span className="ci-addline-input">A reflection, a link, a small note…</span><button className="ci-addline-btn">Share</button></div>
            <div className="ci-space-foot">A line is plenty. No replies here — we witness, we don't advise.</div>
          </>)}
      {reportWho && <CiReport who={reportWho} onClose={()=>setReportWho(null)} />}
    </div>
  );
}

function Membership() {
  return (
    <div className="ci-mem">
      <span className="ci-mem-ico"><CIc.seat /></span>
      <div className="ci-mem-info"><div className="ci-mem-t">Your seat in the circle</div><div className="ci-mem-s"><strong>£28/month</strong> · renews 29 Jun · 11 months in</div></div>
      <div className="ci-mem-actions"><button className="ci-mem-leave">Pause or leave</button></div>
    </div>
  );
}

function PastGatherings({ empty=false }) {
  const c = window.CR;
  if (empty) return (
    <div className="ci-past">
      <div className="ci-sec-l">Past gatherings</div>
      <div className="ci-past-empty">The circle’s history will gather here, gathering by gathering.</div>
    </div>
  );
  return (
    <div className="ci-past">
      <div className="ci-sec-l">Past gatherings · the circle’s memory</div>
      {c.past.map(g => (
        <div key={g.id} className="ci-past-item">
          <div className="ci-past-head">
            <span className="ci-past-date">{g.date}</span>
            <span className="ci-past-att"><CIc.people />{g.attended} gathered</span>
          </div>
          <div className="ci-past-note">
            <img src={c.portrait} alt="" />
            <div className="ci-past-note-body">
              <div className="ci-past-note-eye">What stayed with {g.who}</div>
              <div className="ci-past-note-txt">“{g.note}”</div>
            </div>
          </div>
          <div className="ci-past-foot">
            <span className="ci-past-lines"><CIc.line />{g.lines} lines left</span>
            <span className="ci-past-prompt">“{g.prompt}”</span>
            {g.rec && !g.rec.expired && (
              <button className="ci-past-rec"><CIc.play />Replay<span className="ci-past-rec-until">· until {g.rec.until}</span></button>
            )}
          </div>
        </div>
      ))}
      <button className="ci-past-more"><CIc.chevD />See earlier gatherings</button>
    </div>
  );
}

function GatherAnchor({ mode }) {
  const c = window.CR; const near = mode==='soon';
  return (
    <div className="ci-gather">
      <div className="ci-gather-bg"><img src={c.cover} alt="" /></div>
      <div className="ci-gather-in">
        {near && <div className="ci-gather-soontag"><CIc.video style={{width:12,height:12}} />Today · opens 6:50pm</div>}
        <div className="ci-gather-eye"><span className="cge-dot" />When we next gather</div>
        <div className="ci-gather-when"><span className="ci-gather-date">{near?'Today':c.next.date}</span><span className="ci-gather-cd">{near?'in 2 hours':c.next.countdown}</span></div>
        <div className="ci-gather-time">{c.next.time} your time · together, on video</div>
        <div className="ci-gather-anchor">Anchored to Theo’s Sunday — 8:00pm in Lagos, where he sits</div>
        <div className="ci-gather-rhythm">{c.rhythm}</div>
        <div className="ci-gather-actions">
          {near ? <button className="ci-gather-join near"><CIc.video />Join the circle</button>
                : <button className="ci-gather-join"><CIc.cal />Add to calendar</button>}
          {!near && <button className="ci-gather-add">What to expect</button>}
        </div>
      </div>
    </div>
  );
}

function CircleHome({ viewport='desktop', mode='between', preview=false }) {
  const isMobile = viewport==='mobile';
  const c = window.CR;
  const Chrome = (
    <>
      <div className="ci-top"><button className="ci-back"><CIc.back />My circles</button><button className="ci-tool"><CIc.msg /></button></div>
      <div className="ci-id">
        <div className="ci-id-eye"><span className="cie-dot" />Circle<span className="cie-sep">·</span>{c.cadence}</div>
        <div className="ci-id-title">The Sunday <em>Men’s Circle</em></div>
        <div className="ci-id-row">
          <span className="ci-id-prac"><img src={c.portrait} alt="" /><span>held by {c.who}</span></span>
          <span className="ci-id-running">{c.running} running</span>
        </div>
      </div>
    </>
  );

  if (mode==='loading') return (
    <div className={"ci-host"+(isMobile?' is-mobile':'')}>{Chrome}
      <div className="ci-page"><div className="ci-sk" style={{height:240,marginBottom:20}} /><div className="ci-sk" style={{height:160,marginBottom:20}} /><div className="ci-sk" style={{height:120}} /></div>
    </div>
  );

  if (mode==='joined') return (
    <div className={"ci-host"+(isMobile?' is-mobile':'')}>{Chrome}
      <div className="ci-page">
        <div className="ci-welcome"><div className="ci-welcome-bg"><img src={c.cover} alt="" /></div><div className="ci-welcome-in">
          <div className="ci-welcome-eye">Welcome to the circle</div>
          <div className="ci-welcome-t">Your first Sunday is <em>29 June</em></div>
          <div className="ci-welcome-s">There's nothing to do yet — just settle in. Below is who you'll be sitting with, and the rhythm Theo holds. Come as you are.</div>
        </div></div>
        <Room />
        <div className="ci-sec-l">The rhythm you're joining</div>
        <Container />
        <Membership />
      </div>
    </div>
  );

  if (mode==='closed') return (
    <div className={"ci-host"+(isMobile?' is-mobile':'')}>{Chrome}
      <div className="ci-page">
        <div className="ci-closed">
          <span className="ci-closed-ic"><CIc.leaf /></span>
          <div className="ci-closed-mid"><div className="ci-closed-t">The circle has <em>closed</em></div><div className="ci-closed-s">Theo has drawn the circle to a close. The space stays readable until <strong>30 Jul</strong> — the notes, the lines, the gatherings are all still here. Nothing is taken away before then.</div></div>
        </div>
        <Room />
        <Container />
        <Space readOnly="closed" />
        <PastGatherings />
      </div>
    </div>
  );

  return (
    <div className={"ci-host"+(isMobile?' is-mobile':'')}>{Chrome}
      <div className="ci-page">
        {mode==='paused' && (
          <div className="ci-paused">
            <span className="ci-paused-ic"><CIc.rest /></span>
            <div className="ci-paused-mid"><div className="ci-paused-t">Your membership is <em>paused</em></div><div className="ci-paused-s">You can read along — everything resumes with you. Billing and gatherings are paused until you return.</div></div>
            <button className="ci-paused-btn">Resume</button>
          </div>
        )}
        <GatherAnchor mode={mode} />
        <Room />
        <Container />
        {mode!=='nospace' && (mode==='quiet' ? <Space quiet /> : mode==='removed' ? <Space removed /> : mode==='authorRemoved' ? <Space authorRemoved /> : mode==='paused' ? <Space readOnly="paused" /> : <Space />)}
        {mode==='seat' && (
          <div className="ci-seat"><span className="ci-seat-ico"><CIc.seat /></span>
            <div className="ci-seat-info"><div className="ci-seat-t">One seat is open in the circle</div><div className="ci-seat-s">If there's someone you trust who'd belong here, you can hold a seat for them.</div></div>
            <button className="ci-seat-btn">Invite someone</button>
          </div>
        )}
        <Membership />
        <PastGatherings />
      </div>
    </div>
  );
}
Object.assign(window, { CircleHome });
