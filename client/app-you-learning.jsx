/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · My Learning · NATIVE (Phase 4)
// Faithful translation of you-learning.jsx. Course (a library you study ·
// purple · % + lessons) vs Journey (a path you walk · terracotta ·
// chapter stepper) stay visually distinct; one continue-next obvious.
// Tapping pushes into Course home / Journey map. All states. Uses
// window.LRN_ITEMS / LRN_WITHDRAWN + .yn shell + window.YTabbar.
//   props: mode = full | empty | loading · withdrawn
// ════════════════════════════════════════════════════════════
const Li = window.YI;
const LRx = {
  walk:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 21l4-8 3 3v5M9 13l-1-5 4-1 2 4 3 1"/><circle cx="13" cy="4" r="1.6"/></svg>,
  seal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="6"/><path d="m9 14-1 7 4-2 4 2-1-7"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
};

function LrnCard({ it }) {
  const course = it.kind==='course', fresh = it.status==='fresh';
  return (
    <button className="lr-card" data-kind={it.kind}>
      <div className="lr-cover"><img src={it.cover} alt="" /></div>
      <div className="lr-body">
        <div className="lr-toprow"><span className="lr-kind"><span className="lr-kdot" />{course?'Course · a library':'Journey · a path'}</span><span className="lr-active">{it.active}</span></div>
        <div className="lr-title">{it.title}</div>
        <div className="lr-with"><img src={it.portrait} alt="" />{course?'with':'guided by'} {it.who}</div>
        {fresh ? (
          <>
            <div className="lr-fresh">A fresh start — <strong>{it.next}</strong> is waiting. No pressure, no streak.</div>
            <span className="lr-begin">{course?<LRx.play />:<LRx.walk />}Begin here</span>
          </>
        ) : course ? (
          <>
            <div className="lr-bar"><span className="lr-bar-fill" style={{width:it.pct+'%'}} /></div>
            <div className="lr-progrow"><span className="lr-lessons"><strong>{it.done} of {it.total}</strong> lessons</span><span className="lr-pct">{it.pct}%</span></div>
            <div className="lr-next"><span className="lr-next-ico"><LRx.play /></span><span className="lr-next-txt"><span className="lr-nl">Continue</span><span className="lr-nv">{it.next}</span></span><span className="lr-next-arr"><Li.arrR /></span></div>
            {it.plan && <div className="lr-plan"><span className="lr-plan-ico"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg></span><span className="lr-plan-mid"><span className="lr-plan-t">Payment plan · {it.plan.left} of {it.plan.count} left</span><span className="lr-plan-s">Next {it.plan.next} · to your {it.plan.card}</span></span><span className="lr-plan-link" onClick={(e)=>e.stopPropagation()}>Receipts</span></div>}
          </>
        ) : (
          <>
            <div className="lr-steps">
              {Array.from({length:it.chapters}).map((_,i)=>(
                <React.Fragment key={i}>{i>0 && <span className={"lr-seg"+(i<=it.chapter-1?' done':'')} />}<span className={"lr-step"+(i<it.chapter-1?' done':i===it.chapter-1?' now':'')} /></React.Fragment>
              ))}
            </div>
            <div className="lr-stage">Chapter {it.chapter} of {it.chapters} · <strong>{it.stage}</strong></div>
            <div className="lr-next"><span className="lr-next-ico"><LRx.walk /></span><span className="lr-next-txt"><span className="lr-nl">Continue the path</span><span className="lr-nv">{it.next}</span></span><span className="lr-next-arr"><Li.arrR /></span></div>
          </>
        )}
      </div>
    </button>
  );
}

function LrnWithdrawn({ it }) {
  const course = it.kind==='course'; const first = it.who.split(' ')[0];
  return (
    <div className="lr-withdrawn" data-kind={it.kind}>
      <div className="lr-wd-cover"><img src={it.cover} alt="" /><span className="lr-wd-veil" /><span className="lr-wd-eye"><span className="ybk-pdot amber" />{first} withdrew this {course?'course':'journey'}</span></div>
      <div className="lr-wd-body">
        <div className="lr-wd-title">{it.title}</div>
        <div className="lr-wd-with"><img src={it.portrait} alt="" />{course?'with':'guided by'} {it.who}</div>
        <div className="lr-wd-note"><p>“{it.note}”</p></div>
        <div className="lr-wd-grid"><div className="lr-wd-cell"><span className="lr-wc-k">Your access</span><span className="lr-wc-v">{it.access}</span></div><div className="lr-wd-cell"><span className="lr-wc-k">The work you did</span><span className="lr-wc-v">{it.kept}</span></div></div>
        <div className="lr-wd-refund"><span className="ybk-refund-check"><Li.check /></span><div><div className="ybk-rf-t">A refund for what’s unfinished — {it.refund}</div><div className="ybk-rf-s">Back to {it.refundTo} · {it.refundWhen}. Nothing for you to do.</div></div></div>
        <div className="lr-wd-actions"><button className="ybk-rebook"><LRx.play />Watch the {it.done} lessons you have</button><button className="ybk-rebook ghost">Find something similar<Li.arrR /></button></div>
      </div>
    </div>
  );
}

function LrnDoneRow({ it }) {
  const course = it.kind==='course';
  return (
    <button className="lr-done">
      <span className="lr-done-thumb"><img src={it.cover} alt="" /><span className="lr-done-check"><Li.check /></span></span>
      <div className="lr-done-info"><div className="lr-done-name">{it.title}</div><div className="lr-done-meta"><span className="lr-kdot" style={{background:course?'var(--accent-course,#462E8A)':'var(--accent-journey,#A8553F)'}} />{course?'Course':'Journey'} · {it.who} · completed {it.completed}</div></div>
      {course && it.credential ? <span className="lr-done-cred"><LRx.seal />Credential</span> : <span className="lr-done-revisit">Revisit</span>}
    </button>
  );
}

function YouLearning({ mode='full', withdrawn=false, onBack }) {
  const items = window.LRN_ITEMS;
  const active = items.filter(i=>i.status!=='done');
  const done = items.filter(i=>i.status==='done');
  return (
    <div className="yn-host">
      <div className="yn-subhead"><button className="yn-back" onClick={onBack}><Li.back /></button><span className="yn-subhead-t">Your practice</span></div>
      <div className="yn-scroll">
        <div className="lr-head"><div className="lr-head-eye"><span className="yn-fdot" />Your practice</div><h1 className="lr-h1">My <em>Learning</em></h1>
          {mode==='full' && <><div className="lr-sub">Courses you study, journeys you walk — pick the thread back up.</div>
            <div className="lr-tally"><div className="lr-tally-cell course"><div className="lr-tally-n">2</div><div className="lr-tally-l">courses</div></div><div className="lr-tally-cell journey"><div className="lr-tally-n">2</div><div className="lr-tally-l">journeys</div></div><div className="lr-tally-cell"><div className="lr-tally-n">1</div><div className="lr-tally-l">credential</div></div></div></>}
        </div>

        {mode==='empty' ? (
          <div className="lr-empty">
            <div className="lr-empty-art"><span><img src="https://images.unsplash.com/photo-1545389336-cf090694435e?w=200&h=260&fit=crop" alt="" /></span><span><img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200&h=260&fit=crop" alt="" /></span><span><img src="https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=200&h=260&fit=crop" alt="" /></span></div>
            <h3>Nothing to study <em>yet</em></h3>
            <p>Courses are libraries you study at your own pace; journeys are guided paths you walk with a practitioner. When you begin one, it’ll wait for you here.</p>
            <button className="ybk-empty-cta">Explore courses &amp; journeys<Li.arrR /></button>
          </div>
        ) : mode==='loading' ? (
          <div className="lr-list">{[0,1].map(i=><div key={i} className="lr-card" style={{cursor:'default'}}><div className="lr-cover yn-sk" /><div className="lr-body"><span className="yn-sk yn-sk-l" style={{width:'30%'}} /><span className="yn-sk yn-sk-l" style={{width:'60%',height:16}} /><span className="yn-sk yn-sk-l" style={{width:'40%'}} /><span className="yn-sk yn-sk-l" style={{width:'100%',height:5,marginTop:8}} /><span className="yn-sk yn-sk-l" style={{width:'70%',height:28}} /></div></div>)}</div>
        ) : (
          <>
            <div className="lr-pick"><span className="yn-fdot" />Pick up where you left off</div>
            {withdrawn && <LrnWithdrawn it={window.LRN_WITHDRAWN} />}
            <div className="lr-list">{active.map(it=><LrnCard key={it.id} it={it} />)}</div>
            {done.length>0 && <><div className="ybk-group">Completed</div><div className="lr-list">{done.map(it=><LrnDoneRow key={it.id} it={it} />)}</div></>}
          </>
        )}
        <div className="yn-pad" />
      </div>
      {window.YTabbar && <window.YTabbar />}
    </div>
  );
}

window.YouLearning = YouLearning;
