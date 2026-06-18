/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · SETTINGS. MOCK DATA. 5 grouped sections:
// Account · Payouts & tax · Practice · Forms & credentials (links) · Notifications.
// ════════════════════════════════════════════════════════════
const SET_SECTIONS = [
  { id:'account', label:'Account & you', ico:'user', desc:'Email, password, your handle, timezone' },
  { id:'payouts', label:'Payouts & tax', ico:'bank', desc:'How you get paid — bank, tax, schedule' },
  { id:'practice', label:'Practice', ico:'compass', desc:'Cancellation policy, booking rules, venues' },
  { id:'forms', label:'Forms & credentials', ico:'doc', desc:'Intake, consent, certificates, your credentials' },
  { id:'notifications', label:'Notifications', ico:'bell', desc:'What reaches you, and how' },
];
const SET_CONNECT = { status:'complete', bank:'Monzo · GB ··8821', currency:'GBP', country:'United Kingdom', taxId:'UTR ··4821', charges:true, payouts:true, schedule:'Weekly · Fridays' };
const SET_VENUES = [
  { id:'v1', name:'Studio 2, Bethnal Green', address:'14 Pollard Row', town:'London E2', country:'United Kingdom', note:'Buzzer 2 · ground floor, step-free' },
  { id:'v2', name:'The Skylight Room', address:'Hackney Wick', town:'London E9', country:'United Kingdom', note:'Up one flight · mats provided' },
];
const SET_NOTIFS = [
  { id:'booking', title:'New booking', desc:'When a client books a session or space', email:true, push:true },
  { id:'cancel', title:'Cancellation or reschedule', desc:'When a booking changes', email:true, push:true },
  { id:'review', title:'New reflection', desc:'When someone leaves a review', email:true, push:false },
  { id:'message', title:'New message', desc:'When a client writes to you', email:true, push:true },
  { id:'follower', title:'New follower', desc:'When someone follows your practice', email:false, push:false },
  { id:'digest', title:'Weekly digest', desc:'A calm Monday summary of the week ahead', email:true, push:false },
];
// what Heelar sends to the CLIENT, on your behalf (reduces no-shows; care not spam)
const SET_CLIENT_NOTIFS = [
  { id:'confirm', title:'Booking confirmation', desc:'Sent the moment they book — what, when, where', on:true },
  { id:'h24', title:'A day before', desc:'A gentle nudge 24 hours ahead', on:true },
  { id:'h1', title:'An hour before', desc:'A soft “see you soon”', on:true },
  { id:'followup', title:'After, with care', desc:'A note the next day, and a gentle invitation to reflect', on:true },
];
const SET_LINKS = [
  { id:'forms', label:'Intake & consent forms', desc:'The questions you ask, the agreements you hold', count:'3 intake · 3 consent', tab:'forms' },
  { id:'certs', label:'Certificates you issue', desc:'Design templates · verifiable credentials', count:'3 templates · 5 issued', tab:'certificates' },
  { id:'credentials', label:'Your credentials', desc:'Your own qualifications, verified by Heelar', count:'2 verified', tab:null, badge:'Verified' },
  { id:'ctpl', label:'Content templates', desc:'Reusable layouts, applied while you create', count:'4 layouts', tab:null },
];
const SET_INSURANCE = { provider:'Balens Ltd', policy:'BAL-77421-PH', expiry:'20 Jun 2026', daysLeft:9, covers:'All listed modalities' };
Object.assign(window, { SET_SECTIONS, SET_CONNECT, SET_VENUES, SET_NOTIFS, SET_CLIENT_NOTIFS, SET_LINKS, SET_INSURANCE });
