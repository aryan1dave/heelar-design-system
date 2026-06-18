/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · My Learning section
// Reuses .yh-host chrome. Course (bar/lessons/purple) vs Journey
// (chapter stepper/terracotta), one continue-next list. All states.
// ════════════════════════════════════════════════════════════
const { useState: useLrnS } = React;

const LIco = {
  back: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  play: (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  card: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  walk: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 21l4-8 3 3v5M9 13l-1-5 4-1 2 4 3 1"/><circle cx="13" cy="4" r="1.6"/></svg>,
  arrR: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  check:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  seal: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="m9 14-1 7 4-2 4 2-1-7"/></svg>,
  star: (p={}) => <svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};

function LrnCard({ it, priority }) {
  const course = it.kind === 'course';
  const fresh = it.status === 'fresh';
  return (
    <div className={"lrn-card" + (fresh ? ' fresh' : '')} data-kind={it.kind}>
      <div className="lrn-cover"><img src={it.cover} alt="" /></div>
      <div className="lrn-body">
        <div className="lrn-toprow">
          <span className="lrn-kind"><span className="lk-dot" />{course ? 'Course · a library' : 'Journey · a path'}</span>
          <span className="lrn-active">{it.active}</span>
        </div>
        <div className="lrn-title">{it.title}</div>
        <div className="lrn-with"><img src={it.portrait} alt="" />{course ? 'with' : 'guided by'} {it.who}</div>

        {fresh ? (
          <>
            <div className="lrn-fresh-line">A fresh start — <strong>{it.next}</strong> is waiting. No pressure, no streak.</div>
            <button className="lrn-begin">{course ? <LIco.play /> : <LIco.walk />}Begin here</button>
          </>
        ) : course ? (
          <>
            <div className="lrn-course-prog">
              <div className="lrn-bar"><span className="lrn-bar-fill" style={{ width: it.pct + '%' }} /></div>
              <div className="lrn-prog-row"><span className="lrn-lessons"><strong>{it.done} of {it.total}</strong> lessons</span><span className="lrn-pct">{it.pct}%</span></div>
            </div>
            <div className="lrn-next">
              <span className="lrn-next-ico"><LIco.play /></span>
              <span className="lrn-next-txt"><span className="lnt-l">Continue</span><span className="lnt-v">{it.next}</span></span>
              <span className="lrn-next-arrow"><LIco.arrR /></span>
            </div>
            {it.plan && (
              <div className="lrn-plan">
                <span className="lrn-plan-ico"><LIco.card /></span>
                <span className="lrn-plan-mid"><span className="lrn-plan-t">Payment plan · {it.plan.left} of {it.plan.count} left</span><span className="lrn-plan-s">Next {it.plan.next} · to your {it.plan.card}</span></span>
                <button className="lrn-plan-link" onClick={(e) => e.stopPropagation()}>Receipts</button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="lrn-journey-prog">
              <div className="lrn-steps">
                {Array.from({ length: it.chapters }).map((_, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span className={"lrn-step-seg" + (i <= it.chapter - 1 ? ' done' : '')} />}
                    <span className={"lrn-step" + (i < it.chapter - 1 ? ' done' : i === it.chapter - 1 ? ' now' : '')} />
                  </React.Fragment>
                ))}
              </div>
              <div className="lrn-stage">Chapter {it.chapter} of {it.chapters} · <strong>{it.stage}</strong></div>
            </div>
            <div className="lrn-next">
              <span className="lrn-next-ico"><LIco.walk /></span>
              <span className="lrn-next-txt"><span className="lnt-l">Continue the path</span><span className="lnt-v">{it.next}</span></span>
              <span className="lrn-next-arrow"><LIco.arrR /></span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function LrnWithdrawnCard({ it }) {
  const course = it.kind === 'course';
  return (
    <div className="lrn-withdrawn" data-kind={it.kind}>
      <div className="lrn-wd-cover"><img src={it.cover} alt="" /><span className="lrn-wd-veil" /></div>
      <div className="lrn-wd-body">
        <div className="lrn-wd-eye"><span className="lwd-dot" />{it.who.split(' ')[0]} withdrew this {course ? 'course' : 'journey'}</div>
        <div className="lrn-wd-title">{it.title}</div>
        <div className="lrn-wd-with"><img src={it.portrait} alt="" />{course ? 'with' : 'guided by'} {it.who}</div>
        <div className="lrn-wd-note"><p>“{it.note}”</p></div>
        <div className="lrn-wd-grid">
          <div className="lrn-wd-cell"><span className="lwc-k">Your access</span><span className="lwc-v">{it.access}</span></div>
          <div className="lrn-wd-cell"><span className="lwc-k">The work you did</span><span className="lwc-v">{it.kept}</span></div>
        </div>
        <div className="lrn-wd-refund"><span className="lwr-mark"><LIco.check /></span><div><div className="lwr-t">A refund for what’s unfinished — {it.refund}</div><div className="lwr-s">Back to {it.refundTo} · {it.refundWhen}. Nothing for you to do.</div></div></div>
        <div className="lrn-wd-actions">
          <button className="lrn-wd-btn"><LIco.play />Watch the {it.done} lessons you have</button>
          <button className="lrn-wd-btn ghost">Find something similar<LIco.arrR /></button>
        </div>
      </div>
    </div>
  );
}

function LrnDoneRow({ it }) {
  const course = it.kind === 'course';
  return (
    <button className="lrn-done-row">
      <span className="lrn-done-thumb"><img src={it.cover} alt="" /><span className="lrn-done-check"><LIco.check /></span></span>
      <div className="lrn-done-info">
        <div className="lrn-done-name">{it.title}</div>
        <div className="lrn-done-meta">
          <span className="ldm-kind"><span className="lk-dot" style={{ background: course ? 'var(--accent-course)' : 'var(--accent-journey)' }} />{course ? 'Course' : 'Journey'}</span>
          · {it.who} · completed {it.completed}
        </div>
      </div>
      {course && it.credential ? <span className="lrn-done-cred"><LIco.seal />Credential</span> : <span className="lrn-done-revisit">Revisit</span>}
    </button>
  );
}

function YouLearning({ viewport = 'desktop', mode = 'full', withdrawn = false }) {
  const isMobile = viewport === 'mobile';
  const u = window.YOU_USER;
  const items = window.LRN_ITEMS;
  const active = items.filter(i => i.status !== 'done');
  const done = items.filter(i => i.status === 'done');

  const Chrome = (
    isMobile
      ? <div className="yh-mhead"><a className="yh-logo"><span className="yh-mark"><LIco.star /></span>Heelar</a><button className="yh-av-btn"><img src={u.avatar} alt="" /></button></div>
      : <div className="yh-header"><a className="yh-logo"><span className="yh-mark"><LIco.star /></span>Heelar</a><nav className="yh-nav"><a>Today</a><a>Discover</a><a>Practice</a><a>Find</a><a>Bazaar</a></nav><button className="yh-av-btn"><img src={u.avatar} alt="" /></button></div>
  );

  return (
    <div className={"yh-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      {Chrome}
      <div className="yh-page">
        <button className="lrn-back"><LIco.back />Your practice</button>

        {mode === 'empty' ? (
          <>
            <div className="lrn-head"><div><div className="lrn-head-eye"><span className="lhe-dot" />Your practice</div><div className="lrn-h1">My <em>Learning</em></div></div></div>
            <div className="lrn-empty">
              <div className="lrn-empty-art">
                <span><img src="https://images.unsplash.com/photo-1545389336-cf090694435e?w=200&h=260&fit=crop" alt="" /></span>
                <span><img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200&h=260&fit=crop" alt="" /></span>
                <span><img src="https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=200&h=260&fit=crop" alt="" /></span>
              </div>
              <h3>Nothing to study <em>yet</em></h3>
              <p>Courses are libraries you study at your own pace; journeys are guided paths you walk with a practitioner. When you begin one, it'll wait for you here.</p>
              <button className="lrn-empty-cta">Explore courses &amp; journeys<LIco.arrR /></button>
            </div>
          </>
        ) : mode === 'loading' ? (
          <>
            <div className="lrn-head"><div><div className="lrn-head-eye"><span className="lhe-dot" />Your practice</div><div className="lrn-h1">My <em>Learning</em></div></div></div>
            <div className="lrn-list">
              {[0,1,2].map(i => (
                <div key={i} className="lrn-card" style={{ cursor:'default' }}>
                  <div className="lrn-cover lrn-sk" />
                  <div className="lrn-body">
                    <span className="lrn-sk" style={{ width:'30%', height:11, marginBottom:12 }} />
                    <span className="lrn-sk" style={{ width:'60%', height:16, marginBottom:10 }} />
                    <span className="lrn-sk" style={{ width:'40%', height:11, marginBottom:16 }} />
                    <span className="lrn-sk" style={{ width:'100%', height:5, marginBottom:14 }} />
                    <span className="lrn-sk" style={{ width:'70%', height:30 }} />
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="lrn-head">
              <div>
                <div className="lrn-head-eye"><span className="lhe-dot" />Your practice</div>
                <div className="lrn-h1">My <em>Learning</em></div>
                <div className="lrn-h-sub">Courses you study, journeys you walk — pick the thread back up.</div>
              </div>
              <div className="lrn-tally">
                <div className="lrn-tally-cell course"><div className="lrn-tally-n">2</div><div className="lrn-tally-l">courses</div></div>
                <div className="lrn-tally-cell journey"><div className="lrn-tally-n">2</div><div className="lrn-tally-l">journeys</div></div>
                <div className="lrn-tally-cell done"><div className="lrn-tally-n">1</div><div className="lrn-tally-l">credential</div></div>
              </div>
            </div>

            <div className="lrn-pick"><span className="lp-dot" />Pick up where you left off</div>
            {withdrawn && <LrnWithdrawnCard it={window.LRN_WITHDRAWN} />}
            <div className="lrn-list">
              {active.map(it => <LrnCard key={it.id} it={it} />)}
            </div>

            {done.length > 0 && <>
              <div className="lrn-group">Completed</div>
              <div className="lrn-list">
                {done.map(it => <LrnDoneRow key={it.id} it={it} />)}
              </div>
            </>}
          </>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { YouLearning });
