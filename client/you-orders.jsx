/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Bazaar orders. List (summary + Manage order) →
// order detail page (answers everything) → returns panel over detail.
// <YouOrders mode=full|empty|loading />  ·  <OrderDetail orderId mode=... />
// ════════════════════════════════════════════════════════════
const { useState: useOrS } = React;
const OIco = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  truck:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>,
  box:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  doc:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 13h6M9 17h6"/></svg>,
  ret:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 7v6h6"/><path d="M3 13a9 9 0 1 0 3-7.7L3 8"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  info:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  bag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  card:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  pin:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>,
  refresh:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/></svg>,
  help:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.4 1c0 1.8-2.6 2.5-2.6 2.5M12 17h.01"/></svg>,
  ext:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>,
  qr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M20 14v.01M14 20h.01M20 20v.01M17 17v.01"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};
function YChrome({ isMobile }) {
  const u = window.YOU_USER;
  return isMobile
    ? <div className="yh-mhead"><a className="yh-logo"><span className="yh-mark"><OIco.star /></span>Heelar</a><button className="yh-av-btn"><img src={u.avatar} alt="" /></button></div>
    : <div className="yh-header"><a className="yh-logo"><span className="yh-mark"><OIco.star /></span>Heelar</a><nav className="yh-nav"><a>Today</a><a>Discover</a><a>Practice</a><a>Find</a><a>Bazaar</a></nav><button className="yh-av-btn"><img src={u.avatar} alt="" /></button></div>;
}

// ─── list ETA helper ───
function listEta(o) {
  if (o.status==='processing') return { cls:'prep', I:OIco.box, t:o.eta };
  if (o.status==='shipped') return { cls:'transit', I:OIco.truck, t:o.eta };
  if (o.status==='returning') return { cls:'muted', I:OIco.ret, t:'Return in progress' };
  if (o.status==='delivered') return { cls:'done', I:OIco.check, t:o.delivered };
  if (o.status==='partial') return { cls:'done', I:OIco.check, t:o.delivered+' · partially returned' };
  if (o.status==='delivered-past') return { cls:'muted', I:OIco.check, t:o.delivered };
  if (o.status==='refunded') return { cls:'muted', I:OIco.refresh, t:'Refunded' };
  return { cls:'muted', I:OIco.box, t:'' };
}

function ListCard({ o, onOpen }) {
  const e = listEta(o); const E = e.I;
  const summary = o.items.length>1 ? `${o.items[0].t} + ${o.items.length-1} more` : o.items[0].t;
  const badge = o.status==='shipped'?'On its way':o.status==='processing'?'Preparing':o.status==='returning'?'Return':null;
  return (
    <button className="or-lc" onClick={onOpen}>
      <div className="or-lc-thumbs"><img src={o.items[0].img} alt="" />{badge && <span className="or-lc-badge">{badge}</span>}</div>
      <div className="or-lc-body">
        <div className="or-lc-top"><span className="or-lc-id">{o.id}</span><span className="or-lc-date">· {o.date}</span></div>
        <div className={"or-lc-eta "+e.cls}><E />{e.t}</div>
        <div className="or-lc-items">{summary}</div>
        <div className="or-lc-foot">
          <span className="or-lc-total">{o.total}</span>
          <span className="or-lc-manage">Manage order<OIco.arrR /></span>
        </div>
      </div>
    </button>
  );
}

function YouOrders({ viewport='desktop', mode='full', onOpen=()=>{} }) {
  const isMobile = viewport==='mobile';
  const active = window.ORD.filter(o=>['processing','shipped','returning'].includes(o.status));
  const history = window.ORD.filter(o=>!['processing','shipped','returning'].includes(o.status));
  return (
    <div className={"yh-host"+(isMobile?' is-mobile':'')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      <YChrome isMobile={isMobile} />
      <div className="yh-page">
        <button className="or-back"><OIco.back />Your practice</button>
        <div className="or-head">
          <div>
            <div className="or-head-eye"><span className="ore-dot" />Your practice</div>
            <div className="or-h1">Bazaar <em>orders</em></div>
            {mode!=='empty' && <div className="or-h-sub">Things on their way to you, and things that have arrived.</div>}
          </div>
          {mode==='full' && <div className="or-tally"><div className="or-tally-cell"><div className="or-tally-n">{active.length}</div><div className="or-tally-l">in transit</div></div></div>}
        </div>
        {mode==='empty' ? (
          <div className="or-empty"><div className="or-empty-ico"><OIco.bag /></div><h3>No orders <em>yet</em></h3><p>When you order a tool from the Bazaar — a crystal, a candle, a sound bowl — it'll appear here, from preparing to arrived.</p><button className="or-empty-cta">Visit the Bazaar<OIco.arrR /></button></div>
        ) : mode==='loading' ? (
          <div className="or-list">{[0,1].map(i=>(<div key={i} className="or-lc" style={{cursor:'default'}}><div className="or-lc-thumbs or-sk" style={{borderRadius:0}} /><div className="or-lc-body"><span className="or-sk" style={{width:'30%',height:11,marginBottom:12}} /><span className="or-sk" style={{width:'55%',height:15,marginBottom:10}} /><span className="or-sk" style={{width:'45%',height:12}} /></div></div>))}</div>
        ) : (
          <>
            <div className="or-group-l">Active</div>
            <div className="or-list">{active.map(o=><ListCard key={o.id} o={o} onOpen={()=>onOpen(o.id)} />)}</div>
            <div className="or-policy"><OIco.info /><span><strong>Returns are handled by Heelar</strong>, not individual makers — one process for everything. Free returns within {window.RETURN_POLICY.window}, refunded {window.RETURN_POLICY.refund}.</span></div>
            <div className="or-group-l">Delivered</div>
            <div className="or-list">{history.map(o=><ListCard key={o.id} o={o} onOpen={()=>onOpen(o.id)} />)}</div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── ORDER DETAIL ───
const DET_PILL = { processing:{l:'Preparing'}, shipped:{l:'On its way'}, delivered:{l:'Delivered'}, 'delivered-past':{l:'Delivered'}, partial:{l:'Partially returned'}, returning:{l:'Return in progress'}, refunded:{l:'Refunded'} };
function OrderDetail({ viewport='desktop', orderId='HLR-20471', mode='detail' }) {
  const isMobile = viewport==='mobile';
  const o = window.ORD.find(x=>x.id===orderId) || window.ORD[0];
  const d = window.ORDER_DETAIL[o.id] || {};
  const [panel,setPanel] = useOrS(mode==='return' || mode==='return-done');
  const pill = DET_PILL[o.status] || {l:''};
  const e = listEta(o); const E = e.I;
  const canReturn = o.status==='delivered' || o.status==='partial';
  const inWindow = o.status==='delivered';

  return (
    <div className={"yh-host"+(isMobile?' is-mobile':'')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      <YChrome isMobile={isMobile} />
      <div className="yh-page">
        <button className="or-back"><OIco.back />Bazaar orders</button>
        <div className="od-headrow">
          <div>
            <div className="od-eyebrow"><span className="ore-dot" style={{width:6,height:6,borderRadius:'50%',background:'currentColor'}} />Order {o.id} · {o.date}</div>
            <div className="od-h1">Your <em>order</em></div>
          </div>
          <span className={"od-pill "+o.status}><span className="odp-dot" />{pill.l}</span>
        </div>

        <div className="od-grid">
          {/* status & tracking — the heart */}
          <div className="od-panel">
            <div className="od-panel-l"><OIco.truck />Status &amp; tracking</div>
            <div className={"od-eta-big "+e.cls}>
              <span className="od-eta-ico"><E /></span>
              <div><div className="od-eta-k">{o.status==='delivered'||o.status==='partial'||o.status==='delivered-past'?'Delivered':o.status==='returning'?'Return in progress':'Estimated delivery'}</div><div className="od-eta-v">{e.t}</div></div>
            </div>
            {d.timeline && (
              <div className="od-timeline">
                {d.timeline.map((s,i)=>(
                  <div key={i} className={"od-tl"+(s.done?'':' pending')}>
                    <div className="od-tl-rail"><span className={"od-tl-dot"+(s.now?' now':s.done?' done':'')} />{i<d.timeline.length-1 && <span className={"od-tl-line"+(s.done?' done':'')} />}</div>
                    <div className="od-tl-body"><div className="od-tl-k">{s.k}</div><div className="od-tl-d">{s.d}</div></div>
                  </div>
                ))}
              </div>
            )}
            {d.tracking && (
              <div className="od-track">
                <div className="od-track-row"><div><div className="od-track-no">{d.tracking}</div><div className="od-track-carrier">{d.carrier}</div></div><button className="od-track-copy">Copy</button></div>
                <div className="od-track-ext"><OIco.ext />Also trackable on the carrier's site</div>
              </div>
            )}
            {d.shipTo && <div className="od-shipto"><div className="od-shipto-l">Ship to</div>{d.shipTo}</div>}
          </div>

          {/* actions */}
          <div className="od-panel">
            <div className="od-panel-l"><OIco.box />This order</div>
            <div className="od-actions">
              {canReturn && inWindow && <button className="od-action primary" onClick={()=>setPanel(true)}><span className="od-action-ico"><OIco.ret /></span><span className="od-action-mid"><span className="od-action-t">Return or refund</span><span className="od-action-s">Within your 14-day window</span></span><span className="od-action-arr"><OIco.arrR /></span></button>}
              {o.status==='returning' && <button className="od-action"><span className="od-action-ico"><OIco.ret /></span><span className="od-action-mid"><span className="od-action-t">Track your return</span><span className="od-action-s">Refund processing</span></span><span className="od-action-arr"><OIco.arrR /></span></button>}
              <button className="od-action"><span className="od-action-ico"><OIco.refresh /></span><span className="od-action-mid"><span className="od-action-t">Buy again</span><span className="od-action-s">Reorder from the Bazaar</span></span><span className="od-action-arr"><OIco.arrR /></span></button>
              <button className="od-action"><span className="od-action-ico"><OIco.doc /></span><span className="od-action-mid"><span className="od-action-t">Receipt &amp; invoice</span><span className="od-action-s">View or download</span></span><span className="od-action-arr"><OIco.arrR /></span></button>
              <button className="od-action"><span className="od-action-ico"><OIco.help /></span><span className="od-action-mid"><span className="od-action-t">Get help with this order</span><span className="od-action-s">We'll answer here, in context</span></span><span className="od-action-arr"><OIco.arrR /></span></button>
            </div>
            {inWindow && o.returnBy && <div className="od-window-note"><OIco.clock />{o.returnBy}</div>}
          </div>

          {/* contents & money */}
          <div className="od-panel span">
            <div className="od-panel-l"><OIco.bag />Contents &amp; payment</div>
            {o.items.map((it,i)=>(
              <div key={i} className={"od-item"+(it.returned?' returned':'')}>
                <span className="od-item-thumb"><img src={it.img} alt="" /></span>
                <div className="od-item-mid"><div className="od-item-t">{it.t}</div><div className="od-item-q">Qty {it.q}{o.status==='shipped'&&i===1 && <span className="od-item-istatus prep">Preparing</span>}{o.status==='shipped'&&i===0 && <span className="od-item-istatus shipped">Shipped</span>}{it.returned && <span className="od-item-istatus returned">Returned</span>}</div></div>
              </div>
            ))}
            {d.money && (
              <div className="od-money">
                <div className="od-money-row"><span>Subtotal</span><span>{d.money.subtotal}</span></div>
                <div className="od-money-row"><span>Shipping</span><span>{d.money.shipping}</span></div>
                <div className="od-money-row total"><span>Total {o.status==='refunded'||o.status==='partial'?'paid':'charged'}</span><span>{d.money.total}</span></div>
              </div>
            )}
            <div className="od-pay"><OIco.card /><span>Paid with <strong>{d.pay||'Visa ·· 4242'}</strong></span><span className="od-pay-sep">·</span><span>{o.id}</span><span className="od-pay-sep">·</span><span>{o.date}</span></div>
            {o.status==='refunded' && <div className="od-pay" style={{borderTop:'none',paddingTop:0,color:'var(--royale-green)'}}><OIco.check style={{color:'var(--royale-green)'}} /><span>{o.refunded} · to your original payment method</span></div>}
          </div>

          {/* return-in-progress tracking */}
          {o.status==='returning' && (
            <div className="od-panel span od-retblock">
              <div className="od-panel-l"><OIco.ret />Your return</div>
              <div className="or-rsteps">
                {window.RETURN_STAGES.map((s,i)=>(<div key={i} className="or-rnode">{i>0 && <span className={"or-rseg"+(i<=o.returnStage?' done':'')} />}<span className={"or-rdot"+(i<o.returnStage?' done':i===o.returnStage?' now':'')} /><span className={"or-rlabel"+(i===o.returnStage?' on':'')}>{s}</span></div>))}
              </div>
            </div>
          )}
        </div>
      </div>
      {panel && <ReturnPanel o={o} startStep={mode==='return-done'?'done':'pick'} onClose={()=>setPanel(false)} />}
    </div>
  );
}

function ReturnPanel({ o, onClose, startStep='pick' }) {
  const [step,setStep] = useOrS(startStep);
  const [items,setItems] = useOrS([0]); const [reason,setReason] = useOrS('Changed my mind');
  const rf = window.RETURN_FLOW;
  if (step==='done') return (
    <div className="or-scrim" onClick={onClose}>
      <div className="or-sheet" onClick={e=>e.stopPropagation()}>
        <div className="or-sheet-head"><div><div className="osh-t">Return requested</div><div className="osh-m">{o.id}</div></div><button className="osh-x" onClick={onClose}><OIco.x /></button></div>
        <div className="or-sheet-body">
          <div className="rf-confirm">
            <div className="rf-mark"><OIco.check /></div>
            <h3>Your return is <em>set up</em></h3>
            <p>Send it back within 14 days and your refund of {rf.refund} follows to your original card.</p>
            <div className="rf-ref">Reference <strong>{rf.ref}</strong></div>
          </div>
          <div className="rf-label">
            <span className="rf-qr"><OIco.qr /></span>
            <div className="rf-label-info"><div className="rf-label-t">Your prepaid {rf.label.carrier} label</div><div className="rf-label-s">Drop at {rf.label.drop}, {rf.label.by}. Show the QR — no printer needed.</div></div>
            <button className="rf-label-btn">Get label</button>
          </div>
          <div className="or-cond"><OIco.info /><span><strong>Heelar handles it from here.</strong> We’ll track it back and email each step.</span></div>
        </div>
        <div className="or-sheet-foot"><button className="osf-go" onClick={onClose}>Done</button></div>
      </div>
    </div>
  );
  return (
    <div className="or-scrim" onClick={onClose}>
      <div className="or-sheet" onClick={e=>e.stopPropagation()}>
        <div className="or-sheet-head"><div><div className="osh-t">Return an item</div><div className="osh-m">{o.id} · {o.delivered||'delivered'}</div></div><button className="osh-x" onClick={onClose}><OIco.x /></button></div>
        <div className="or-sheet-body">
          <div className="or-sheet-title">What would you like to <em>return</em>?</div>
          {o.items.map((it,i)=>(
            <div key={i} className={"or-pick"+(items.includes(i)?' on':'')} onClick={()=>setItems(s=>s.includes(i)?s.filter(x=>x!==i):[...s,i])}>
              <span className="or-pick-box"><OIco.check /></span><img src={it.img} alt="" /><span className="or-pick-t">{it.t}</span>
            </div>
          ))}
          <div className="or-reasons-l">Reason</div>
          <div className="or-reasons">{window.RETURN_REASONS.map(r=>(<button key={r} className={"or-reason"+(reason===r?' on':'')} onClick={()=>setReason(r)}>{r}</button>))}</div>
          <div className="or-cond"><OIco.info /><span><strong>Heelar handles every return.</strong> Within {window.RETURN_POLICY.window}, refunded {window.RETURN_POLICY.refund}. {window.RETURN_POLICY.conditions}</span></div>
        </div>
        <div className="or-sheet-foot"><button className="osf-ghost" onClick={onClose}>Cancel</button><button className="osf-go" onClick={()=>setStep('done')}><OIco.ret />Get return label</button></div>
      </div>
    </div>
  );
}

// ─── RETURN FLOW · in-progress / refunded (full page) ───
function ReturnFlow({ viewport='desktop', stage=1 }) {
  const isMobile = viewport==='mobile';
  const rf = window.RETURN_FLOW; const o = window.ORD.find(x=>x.id===rf.orderId);
  const refunded = stage>=3;
  return (
    <div className={"yh-host"+(isMobile?' is-mobile':'')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      <YChrome isMobile={isMobile} />
      <div className="yh-page">
        <button className="or-back"><OIco.back />{rf.orderId}</button>
        <div className="od-headrow">
          <div>
            <div className="od-eyebrow"><span style={{width:6,height:6,borderRadius:'50%',background:'currentColor'}} />Return {rf.ref}</div>
            <div className="od-h1">Your <em>return</em></div>
          </div>
          <span className={"od-pill "+(refunded?'delivered':'returning')}><span className="odp-dot" />{refunded?'Refunded':'In progress'}</span>
        </div>

        <div className="od-grid">
          <div className="od-panel">
            <div className="od-panel-l"><OIco.ret />Progress</div>
            {refunded ? (
              <div className="rf-refunded"><span className="rf-refunded-ico"><OIco.check /></span><div><div className="rf-refunded-t">{rf.refund} refunded</div><div className="rf-refunded-s">To your {rf.method} · 3–5 business days</div></div></div>
            ) : (
              <div className="rf-label">
                <span className="rf-qr"><OIco.qr /></span>
                <div className="rf-label-info"><div className="rf-label-t">Your prepaid {rf.label.carrier} label</div><div className="rf-label-s">Drop at {rf.label.drop}. Show the QR — no printer needed.</div></div>
                <button className="rf-label-btn">Get label</button>
              </div>
            )}
            <div className="rf-track" style={{marginTop:18}}>
              {rf.stages.map((s,i)=>(
                <div key={i} className={"rf-trow"+(i>stage?' pending':'')}>
                  <div className="rf-trail"><span className={"rf-tdot"+(i<stage?' done':i===stage?' now':'')} />{i<rf.stages.length-1 && <span className={"rf-tline"+(i<stage?' done':'')} />}</div>
                  <div className="rf-tbody"><div className="rf-tk">{s.k}{i===stage && !refunded && <span className="rf-tnow-tag">Now</span>}</div><div className="rf-td">{s.d}</div><div className="rf-tnote">{s.body}</div></div>
                </div>
              ))}
            </div>
          </div>

          <div className="od-panel">
            <div className="od-panel-l"><OIco.bag />Returning</div>
            <div className="od-item"><span className="od-item-thumb"><img src={o.items[0].img} alt="" /></span><div className="od-item-mid"><div className="od-item-t">{rf.item}</div><div className="od-item-q">Qty 1 · {rf.refund}</div></div></div>
            <div className="od-pay" style={{marginTop:14}}><OIco.card /><span>Refund to <strong>{rf.method}</strong></span></div>
            <div className="od-actions" style={{marginTop:16}}>
              <button className="od-action"><span className="od-action-ico"><OIco.doc /></span><span className="od-action-mid"><span className="od-action-t">Return receipt</span><span className="od-action-s">View or download</span></span><span className="od-action-arr"><OIco.arrR /></span></button>
              <button className="od-action"><span className="od-action-ico"><OIco.help /></span><span className="od-action-mid"><span className="od-action-t">Get help with this return</span><span className="od-action-s">We'll answer here</span></span><span className="od-action-arr"><OIco.arrR /></span></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
Object.assign(window, { YouOrders, OrderDetail, ReturnFlow });
