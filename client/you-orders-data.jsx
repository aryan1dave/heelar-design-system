/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Bazaar orders · data
// Physical goods: buy → ship → arrive → done. Active above history.
// Returns are Heelar-owned, 14-day, refund to original method.
// Return CONDITIONS are displayed as set policy, not hard-coded rules.
// ════════════════════════════════════════════════════════════
// status: processing · shipped · delivered(returnable) · delivered-past · returning · refunded · partial
const ORD = [
  { id:'HLR-20471', status:'shipped', date:'27 May 2026', total:'£86.50', eta:'Arrives Mon 2 Jun', tracking:'RM 18 472 991 GB',
    items:[ { t:'Amethyst Cluster · Large', q:1, img:'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=200&h=200&fit=crop' },
             { t:'Palo Santo Bundle', q:2, img:'https://images.unsplash.com/photo-1602536052359-ef94c21c5948?w=200&h=200&fit=crop' } ] },
  { id:'HLR-20455', status:'processing', date:'29 May 2026', total:'£42.00', eta:'Preparing your order',
    items:[ { t:'Hand-poured Soy Candle · Cedar', q:1, img:'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=200&h=200&fit=crop' } ] },
  { id:'HLR-20302', status:'delivered', date:'14 May 2026', total:'£64.00', delivered:'Delivered 19 May', returnBy:'Return by 2 Jun',
    items:[ { t:'Rose Quartz Sphere', q:1, img:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=200&h=200&fit=crop' } ] },
  { id:'HLR-20188', status:'returning', date:'2 May 2026', total:'£120.00', returnStage:2,
    items:[ { t:'Sound Bowl · 7-inch', q:1, img:'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=200&h=200&fit=crop' } ] },
  { id:'HLR-20090', status:'partial', date:'21 Apr 2026', total:'£58.00', kept:'1 kept', returned:'1 refunded £24.00', delivered:'Delivered 25 Apr',
    items:[ { t:'Selenite Wand', q:1, img:'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=200&h=200&fit=crop' },
             { t:'Ceramic Incense Holder', q:1, img:'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=200&h=200&fit=crop', returned:true } ] },
  { id:'HLR-19840', status:'delivered-past', date:'3 Mar 2026', total:'£38.00', delivered:'Delivered 8 Mar',
    items:[ { t:'Linen Eye Pillow · Lavender', q:1, img:'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=200&h=200&fit=crop' } ] },
  { id:'HLR-19655', status:'refunded', date:'12 Feb 2026', total:'£72.00', refunded:'Refunded £72.00 · 18 Feb',
    items:[ { t:'Meditation Cushion · Sand', q:1, img:'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=200&h=200&fit=crop' } ] },
];
// return flow stages (track like an order)
const RETURN_STAGES = ['Instructions sent','In transit back','Refund processing','Refunded'];
const RETURN_REASONS = ['Arrived damaged','Not as described','Changed my mind','Wrong item','Other'];
// policy is DISPLAYED, set by the business — not invented rules
const RETURN_POLICY = {
  window:'14 days from delivery',
  refund:'to your original payment method',
  who:'Returns are handled by Heelar — one process for every maker.',
  conditions:'Items must meet Heelar’s return conditions (shown at request). Some categories may be excluded.',
};

// per-order detail (timeline, ship-to, money, payment) — keyed by id
const ORDER_DETAIL = {
  'HLR-20471':{ shipTo:'Sasha Rae · 14 Provost St, London N1 7NG', tracking:'RM 18 472 991 GB', carrier:'Royal Mail · Tracked 48',
    timeline:[ {k:'Ordered',d:'27 May',done:true},{k:'Preparing',d:'28 May',done:true},{k:'Shipped',d:'30 May',done:true,now:true},{k:'Delivered',d:'est. Mon 2 Jun',done:false} ],
    money:{ subtotal:'£80.00', shipping:'£6.50', total:'£86.50' }, pay:'Visa ·· 4242' },
  'HLR-20455':{ shipTo:'Sasha Rae · 14 Provost St, London N1 7NG',
    timeline:[ {k:'Ordered',d:'29 May',done:true},{k:'Preparing',d:'29 May',done:true,now:true},{k:'Shipped',d:'est. 31 May',done:false},{k:'Delivered',d:'est. 4 Jun',done:false} ],
    money:{ subtotal:'£38.00', shipping:'£4.00', total:'£42.00' }, pay:'Visa ·· 4242' },
  'HLR-20302':{ shipTo:'Sasha Rae · 14 Provost St, London N1 7NG', tracking:'RM 17 220 184 GB', carrier:'Royal Mail · Tracked 48',
    timeline:[ {k:'Ordered',d:'14 May',done:true},{k:'Preparing',d:'14 May',done:true},{k:'Shipped',d:'16 May',done:true},{k:'Delivered',d:'19 May',done:true,now:true} ],
    money:{ subtotal:'£58.00', shipping:'£6.00', total:'£64.00' }, pay:'Visa ·· 4242' },
  'HLR-20188':{ shipTo:'Sasha Rae · 14 Provost St, London N1 7NG',
    timeline:[ {k:'Ordered',d:'2 May',done:true},{k:'Preparing',d:'2 May',done:true},{k:'Shipped',d:'4 May',done:true},{k:'Delivered',d:'8 May',done:true} ],
    money:{ subtotal:'£114.00', shipping:'£6.00', total:'£120.00' }, pay:'Visa ·· 4242' },
};
Object.assign(window, { ORD, RETURN_STAGES, RETURN_REASONS, RETURN_POLICY, ORDER_DETAIL });

// return flow — post-request screens
const RETURN_FLOW = {
  orderId:'HLR-20302', item:'Rose Quartz Sphere',
  ref:'RET-30219', refund:'£64.00', method:'Visa ·· 4242',
  label:{ carrier:'Royal Mail', drop:'any Post Office or parcel locker', by:'within 14 days' },
  stages:[
    { k:'Instructions sent', d:'Just now', body:'Your return label is ready — print it or show the QR at any drop-off point.' },
    { k:'In transit back', d:'once you drop it off', body:'We’ll let you know the moment it reaches us.' },
    { k:'Refund processing', d:'1–2 days after we receive it', body:'We check it meets the return conditions, then start your refund.' },
    { k:'Refunded', d:'3–5 business days', body:'Back to your original payment method.' },
  ],
};
Object.assign(window, { RETURN_FLOW });
