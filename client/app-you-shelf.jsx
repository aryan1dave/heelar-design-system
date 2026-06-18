/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Saved + Credentials · NATIVE (Phase 4)
// Two quiet archival shelves, one pattern. Saved = bookmarked offerings /
// content / practitioners (kinds distinct; gone items fail gracefully).
// Credentials = blockchain-verifiable records from completed courses /
// journeys (traces to source, NOT a PDF). Faithful to you-shelf.jsx.
// Uses window.SAVED / SAVED_FILTERS / CREDENTIALS + .yn shell + YTabbar.
//   YouSaved: mode = full | empty | loading
//   YouCredentials: mode = full | one | empty | loading
// ════════════════════════════════════════════════════════════
const { useState: useShS } = React;
const Si = window.YI;
const SHx = {
  heartF:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 21s-7-4.5-9.5-9A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>,
  bookmark:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  verify:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 12l2 2 4-4"/><path d="M12 3l2 1.6 2.5.2 1 2.3 2 1.6-.7 2.4.7 2.4-2 1.6-1 2.3-2.5.2L12 21l-2-1.6-2.5-.2-1-2.3-2-1.6.7-2.4L4.5 9 6.5 7.4l1-2.3L10 4.9z"/></svg>,
  starLine:(p={})=><svg viewBox="0 0 1024 1024" fill="none" stroke="currentColor" strokeWidth="30" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};
const OTYPE = { session:'Session', workshop:'Workshop', course:'Course', circle:'Circle', journey:'Journey' };
const CTYPE = { audio:'Audio', video:'Video', blog:'Reading' };

// ── SAVED ──
function SavedItem({ it }) {
  const kindLabel = it.kind==='offering' ? OTYPE[it.otype] : it.kind==='content' ? CTYPE[it.ctype] : 'Practitioner';
  return (
    <button className={"sv-item"+(it.gone?' gone':'')}>
      <span className={"sv-thumb"+(it.kind==='practitioner'?' round':'')}><img src={it.cover} alt="" /></span>
      <div className="sv-mid">
        <span className={"sv-kind "+it.kind}><span className="sv-kdot" />{kindLabel}</span>
        <span className="sv-it-title">{it.title}</span>
        <span className={"sv-it-meta"+(it.gone?' gone':'')}>{it.gone?'No longer available':it.meta}</span>
      </div>
      <span className="sv-remove" aria-label="Remove" onClick={(e)=>e.stopPropagation()}><SHx.heartF /></span>
    </button>
  );
}

function YouSaved({ mode='full', onBack }) {
  const [filter, setFilter] = useShS('all');
  const items = window.SAVED.filter(i=>filter==='all'||i.kind===filter);
  return (
    <div className="yn-host">
      <div className="yn-subhead"><button className="yn-back" onClick={onBack}><Si.back /></button><span className="yn-subhead-t">Your practice</span></div>
      <div className="yn-scroll">
        <div className="sv-head"><div className="sv-head-eye"><span className="yn-fdot" />Your practice</div><h1 className="sv-h1">Saved <em>for later</em></h1>
          {mode!=='empty' && <div className="sv-sub">A bookmark you can tap anywhere — kept here until you return to it.</div>}
          {mode==='full' && <div className="sv-tally"><div className="sv-tally-cell"><div className="sv-tally-n">{window.SAVED.length}</div><div className="sv-tally-l">kept</div></div></div>}
        </div>
        {mode==='empty' ? (
          <div className="sv-empty">
            <div className="sv-empty-ico"><SHx.bookmark /></div>
            <h3>Nothing saved <em>yet</em></h3>
            <p>Tap the heart on anything across Heelar — an offering, a practice, a practitioner — and it’s kept here for whenever you’re ready to return.</p>
            <button className="ybk-empty-cta">Wander Discover<Si.arrR /></button>
          </div>
        ) : mode==='loading' ? (
          <div className="sv-grid">{[0,1,2,3].map(i=><div key={i} className="sv-item" style={{cursor:'default'}}><span className="sv-thumb yn-sk" /><div className="sv-mid"><span className="yn-sk yn-sk-l" style={{width:'40%',height:9}} /><span className="yn-sk yn-sk-l" style={{width:'80%',height:13}} /><span className="yn-sk yn-sk-l" style={{width:'55%',height:11}} /></div></div>)}</div>
        ) : (
          <>
            <div className="sv-filters">{window.SAVED_FILTERS.map(f=><button key={f.id} className={"sv-chip"+(filter===f.id?' on':'')} onClick={()=>setFilter(f.id)}>{f.label}</button>)}</div>
            <div className="sv-grid">{items.map(it=><SavedItem key={it.id} it={it} />)}</div>
          </>
        )}
        <div className="yn-pad" />
      </div>
      {window.YTabbar && <window.YTabbar />}
    </div>
  );
}

// ── CREDENTIALS ──
function CredCard({ c }) {
  if (c.revoked) return (
    <div className="cr-card revoked">
      <span className="cr-seal muted"><SHx.starLine /></span>
      <div className="cr-info">
        <div className="cr-eye">Withdrawn</div>
        <div className="cr-title">{c.title}</div>
        <div className="cr-revoke-why">This credential has been withdrawn — {c.revokeReason || 'the issuing course was restructured'}. It’s never removed silently; if this doesn’t seem right, talk to us and we’ll look into it together.</div>
        <button className="cr-revoke-link" onClick={(e)=>e.stopPropagation()}><SHx.verify />Talk to us about this</button>
      </div>
    </div>
  );
  return (
    <button className={"cr-card"+(c.fresh?' fresh':'')}>
      <span className="cr-seal"><SHx.starLine /></span>
      <div className="cr-info">
        <div className="cr-eye">{c.kind==='course'?'Course credential':'Journey credential'}{c.fresh && <span className="cr-fresh">Just earned</span>}</div>
        <div className="cr-title">{c.title}</div>
        <div className="cr-from"><img src={c.portrait} alt="" />Awarded by {c.who} · {c.hours}</div>
        <div className="cr-meta">
          {c.anchorPending
            ? <span className="cr-verify pending"><SHx.verify />Verified · chain proof follows within a day</span>
            : <span className="cr-verify"><SHx.verify />Blockchain-verifiable</span>}
          <span className="cr-hash">{c.id_hash}</span>
          <span className="cr-when">Earned {c.earned}</span>
        </div>
        {c.fresh && <div className="cr-actions"><span className="cr-act" onClick={(e)=>e.stopPropagation()}>Share</span><span className="cr-act" onClick={(e)=>e.stopPropagation()}>Download</span><span className="cr-act" onClick={(e)=>e.stopPropagation()}>Public verify link</span></div>}
      </div>
      <span className="cr-open"><Si.arrR /></span>
    </button>
  );
}

function YouCredentials({ mode='full', onBack }) {
  const list = mode==='one' ? window.CREDENTIALS.slice(0,1) : window.CREDENTIALS;
  return (
    <div className="yn-host">
      <div className="yn-subhead"><button className="yn-back" onClick={onBack}><Si.back /></button><span className="yn-subhead-t">Your practice</span></div>
      <div className="yn-scroll">
        <div className="sv-head"><div className="sv-head-eye"><span className="yn-fdot" />Your practice</div><h1 className="sv-h1">Your <em>credentials</em></h1>
          {mode!=='empty' && <div className="sv-sub">A record of the work you did — earned, and verifiable. Never a grade.</div>}
          {mode!=='empty' && mode!=='loading' && <div className="sv-tally"><div className="sv-tally-cell"><div className="sv-tally-n">{list.length}</div><div className="sv-tally-l">earned</div></div></div>}
        </div>
        {mode==='empty' ? (
          <div className="sv-empty">
            <div className="sv-empty-ico cred"><SHx.starLine /></div>
            <h3>No credentials <em>yet</em></h3>
            <p>Finish a course or walk a journey to the end, and you’ll earn a verifiable record of the work — not a score, just proof you did it. It’ll live here.</p>
            <button className="ybk-empty-cta">See your learning<Si.arrR /></button>
          </div>
        ) : mode==='loading' ? (
          <div className="cr-list">{[0,1].map(i=><div key={i} className="cr-card" style={{cursor:'default'}}><span className="cr-seal yn-sk" /><div className="cr-info"><span className="yn-sk yn-sk-l" style={{width:'30%',height:10}} /><span className="yn-sk yn-sk-l" style={{width:'60%',height:18}} /><span className="yn-sk yn-sk-l" style={{width:'45%',height:12}} /></div></div>)}</div>
        ) : (
          <div className="cr-list">{list.map(c=><CredCard key={c.id} c={c} />)}</div>
        )}
        <div className="yn-pad" />
      </div>
      {window.YTabbar && <window.YTabbar />}
    </div>
  );
}

Object.assign(window, { YouSaved, YouCredentials });
