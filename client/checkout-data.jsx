/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Bazaar checkout · data
// Physical goods. Cart → Address → Delivery → Payment → Done.
// Its own flow (qty, shipping address, delivery cost) — not booking.
// ════════════════════════════════════════════════════════════

const CK_CART = [
  { id:'amethyst', name:'Amethyst geode', variant:'Medium · 1.2kg', energy:'Calm clarity',
    price:88, qty:1, cover:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=300&h=300&fit=crop' },
  { id:'palo', name:'Palo santo · ethically wild-harvested', variant:'Bundle of 6', energy:'Clearing',
    price:14, qty:2, cover:'https://images.unsplash.com/photo-1602910344008-22f323cc1817?w=300&h=300&fit=crop' },
  { id:'bowl', name:'Hand-hammered singing bowl', variant:'5" · with cushion & mallet', energy:'Grounding',
    price:62, qty:1, cover:'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=300&h=300&fit=crop' },
];

// out-of-stock variant: the bowl sold out while in the cart
const CK_CART_OOS = CK_CART.map(i => i.id==='bowl' ? { ...i, oos:true } : i);
// price-change variant: amethyst went up since add-to-cart
const CK_CART_PRICE = CK_CART.map(i => i.id==='amethyst' ? { ...i, was:82, price:88 } : i);

const CK_ADDRESSES = [
  { id:'home', label:'Home', name:'Sasha Okonkwo', line:'14 Hillcrest Road', city:'London', post:'N8 9AB',
    country:'United Kingdom', phone:'+44 7700 900482', current:true },
  { id:'studio', label:'The studio', name:'Sasha Okonkwo', line:'2 Maltings Place, Unit 4', city:'London', post:'SE1 3JB',
    country:'United Kingdom', phone:'+44 7700 900482' },
];

const CK_DELIVERY = [
  { id:'standard', label:'Standard', sub:'Carbon-neutral courier', eta:'Arrives Thu 5 – Mon 9 Jun', price:0, note:'Free over £50' },
  { id:'express',  label:'Express',  sub:'Tracked, next working day', eta:'Arrives Tue 3 Jun', price:6.5 },
  { id:'collect',  label:'Collect from a partner studio', sub:'Pick up when it suits you', eta:'Ready Wed 4 Jun · 3 near you', price:0 },
];

const CK_PAYMETHODS = [
  { id:'apple', label:'Apple Pay', kind:'wallet' },
  { id:'google', label:'Google Pay', kind:'wallet' },
  { id:'card', label:'Card', kind:'card' },
];

const CK_DISCOUNT = { code:'FIRSTLIGHT', amount:8, label:'First order · −£8' };

// ── gift flow — physical healing goods are heavily gifted ──
const CK_GIFT_WRAPS = [
  { id:'kraft',  label:'Heelar wrap', sub:'Recycled kraft, hemp twine & a pressed sprig', price:0, on:true },
  { id:'linen',  label:'Linen pouch', sub:'Reusable, hand-dyed — keeps the piece after', price:6 },
  { id:'none',   label:'No wrap', sub:'Ships in our usual plastic-free packaging', price:0 },
];
const CK_GIFT = {
  to:'Mara', from:'Sasha',
  message:'Thinking of you through this season. Let it hold a little calm for you. — S',
  hidePrices:true,
};

// eco / ethical thread carried from the PDP into the moment of payment
const CK_PACKAGING = 'Plastic-free, crystal-safe packaging. Carbon-neutral delivery on every order.';
const CK_CARECARD = 'A printed care card travels with every piece — how to cleanse and recharge it.';

// the canonical money math — single source so summary + steps agree
function ckTotals(cart, deliveryId, discount, giftWrapId) {
  const items = cart.filter(i => !i.oos);
  const subtotal = items.reduce((s,i)=> s + i.price*i.qty, 0);
  const d = CK_DELIVERY.find(x=>x.id===deliveryId);
  let shipping = d ? d.price : null;
  if (d && d.id==='standard' && subtotal>=50) shipping = 0;
  const disc = discount ? discount.amount : 0;
  const wrap = giftWrapId ? (CK_GIFT_WRAPS.find(w=>w.id===giftWrapId)||{}).price||0 : 0;
  const total = subtotal + (shipping||0) + wrap - disc;
  const vat = +(total * 0.2/1.2).toFixed(2); // UK prices are VAT-inclusive (20%)
  return { items, subtotal, shipping, disc, wrap, total, vat, count: items.reduce((s,i)=>s+i.qty,0) };
}

Object.assign(window, { CK_CART, CK_CART_OOS, CK_CART_PRICE, CK_ADDRESSES, CK_DELIVERY, CK_PAYMETHODS, CK_DISCOUNT, CK_GIFT_WRAPS, CK_GIFT, CK_PACKAGING, CK_CARECARD, ckTotals });
