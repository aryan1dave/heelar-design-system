/* global window */
// ════════════════════════════════════════════════════════════
// Heelar — You · Bazaar orders · EXTRA real-world edge states.
// Net-new beyond you-orders.jsx (flagged for ops/creator):
//   · delivery exception (delayed / held) — calm in-page note, no panic
//   · (cancel-before-ship + return-rejected are handled in the component)
// Adds one delayed order to window.ORD + its detail. Load AFTER
// you-orders-data.jsx and BEFORE app-you-orders.jsx.
// ════════════════════════════════════════════════════════════
if (window.ORD && !window.ORD.find(o=>o.id==='HLR-20510')) {
  window.ORD.splice(2, 0, {
    id:'HLR-20510', status:'exception', date:'25 May 2026', total:'£54.00', eta:'Delayed — now arriving Wed 4 Jun', tracking:'RM 18 990 233 GB',
    exception:{ kind:'delayed', note:'Your parcel is running a little late in the carrier network. It’s safe and on the move — we’re watching it and will update you here. If you’d rather not wait, you can cancel for a full refund.' },
    items:[ { t:'Brass Singing Bowl · 6-inch', q:1, img:'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=200&h=200&fit=crop' } ],
  });
  window.ORDER_DETAIL['HLR-20510'] = {
    shipTo:'Sasha Rae · 14 Provost St, London N1 7NG', tracking:'RM 18 990 233 GB', carrier:'Royal Mail · Tracked 48',
    timeline:[ {k:'Ordered',d:'25 May',done:true},{k:'Preparing',d:'25 May',done:true},{k:'Shipped',d:'27 May',done:true},{k:'Delayed in transit',d:'now',done:true,now:true,exception:true},{k:'Delivered',d:'est. Wed 4 Jun',done:false} ],
    money:{ subtotal:'£48.00', shipping:'£6.00', total:'£54.00' }, pay:'Visa ·· 4242',
  };
}
