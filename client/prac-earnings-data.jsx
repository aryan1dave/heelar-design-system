/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner Earnings · MOCK DATA. Mirrors the wired backend:
//   overview { gross, fees(15%), net(85%), available, pending, payouts_total,
//     lifetime, currency } · revenueByType · timeseries · ledger · payouts ·
//     Connect status. Money-clarity: GBP, weekly Friday payouts, the 85/15
//     split shown honestly. No vanity metrics.
// ════════════════════════════════════════════════════════════
const EARN = {
  currency:'£',
  available: 920,        // ready to pay out
  pending: 410,          // clearing (not yet available)
  nextPayout: 'Fri 13 Jun',
  // this period (the 85/15 made visible)
  gross: 3812.00,        // what clients paid
  feePct: 15,
  fees: 571.80,          // Heelar's 15% platform fee
  net: 3240.20,          // the 85% you keep
  // lifetime (gentle affirmation, not a scoreboard)
  lifetime: 18640,
  payouts_total: 17310,
  sessions_held: 38,
};

const EARN_BY_TYPE = [
  { type:'session',  label:'Sessions',  net:1880, accent:'var(--royale-green)' },
  { type:'course',   label:'Courses',   net:640,  accent:'var(--accent-course)' },
  { type:'workshop', label:'Workshops', net:520,  accent:'var(--accent-workshop)' },
  { type:'circle',   label:'Circles',   net:200,  accent:'var(--accent-circle)' },
];
const EARN_BY_TYPE_MAX = Math.max(...EARN_BY_TYPE.map(t=>t.net));

// timeseries — net per week, last 8 weeks (calm bars/sparkline)
const EARN_SERIES = [
  { label:'Apr 21', val:520 }, { label:'Apr 28', val:610 }, { label:'May 5', val:480 },
  { label:'May 12', val:720 }, { label:'May 19', val:560 }, { label:'May 26', val:810 },
  { label:'Jun 2', val:690 }, { label:'Jun 9', val:840 },
];
const EARN_SERIES_MAX = Math.max(...EARN_SERIES.map(s=>s.val));

// ledger — revenue / refund / payout entries (amount signed)
const EARN_LEDGER = [
  { id:'l1', kind:'revenue', desc:'Somatic unwinding', who:'Sasha M.', date:'11 Jun', amount:72.25, receipt:true },
  { id:'l2', kind:'revenue', desc:'Breath & nervous system', who:'Devin R.', date:'10 Jun', amount:59.50, receipt:true },
  { id:'l3', kind:'payout', desc:'Weekly payout · Visa ··4242', date:'6 Jun', amount:-840.00, receipt:true },
  { id:'l4', kind:'revenue', desc:'Sound bath workshop · 12 seats', date:'5 Jun', amount:357.00, receipt:true },
  { id:'l5', kind:'refund', desc:'Refund · Sam K. cancelled', who:'Sam K.', date:'4 Jun', amount:-70.00, receipt:true },
  { id:'l8', kind:'refund', desc:'Course refund · Foundations of Breath', who:'Ellie Hart', date:'4 Jun', amount:-20.40, receipt:true,
    prorated:{ completed:4, total:10, gross:24, paid:40, yours:20.40, platform:3.60, policy:'Foundations of Breath' } },
  { id:'l6', kind:'revenue', desc:'Grounding for grief', who:'Imani O.', date:'3 Jun', amount:76.50, receipt:true },
  { id:'l7', kind:'revenue', desc:'New moon circle · 6 attending', date:'2 Jun', amount:91.80, receipt:true },
];

// payouts — weekly (Friday) history
const EARN_PAYOUTS = [
  { id:'p0', date:'Fri 13 Jun', amount:920.00, status:'scheduled', method:'Visa ··4242' },
  { id:'p1', date:'Fri 6 Jun', amount:840.00, status:'paid', method:'Visa ··4242' },
  { id:'p2', date:'Fri 30 May', amount:760.00, status:'paid', method:'Visa ··4242' },
  { id:'p3', date:'Fri 23 May', amount:610.00, status:'in_transit', method:'Visa ··4242' },
  { id:'p4', date:'Fri 16 May', amount:880.00, status:'paid', method:'Visa ··4242' },
];

// Stripe Connect status — 'complete' | 'incomplete'
const EARN_CONNECT = { status:'complete', method:'Visa ··4242', bank:'Monzo · GB' };

const fmtGBP = (n) => (n<0?'−£':'£') + Math.abs(n).toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtGBP0 = (n) => '£' + Math.abs(n).toLocaleString('en-GB');

Object.assign(window, { EARN, EARN_BY_TYPE, EARN_BY_TYPE_MAX, EARN_SERIES, EARN_SERIES_MAX, EARN_LEDGER, EARN_PAYOUTS, EARN_CONNECT, fmtGBP, fmtGBP0 });
