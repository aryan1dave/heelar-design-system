/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Bazaar checkout · the flow
// Self-contained (own header/icons), reuses .bz-host tokens.
// Cart → Address → Delivery → Payment → Confirmation, + edge states.
// ════════════════════════════════════════════════════════════
const { useState: useCKS } = React;

const KI = {
  star:   (p={}) => <svg viewBox="140 5 16 16" fill="currentColor" {...p}><path d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/></svg>,
  cart:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/><path d="M2 3h3l2.4 13.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.3L22 7H6"/></svg>,
  plus:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  minus:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M5 12h14"/></svg>,
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  arrL:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 5l-7 7 7 7"/></svg>,
  check:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  trash:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>,
  truck:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>,
  pin:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>,
  store:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 9l1.5-5h15L21 9M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9M4 9h16"/></svg>,
  shield: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  lock:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  warn:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  mail:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>,
  tag:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>,
  edit:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>,
  wifi:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01M2 9a16 16 0 0 1 20 0"/><path d="M3 3l18 18" stroke="currentColor"/></svg>,
  clock:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  gift:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7S11 3 8.5 3 5.5 5.5 7 7M12 7s1-4 3.5-4 3 2.5 1.5 4"/></svg>,
  leaf:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></svg>,
  heart:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 14c1.5-1.5 3-3.3 3-5.5A4.5 4.5 0 0 0 12 5 4.5 4.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7z"/></svg>,
};
const money = n => '£' + (n % 1 === 0 ? n.toFixed(0) : n.toFixed(2));

const CK_STEPS = [
  { id:'cart', label:'Cart' }, { id:'address', label:'Address' },
  { id:'delivery', label:'Delivery' }, { id:'payment', label:'Payment' },
];

function CkHeader({ mobile }) {
  if (mobile) return (
    <div className="bz-mobile-head">
      <a className="bz-logo"><span className="bz-mark"><KI.star /></span>Heelar</a>
      <span className="ck-secure"><KI.lock />Secure</span>
    </div>
  );
  return (
    <div className="bz-header">
      <a className="bz-logo"><span className="bz-mark"><KI.star /></span>Heelar</a>
      <div className="ck-head-mid"><span className="ck-head-title">Checkout</span></div>
      <span className="ck-secure"><KI.lock />Secure checkout</span>
    </div>
  );
}

// progress rail — Cart · Address · Delivery · Payment
function Rail({ step }) {
  const idx = CK_STEPS.findIndex(s => s.id === step);
  return (
    <div className="ck-rail">
      {CK_STEPS.map((s,i) => (
        <div key={s.id} className={"ck-rail-step" + (i<idx?' done':'') + (i===idx?' on':'')}>
          <span className="ck-rail-dot">{i<idx ? <KI.check/> : i+1}</span>
          <span className="ck-rail-lbl">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

// order summary — the running total. Shipping shown from delivery on. No surprises.
function Summary({ cart, deliveryId, discount, step, mobile, cta, onCta, ctaIcon=true, note, giftWrapId }) {
  const t = window.ckTotals(cart, deliveryId, discount, giftWrapId);
  const showShip = ['delivery','payment','confirmation'].includes(step) || deliveryId;
  const oosCount = cart.filter(i=>i.oos).length;
  const wrap = giftWrapId ? (window.CK_GIFT_WRAPS.find(w=>w.id===giftWrapId)||{}) : null;
  return (
    <div className={"ck-sum" + (mobile?' is-mobile':'')}>
      <div className="ck-sum-eye">Order summary</div>
      <div className="ck-sum-items">
        {cart.map(i => (
          <div key={i.id} className={"ck-sum-item"+(i.oos?' oos':'')}>
            <span className="ck-sum-thumb"><img src={i.cover} alt="" /><span className="ck-sum-qty">{i.qty}</span></span>
            <span className="ck-sum-name">{i.name}{i.oos && <em className="ck-sum-flag">Sold out</em>}</span>
            <span className="ck-sum-price">{i.oos ? '—' : money(i.price*i.qty)}</span>
          </div>
        ))}
      </div>
      <div className="ck-sum-lines">
        <div className="ck-sum-line"><span>Subtotal</span><span>{money(t.subtotal)}</span></div>
        <div className="ck-sum-line"><span>Shipping</span><span>{showShip ? (t.shipping===0 ? 'Free' : (t.shipping==null?'—':money(t.shipping))) : 'Calculated next'}</span></div>
        {wrap && t.wrap>0 && <div className="ck-sum-line"><span>Gift wrap · {wrap.label}</span><span>{money(t.wrap)}</span></div>}
        {discount && <div className="ck-sum-line disc"><span><KI.tag />{discount.code}</span><span>−{money(t.disc)}</span></div>}
      </div>
      <div className="ck-sum-total"><span>Total</span><span className="ck-sum-total-amt">{money(t.total)}</span></div>
      <div className="ck-sum-vat">Includes {money(t.vat)} VAT</div>
      {note && <div className="ck-sum-note">{note}</div>}
      {cta && <button className={"ck-cta"+(oosCount?' is-disabled':'')} onClick={onCta}>{cta}{ctaIcon && <KI.arrR />}</button>}
      <div className="ck-sum-trust"><KI.shield />Encrypted · we never store your card</div>
    </div>
  );
}

function Field({ label, value, placeholder, half, focus, hint }) {
  return (
    <label className={"ck-field"+(half?' half':'')}>
      <span className="ck-field-lbl">{label}</span>
      <span className={"ck-input"+(focus?' focus':'')}>{value || <em className="ck-ph">{placeholder}</em>}</span>
      {hint && <span className="ck-field-hint">{hint}</span>}
    </label>
  );
}

// ─── STEP · CART ───────────────────────────────────────────
function StepCart({ cart, variant, mobile, onNext, giftOn, onGift }) {
  if (variant === 'empty') {
    return (
      <div className="ck-empty">
        <div className="ck-empty-mark"><KI.cart /></div>
        <h2 className="ck-empty-title">Your basket is resting</h2>
        <p className="ck-empty-sub">Nothing gathered yet. The Bazaar is full of tools chosen with care — when something’s for you, you’ll feel it.</p>
        <button className="ck-cta inline">Wander the Bazaar<KI.arrR /></button>
      </div>
    );
  }
  const oos = cart.some(i=>i.oos);
  const priced = cart.some(i=>i.was);
  const gift = onGift ? giftOn : variant === 'gift';
  const g = window.CK_GIFT;
  return (
    <div className="ck-step">
      <div className="ck-step-head"><h2 className="ck-h">Your basket</h2><span className="ck-step-meta">{cart.filter(i=>!i.oos).reduce((s,i)=>s+i.qty,0)} items</span></div>
      {oos && <div className="ck-alert"><KI.warn /><div><b>One piece sold out while it waited.</b> The singing bowl is no longer available. Remove it to continue — or we’ll tell you the moment it’s back. We won’t let you pay for something we can’t send.</div></div>}
      {priced && <div className="ck-alert soft"><KI.tag /><div><b>A price changed since you added it.</b> The amethyst geode is now {money(88)} (was {money(82)}). No charge has been made — just so you know before you pay.</div></div>}
      <div className="ck-cart-list">
        {cart.map(i => (
          <div key={i.id} className={"ck-cart-row"+(i.oos?' oos':'')}>
            <span className="ck-cart-thumb"><img src={i.cover} alt="" />{i.oos && <span className="ck-cart-soldout">Sold out</span>}</span>
            <div className="ck-cart-mid">
              <div className="ck-cart-name">{i.name}</div>
              <div className="ck-cart-var">{i.variant}</div>
              <div className="ck-cart-energy">{i.energy}</div>
              {i.oos
                ? <div className="ck-cart-oos-actions"><button className="ck-cart-notify"><KI.mail />Notify me when it’s back</button><button className="ck-cart-remove on"><KI.trash />Remove</button></div>
                : <button className="ck-cart-remove"><KI.trash />Remove</button>}
            </div>
            <div className="ck-cart-right">
              {!i.oos && <div className="ck-qty"><button><KI.minus /></button><span>{i.qty}</span><button><KI.plus /></button></div>}
              <div className="ck-cart-price">
                {i.was && <span className="ck-was">{money(i.was)}</span>}
                {i.oos ? <span className="ck-unavail">Unavailable</span> : money(i.price*i.qty)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* send as a gift — physical healing goods are heavily gifted */}
      <div className={"ck-gift"+(gift?' on':'')}>
        <div className="ck-gift-head" onClick={onGift} style={onGift?{cursor:'pointer'}:undefined}>
          <span className="ck-gift-ico"><KI.gift /></span>
          <div className="ck-gift-head-t"><b>Send it as a gift</b><span>A note in your hand, no prices on the slip — sent straight to them.</span></div>
          <span className={"ck-switch"+(gift?' on':'')}><span className="ck-switch-knob" /></span>
        </div>
        {gift && (
          <div className="ck-gift-body">
            <div className="ck-gift-field">
              <span className="ck-field-lbl">Your message</span>
              <div className="ck-gift-note">{g.message}</div>
            </div>
            <div className="ck-gift-field">
              <span className="ck-field-lbl">Wrapping</span>
              <div className="ck-gift-wraps">
                {window.CK_GIFT_WRAPS.map(w => (
                  <div key={w.id} className={"ck-gift-wrap"+(w.on?' on':'')}>
                    <span className={"ck-radio"+(w.on?' on':'')} />
                    <div className="ck-gift-wrap-b"><span className="ck-gift-wrap-l">{w.label}</span><span className="ck-gift-wrap-s">{w.sub}</span></div>
                    <span className="ck-gift-wrap-p">{w.price===0?'Free':'+'+money(w.price)}</span>
                  </div>
                ))}
              </div>
            </div>
            <label className="ck-save-addr"><span className="ck-check on"><KI.check /></span>Hide all prices on the packing slip</label>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── STEP · ADDRESS ────────────────────────────────────────
function StepAddress({ variant, mobile }) {
  if (variant === 'region') {
    return (
      <div className="ck-step">
        <div className="ck-step-head"><h2 className="ck-h">Ship to</h2></div>
        <div className="ck-region">
          <div className="ck-region-mark"><KI.pin /></div>
          <h3 className="ck-region-title">We don’t ship to that address yet</h3>
          <p className="ck-region-sub">Physical goods aren’t available in your region for now — but our digital sessions, courses, and circles travel anywhere. We’re opening new regions through the year.</p>
          <div className="ck-region-actions"><button className="ck-cta inline">Notify me when you do<KI.mail /></button><button className="ck-textbtn">Try a different address</button></div>
        </div>
      </div>
    );
  }
  if (variant === 'new') {
    return (
      <div className="ck-step">
        <div className="ck-step-head"><h2 className="ck-h">Ship to</h2><span className="ck-step-meta">Your address</span></div>
        <div className="ck-form">
          <Field label="Full name" value="Sasha Okonkwo" />
          <Field label="Address" placeholder="Street and number" focus />
          <Field label="Apartment, unit (optional)" placeholder="" />
          <Field label="City" placeholder="City" half />
          <Field label="Postcode" placeholder="Postcode" half />
          <Field label="Country" value="United Kingdom" />
          <Field label="Phone" value="" placeholder="For delivery updates only" hint="We share this with the courier — never for marketing." />
          <label className="ck-save-addr"><span className="ck-check on"><KI.check /></span>Save this address for next time</label>
        </div>
      </div>
    );
  }
  // saved (default)
  const addrs = window.CK_ADDRESSES;
  return (
    <div className="ck-step">
      <div className="ck-step-head"><h2 className="ck-h">Ship to</h2><button className="ck-textbtn"><KI.plus />Add new</button></div>
      <div className="ck-addr-list">
        {addrs.map(a => (
          <div key={a.id} className={"ck-addr"+(a.current?' on':'')}>
            <span className={"ck-radio"+(a.current?' on':'')} />
            <div className="ck-addr-body">
              <div className="ck-addr-top"><span className="ck-addr-label">{a.label}</span>{a.current && <span className="ck-addr-tag">Delivering here</span>}</div>
              <div className="ck-addr-name">{a.name}</div>
              <div className="ck-addr-line">{a.line}, {a.city}, {a.post}</div>
              <div className="ck-addr-line">{a.country}</div>
            </div>
            <button className="ck-addr-edit"><KI.edit /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── STEP · DELIVERY ───────────────────────────────────────
function StepDelivery({ deliveryId, mobile, onPick }) {
  const ms = window.CK_DELIVERY;
  return (
    <div className="ck-step">
      <div className="ck-step-head"><h2 className="ck-h">Delivery</h2><span className="ck-step-meta">to London N8 9AB</span></div>
      <div className="ck-deliv-list">
        {ms.map(m => (
          <div key={m.id} className={"ck-deliv"+(m.id===deliveryId?' on':'')} onClick={onPick?()=>onPick(m.id):undefined} style={onPick?{cursor:'pointer'}:undefined}>
            <span className={"ck-radio"+(m.id===deliveryId?' on':'')} />
            <span className="ck-deliv-ico">{m.id==='collect' ? <KI.store/> : <KI.truck/>}</span>
            <div className="ck-deliv-body">
              <div className="ck-deliv-top"><span className="ck-deliv-label">{m.label}</span><span className="ck-deliv-price">{m.price===0?'Free':money(m.price)}</span></div>
              <div className="ck-deliv-sub">{m.sub}</div>
              <div className="ck-deliv-eta"><KI.clock />{m.eta}{m.note && <em className="ck-deliv-note"> · {m.note}</em>}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="ck-eco"><KI.leaf /><span>{window.CK_PACKAGING}</span></div>
    </div>
  );
}
function StepPayment({ variant, discount, mobile, onApplyDiscount, onWallet }) {
  if (variant === 'auth') {
    return (
      <div className="ck-step">
        <div className="ck-step-head"><h2 className="ck-h">One quiet step</h2></div>
        <div className="ck-auth">
          <div className="ck-auth-mark"><KI.mail /></div>
          <h3 className="ck-auth-title">Save your order to your account</h3>
          <p className="ck-auth-sub">So you can track it and find it later in You. No password — we’ll send a link to tap.</p>
          <Field label="Email" value="sasha@" placeholder="you@email.com" focus />
          <button className="ck-cta inline">Send me a link<KI.arrR /></button>
          <button className="ck-textbtn ck-guest">Continue as guest instead</button>
          <div className="ck-auth-note">Your basket is held — you won’t lose it.</div>
        </div>
      </div>
    );
  }
  const methods = window.CK_PAYMETHODS;
  const declined = variant === 'declined';
  const processing = variant === 'processing';
  return (
    <div className="ck-step">
      <div className="ck-step-head"><h2 className="ck-h">Payment</h2><span className="ck-step-meta"><KI.lock />Encrypted</span></div>

      {declined && <div className="ck-alert"><KI.warn /><div><b>That card was declined — no charge was made.</b> Nothing’s lost. Try again or use another card.</div></div>}

      <div className="ck-pay-wallets">
        <button className="ck-wallet apple" onClick={onWallet?()=>onWallet('apple'):undefined}><span className="ck-wallet-glyph"></span> Pay</button>
        <button className="ck-wallet google" onClick={onWallet?()=>onWallet('google'):undefined}>G&nbsp;Pay</button>
      </div>
      <div className="ck-pay-or"><span>or pay by card</span></div>

      <div className="ck-form">
        <Field label="Card number" value="" placeholder="1234 5678 9012 3456" focus={!declined} hint="We never store your card — it goes straight to our payment provider." />
        <Field label="Expiry" placeholder="MM / YY" half />
        <Field label="Security code" placeholder="CVC" half />
        <Field label="Name on card" placeholder="As printed" />
      </div>

      <div className="ck-discount">
        {discount
          ? <div className="ck-discount-applied"><span><KI.tag />{discount.label}</span><button className="ck-textbtn">Remove</button></div>
          : <div className="ck-discount-row"><span className="ck-input flex"><em className="ck-ph">Gift card or discount code</em></span><button className="ck-apply" onClick={onApplyDiscount}>Apply</button></div>}
      </div>

      {processing && (
        <div className="ck-processing">
          <span className="ck-proc-orb" />
          <div><b>Confirming your order…</b><span>One moment — please don’t close this. We won’t charge you twice.</span></div>
        </div>
      )}
    </div>
  );
}

// ─── CONFIRMATION ──────────────────────────────────────────
function StepConfirm({ cart, deliveryId, discount, mobile, variant }) {
  const t = window.ckTotals(cart, deliveryId, discount);
  const d = window.CK_DELIVERY.find(x=>x.id===deliveryId) || window.CK_DELIVERY[0];
  const gift = variant === 'gift';
  const g = window.CK_GIFT;
  return (
    <div className="ck-confirm">
      <div className="ck-confirm-mark"><span className="ck-confirm-star"><KI.star /></span></div>
      <div className="ck-confirm-eye">Order placed</div>
      <h2 className="ck-confirm-title">{gift ? <>It’s on its way to {g.to}</> : <>It’s on its way to you</>}</h2>
      <p className="ck-confirm-sub">{gift
        ? <>Thank you, Sasha. {g.to} won’t see a price — just your note and the piece, wrapped with care. We’ve emailed your receipt, and the order lives in <b>You → Bazaar orders</b>.</>
        : <>Thank you, Sasha. We’ve sent a confirmation to your email, and your order now lives in <b>You → Bazaar orders</b>.</>}</p>

      <div className="ck-confirm-card">
        <div className="ck-confirm-row"><span className="ck-cf-k">Order</span><span className="ck-cf-v">#HB-20418</span></div>
        <div className="ck-confirm-items">
          {t.items.map(i => (
            <div key={i.id} className="ck-cf-item"><span className="ck-cf-thumb"><img src={i.cover} alt=""/><span className="ck-sum-qty">{i.qty}</span></span><span className="ck-cf-name">{i.name}</span><span className="ck-cf-price">{money(i.price*i.qty)}</span></div>
          ))}
        </div>
        <div className="ck-confirm-row"><span className="ck-cf-k">Total paid</span><span className="ck-cf-v strong">{money(t.total)}</span></div>
        {gift && (
          <div className="ck-cf-gift">
            <div className="ck-cf-k"><KI.gift />Gift note · in your hand</div>
            <div className="ck-cf-gift-note">“{g.message}”</div>
          </div>
        )}
        <div className="ck-confirm-split">
          <div><div className="ck-cf-k"><KI.pin />Ship to</div><div className="ck-cf-block">{gift ? <>{g.to}<br/><em>You’ll get the tracking; they get the gift.</em></> : <>Sasha Okonkwo<br/>14 Hillcrest Road<br/>London N8 9AB</>}</div></div>
          <div><div className="ck-cf-k"><KI.truck />Arriving</div><div className="ck-cf-block">{d.eta}<br/><em>{d.label} · {d.sub}</em></div></div>
        </div>
      </div>
      <div className="ck-carecard"><KI.heart /><span>{window.CK_CARECARD}</span></div>
      <div className="ck-confirm-actions">
        <button className="ck-cta">View order in You<KI.arrR /></button>
        <button className="ck-textbtn">Continue wandering the Bazaar</button>
      </div>
    </div>
  );
}

// ─── banners that wrap any step (offline / session expired) ──
function GlobalBanner({ variant }) {
  if (variant === 'offline') return <div className="ck-banner offline"><KI.wifi /><span><b>You’re offline.</b> Your basket is safe — we’ll pick up exactly here when you’re back.</span></div>;
  if (variant === 'expired') return <div className="ck-banner expired"><KI.clock /><span><b>Welcome back — your session paused for a while.</b> Nothing was charged or lost. Carry on where you left off.</span></div>;
  return null;
}

// ─── the flow shell ────────────────────────────────────────
function CheckoutFlow({ step='cart', variant=null, viewport='desktop', global=null }) {
  const mobile = viewport === 'mobile';
  const cart = variant==='oos' ? window.CK_CART_OOS : variant==='pricechange' ? window.CK_CART_PRICE : window.CK_CART;
  const deliveryId = (step==='delivery'||step==='payment'||step==='confirmation') ? 'standard' : (variant==='deliverypicked'?'standard':null);
  const discount = (variant==='discount') ? window.CK_DISCOUNT : null;
  const isEmpty = step==='cart' && variant==='empty';
  const isConfirm = step==='confirmation';
  const giftWrapId = variant==='gift' ? 'kraft' : null;

  const ctaFor = { cart:'Checkout', address:'Continue to delivery', delivery:'Continue to payment', payment: discount? 'Pay '+money(window.ckTotals(cart,'standard',discount).total) : 'Pay '+money(window.ckTotals(cart,'standard',null,giftWrapId).total) }[step];

  let body;
  if (isConfirm) body = <StepConfirm cart={cart} deliveryId={'standard'} discount={discount} mobile={mobile} variant={variant} />;
  else if (step==='cart') body = <StepCart cart={cart} variant={variant} mobile={mobile} />;
  else if (step==='address') body = <StepAddress variant={variant||'saved'} mobile={mobile} />;
  else if (step==='delivery') body = <StepDelivery deliveryId={deliveryId||'standard'} mobile={mobile} />;
  else if (step==='payment') body = <StepPayment variant={variant} discount={discount} mobile={mobile} />;

  return (
    <div className={"bz-host ck-host"+(mobile?' is-mobile':'')}>
      <div className="bz-ambient" />
      <CkHeader mobile={mobile} />
      <GlobalBanner variant={global} />

      {isConfirm ? (
        <div className="ck-page ck-page-confirm">{body}</div>
      ) : isEmpty ? (
        <div className="ck-page ck-page-empty">{body}</div>
      ) : (
        <>
          {!mobile && <Rail step={step} />}
          {mobile && <Rail step={step} />}
          <div className={"ck-page"+(mobile?' is-mobile':'')}>
            <div className="ck-main">
              {step!=='cart' && <button className="ck-back"><KI.arrL />Back</button>}
              {body}
            </div>
            {!mobile && (
              <aside className="ck-aside">
                <Summary cart={cart} deliveryId={deliveryId} discount={discount} step={step} cta={ctaFor} giftWrapId={giftWrapId} />
              </aside>
            )}
          </div>
          {mobile && (
            <div className="ck-mobile-bar">
              <Summary cart={cart} deliveryId={deliveryId} discount={discount} step={step} cta={ctaFor} mobile giftWrapId={giftWrapId} />
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ─── the calm confirm→finalize beat (web; replaces the mock timeout) ───
function CkPayBeat({ stage }) {
  const copy = {
    threeds: { t:'Confirming with your bank…', s:'A quick security check — this keeps your card safe.' },
    securing: { t:'Securing your payment…', s:'One moment — please don’t close this. We won’t charge you twice.' },
    finalizing: { t:'Finalizing your order…', s:'Almost there — confirming with our payment provider.' },
  }[stage] || {};
  return (
    <div className="ck-pay-overlay">
      <div className="ck-pay-overlay-card">
        <span className="ck-proc-orb" />
        <div className="ck-pay-overlay-t"><b>{copy.t}</b><span>{copy.s}</span></div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// INTERACTIVE web checkout — the working flow + two-column desktop.
// Reuses the Step* components, Rail, Summary. The static CheckoutFlow
// above stays for the design state-matrix; this is the click-through.
//   <CheckoutApp viewport="desktop|mobile" scenario=null|... start='cart' />
// ════════════════════════════════════════════════════════════
function CheckoutApp({ viewport='desktop', scenario=null, start='cart' }) {
  const mobile = viewport === 'mobile';
  const cart = scenario==='oos' ? window.CK_CART_OOS : scenario==='pricechange' ? window.CK_CART_PRICE : window.CK_CART;
  const [step, setStep] = useCKS(start);
  const [deliveryId, setDeliveryId] = useCKS(['delivery','payment','confirmation'].includes(start)?'standard':null);
  const [discount, setDiscount] = useCKS(scenario==='discount' ? window.CK_DISCOUNT : null);
  const [gift, setGift] = useCKS(scenario==='gift');
  const [authGate, setAuthGate] = useCKS(scenario==='auth');
  const [payStage, setPayStage] = useCKS(scenario==='inflight' ? 'recover' : null);
  const [declinedOnce, setDeclinedOnce] = useCKS(false);
  const processing = ['threeds','securing','finalizing'].includes(payStage);
  const offline = scenario==='offline';
  const expired = scenario==='expired';
  const giftWrapId = gift ? 'kraft' : null;
  const oosCount = cart.filter(i=>i.oos).length;
  const regionBlocked = step==='address' && scenario==='region';

  const order = ['cart','address','delivery','payment'];
  function next() {
    if (oosCount && step==='cart') return;
    if (step==='cart') return setStep('address');
    if (step==='address') return setStep(authGate ? 'authgate' : 'delivery');
    if (step==='delivery') { if(!deliveryId) setDeliveryId('standard'); return setStep('payment'); }
    if (step==='payment') { if(offline||payStage) return; pay('card'); }
  }
  function back() {
    if (step==='authgate') return setStep('address');
    const i = order.indexOf(step); if (i>0) setStep(order[i-1]);
  }
  function pay(method) {
    if (processing) return;
    const willDecline = scenario==='declined' && !declinedOnce;
    const threeds = method==='card' && !willDecline;
    const run = () => {
      setPayStage('securing');
      setTimeout(()=>{
        if (willDecline) { setDeclinedOnce(true); setPayStage(null); return; }
        setPayStage('finalizing');
        setTimeout(()=>{ setPayStage(null); setStep('confirmation'); }, 1300);
      }, 1300);
    };
    if (threeds) { setPayStage('threeds'); setTimeout(run, 1100); } else run();
  }
  function reconcile() { setPayStage('finalizing'); setTimeout(()=>{ setPayStage(null); setStep('confirmation'); }, 1400); }

  const t = window.ckTotals(cart, deliveryId, discount, giftWrapId);
  const ctaFor = { cart:'Continue to address', address:'Continue to delivery', delivery:'Continue to payment',
    payment: offline ? 'Add when back online' : ('Pay '+money(t.total)) }[step];

  // in-flight recovery (relaunch mid-charge)
  if (payStage==='recover') {
    return (
      <div className="bz-host ck-host"><div className="bz-ambient" /><CkHeader mobile={mobile} />
        <div className="ck-page ck-page-confirm"><div className="ck-region" style={{maxWidth:480,margin:'40px auto'}}>
          <div className="ck-region-mark"><KI.shield /></div>
          <h3 className="ck-region-title">Picking up where you left off</h3>
          <p className="ck-region-sub">Your payment was in progress when the tab closed. We’re checking with our payment provider before doing anything — you won’t be charged twice, and nothing’s lost.</p>
          <div className="ck-region-actions"><button className="ck-cta inline" onClick={reconcile}>Check my order<KI.arrR /></button></div>
        </div></div>
        {payStage==='finalizing' && <CkPayBeat stage="finalizing" />}
      </div>
    );
  }
  if (step==='confirmation') {
    return (
      <div className="bz-host ck-host"><div className="bz-ambient" /><CkHeader mobile={mobile} />
        <div className="ck-page ck-page-confirm"><StepConfirm cart={cart} deliveryId={deliveryId||'standard'} discount={discount} mobile={mobile} variant={gift?'gift':null} /></div>
      </div>
    );
  }

  let body;
  if (step==='authgate') body = <StepPayment variant="auth" mobile={mobile} />;
  else if (step==='cart') body = <StepCart cart={cart} variant={scenario==='empty'?'empty':null} mobile={mobile} giftOn={gift} onGift={()=>setGift(g=>!g)} />;
  else if (step==='address') body = <StepAddress variant={scenario==='region'?'region':scenario==='newaddress'?'new':'saved'} mobile={mobile} />;
  else if (step==='delivery') body = <StepDelivery deliveryId={deliveryId||'standard'} mobile={mobile} onPick={setDeliveryId} />;
  else if (step==='payment') body = <StepPayment variant={scenario==='declined'&&declinedOnce?'declined':null} discount={discount} mobile={mobile} onApplyDiscount={()=>setDiscount(window.CK_DISCOUNT)} onWallet={offline?undefined:pay} />;

  const cta = regionBlocked ? null : ctaFor;
  const onCta = step==='authgate' ? undefined : next;

  return (
    <div className="bz-host ck-host">
      <div className="bz-ambient" />
      <CkHeader mobile={mobile} />
      <GlobalBanner variant={offline?'offline':expired?'expired':null} />
      <Rail step={step==='authgate'?'address':step} />
      <div className={"ck-page"+(mobile?' is-mobile':'')}>
        <div className="ck-main">
          {step!=='cart' && <button className="ck-back" onClick={back}><KI.arrL />Back</button>}
          {step==='authgate'
            ? <StepAuth onGuest={()=>{ setAuthGate(false); setStep('delivery'); }} onLink={()=>{ setAuthGate(false); setStep('delivery'); }} />
            : body}
        </div>
        {!mobile && !regionBlocked && (
          <aside className="ck-aside">
            <Summary cart={cart} deliveryId={deliveryId} discount={discount} step={step} giftWrapId={giftWrapId}
              cta={step==='authgate'?null:cta} onCta={onCta} ctaIcon={step!=='payment'}
              note={oosCount?'Remove the sold-out piece to continue.':null} />
          </aside>
        )}
      </div>
      {mobile && !regionBlocked && step!=='authgate' && (
        <div className="ck-mbar">
          <div className="ck-mbar-tot"><span>Total</span><b>{money(t.total)}</b></div>
          <button className={"ck-cta"+((oosCount&&step==='cart')?' is-disabled':'')} disabled={(oosCount&&step==='cart')||(offline&&step==='payment')} onClick={onCta}>{cta}{step!=='payment'&&<KI.arrR />}</button>
        </div>
      )}
      {processing && <CkPayBeat stage={payStage} />}
    </div>
  );
}

// soft auth gate as a centered card (web)
function StepAuth({ onGuest, onLink }) {
  return (
    <div className="ck-step">
      <div className="ck-auth">
        <div className="ck-auth-mark"><KI.mail /></div>
        <h3 className="ck-auth-title">Save your order to your account?</h3>
        <p className="ck-auth-sub">So you can track it and find it later in You. No password — we’ll send a link to tap. Or carry on as a guest; your basket is held either way.</p>
        <Field label="Email" value="" placeholder="you@email.com" focus />
        <button className="ck-cta inline" onClick={onLink}>Send me a link<KI.arrR /></button>
        <button className="ck-textbtn ck-guest" onClick={onGuest}>Continue as guest instead</button>
        <div className="ck-auth-note">Your basket is held — you won’t lose it.</div>
      </div>
    </div>
  );
}

Object.assign(window, { CheckoutFlow, CheckoutApp });
