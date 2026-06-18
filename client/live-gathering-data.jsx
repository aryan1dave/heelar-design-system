/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Live gathering · threshold + return · data
// Wraps the live room (BBB, never named). One backend, format-aware:
// the only thing the surface adapts to is 1:1 vs group (circle/workshop).
// ════════════════════════════════════════════════════════════

// 1:1 — your hour with a practitioner (intimate)
const LG_SOLO = {
  format: 'solo',
  practitioner: { name: 'Luna Vargas', first: 'Luna', modality: 'Somatic guide', place: 'Ubud, Bali',
    portrait: 'https://i.pravatar.cc/240?img=44' },
  title: 'Somatic unwinding',
  kind: 'Session · 1:1',
  duration: '60 min',
  startsLabel: '12:00 · in 4 min',
  refund: '£85.00',
};

// group — a circle or workshop gathering (a room filling)
const LG_GROUP = {
  format: 'group',
  practitioner: { name: 'Theo Imoh', first: 'Theo', modality: 'Men’s circle', place: 'London',
    portrait: 'https://i.pravatar.cc/240?img=12' },
  title: 'The Sunday men’s circle',
  kind: 'Circle · group',
  duration: '90 min',
  startsLabel: '19:00 · in 6 min',
  seats: '14 seats · 9 here so far',
  // the room filling — known faces arriving
  here: [
    { n: 'Marcus', img: 'https://i.pravatar.cc/120?img=15' },
    { n: 'James', img: 'https://i.pravatar.cc/120?img=33' },
    { n: 'David', img: 'https://i.pravatar.cc/120?img=51' },
    { n: 'Sol', img: 'https://i.pravatar.cc/120?img=60' },
    { n: 'Amir', img: 'https://i.pravatar.cc/120?img=68' },
    { n: 'Ravi', img: 'https://i.pravatar.cc/120?img=52' },
  ],
  hereMore: 3,
  nextDate: 'Sunday 29 June',
};

// device-check rows (shared by solo + group — a failed mic is a real harm either way)
const LG_DEVICE = [
  { id: 'cam',  label: 'Camera', sub: 'FaceTime HD Camera', state: 'ok' },
  { id: 'mic',  label: 'Microphone', sub: 'MacBook Pro Microphone', state: 'ok' },
  { id: 'net',  label: 'Connection', sub: 'Strong · 42 ms', state: 'ok' },
  { id: 'spk',  label: 'Speakers', sub: 'MacBook Pro Speakers', state: 'ok' },
];
// the failing variant — mic not picking up
const LG_DEVICE_FAIL = LG_DEVICE.map(d => d.id === 'mic'
  ? { ...d, state: 'fail', sub: 'We’re not hearing anything', fix: 'Check it isn’t muted, or pick another input below.' }
  : d);

Object.assign(window, { LG_SOLO, LG_GROUP, LG_DEVICE, LG_DEVICE_FAIL });
