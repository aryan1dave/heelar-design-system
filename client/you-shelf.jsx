/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Saved + Credentials. Two shelves, one pattern.
// Saved: <YouSaved mode=full|empty|loading />
// Credentials: <YouCredentials mode=full|one|empty|loading />
// ════════════════════════════════════════════════════════════
const { useState: useSvS } = React;
const SVIco = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  heartF:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 21s-7-4.5-9.5-9A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/></svg>,
  bookmark:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  verify:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 12l2 2 4-4"/><path d="M12 3l2 1.6 2.5.2 1 2.3 2 1.6-.7 2.4.7 2.4-2 1.6-1 2.3-2.5.2L12 21l-2-1.6-2.5-.2-1-2.3-2-1.6.7-2.4L4.5 9 6.5 7.4l1-2.3L10 4.9z"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  starLine:(p={})=><svg viewBox="0 0 1024 1024" fill="none" stroke="currentColor" strokeWidth="30" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};
const KIND_LABEL = { offering:'Offering', content:'Content', practitioner:'Practitioner' };
const OTYPE = { session:'Session', workshop:'Workshop', course:'Course', circle:'Circle', journey:'Journey' };
const CTYPE = { audio:'Audio', video:'Video', blog:'Reading' };

function YouChrome({ isMobile }) {
  const u = window.YOU_USER;
  return isMobile
    ? <div className="yh-mhead"><a className="yh-logo"><span className="yh-mark"><SVIco.star /></span>Heelar</a><button className="yh-av-btn"><img src={u.avatar} alt="" /></button></div>
    : <div className="yh-header"><a className="yh-logo"><span className="yh-mark"><SVIco.star /></span>Heelar</a><nav className="yh-nav"><a>Today</a><a>Discover</a><a>Practice</a><a>Find</a><a>Bazaar</a></nav><button className="yh-av-btn"><img src={u.avatar} alt="" /></button></div>;
}

// ─── SAVED ───
function SavedItem({ it }) {
  const kindLabel = it.kind === 'offering' ? OTYPE[it.otype] : it.kind === 'content' ? CTYPE[it.ctype] : 'Practitioner';
  return (
    <div className={"sv-item" + (it.gone ? ' gone' : '')}>
      <span className={"sv-thumb" + (it.kind === 'practitioner' ? ' round' : '')}><img src={it.cover} alt="" /></span>
      <div className="sv-mid">
        <span className={"sv-kind " + it.kind}><span className="svk-dot" />{kindLabel}</span>
        <span className="sv-item-title">{it.title}</span>
        <span className={"sv-item-meta" + (it.gone ? ' gone' : '')}>{it.gone ? 'No longer available' : it.meta}</span>
      </div>
      <button className="sv-remove" aria-label="Remove" onClick={(e)=>e.stopPropagation()}><SVIco.heartF /></button>
    </div>
  );
}

function YouSaved({ viewport='desktop', mode='full' }) {
  const isMobile = viewport === 'mobile';
  const [filter, setFilter] = useSvS('all');
  const items = window.SAVED.filter(i => filter === 'all' || i.kind === filter);
  return (
    <div className={"yh-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      <YouChrome isMobile={isMobile} />
      <div className="yh-page">
        <button className="sv-back"><SVIco.back />Your practice</button>
        <div className="sv-head">
          <div>
            <div className="sv-head-eye saved"><span className="sve-dot" />Your practice</div>
            <div className="sv-h1 saved">Saved <em>for later</em></div>
            {mode!=='empty' && <div className="sv-h-sub">A bookmark you can tap anywhere — kept here until you return to it.</div>}
          </div>
          {mode==='full' && <div className="sv-tally"><div className="sv-tally-cell saved"><div className="sv-tally-n">{window.SAVED.length}</div><div className="sv-tally-l">kept</div></div></div>}
        </div>

        {mode==='empty' ? (
          <div className="sv-empty saved">
            <div className="sv-empty-ico saved"><SVIco.bookmark /></div>
            <h3>Nothing saved <em>yet</em></h3>
            <p>Tap the heart on anything across Heelar — an offering, a practice, a practitioner — and it's kept here for whenever you're ready to return.</p>
            <button className="sv-empty-cta saved">Wander Discover<SVIco.arrR /></button>
          </div>
        ) : mode==='loading' ? (
          <div className="sv-grid">{[0,1,2,3].map(i=>(
            <div key={i} className="sv-item" style={{cursor:'default'}}><span className="sv-thumb sv-sk" /><div className="sv-mid"><span className="sv-sk" style={{width:'40%',height:9}} /><span className="sv-sk" style={{width:'80%',height:13}} /><span className="sv-sk" style={{width:'55%',height:11}} /></div></div>
          ))}</div>
        ) : (
          <>
            <div className="sv-filters">{window.SAVED_FILTERS.map(f=>(
              <button key={f.id} className={"sv-chip"+(filter===f.id?' on':'')} onClick={()=>setFilter(f.id)}>{f.label}</button>
            ))}</div>
            <div className="sv-grid">{items.map(it => <SavedItem key={it.id} it={it} />)}</div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── CREDENTIALS ───
function CredCard({ c }) {
  if (c.revoked) return (
    <div className="cr-card revoked">
      <span className="cr-seal"><span className="crs-star muted"><SVIco.starLine /></span></span>
      <div className="cr-info">
        <div className="cr-eye">Withdrawn</div>
        <div className="cr-title">{c.title}</div>
        <div className="cr-revoke-why">This credential has been withdrawn — {c.revokeReason || 'the issuing course was restructured'}. It's never removed silently; if this doesn't seem right, talk to us and we'll look into it together.</div>
        <button className="cr-revoke-link"><SVIco.verify />Talk to us about this</button>
      </div>
    </div>
  );
  return (
    <div className={"cr-card" + (c.fresh ? ' fresh' : '')}>
      <span className="cr-seal"><span className="crs-star">{c.fresh ? <SVIco.star /> : <SVIco.starLine />}</span></span>
      <div className="cr-info">
        <div className="cr-eye">{c.kind === 'course' ? 'Course credential' : 'Journey credential'}{c.fresh && <span className="cre-fresh">Just earned</span>}</div>
        <div className="cr-title">{c.title}</div>
        <div className="cr-from"><img src={c.portrait} alt="" />Awarded by {c.who} · {c.hours}</div>
        <div className="cr-meta">
          {c.anchorPending
            ? <span className="cr-verify pending"><SVIco.verify />Verified · chain proof follows within a day</span>
            : <span className="cr-verify"><SVIco.verify />Blockchain-verifiable</span>}
          <span className="cr-hash">{c.id_hash}</span>
          <span className="cr-when">Earned {c.earned}</span>
        </div>
        {c.fresh && <div className="cr-actions"><span className="cr-act">Share</span><span className="cr-act">Download</span><span className="cr-act">Public verify link</span></div>}
      </div>
      <span className="cr-open"><SVIco.arrR /></span>
    </div>
  );
}

function YouCredentials({ viewport='desktop', mode='full' }) {
  const isMobile = viewport === 'mobile';
  const list = mode === 'one' ? window.CREDENTIALS.slice(0,1) : window.CREDENTIALS;
  return (
    <div className={"yh-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      <YouChrome isMobile={isMobile} />
      <div className="yh-page">
        <button className="sv-back"><SVIco.back />Your practice</button>
        <div className="sv-head">
          <div>
            <div className="sv-head-eye cred"><span className="sve-dot" />Your practice</div>
            <div className="sv-h1 cred">Your <em>credentials</em></div>
            {mode!=='empty' && <div className="sv-h-sub">A record of the work you did — earned, and verifiable. Never a grade.</div>}
          </div>
          {mode!=='empty' && mode!=='loading' && <div className="sv-tally"><div className="sv-tally-cell cred"><div className="sv-tally-n">{list.length}</div><div className="sv-tally-l">earned</div></div></div>}
        </div>

        {mode==='empty' ? (
          <div className="sv-empty cred">
            <div className="sv-empty-ico cred"><SVIco.starLine /></div>
            <h3>No credentials <em>yet</em></h3>
            <p>Finish a course or walk a journey to the end, and you'll earn a verifiable record of the work — not a score, just proof you did it. It'll live here.</p>
            <button className="sv-empty-cta cred">See your learning<SVIco.arrR /></button>
          </div>
        ) : mode==='loading' ? (
          <div className="cr-list">{[0,1].map(i=>(
            <div key={i} className="cr-card" style={{cursor:'default',background:'var(--sand-50)',border:'1px solid var(--sand-200)'}}><span className="cr-seal sv-sk" style={{borderRadius:'50%'}} /><div className="cr-info"><span className="sv-sk" style={{width:'30%',height:10,display:'block',marginBottom:10}} /><span className="sv-sk" style={{width:'60%',height:18,display:'block',marginBottom:10}} /><span className="sv-sk" style={{width:'45%',height:12,display:'block'}} /></div></div>
          ))}</div>
        ) : (
          <div className="cr-list">{list.map(c => <CredCard key={c.id} c={c} />)}</div>
        )}
      </div>
    </div>
  );
}
Object.assign(window, { YouSaved, YouCredentials });
