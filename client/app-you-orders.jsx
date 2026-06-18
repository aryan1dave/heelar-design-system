/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Bazaar orders · NATIVE (Phase 4)
// The heaviest hub section — a 3-level drill, faithful to you-orders.jsx:
//   List → Order detail (push) → Returns (bottom sheet over detail).
// Tracking stays IN-PAGE as a native timeline — never a courier bounce.
// Heelar-owned 14-day returns; refund amount/timing/method explicit.
// Uses window.ORD / ORDER_DETAIL / RETURN_* + .yn shell + .bs sheet.
//   YouOrders(mode=full|empty|loading, onOpen)  ·  OrderDetail(orderId, mode)
// ════════════════════════════════════════════════════════════
const { useState: useOrS } = React;
const Oi = window.YI;
const OX = {
  truck:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>,
  box:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  doc:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 13h6M9 17h6"/></svg>,
  ret:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 7v6h6"/><path d="M3 13a9 9 0 1 0 3-7.7L3 8"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  info:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  bag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  card:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  refresh:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/></svg>,
  help:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.4 1c0 1.8-2.6 2.5-2.6 2.5M12 17h.01"/></svg>,
  qr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M20 14v.01M14 20h.01M20 20v.01M17 17v.01"/></svg>,
};

function listEta(o) {
  if (o.status==='processing') return { cls:'prep', I:OX.box, t:o.eta };
  if (o.status==='exception') return { cls:'warn', I:OX.truck, t:o.eta };
  if (o.status==='cancelled') return { cls:'muted', I:OX.x, t:'Cancelled · refunded' };
  if (o.status==='shipped') return { cls:'transit', I:OX.truck, t:o.eta };
  if (o.status==='returning') return { cls:'muted', I:OX.ret, t:'Return in progress' };
  if (o.status==='delivered') return { cls:'done', I:OX.check, t:o.delivered };
  if (o.status==='partial') return { cls:'done', I:OX.check, t:o.delivered+' · partially returned' };
  if (o.status==='delivered-past') return { cls:'muted', I:OX.check, t:o.delivered };
  if (o.status==='refunded') return { cls:'muted', I:OX.refresh, t:'Refunded' };
  return { cls:'muted', I:OX.box, t:'' };
}
const DET_PILL = { processing:'Preparing', exception:'Delayed', cancelled:'Cancelled', shipped:'On its way', delivered:'Delivered', 'delivered-past':'Delivered', partial:'Partially returned', returning:'Return in progress', refunded:'Refunded' };

// ── LEVEL 1 · list ──
function ListCard({ o, onOpen }) {
  const e = listEta(o); const E = e.I;
  const summary = o.items.length>1 ? `${o.items[0].t} + ${o.items.length-1} more` : o.items[0].t;
  const badge = o.status==='shipped'?'On its way':o.status==='processing'?'Preparing':o.status==='exception'?'Delayed':o.status==='returning'?'Return':null;
  return (
    <button className="or-lc" onClick={onOpen}>
      <div className="or-lc-thumb"><img src={o.items[0].img} alt="" />{badge && <span className="or-lc-badge">{badge}</span>}</div>
      <div className="or-lc-body">
        <div className="or-lc-top"><span className="or-lc-id">{o.id}</span><span className="or-lc-date">· {o.date}</span></div>
        <div className={"or-lc-eta "+e.cls}><E />{e.t}</div>
        <div className="or-lc-items">{summary}</div>
        <div className="or-lc-foot"><span className="or-lc-total">{o.total}</span><span className="or-lc-manage">Manage order<Oi.arrR /></span></div>
      </div>
    </button>
  );
}

function YouOrders({ mode='full', onOpen=()=>{}, onBack }) {
  const active = window.ORD.filter(o=>['processing','shipped','returning'].includes(o.status));
  const history = window.ORD.filter(o=>!['processing','shipped','returning'].includes(o.status));
  return (
    <div className="yn-host">
      <div className="yn-subhead"><button className="yn-back" onClick={onBack}><Oi.back /></button><span className="yn-subhead-t">Your practice</span></div>
      <div className="yn-scroll">
        <div className="or-head"><div className="or-head-eye"><span className="yn-fdot" />Your practice</div><h1 className="or-h1">Bazaar <em>orders</em></h1>
          {mode!=='empty' && <div className="or-sub">Things on their way to you, and things that have arrived.</div>}
          {mode==='full' && <div className="or-tally"><div className="or-tally-cell"><div className="or-tally-n">{active.length}</div><div className="or-tally-l">in transit</div></div></div>}
        </div>
        {mode==='empty' ? (
          <div className="or-empty"><div className="or-empty-ico"><OX.bag /></div><h3>No orders <em>yet</em></h3><p>When you order a tool from the Bazaar — a crystal, a candle, a sound bowl — it’ll appear here, from preparing to arrived.</p><button className="ybk-empty-cta">Visit the Bazaar<Oi.arrR /></button></div>
        ) : mode==='loading' ? (
          <div className="or-list">{[0,1].map(i=><div key={i} className="or-lc" style={{cursor:'default'}}><div className="or-lc-thumb yn-sk" /><div className="or-lc-body"><span className="yn-sk yn-sk-l" style={{width:'30%'}} /><span className="yn-sk yn-sk-l" style={{width:'55%',height:15}} /><span className="yn-sk yn-sk-l" style={{width:'45%'}} /></div></div>)}</div>
        ) : (
          <>
            <div className="or-group">Active</div>
            <div className="or-list">{active.map(o=><ListCard key={o.id} o={o} onOpen={()=>onOpen(o.id)} />)}</div>
            <div className="or-policy"><OX.info /><span><strong>Returns are handled by Heelar</strong>, not individual makers — one process for everything. Free returns within {window.RETURN_POLICY.window}, refunded {window.RETURN_POLICY.refund}.</span></div>
            <div className="or-group">Delivered</div>
            <div className="or-list">{history.map(o=><ListCard key={o.id} o={o} onOpen={()=>onOpen(o.id)} />)}</div>
          </>
        )}
        <div className="yn-pad" />
      </div>
      {window.YTabbar && <window.YTabbar />}
    </div>
  );
}

// ── LEVEL 2 · order detail (push) ──
function OrderDetail({ orderId='HLR-20471', mode='detail', returnOutcome=null, onBack }) {
  const o = window.ORD.find(x=>x.id===orderId) || window.ORD[0];
  const d = window.ORDER_DETAIL[o.id] || {};
  const [panel,setPanel] = useOrS(mode==='return' || mode==='return-done');
  const [cancelP,setCancelP] = useOrS(mode==='cancel' || mode==='cancel-done');
  const e = listEta(o); const E = e.I;
  const inWindow = o.status==='delivered';
  const canReturn = inWindow || o.status==='partial';
  const delivered = ['delivered','partial','delivered-past'].includes(o.status);

  return (
    <div className="yn-host">
      <div className="yn-subhead"><button className="yn-back" onClick={onBack}><Oi.back /></button><span className="yn-subhead-t">Bazaar orders</span></div>
      <div className="yn-scroll">
        <div className="od-headrow"><div><div className="od-eyebrow"><span className="od-edot" />Order {o.id} · {o.date}</div><h1 className="od-h1">Your <em>order</em></h1></div><span className={"od-pill "+o.status}><span className="od-pdot" />{DET_PILL[o.status]}</span></div>

        {/* status & tracking — the heart (in-page timeline, never a courier bounce) */}
        <div className="od-panel">
          <div className="od-panel-l"><OX.truck />Status &amp; tracking</div>
          <div className={"od-eta-big "+e.cls}><span className="od-eta-ico"><E /></span><div><div className="od-eta-k">{delivered?'Delivered':o.status==='returning'?'Return in progress':o.status==='exception'?'Running late':o.status==='cancelled'?'Order cancelled':'Estimated delivery'}</div><div className="od-eta-v">{e.t}</div></div></div>
          {o.exception && <div className="od-exception"><OX.info /><span>{o.exception.note}</span></div>}
          {d.timeline && (
            <div className="od-timeline">
              {d.timeline.map((s,i)=>(
                <div key={i} className={"od-tl"+(s.done?'':' pending')}>
                  <div className="od-tl-rail"><span className={"od-tl-dot"+(s.exception?' exc':s.now?' now':s.done?' done':'')} />{i<d.timeline.length-1 && <span className={"od-tl-line"+(s.done?' done':'')} />}</div>
                  <div className="od-tl-body"><div className="od-tl-k">{s.k}</div><div className="od-tl-d">{s.d}</div></div>
                </div>
              ))}
            </div>
          )}
          {d.tracking && (
            <div className="od-track"><div className="od-track-row"><div><div className="od-track-no">{d.tracking}</div><div className="od-track-carrier">{d.carrier}</div></div><button className="od-track-copy">Copy</button></div><div className="od-track-note"><OX.info />Tracked here, step by step — no need to leave Heelar.</div></div>
          )}
          {d.shipTo && <div className="od-shipto"><div className="od-shipto-l">Ship to</div>{d.shipTo}</div>}
        </div>

        {/* actions */}
        <div className="od-panel">
          <div className="od-panel-l"><OX.box />This order</div>
          <div className="od-actions">
            {(o.status==='processing'||o.status==='exception') && <button className="od-action" onClick={()=>setCancelP(true)}><span className="od-action-ico"><OX.x /></span><span className="od-action-mid"><span className="od-action-t">{o.status==='exception'?'Cancel — it hasn’t arrived':'Cancel this order'}</span><span className="od-action-s">{o.status==='processing'?'Free to cancel before it ships':'Full refund if you’d rather not wait'}</span></span><span className="od-action-arr"><Oi.arrR /></span></button>}
            {canReturn && inWindow && <button className="od-action primary" onClick={()=>setPanel(true)}><span className="od-action-ico"><OX.ret /></span><span className="od-action-mid"><span className="od-action-t">Return or refund</span><span className="od-action-s">Within your 14-day window</span></span><span className="od-action-arr"><Oi.arrR /></span></button>}
            {o.status==='returning' && <button className="od-action"><span className="od-action-ico"><OX.ret /></span><span className="od-action-mid"><span className="od-action-t">Track your return</span><span className="od-action-s">Refund processing</span></span><span className="od-action-arr"><Oi.arrR /></span></button>}
            <button className="od-action"><span className="od-action-ico"><OX.refresh /></span><span className="od-action-mid"><span className="od-action-t">Buy again</span><span className="od-action-s">Reorder from the Bazaar</span></span><span className="od-action-arr"><Oi.arrR /></span></button>
            <button className="od-action"><span className="od-action-ico"><OX.doc /></span><span className="od-action-mid"><span className="od-action-t">Receipt &amp; invoice</span><span className="od-action-s">View or download</span></span><span className="od-action-arr"><Oi.arrR /></span></button>
            <button className="od-action"><span className="od-action-ico"><OX.help /></span><span className="od-action-mid"><span className="od-action-t">Get help with this order</span><span className="od-action-s">We’ll answer here, in context</span></span><span className="od-action-arr"><Oi.arrR /></span></button>
          </div>
          {inWindow && o.returnBy && <div className="od-window-note"><OX.clock />{o.returnBy}</div>}
          {o.status==='delivered-past' && <div className="od-window-note past"><OX.info />The 14-day return window has passed · your receipt stays here</div>}
        </div>

        {/* contents & payment */}
        <div className="od-panel">
          <div className="od-panel-l"><OX.bag />Contents &amp; payment</div>
          {o.items.map((it,i)=>(
            <div key={i} className={"od-item"+(it.returned?' returned':'')}>
              <span className="od-item-thumb"><img src={it.img} alt="" /></span>
              <div className="od-item-mid"><div className="od-item-t">{it.t}</div><div className="od-item-q">Qty {it.q}{o.status==='shipped'&&i===1 && <span className="od-istatus prep">Preparing</span>}{o.status==='shipped'&&i===0 && <span className="od-istatus shipped">Shipped</span>}{it.returned && <span className="od-istatus returned">Returned · refunded</span>}</div></div>
            </div>
          ))}
          {d.money && (<div className="od-money"><div className="od-money-row"><span>Subtotal</span><span>{d.money.subtotal}</span></div><div className="od-money-row"><span>Shipping</span><span>{d.money.shipping}</span></div><div className="od-money-row total"><span>Total {o.status==='refunded'||o.status==='partial'?'paid':'charged'}</span><span>{d.money.total}</span></div></div>)}
          <div className="od-pay"><OX.card /><span>Paid with <strong>{d.pay||'Visa ·· 4242'}</strong> · {o.id} · {o.date}</span></div>
          {o.status==='partial' && <div className="od-refund-line"><OX.check /><span>{o.returned} · to your original payment method</span></div>}
          {o.status==='refunded' && <div className="od-refund-line"><OX.check /><span>{o.refunded} · to your original payment method</span></div>}
        </div>

        {/* return in progress (level-2.5 trackable) */}
        {o.status==='returning' && returnOutcome==='rejected' && (
          <div className="od-panel">
            <div className="od-panel-l"><OX.ret />Your return</div>
            <div className="od-reject"><span className="od-reject-ico"><OX.info /></span><div><div className="od-reject-t">This one didn’t meet the return conditions</div><div className="od-reject-s">It arrived with signs of use beyond unboxing, so we can’t refund it — but nothing’s lost. We’re sending it back to you free of charge, and a person is here if it doesn’t feel right.</div></div></div>
            <div className="od-actions" style={{marginTop:14}}><button className="od-action"><span className="od-action-ico"><OX.truck /></span><span className="od-action-mid"><span className="od-action-t">Track it coming back to you</span><span className="od-action-s">Arrives in a few days · no charge</span></span><span className="od-action-arr"><Oi.arrR /></span></button><button className="od-action"><span className="od-action-ico"><OX.help /></span><span className="od-action-mid"><span className="od-action-t">Talk to a person</span><span className="od-action-s">If this doesn’t feel right, we’ll look again</span></span><span className="od-action-arr"><Oi.arrR /></span></button></div>
          </div>
        )}
        {o.status==='returning' && returnOutcome!=='rejected' && (
          <div className="od-panel">
            <div className="od-panel-l"><OX.ret />Your return</div>
            <div className="or-rsteps">
              {window.RETURN_STAGES.map((s,i)=>(<div key={i} className="or-rnode">{i>0 && <span className={"or-rseg"+(i<=o.returnStage?' done':'')} />}<span className={"or-rdot"+(i<o.returnStage?' done':i===o.returnStage?' now':'')} /><span className={"or-rlabel"+(i===o.returnStage?' on':'')}>{s}</span></div>))}
            </div>
            <div className="od-refund-line" style={{marginTop:4}}><OX.clock style={{color:'var(--sand-500)'}} /><span style={{color:'var(--ink-700)'}}>Refund of {o.total} follows to your original card once it reaches us.</span></div>
          </div>
        )}
        <div className="yn-pad" />
      </div>
      {window.YTabbar && <window.YTabbar />}
      {panel && <ReturnPanel o={o} startStep={mode==='return-done'?'done':'pick'} onClose={()=>setPanel(false)} />}
      {cancelP && <CancelOrderSheet o={o} d={d} startStep={mode==='cancel-done'?'done':'confirm'} onClose={()=>setCancelP(false)} />}
    </div>
  );
}

// ── LEVEL 3 · returns (bottom sheet over detail) ──
function ReturnPanel({ o, onClose, startStep='pick' }) {
  const [step,setStep] = useOrS(startStep);
  const [items,setItems] = useOrS([0]);
  const [reason,setReason] = useOrS('Changed my mind');
  const rf = window.RETURN_FLOW;
  const refund = o.items.length>1 && items.length<o.items.length ? '£24.00' : o.total;
  return (
    <div className="bs-overlay yn-sheet" onClick={onClose}>
      <div className="bs-scrim" />
      <div className="bs-sheet" onClick={e=>e.stopPropagation()}>
        <div className="bs-grip"><span /></div>
        {step==='done' ? (
          <>
            <div className="bs-head"><div className="bs-head-info"><div className="bs-head-title">Return requested</div><div className="bs-head-meta">{o.id}</div></div><button className="bs-head-close" onClick={onClose}><OX.x /></button></div>
            <div className="bs-body">
              <div className="bs-confirm"><div className="bs-confirm-mark"><OX.check /></div><h3>Your return is <em>set up</em></h3><div className="bs-confirm-sub">Send it back within 14 days and your refund of {refund} follows to your original card.</div><div className="or-ref">Reference <strong>{rf.ref}</strong></div></div>
              <div className="or-label"><span className="or-label-qr"><OX.qr /></span><div className="or-label-info"><div className="or-label-t">Your prepaid {rf.label.carrier} label</div><div className="or-label-s">Drop at {rf.label.drop}, {rf.label.by}. Show the QR — no printer needed.</div></div><button className="or-label-btn">Get label</button></div>
              <div className="or-cond"><OX.info /><span><strong>Heelar handles it from here.</strong> We’ll track it back and tell you each step — all inside Heelar.</span></div>
            </div>
            <div className="bs-foot"><button className="bs-btn full" onClick={onClose}>Done</button></div>
          </>
        ) : (
          <>
            <div className="bs-head"><div className="bs-head-info"><div className="bs-head-title">Return an item</div><div className="bs-head-meta">{o.id} · {o.delivered||'delivered'}</div></div><button className="bs-head-close" onClick={onClose}><OX.x /></button></div>
            <div className="bs-body">
              <div className="bs-title">What would you like to <em>return</em>?</div>
              {o.items.filter(it=>!it.returned).map((it,i)=>{ const idx=o.items.indexOf(it); return (
                <div key={idx} className={"or-pick"+(items.includes(idx)?' on':'')} onClick={()=>setItems(s=>s.includes(idx)?s.filter(x=>x!==idx):[...s,idx])}><span className="or-pick-box"><OX.check /></span><img src={it.img} alt="" /><span className="or-pick-t">{it.t}</span></div>
              ); })}
              {o.items.length>1 && <div className="or-partial-note"><OX.info />Keep what you love — return only what you choose. We’ll refund just those.</div>}
              <div className="or-reasons-l">Reason</div>
              <div className="or-reasons">{window.RETURN_REASONS.map(r=><button key={r} className={"or-reason"+(reason===r?' on':'')} onClick={()=>setReason(r)}>{r}</button>)}</div>
              <div className="or-cond"><OX.info /><span><strong>Heelar handles every return.</strong> Within {window.RETURN_POLICY.window}, refunded {window.RETURN_POLICY.refund}. {window.RETURN_POLICY.conditions}</span></div>
            </div>
            <div className="bs-foot"><div className="bs-foot-row" style={{gap:10}}><button className="bs-btn ghost" onClick={onClose} style={{flex:'0 0 auto'}}>Cancel</button><button className="bs-btn" style={{flex:1}} onClick={()=>setStep('done')}><OX.ret />Get return label</button></div></div>
          </>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { YouOrders, OrderDetail });

// ── cancel-before-ship · bottom sheet (a real money action) ──
function CancelOrderSheet({ o, d, onClose, startStep='confirm' }) {
  const [step,setStep] = useOrS(startStep);
  const total = (d.money && d.money.total) || o.total;
  return (
    <div className="bs-overlay yn-sheet" onClick={onClose}>
      <div className="bs-scrim" />
      <div className="bs-sheet" onClick={e=>e.stopPropagation()}>
        <div className="bs-grip"><span /></div>
        {step==='done' ? (
          <>
            <div className="bs-head"><div className="bs-head-info"><div className="bs-head-title">Order cancelled</div><div className="bs-head-meta">{o.id}</div></div><button className="bs-head-close" onClick={onClose}><OX.x /></button></div>
            <div className="bs-body"><div className="bs-confirm"><div className="bs-confirm-mark"><OX.check /></div><h3>Your order is <em>cancelled</em></h3><div className="bs-confirm-sub">We stopped it before it shipped — nothing’s on its way, and there’s nothing to send back.</div><div className="or-cond" style={{marginTop:18}}><OX.card /><span><strong>{total} refunded</strong> to your original payment method · 3–5 business days.</span></div></div></div>
            <div className="bs-foot"><button className="bs-btn full" onClick={onClose}>Done</button></div>
          </>
        ) : (
          <>
            <div className="bs-head"><div className="bs-head-info"><div className="bs-head-title">Cancel this order</div><div className="bs-head-meta">{o.id} · {o.date}</div></div><button className="bs-head-close" onClick={onClose}><OX.x /></button></div>
            <div className="bs-body">
              <div className="bs-title">Cancel before it <em>ships</em>?</div>
              <div className="bs-sub">This order hasn’t shipped yet, so we can stop it cleanly — no return needed. {o.status==='exception'?'Since it’s running late, cancelling is free and immediate.':''}</div>
              {o.items.map((it,i)=><div key={i} className="od-item"><span className="od-item-thumb"><img src={it.img} alt="" /></span><div className="od-item-mid"><div className="od-item-t">{it.t}</div><div className="od-item-q">Qty {it.q}</div></div></div>)}
              <div className="or-refund" style={{marginTop:14}}><div className="or-refund-l">Refund to your card<div className="or-refund-ls">3–5 business days · original method</div></div><div className="or-refund-amt">{total}</div></div>
            </div>
            <div className="bs-foot"><div className="bs-foot-row" style={{gap:10}}><button className="bs-btn ghost" onClick={onClose} style={{flex:'0 0 auto'}}>Keep it</button><button className="bs-btn danger" style={{flex:1}} onClick={()=>setStep('done')}>Cancel &amp; refund</button></div></div>
          </>
        )}
      </div>
    </div>
  );
}
