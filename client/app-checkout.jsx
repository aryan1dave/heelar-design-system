/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Bazaar checkout · NATIVE translation of client/checkout.jsx.
// Cart → Address → Delivery → Payment → Confirmation, each a clean native
// screen with a progress rail. The running total + primary CTA live in a
// thumb-zone bar; tapping the total expands the full order summary (always
// knowable, never a surprise — shipping shown from delivery on).
// Wallet-first; card fields surfaced for the user (never auto-filled/stored).
// Reuses window.CK_* + ckTotals. Double-submit-guarded processing beat.
// scenario: null | 'empty' | 'oos' | 'pricechange' | 'gift' | 'region'
//          | 'newaddress' | 'declined' | 'auth' | 'offline' | 'expired' | 'loading'
// start: which step to open on (the canvas seeds each board); the flow then
// advances live.
// ════════════════════════════════════════════════════════════
const { useState: useCkN } = React;

const Ki = {
  cart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/><path d="M2 3h3l2.4 13.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.3L22 7H6"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  minus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M5 12h14"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  arrL:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 5l-7 7 7 7"/></svg>,
  chev:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  trash:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>,
  truck:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>,
  pin:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>,
  store:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 9l1.5-5h15L21 9M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9M4 9h16"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  lock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>,
  tag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>,
  edit:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>,
  wifi:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01M2 9a16 16 0 0 1 20 0M3 3l18 18"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  gift:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7S11 3 8.5 3 5.5 5.5 7 7M12 7s1-4 3.5-4 3 2.5 1.5 4"/></svg>,
  leaf:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></svg>,
  heart:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 14c1.5-1.5 3-3.3 3-5.5A4.5 4.5 0 0 0 12 5 4.5 4.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7z"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner,#fff)"/></svg>,
  phone:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>,
};
const money = n => '£' + (n % 1 === 0 ? n.toFixed(0) : n.toFixed(2));
const CKN_STEPS = [ {id:'cart',label:'Cart'},{id:'address',label:'Address'},{id:'delivery',label:'Delivery'},{id:'payment',label:'Payment'} ];

function CknStatus(){
  return (
    <div className="ckn-status">
      <span className="ckn-status-time">9:41</span>
      <span className="ckn-status-r">
        <svg viewBox="0 0 20 12" className="ckn-st-ico"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="4.5" width="3" height="7.5" rx="1" fill="currentColor"/><rect x="10" y="2" width="3" height="10" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" opacity=".4"/></svg>
        <svg viewBox="0 0 18 13" className="ckn-st-ico"><path d="M9 11.5 1.5 4A10.5 10.5 0 0 1 9 1a10.5 10.5 0 0 1 7.5 3L9 11.5Z" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".5"/><path d="M9 11.5 4.7 7.2A6 6 0 0 1 9 5.4a6 6 0 0 1 4.3 1.8L9 11.5Z" fill="currentColor"/></svg>
        <span className="ckn-st-batt"><span className="ckn-st-batt-f" /></span>
      </span>
    </div>
  );
}

function CknRail({ step }){
  const idx = CKN_STEPS.findIndex(s=>s.id===step);
  return (
    <div className="ckn-rail">
      {CKN_STEPS.map((s,i)=>(
        <React.Fragment key={s.id}>
          <div className={"ckn-rail-step"+(i<idx?' done':'')+(i===idx?' on':'')}>
            <span className="ckn-rail-dot">{i<idx ? <Ki.check/> : i+1}</span>
            <span className="ckn-rail-lbl">{s.label}</span>
          </div>
          {i<CKN_STEPS.length-1 && <span className="ckn-rail-bar"><span className="f" /></span>}
        </React.Fragment>
      ))}
    </div>
  );
}

function Field({ label, value, placeholder, half, focus, hint, kbd }){
  return (
    <label className={"ckn-field"+(half?' half':'')}>
      <span className="ckn-field-lbl">{label}</span>
      <span className={"ckn-input"+(focus?' focus':'')} inputMode={kbd}>{value || <em className="ckn-ph">{placeholder}</em>}{focus && <span className="ckn-caret" />}</span>
      {hint && <span className="ckn-field-hint">{hint}</span>}
    </label>
  );
}

// ─── CART ───
function StepCart({ cart, gift, onGift }){
  const oos = cart.some(i=>i.oos);
  const priced = cart.some(i=>i.was);
  const g = window.CK_GIFT;
  return (
    <div className="ckn-step">
      <div className="ckn-step-head"><h2 className="ckn-h">Your basket</h2><span className="ckn-step-meta">{cart.filter(i=>!i.oos).reduce((s,i)=>s+i.qty,0)} items</span></div>
      {oos && <div className="ckn-alert"><Ki.warn /><div><b>One piece sold out while it waited.</b> The singing bowl is no longer available — remove it to continue, or we’ll tell you the moment it’s back. We won’t let you pay for something we can’t send.</div></div>}
      {priced && <div className="ckn-alert soft"><Ki.tag /><div><b>A price changed since you added it.</b> The amethyst geode is now {money(88)} (was {money(82)}). No charge has been made — just so you know before you pay.</div></div>}
      <div className="ckn-cart-list">
        {cart.map(i=>(
          <div key={i.id} className={"ckn-cart-row"+(i.oos?' oos':'')}>
            <span className="ckn-cart-thumb"><img src={i.cover} alt="" />{i.oos && <span className="ckn-cart-soldout">Sold out</span>}</span>
            <div className="ckn-cart-mid">
              <div className="ckn-cart-name">{i.name}</div>
              <div className="ckn-cart-var">{i.variant}</div>
              <div className="ckn-cart-energy">{i.energy}</div>
              {i.oos
                ? <div className="ckn-cart-oos-actions"><button className="ckn-cart-notify"><Ki.mail />Notify me when it’s back</button><button className="ckn-cart-remove on"><Ki.trash />Remove</button></div>
                : <button className="ckn-cart-remove"><Ki.trash />Remove</button>}
            </div>
            <div className="ckn-cart-right">
              {!i.oos && <div className="ckn-qty"><button><Ki.minus /></button><span>{i.qty}</span><button><Ki.plus /></button></div>}
              <div className="ckn-cart-price">{i.was && <span className="ckn-was">{money(i.was)}</span>}{i.oos ? <span className="ckn-unavail">Unavailable</span> : money(i.price*i.qty)}</div>
            </div>
          </div>
        ))}
      </div>
      <div className={"ckn-gift"+(gift?' on':'')}>
        <button className="ckn-gift-head" onClick={onGift} style={{width:'100%',textAlign:'left'}}>
          <span className="ckn-gift-ico"><Ki.gift /></span>
          <span className="ckn-gift-head-t"><b>Send it as a gift</b><span>A note in your hand, no prices on the slip — sent straight to them.</span></span>
          <span className={"ckn-switch"+(gift?' on':'')}><span className="ckn-switch-knob" /></span>
        </button>
        {gift && (
          <div className="ckn-gift-body">
            <div><span className="ckn-field-lbl">Your message</span><div className="ckn-gift-note">{g.message}</div></div>
            <div><span className="ckn-field-lbl">Wrapping</span><div className="ckn-gift-wraps">{window.CK_GIFT_WRAPS.map(w=>(
              <div key={w.id} className={"ckn-gift-wrap"+(w.on?' on':'')}><span className={"ckn-radio"+(w.on?' on':'')} /><div className="ckn-gift-wrap-b"><span className="ckn-gift-wrap-l">{w.label}</span><span className="ckn-gift-wrap-s">{w.sub}</span></div><span className="ckn-gift-wrap-p">{w.price===0?'Free':'+'+money(w.price)}</span></div>
            ))}</div></div>
            <label className="ckn-save-addr"><span className="ckn-check on"><Ki.check /></span>Hide all prices on the packing slip</label>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ADDRESS ───
function StepAddress({ variant }){
  if(variant==='newaddress'){
    return (
      <div className="ckn-step">
        <div className="ckn-step-head"><h2 className="ckn-h">Ship to</h2><span className="ckn-step-meta">Your address</span></div>
        <div className="ckn-autofill">
          <span className="ckn-autofill-ico"><Ki.pin /></span>
          <span className="ckn-autofill-t"><b>Use your saved address?</b> From this phone — 14 Hillcrest Road, London. You’ll confirm before it’s used.</span>
          <button className="ckn-autofill-btn">Use it</button>
        </div>
        <div className="ckn-form">
          <Field label="Full name" value="Sasha Okonkwo" />
          <Field label="Address" placeholder="Street and number" focus />
          <Field label="Apartment, unit (optional)" placeholder="" />
          <Field label="City" placeholder="City" half />
          <Field label="Postcode" placeholder="Postcode" half />
          <Field label="Country" value="United Kingdom" />
          <Field label="Phone" placeholder="For delivery updates only" kbd="tel" hint="We share this with the courier — never for marketing." />
          <label className="ckn-save-addr"><span className="ckn-check on"><Ki.check /></span>Save this address for next time</label>
        </div>
      </div>
    );
  }
  if(variant==='region'){
    return (
      <div className="ckn-centered">
        <div className="ckn-centered-mark"><Ki.pin /></div>
        <h3>We don’t ship to that address yet</h3>
        <p>Physical goods aren’t available in your region for now — but our digital sessions, courses, and circles travel anywhere. We’re opening new regions through the year.</p>
        <div className="ckn-centered-actions"><button className="ckn-cta inline">Notify me when you do<Ki.mail /></button><button className="ckn-textbtn">Try a different address</button></div>
      </div>
    );
  }
  const addrs = window.CK_ADDRESSES;
  return (
    <div className="ckn-step">
      <div className="ckn-step-head"><h2 className="ckn-h">Ship to</h2><button className="ckn-textbtn"><Ki.plus />Add new</button></div>
      <div className="ckn-addr-list">
        {addrs.map(a=>(
          <div key={a.id} className={"ckn-addr"+(a.current?' on':'')}>
            <span className={"ckn-radio"+(a.current?' on':'')} />
            <div className="ckn-addr-body">
              <div className="ckn-addr-top"><span className="ckn-addr-label">{a.label}</span>{a.current && <span className="ckn-addr-tag">Delivering here</span>}</div>
              <div className="ckn-addr-name">{a.name}</div>
              <div className="ckn-addr-line">{a.line}, {a.city}, {a.post}</div>
              <div className="ckn-addr-line">{a.country}</div>
            </div>
            <button className="ckn-addr-edit"><Ki.edit /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DELIVERY ───
function StepDelivery({ deliveryId, onPick }){
  return (
    <div className="ckn-step">
      <div className="ckn-step-head"><h2 className="ckn-h">Delivery</h2><span className="ckn-step-meta"><Ki.pin />London N8 9AB</span></div>
      <div className="ckn-deliv-list">
        {window.CK_DELIVERY.map(m=>(
          <button key={m.id} className={"ckn-deliv"+(m.id===deliveryId?' on':'')} onClick={()=>onPick(m.id)} style={{width:'100%',textAlign:'left'}}>
            <span className={"ckn-radio"+(m.id===deliveryId?' on':'')} />
            <span className="ckn-deliv-ico">{m.id==='collect'?<Ki.store/>:<Ki.truck/>}</span>
            <div className="ckn-deliv-body">
              <div className="ckn-deliv-top"><span className="ckn-deliv-label">{m.label}</span><span className="ckn-deliv-price">{m.price===0?'Free':money(m.price)}</span></div>
              <div className="ckn-deliv-sub">{m.sub}</div>
              <div className="ckn-deliv-eta"><Ki.clock />{m.eta}{m.note && <em className="ckn-deliv-note"> · {m.note}</em>}</div>
            </div>
          </button>
        ))}
      </div>
      <div className="ckn-eco"><Ki.leaf /><span>{window.CK_PACKAGING}</span></div>
    </div>
  );
}

// ─── PAYMENT ───
function StepPayment({ variant, discount, onApplyDiscount }){
  const declined = variant==='declined';
  return (
    <div className="ckn-step">
      <div className="ckn-step-head"><h2 className="ckn-h">Payment</h2><span className="ckn-step-meta"><Ki.lock />Encrypted</span></div>
      {declined && <div className="ckn-alert"><Ki.warn /><div><b>That card was declined — no charge was made.</b> Nothing’s lost. Try again, or use another card or a wallet.</div></div>}
      <div className="ckn-wallets">
        <button className="ckn-wallet apple"><span className="ckn-wallet-glyph"></span>Pay</button>
        <button className="ckn-wallet google"><span className="g-blue">G</span><span className="g-red">o</span><span className="g-yellow">o</span><span className="g-blue">g</span><span className="g-green">l</span><span className="g-red">e</span>&nbsp;Pay</button>
      </div>
      <div className="ckn-pay-or"><span>or pay by card</span></div>
      <div className="ckn-form">
        <Field label="Card number" placeholder="1234 5678 9012 3456" focus={!declined} kbd="numeric" />
        <Field label="Expiry" placeholder="MM / YY" half kbd="numeric" />
        <Field label="Security code" placeholder="CVC" half kbd="numeric" />
        <Field label="Name on card" placeholder="As printed" />
      </div>
      <div className="ckn-cardlock"><Ki.lock />Your card goes straight to our payment provider — Heelar never sees or stores it.</div>
      <div className="ckn-discount">
        {discount
          ? <div className="ckn-discount-applied"><span><Ki.tag />{discount.label}</span><button className="ckn-textbtn">Remove</button></div>
          : <div className="ckn-discount-row"><span className="ckn-input"><em className="ckn-ph">Gift card or discount code</em></span><button className="ckn-apply" onClick={onApplyDiscount}>Apply</button></div>}
      </div>
    </div>
  );
}

// ─── AUTH (soft, before pay) ───
function StepAuth({ onGuest, onLink }){
  return (
    <div className="ckn-centered">
      <div className="ckn-centered-mark calm"><Ki.mail /></div>
      <h3>Save your order to your account?</h3>
      <p>So you can track it and find it later in You. No password — we’ll send a link to tap. Or carry on as a guest; your basket is held either way.</p>
      <Field label="Email" placeholder="you@email.com" focus kbd="email" />
      <div className="ckn-centered-actions">
        <button className="ckn-cta inline" onClick={onLink}>Send me a link<Ki.arrR /></button>
        <button className="ckn-textbtn" onClick={onGuest}>Continue as guest instead</button>
      </div>
      <div className="ckn-centered-note">Your basket is held — you won’t lose it.</div>
    </div>
  );
}

// ─── CONFIRMATION ───
function StepConfirm({ cart, deliveryId, discount, gift, giftWrapId }){
  const t = window.ckTotals(cart, deliveryId, discount, giftWrapId);
  const d = window.CK_DELIVERY.find(x=>x.id===deliveryId) || window.CK_DELIVERY[0];
  const g = window.CK_GIFT;
  return (
    <div className="ckn-scroll">
      <div className="ckn-confirm">
        <div className="ckn-confirm-mark"><span className="ckn-confirm-star"><Ki.star /></span></div>
        <div className="ckn-confirm-eye">Order placed</div>
        <h2 className="ckn-confirm-title">{gift ? <>It’s on its way to {g.to}</> : <>It’s on its way to you</>}</h2>
        <p className="ckn-confirm-sub">{gift
          ? <>Thank you, Sasha. {g.to} won’t see a price — just your note and the piece, wrapped with care. We’ve emailed your receipt, and the order lives in <b>You → Bazaar orders</b>.</>
          : <>Thank you, Sasha. We’ve sent a confirmation to your email, and your order now lives in <b>You → Bazaar orders</b>.</>}</p>
        <div className="ckn-confirm-card">
          <div className="ckn-confirm-row"><span className="ckn-cf-k">Order</span><span className="ckn-cf-v">#HB-20418</span></div>
          <div className="ckn-confirm-items">{t.items.map(i=>(
            <div key={i.id} className="ckn-cf-item"><span className="ckn-cf-thumb"><img src={i.cover} alt="" /><span className="ckn-sum-qty">{i.qty}</span></span><span className="ckn-cf-name">{i.name}</span><span className="ckn-cf-price">{money(i.price*i.qty)}</span></div>
          ))}</div>
          <div className="ckn-confirm-row"><span className="ckn-cf-k">Total paid</span><span className="ckn-cf-v strong">{money(t.total)}</span></div>
          {gift && <div className="ckn-cf-gift"><div className="ckn-cf-k"><Ki.gift />Gift note · in your hand</div><div className="ckn-cf-gift-note">“{g.message}”</div></div>}
          <div className="ckn-confirm-split">
            <div><div className="ckn-cf-k"><Ki.pin />Ship to</div><div className="ckn-cf-block">{gift ? <>{g.to}<br/><em>You’ll get the tracking; they get the gift.</em></> : <>Sasha Okonkwo<br/>14 Hillcrest Road<br/>London N8 9AB</>}</div></div>
            <div><div className="ckn-cf-k"><Ki.truck />Arriving</div><div className="ckn-cf-block">{d.eta}<br/><em>{d.label} · {d.sub}</em></div></div>
          </div>
        </div>
        <div className="ckn-carecard"><Ki.heart /><span>{window.CK_CARECARD}</span></div>
        <div className="ckn-confirm-actions">
          <button className="ckn-cta">View order in You<Ki.arrR /></button>
          <button className="ckn-textbtn" style={{justifyContent:'center'}}>Continue wandering the Bazaar</button>
        </div>
        <div style={{height:14}} />
      </div>
    </div>
  );
}

// ─── SIMULATED STRIPE PAYMENT SHEET (wallets-first; card never touches Heelar) ───
// Stands in for the native PaymentSheet. Wallets are the prominent conversion
// lever; "pay by card" expands the card fields. Confirming runs the calm
// two-beat: securing (confirm) → finalizing (webhook). Double-submit guarded.
function PaymentSheet({ total, discount, declined, onConfirm, onClose, onApplyDiscount }){
  const [card, setCard] = useCkN(false);
  return (
    <div className="ckn-sheet-scrim" onClick={onClose}>
      <div className="ckn-sheet" onClick={e=>e.stopPropagation()}>
        <div className="ckn-sheet-grip" />
        <div className="ckn-sheet-head">
          <span className="ckn-sheet-merchant"><Ki.star className="ckn-sheet-star" />Heelar Bazaar</span>
          <span className="ckn-sheet-amt">{money(total)}</span>
        </div>
        {declined && <div className="ckn-alert" style={{margin:'2px 0 14px'}}><Ki.warn /><div><b>That card was declined — no charge was made.</b> Nothing’s lost. Try again, or use another card or a wallet.</div></div>}
        <button className="ckn-sheet-wallet apple" onClick={()=>onConfirm('apple')}><span className="ckn-wallet-glyph"></span>&nbsp;Pay</button>
        <button className="ckn-sheet-wallet google" onClick={()=>onConfirm('google')}><span className="g-blue">G</span><span className="g-red">o</span><span className="g-yellow">o</span><span className="g-blue">g</span><span className="g-green">l</span><span className="g-red">e</span>&nbsp;Pay</button>
        <div className="ckn-pay-or"><span>or pay by card</span></div>
        {!card
          ? <button className="ckn-sheet-cardtoggle" onClick={()=>setCard(true)}><Ki.lock />Enter card details</button>
          : <div className="ckn-form ckn-sheet-form">
              <Field label="Card number" placeholder="1234 5678 9012 3456" focus kbd="numeric" />
              <Field label="Expiry" placeholder="MM / YY" half kbd="numeric" />
              <Field label="Security code" placeholder="CVC" half kbd="numeric" />
              <Field label="Name on card" placeholder="As printed" />
            </div>}
        <div className="ckn-discount" style={{marginTop:14}}>
          {discount
            ? <div className="ckn-discount-applied"><span><Ki.tag />{discount.label}</span><button className="ckn-textbtn">Remove</button></div>
            : <div className="ckn-discount-row"><span className="ckn-input"><em className="ckn-ph">Gift card or discount code</em></span><button className="ckn-apply" onClick={onApplyDiscount}>Apply</button></div>}
        </div>
        {card && <button className="ckn-cta" style={{marginTop:14}} onClick={()=>onConfirm('card')}>Pay {money(total)}<Ki.lock /></button>}
        <div className="ckn-cardlock" style={{marginTop:12}}><Ki.lock />Your card goes straight to our payment provider — Heelar never sees or stores it.</div>
      </div>
    </div>
  );
}

// ─── the calm confirm→finalize beat (replaces a mock timeout) ───
// Two stages: 'securing' (Stripe confirms the PaymentIntent, incl. any 3DS) →
// 'finalizing' (server finalizes on the webhook). A single calm beat, not a pulse.
function PayBeat({ stage }){
  const copy = {
    threeds: { t:'Confirming with your bank…', s:'A quick security check — this keeps your card safe.' },
    securing: { t:'Securing your payment…', s:'One moment — please don’t close this. We won’t charge you twice.' },
    finalizing: { t:'Finalizing your order…', s:'Almost there — confirming with our payment provider.' },
  }[stage] || {};
  return (
    <div className="ckn-processing">
      <span className="ckn-proc-orb" />
      <div className="ckn-proc-t"><b>{copy.t}</b><span>{copy.s}</span></div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
function CheckoutFlow({ start='cart', scenario=null }){
  const cart = scenario==='oos' ? window.CK_CART_OOS : scenario==='pricechange' ? window.CK_CART_PRICE : window.CK_CART;
  const [step, setStep] = useCkN(start);
  const [deliveryId, setDeliveryId] = useCkN(['delivery','payment','confirmation'].includes(start) ? 'standard' : null);
  const [discount, setDiscount] = useCkN(scenario==='discount' ? window.CK_DISCOUNT : null);
  const [gift, setGift] = useCkN(scenario==='gift');
  const [open, setOpen] = useCkN(false);          // summary sheet expanded
  const [authGate, setAuthGate] = useCkN(scenario==='auth');
  // payStage: null | 'sheet' | 'threeds' | 'securing' | 'finalizing'
  const [payStage, setPayStage] = useCkN(scenario==='inflight' ? 'recover' : null);
  const [declinedOnce, setDeclinedOnce] = useCkN(false);
  const processing = payStage==='securing' || payStage==='finalizing' || payStage==='threeds';
  const offline = scenario==='offline';
  const expired = scenario==='expired';
  const giftWrapId = gift ? 'kraft' : null;

  const oosCount = cart.filter(i=>i.oos).length;
  const t = window.ckTotals(cart, deliveryId, discount, giftWrapId);
  const showShip = ['delivery','payment','confirmation'].includes(step) || deliveryId;

  // step flow — advances live. Payment opens the sheet → confirm → finalize → confirm screen.
  const order = ['cart','address','delivery','payment'];
  function next(){
    if(oosCount && step==='cart') return;             // resolve OOS before continuing
    if(step==='cart') return setStep('address');
    if(step==='address') return setStep(authGate ? 'authgate' : 'delivery');
    if(step==='delivery'){ if(!deliveryId) setDeliveryId('standard'); return setStep('payment'); }
    if(step==='payment'){
      if(offline) return;                              // can't checkout offline
      if(payStage) return;                             // double-submit guard
      setPayStage('sheet');                            // open the Stripe PaymentSheet
    }
  }
  // confirm from the sheet: securing (incl. 3DS) → finalizing (webhook) → confirmation.
  // declined scenario fails the first attempt, then succeeds on retry (no double charge).
  function confirmPay(method){
    if(processing) return;                             // double-submit guard
    const willDecline = scenario==='declined' && !declinedOnce;
    const threeds = method==='card' && !willDecline;
    const run = () => {
      setPayStage('securing');
      setTimeout(()=>{
        if(willDecline){ setDeclinedOnce(true); setPayStage('sheet'); return; }   // calm decline, back to sheet
        setPayStage('finalizing');
        setTimeout(()=>{ setPayStage(null); setStep('confirmation'); setOpen(false); }, 1300);
      }, 1300);
    };
    if(threeds){ setPayStage('threeds'); setTimeout(run, 1200); } else run();
  }
  // in-flight recovery: relaunched mid-charge → reconcile against the PaymentIntent → it succeeded.
  function reconcile(){ setPayStage('finalizing'); setTimeout(()=>{ setPayStage(null); setStep('confirmation'); }, 1400); }
  function back(){
    if(step==='authgate') return setStep('address');
    const i = order.indexOf(step);
    if(i>0) setStep(order[i-1]);
  }

  const ctaLabel = { cart:'Checkout', address:'Continue to delivery', delivery:'Continue to payment',
    payment: offline ? 'Add when back online' : ('Pay '+money(t.total)) }[step];

  // in-flight recovery — relaunched mid-charge; reconcile against the PaymentIntent
  if(payStage==='recover'){
    return (
      <div className="ckn">
        <CknStatus />
        <div className="ckn-head"><button className="ckn-back hidden"><Ki.arrL /></button><span className="ckn-head-title">Welcome back</span><span className="ckn-secure"><Ki.lock />Secure</span></div>
        <div className="ckn-centered">
          <div className="ckn-centered-mark calm"><Ki.shield /></div>
          <h3>Picking up where you left off</h3>
          <p>Your payment was in progress when the app closed. We’re checking with our payment provider before doing anything — you won’t be charged twice, and nothing’s lost.</p>
          <div className="ckn-centered-actions"><button className="ckn-cta inline" onClick={reconcile}>Check my order<Ki.arrR /></button></div>
          <div className="ckn-centered-note">If the payment went through, we’ll take you straight to your order.</div>
        </div>
        {payStage==='finalizing' && <PayBeat stage="finalizing" />}
      </div>
    );
  }

  // CONFIRMATION — its own full screen, no rail/bar
  if(step==='confirmation'){
    return (
      <div className="ckn">
        <CknStatus />
        <div className="ckn-head"><button className="ckn-back hidden"><Ki.arrL /></button><span className="ckn-head-title">Order confirmed</span><span className="ckn-secure"><Ki.shield /></span></div>
        <StepConfirm cart={cart} deliveryId={deliveryId||'standard'} discount={discount} gift={gift} giftWrapId={giftWrapId} />
      </div>
    );
  }

  // EMPTY CART — dignified, warm pointer
  if(scenario==='empty' && step==='cart'){
    return (
      <div className="ckn">
        <CknStatus />
        <div className="ckn-head"><button className="ckn-back"><Ki.arrL /></button><span className="ckn-head-title">Checkout</span><span className="ckn-secure"><Ki.lock />Secure</span></div>
        <div className="ckn-empty">
          <div className="ckn-empty-mark"><Ki.cart /></div>
          <h2 className="ckn-empty-title">Your basket is resting</h2>
          <p className="ckn-empty-sub">Nothing gathered yet. The Bazaar is full of tools chosen with care — when something’s for you, you’ll feel it.</p>
          <button className="ckn-cta inline" style={{maxWidth:280}}>Wander the Bazaar<Ki.arrR /></button>
        </div>
      </div>
    );
  }

  // LOADING
  if(scenario==='loading'){
    return (
      <div className="ckn">
        <CknStatus />
        <div className="ckn-head"><button className="ckn-back"><Ki.arrL /></button><span className="ckn-head-title">Checkout</span><span className="ckn-secure"><Ki.lock />Secure</span></div>
        <CknRail step="cart" />
        <div className="ckn-scroll"><div className="ckn-sk">{[0,1,2].map(i=><div key={i} className="ckn-sk-row"><div className="ckn-sk-bar t" /><div className="c"><div className="ckn-sk-bar l" /><div className="ckn-sk-bar l s" /><div className="ckn-sk-bar l" style={{width:'30%',marginTop:14}} /></div></div>)}</div></div>
      </div>
    );
  }

  // soft auth gate — full screen between address & delivery
  if(step==='authgate'){
    return (
      <div className="ckn">
        <CknStatus />
        <div className="ckn-head"><button className="ckn-back" onClick={back}><Ki.arrL /></button><span className="ckn-head-title">One quiet step</span><span className="ckn-secure"><Ki.lock />Secure</span></div>
        <StepAuth onGuest={()=>{ setAuthGate(false); setStep('delivery'); }} onLink={()=>{ setAuthGate(false); setStep('delivery'); }} />
      </div>
    );
  }

  let body;
  if(step==='cart') body = <StepCart cart={cart} gift={gift} onGift={()=>setGift(g=>!g)} />;
  else if(step==='address') body = <StepAddress variant={scenario==='region'?'region':scenario==='newaddress'?'newaddress':'saved'} />;
  else if(step==='delivery') body = <StepDelivery deliveryId={deliveryId||'standard'} onPick={setDeliveryId} />;
  else if(step==='payment') body = <StepPayment variant={scenario} discount={discount} onApplyDiscount={()=>setDiscount(window.CK_DISCOUNT)} />;

  const regionBlocked = step==='address' && scenario==='region';

  return (
    <div className={"ckn"+(open?' ':'')}>
      <CknStatus />
      <div className="ckn-head">
        <button className={"ckn-back"+(step==='cart'?' ':'')} onClick={back}><Ki.arrL /></button>
        <span className="ckn-head-title">Checkout</span>
        <span className="ckn-secure"><Ki.lock />Secure</span>
      </div>
      <CknRail step={step} />
      {offline && <div className="ckn-banner offline"><Ki.wifi /><span><b>You’re offline.</b> Your basket is safe — but checkout needs a connection. We’ll pick up exactly here when you’re back.</span></div>}
      {expired && <div className="ckn-banner expired"><Ki.clock /><span><b>Welcome back — your session paused for a while.</b> Nothing was charged or lost. Carry on where you left off.</span></div>}

      <div className="ckn-scroll">{body}</div>

      {/* thumb-zone: collapsible running total + primary CTA */}
      {!regionBlocked && (
        <div className={"ckn-bar"+(open?' open':'')}>
          <div className="ckn-bar-sheet">
            <div className="ckn-bar-sheet-inner">
              <div className="ckn-sum-items">
                {cart.map(i=>(
                  <div key={i.id} className={"ckn-sum-item"+(i.oos?' oos':'')}>
                    <span className="ckn-sum-thumb"><img src={i.cover} alt="" /><span className="ckn-sum-qty">{i.qty}</span></span>
                    <span className="ckn-sum-name">{i.name}{i.oos && <em className="ckn-sum-flag">Sold out</em>}</span>
                    <span className="ckn-sum-price">{i.oos ? '—' : money(i.price*i.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="ckn-sum-lines">
                <div className="ckn-sum-line"><span>Subtotal</span><span>{money(t.subtotal)}</span></div>
                <div className="ckn-sum-line"><span>Shipping</span><span className={showShip&&t.shipping===0?'ckn-sum-shipfree':''}>{showShip ? (t.shipping===0?'Free':(t.shipping==null?'—':money(t.shipping))) : 'Calculated next'}</span></div>
                {gift && t.wrap>0 && <div className="ckn-sum-line"><span>Gift wrap</span><span>{money(t.wrap)}</span></div>}
                {discount && <div className="ckn-sum-line disc"><span><Ki.tag />{discount.code}</span><span>−{money(t.disc)}</span></div>}
              </div>
            </div>
          </div>
          <button className="ckn-bar-summary" onClick={()=>setOpen(o=>!o)}>
            <span className="ckn-bar-total">
              <span className="lbl">Total{!showShip && <em style={{fontStyle:'normal',opacity:.8}}> · shipping calculated at delivery</em>}</span>
              <span className="amt">{money(t.total)}<span className="vat">incl. {money(t.vat)} VAT</span></span>
            </span>
            <span className="ckn-bar-items-mini">{t.count} item{t.count!==1?'s':''}</span>
            <Ki.chev className="chev" />
          </button>
          <div className="ckn-bar-cta-wrap">
            <button className={"ckn-cta"+(oosCount&&step==='cart'?' is-disabled':'')} disabled={(oosCount&&step==='cart')||processing||(offline&&step==='payment')} onClick={next}>
              {ctaLabel}{!offline && <Ki.arrR />}
            </button>
          </div>
          <div className="ckn-bar-trust"><Ki.shield />Encrypted · Heelar never stores your card · 14-day returns</div>
        </div>
      )}

      {/* the simulated Stripe PaymentSheet + the calm confirm→finalize beat */}
      {payStage==='sheet' && (
        <PaymentSheet total={t.total} discount={discount} declined={declinedOnce}
          onConfirm={confirmPay} onClose={()=>setPayStage(null)}
          onApplyDiscount={()=>setDiscount(window.CK_DISCOUNT)} />
      )}
      {processing && <PayBeat stage={payStage} />}
    </div>
  );
}

window.CheckoutFlow = CheckoutFlow;
