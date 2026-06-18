/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · CERTIFICATES (credentials you ISSUE). MOCK DATA.
// Distinct from the practitioner's OWN verified credentials (Settings).
// Template (design) + Issued (verifiable: serial · PDF · QR · revoke).
// ════════════════════════════════════════════════════════════
const ctcav = (n) => `https://i.pravatar.cc/120?img=${n}`;
const CERT_STYLES = [
  { id:'classic', name:'Classic', desc:'Centred, serif, a ruled border' },
  { id:'modern_minimal', name:'Modern minimal', desc:'Left-aligned, sans, generous space' },
  { id:'botanical', name:'Botanical', desc:'A soft leaf motif at the corners' },
  { id:'warm_earth', name:'Warm earth', desc:'Sand ground, terracotta accents' },
];
const CERT_TEMPLATES = [
  { id:'t1', name:'Completion · evergreen', style:'classic', accent:'#0f4e29', font:'serif', title:'Certificate of Completion', org:'Aaron Okonkwo · Somatic Practice', qr:true, signature:true, date:true, usedBy:['Nervous-system basics','Coming home to the body'], status:'live' },
  { id:'t2', name:'Journey close', style:'warm_earth', accent:'#A8553F', font:'serif', title:'A Journey Completed', org:'Aaron Okonkwo', qr:true, signature:true, date:true, usedBy:['Coming home to the body'], status:'live' },
  { id:'t3', name:'Workshop keepsake', style:'botanical', accent:'#0e7490', font:'sans', title:'With gratitude for being here', org:'Aaron Okonkwo', qr:false, signature:true, date:true, usedBy:[], status:'draft' },
];
const CERT_ISSUED = [
  { id:'i1', who:'Noor Ahmadi', av:ctcav(49), offering:'Nervous-system basics', type:'course', date:'5 Jun 2026', serial:'HLR-7K3M-N9QX', status:'issued', tpl:'Completion · evergreen' },
  { id:'i2', who:'Marcus Chen', av:ctcav(11), offering:'Nervous-system basics', type:'course', date:'2 Jun 2026', serial:'HLR-4F8P-2WTZ', status:'issued', tpl:'Completion · evergreen' },
  { id:'i3', who:'Maya Levin', av:ctcav(45), offering:'Coming home to the body', type:'journey', date:'28 May 2026', serial:'HLR-9B6D-LX4R', status:'issued', tpl:'Journey close' },
  { id:'i4', who:'Sofia Marenco', av:ctcav(20), offering:'Coming home to the body', type:'journey', date:'14 May 2026', serial:'HLR-2M5J-K8VN', status:'generating', tpl:'Journey close' },
  { id:'i5', who:'Sam Keller', av:ctcav(7), offering:'Nervous-system basics', type:'course', date:'3 May 2026', serial:'HLR-1A0C-RR7H', status:'revoked', revokeReason:'Issued in error — re-enrolled under a new cohort', tpl:'Completion · evergreen' },
];
const CERT_ISSUED_COUNTS = { all:CERT_ISSUED.length, revoked:CERT_ISSUED.filter(c=>c.status==='revoked').length };

Object.assign(window, { CERT_STYLES, CERT_TEMPLATES, CERT_ISSUED, CERT_ISSUED_COUNTS });
