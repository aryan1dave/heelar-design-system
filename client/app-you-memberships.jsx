/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Memberships · NATIVE (Phase 4)
// Faithful translation of you-memberships.jsx. The circles you belong
// to (teal) — belonging, rhythm-surfaced (next gathering). Each card is
// a door into its Circle home. Cards carry soon/joined/paused/pending.
// States: full | one | empty | loading. Uses window.MEMBERSHIPS + .yn
// shell + window.YTabbar.
// ════════════════════════════════════════════════════════════
const Mi = window.YI;
const MMx = {
  pause:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>,
  spark:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l1.6 5.8L19 9.4l-5.4 1.6L12 17l-1.6-6L5 9.4l5.4-1.6z"/></svg>,
  dots:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>,
  bellOff:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M13.7 21a2 2 0 0 1-3.4 0M18 8a6 6 0 0 0-9.3-5M5.3 5.3A6 6 0 0 0 6 8c0 7-3 9-3 9h14M2 2l20 20"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 13l4 4L19 7"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
};

// ── membership management sheets (V5) ──
function MbSheet({ kind, c, onClose }) {
  const first=c.who.split(' ')[0];
  const head=(
    <div className="bs-head"><span className="bs-head-img"><img src={c.cover} alt="" /></span><div className="bs-head-info"><div className="bs-head-title">{c.title}</div><div className="bs-head-meta">held by {c.who} · {c.price}/{c.cadence}</div></div><button className="bs-head-close" onClick={onClose}><MMx.x /></button></div>
  );
  if (kind==='manage') return (
    <div className="bs-overlay yn-sheet" onClick={onClose}><div className="bs-scrim" /><div className="bs-sheet" onClick={e=>e.stopPropagation()}><div className="bs-grip"><span /></div>{head}
      <div className="bs-body"><div className="bs-title">Manage your <em>membership</em></div>
        <button className="mb-manage-row" onClick={()=>onClose('mute')}><MMx.bellOff /><span><span className="mb-mr-t">Mute this circle’s notifications</span><span className="mb-mr-s">Belong without the buzz — the monthly digest still reaches you.</span></span></button>
        <button className="mb-manage-row" onClick={()=>onClose('pause')}><MMx.pause /><span><span className="mb-mr-t">Pause membership</span><span className="mb-mr-s">A breather — billing and access pause together.</span></span></button>
        <button className="mb-manage-row danger" onClick={()=>onClose('cancel')}><MMx.x /><span><span className="mb-mr-t">Cancel membership</span><span className="mb-mr-s">Leaving is easy — that’s why joining is safe.</span></span></button>
      </div></div></div>
  );
  if (kind==='pause') return (
    <div className="bs-overlay yn-sheet" onClick={onClose}><div className="bs-scrim" /><div className="bs-sheet" onClick={e=>e.stopPropagation()}><div className="bs-grip"><span /></div>{head}
      <div className="bs-body"><div className="bs-title">Pause for a <em>while</em></div>
        <div className="bs-sub">For how long?</div>
        <div className="mb-pause-opts">{['1 month','2 months','3 months'].map((o,i)=><button key={i} className={"mb-pause-opt"+(i===0?' on':'')}>{o}</button>)}</div>
        <div className="mb-allow"><MMx.check />1 of 2 pauses this year</div>
        <div className="mb-def">Pausing pauses <strong>both billing and access</strong> — the space turns read-only for you. You can read along; posting and gatherings resume with you.</div>
      </div>
      <div className="bs-foot"><div className="bs-foot-row" style={{gap:10}}><button className="bs-btn ghost" onClick={onClose} style={{flex:'0 0 auto'}}>Not now</button><button className="bs-btn" style={{flex:1,background:'var(--accent-circle,#0E7490)'}}><MMx.pause />Pause until July</button></div></div>
    </div></div>
  );
  // cancel — brand-critical: plain, one optional note, NO retention ladder
  return (
    <div className="bs-overlay yn-sheet" onClick={onClose}><div className="bs-scrim" /><div className="bs-sheet" onClick={e=>e.stopPropagation()}><div className="bs-grip"><span /></div>{head}
      <div className="bs-body"><div className="bs-title">Leave this <em>circle</em></div>
        <div className="mb-cancel-plain"><MMx.check />Your membership ends <strong>30 June</strong> — the space and gatherings are yours until then. This month isn’t charged again.</div>
        <label className="mb-note-l">Anything we should know? <span>optional</span></label>
        <textarea className="mb-note" rows={3} placeholder="Only if you’d like to — it helps {first}, never required." />
      </div>
      <div className="bs-foot"><div className="bs-foot-row" style={{gap:10}}><button className="bs-btn ghost" onClick={onClose} style={{flex:'0 0 auto'}}>Stay</button><button className="bs-btn" style={{flex:1}}>End membership</button></div></div>
    </div></div>
  );
}

function MbCard({ c, onManage }) {
  const soon=c.status==='soon', joined=c.status==='joined', paused=c.status==='paused', pending=c.status==='pending';
  const first=c.who.split(' ')[0];
  return (
    <div className={"mb-card"+(paused?' paused':'')}>
      {onManage && !pending && <button className="mb-manage-btn" aria-label="Manage" onClick={(e)=>{e.stopPropagation();onManage();}}><MMx.dots /></button>}
      <div className="mb-cover"><img src={c.cover} alt="" />{paused && <span className="mb-paused-tag"><MMx.pause />Paused</span>}</div>
      <div className="mb-body">
        <div className="mb-eyebrow">Circle · {c.cadence}</div>
        <div className="mb-title">{c.title}</div>
        <div className="mb-with">held by {c.who}</div>
        {pending ? (
          <div className="mb-pending"><MMx.spark />Application with {first} · applied {c.applied} · not charged yet</div>
        ) : paused ? (
          <div className="mb-paused-note"><Mi.star style={{width:14,height:14}} />Your seat is held — return whenever you’re ready</div>
        ) : (
          <div className="mb-rhythm"><span className={"mb-next"+(soon?' soon':'')}><span className="mb-ndot" />{c.next}</span><span className={"mb-cd"+(joined?' first':'')}>{c.countdown}</span><span className="mb-cdlabel">· next gathering</span></div>
        )}
        <div className="mb-foot">
          <span className="mb-room">{c.members.map((m,i)=><img key={i} src={m} alt="" />)}<span className="mb-room-more">+{c.more}</span></span>
          {soon
            ? <span className="mb-join"><Mi.video />Join soon</span>
            : <span className="mb-foot-right"><span className="mb-sub">{pending?c.price:paused?<>{c.price} · paused</>:<><strong>{c.price}</strong> · renews {c.renews}</>}</span><span className="mb-go"><Mi.arrR /></span></span>}
        </div>
      </div>
    </div>
  );
}

function YouMemberships({ mode='full', sheet=null, onBack }) {
  const all = window.MEMBERSHIPS;
  const list = mode==='one' ? all.slice(0,1) : all;
  const [sh, setSh] = (React.useState)(sheet);
  const closing = mode==='closing';
  return (
    <div className="yn-host">
      <div className="yn-subhead"><button className="yn-back" onClick={onBack}><Mi.back /></button><span className="yn-subhead-t">Your practice</span></div>
      <div className="yn-scroll">
        <div className="mb-head"><div className="mb-head-eye"><span className="mb-edot" />Your practice</div><h1 className="mb-h1">Your <em>circles</em></h1>
          {mode!=='empty' && <div className="mb-sub-h">The rooms you belong to — and when they next gather.</div>}
          {mode==='full' && <div className="mb-tally"><div className="mb-tally-cell"><div className="mb-tally-n">{all.filter(c=>c.status!=='pending').length}</div><div className="mb-tally-l">circles you belong to</div></div></div>}
        </div>
        {closing && (
          <div className="mb-closing">
            <span className="mb-closing-ic"><MMx.spark /></span>
            <div><div className="mb-closing-t">Nadia is closing <em>The Stillness Circle</em> on 30 June</div><div className="mb-closing-s">Your membership ends then, and this month is pro-rated back to your card. The space stays <strong>readable until 30 July</strong> — a month to revisit recordings and say your goodbyes — then it archives. Endings get a grace period, not a trapdoor.</div></div>
          </div>
        )}
        {mode==='returned' && (
          <div className="mb-welcome"><span className="mb-welcome-ic"><MMx.check /></span><div><div className="mb-closing-t">Welcome back to <em>The Stillness Circle</em></div><div className="mb-closing-s">You’ve missed 3 gatherings while you were paused — every recording is in the library, waiting whenever you are. Posting and the next gathering resume with you.</div></div></div>
        )}
        {mode==='empty' ? (
          <div className="mb-empty">
            <div className="mb-empty-art"><img src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=300&fit=crop" alt="" /></div>
            <h3>You haven’t joined a <em>circle</em> yet</h3>
            <p>A circle is a small group held by its rhythm — the same few people, returning month after month. When you join one, it’ll keep its place here.</p>
            <button className="ybk-empty-cta">Find a circle<Mi.arrR /></button>
          </div>
        ) : mode==='loading' ? (
          <div className="mb-list">{[0,1].map(i=><div key={i} className="mb-card" style={{cursor:'default'}}><div className="mb-cover yn-sk" /><div className="mb-body"><span className="yn-sk yn-sk-l" style={{width:'28%'}} /><span className="yn-sk yn-sk-l" style={{width:'55%',height:16}} /><span className="yn-sk yn-sk-l" style={{width:'38%'}} /><span className="yn-sk yn-sk-l" style={{width:'70%',height:12,marginTop:8}} /></div></div>)}</div>
        ) : (
          <div className="mb-list">{list.map(c=><MbCard key={c.id} c={c} onManage={()=>setSh('manage')} />)}</div>
        )}
        <div className="yn-pad" />
      </div>
      {window.YTabbar && <window.YTabbar />}
      {sh && <MbSheet kind={sh==='mute'?'manage':sh} c={list[0]} onClose={(next)=>{ if(next==='mute'){ setSh(null); } else if(typeof next==='string'){ setSh(next); } else { setSh(null); } }} />}
    </div>
  );
}

window.YouMemberships = YouMemberships;
