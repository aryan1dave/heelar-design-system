/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Memberships. The circles you belong to → the
// door into each Circle home. Belonging, rhythm-surfaced. States:
// full · one · empty · loading (cards carry soon/joined/paused/pending).
// ════════════════════════════════════════════════════════════
const MIco = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  video:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>,
  spark:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l1.6 5.8L19 9.4l-5.4 1.6L12 17l-1.6-6L5 9.4l5.4-1.6z"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};

const MMx2 = {
  dots:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>,
  bellOff:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M13.7 21a2 2 0 0 1-3.4 0M18 8a6 6 0 0 0-9.3-5M5.3 5.3A6 6 0 0 0 6 8c0 7-3 9-3 9h14M2 2l20 20"/></svg>,
  pause:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 13l4 4L19 7"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
};

function MbSheet({ kind, c, onClose }) {
  const first=c.who.split(' ')[0];
  const head=<div className="mbsh-head"><img src={c.cover} alt="" /><div><div className="mbsh-t">{c.title}</div><div className="mbsh-m">held by {c.who} · {c.price}/{c.cadence}</div></div><button className="mbsh-x" onClick={onClose}><MMx2.x /></button></div>;
  if (kind==='manage') return (
    <div className="mbsh-scrim" onClick={onClose}><div className="mbsh" onClick={e=>e.stopPropagation()}>{head}
      <div className="mbsh-title">Manage your <em>membership</em></div>
      <button className="mb-mrow" onClick={()=>onClose('pause')}><MMx2.bellOff /><span><b>Mute this circle’s notifications</b><span>Belong without the buzz — the monthly digest still reaches you.</span></span></button>
      <button className="mb-mrow" onClick={()=>onClose('pause')}><MMx2.pause /><span><b>Pause membership</b><span>A breather — billing and access pause together.</span></span></button>
      <button className="mb-mrow danger" onClick={()=>onClose('cancel')}><MMx2.x /><span><b>Cancel membership</b><span>Leaving is easy — that’s why joining is safe.</span></span></button>
    </div></div>
  );
  if (kind==='pause') return (
    <div className="mbsh-scrim" onClick={onClose}><div className="mbsh" onClick={e=>e.stopPropagation()}>{head}
      <div className="mbsh-title">Pause for a <em>while</em></div>
      <div className="mbsh-sub">For how long?</div>
      <div className="mb-popts">{['1 month','2 months','3 months'].map((o,i)=><button key={i} className={"mb-popt"+(i===0?' on':'')}>{o}</button>)}</div>
      <div className="mb-allow"><MMx2.check />1 of 2 pauses this year</div>
      <div className="mb-def">Pausing pauses <strong>both billing and access</strong> — the space turns read-only for you. You can read along; posting and gatherings resume with you.</div>
      <div className="mbsh-foot"><button className="mbsh-ghost" onClick={onClose}>Not now</button><button className="mbsh-go" style={{background:'var(--accent-circle,#0E7490)'}}>Pause until July</button></div>
    </div></div>
  );
  return (
    <div className="mbsh-scrim" onClick={onClose}><div className="mbsh" onClick={e=>e.stopPropagation()}>{head}
      <div className="mbsh-title">Leave this <em>circle</em></div>
      <div className="mb-cancel-plain"><MMx2.check />Your membership ends <strong>30 June</strong> — the space and gatherings are yours until then. This month isn’t charged again.</div>
      <label className="mb-note-l">Anything we should know? <span>optional</span></label>
      <textarea className="mb-note" rows={3} placeholder="Only if you’d like to — it helps {first}, never required." />
      <div className="mbsh-foot"><button className="mbsh-ghost" onClick={onClose}>Stay</button><button className="mbsh-go">End membership</button></div>
    </div></div>
  );
}

function MbCard({ c, onManage }) {
  const soon = c.status === 'soon', joined = c.status === 'joined', paused = c.status === 'paused', pending = c.status === 'pending';
  return (
    <div className={"mb-card" + (paused ? ' paused' : '')} style={{position:'relative'}}>
      {onManage && !pending && <button className="mb-manage-btn" aria-label="Manage" onClick={(e)=>{e.stopPropagation();onManage();}}><MMx2.dots /></button>}
      <div className="mb-cover">
        <img src={c.cover} alt="" />
        {paused && <span className="mb-paused-tag"><MIco.pause />Paused</span>}
      </div>
      <div className="mb-body">
        <div className="mb-eyebrow">Circle · {c.cadence}</div>
        <div className="mb-title">{c.title}</div>
        <div className="mb-with">held by {c.who}</div>

        {pending ? (
          <div className="mb-pending-note"><MIco.spark />Application with {c.who.split(' ')[0]} · applied {c.applied} · not charged yet</div>
        ) : paused ? (
          <div className="mb-paused-note"><MIco.star style={{fill:'var(--accent-circle)'}} />Your seat is held — return whenever you're ready</div>
        ) : (
          <div className="mb-rhythm">
            <span className={"mb-next" + (soon ? ' soon' : '')}><span className="mbn-dot" />{c.next}</span>
            <span className={"mb-cd" + (joined ? ' first' : '')}>{c.countdown}</span>
            <span className="mb-cadence">· next gathering</span>
          </div>
        )}

        <div className="mb-foot">
          <span className="mb-room">
            {c.members.map((m,i)=><img key={i} src={m} alt="" />)}
            <span className="mb-room-more">+{c.more}</span>
          </span>
          {soon
            ? <span className="mb-join"><MIco.video />Join soon</span>
            : <>
                <span className="mb-sub">{pending ? c.price : paused ? <>{c.price} · paused</> : <><strong>{c.price}</strong> · renews {c.renews}</>}</span>
                <span className="mb-go"><MIco.arrR /></span>
              </>}
        </div>
      </div>
    </div>
  );
}

function YouMemberships({ viewport='desktop', mode='full', sheet=null }) {
  const isMobile = viewport === 'mobile';
  const u = window.YOU_USER;
  const all = window.MEMBERSHIPS;
  const list = mode === 'one' ? all.slice(0,1) : all;
  const [sh, setSh] = React.useState(sheet);
  const closing = mode==='closing', returned = mode==='returned';

  const Chrome = (
    isMobile
      ? <div className="yh-mhead"><a className="yh-logo"><span className="yh-mark"><MIco.star /></span>Heelar</a><button className="yh-av-btn"><img src={u.avatar} alt="" /></button></div>
      : <div className="yh-header"><a className="yh-logo"><span className="yh-mark"><MIco.star /></span>Heelar</a><nav className="yh-nav"><a>Today</a><a>Discover</a><a>Practice</a><a>Find</a><a>Bazaar</a></nav><button className="yh-av-btn"><img src={u.avatar} alt="" /></button></div>
  );

  const Header = (
    <div className="mb-head">
      <div>
        <div className="mb-head-eye"><span className="mbe-dot" />Your practice</div>
        <div className="mb-h1">Your <em>circles</em></div>
        {mode!=='empty' && <div className="mb-h-sub">The rooms you belong to — and when they next gather.</div>}
      </div>
      {mode==='full' && <div className="mb-tally"><div className="mb-tally-cell"><div className="mb-tally-n">{all.filter(c=>c.status!=='pending').length}</div><div className="mb-tally-l">circles</div></div></div>}
    </div>
  );

  return (
    <div className={"yh-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      {Chrome}
      <div className="yh-page">
        <button className="mb-back"><MIco.back />Your practice</button>
        {Header}
        {closing && <div className="mb-closing"><span className="mb-closing-ic"><MIco.spark /></span><div><div className="mb-closing-t">Nadia is closing <em>The Stillness Circle</em> on 30 June</div><div className="mb-closing-s">Your membership ends then, and this month is pro-rated back to your card. The space stays <strong>readable until 30 July</strong> — a month to revisit recordings and say your goodbyes — then it archives. Endings get a grace period, not a trapdoor.</div></div></div>}
        {returned && <div className="mb-welcome"><span className="mb-welcome-ic"><MMx2.check /></span><div><div className="mb-closing-t">Welcome back to <em>The Stillness Circle</em></div><div className="mb-closing-s">You’ve missed 3 gatherings while you were paused — every recording is in the library, waiting whenever you are. Posting and the next gathering resume with you.</div></div></div>}
        {mode==='empty' ? (
          <div className="mb-empty">
            <div className="mb-empty-art"><img src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=300&fit=crop" alt="" /></div>
            <h3>You haven't joined a <em>circle</em> yet</h3>
            <p>A circle is a small group held by its rhythm — the same few people, returning month after month. When you join one, it'll keep its place here.</p>
            <button className="mb-empty-cta">Find a circle<MIco.arrR /></button>
          </div>
        ) : mode==='loading' ? (
          <div className="mb-list">{[0,1,2].map(i=>(
            <div key={i} className="mb-card" style={{cursor:'default'}}>
              <div className="mb-cover mb-sk" style={{borderRadius:0}} />
              <div className="mb-body">
                <span className="mb-sk" style={{width:'28%',height:10,marginBottom:12}} />
                <span className="mb-sk" style={{width:'55%',height:16,marginBottom:10}} />
                <span className="mb-sk" style={{width:'38%',height:11,marginBottom:18}} />
                <span className="mb-sk" style={{width:'70%',height:12}} />
              </div>
            </div>
          ))}</div>
        ) : (
          <div className="mb-list">{list.map(c => <MbCard key={c.id} c={c} onManage={()=>setSh('manage')} />)}</div>
        )}
      </div>
      {sh && <MbSheet kind={sh} c={list[0]} onClose={(n)=>setSh(typeof n==='string'?n:null)} />}
    </div>
  );
}
Object.assign(window, { YouMemberships });
