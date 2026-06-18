/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Account & settings · data
// Six clear groups. Conventional surface, calm voice.
// ════════════════════════════════════════════════════════════
const ACCOUNT = {
  name:'Sasha Rae', email:'sasha@hey.com', avatar:'https://i.pravatar.cc/240?img=47', since:'Member since March 2026',
  notifications:[
    { id:'bookings', label:'Booking reminders', sub:'Before a session or workshop', on:true },
    { id:'circles', label:'Circle gatherings', sub:'When your circle is about to meet', on:true },
    { id:'letters', label:'Journey letters', sub:'When a new letter arrives', on:true },
    { id:'messages', label:'Messages', sub:'From practitioners you’re working with', on:true },
    { id:'content', label:'New content', sub:'Practices and writing we think you’ll like', on:false },
    { id:'product', label:'Heelar news', sub:'Occasional updates from us', on:false },
  ],
  cards:[ { id:'c1', brand:'Visa', last4:'4242', exp:'08 / 27', primary:true } ],
  plus:{ active:true, tier:'Heelar+', renews:'29 June 2026', price:'£9/month' },
  reflections:{ count:42, since:'March', sample:'How are you arriving today?' },
  security:{ email:'sasha@hey.com', hasPassword:true, twoFactor:false, connected:['Apple'], sessions:3 },
  region:{ tz:'London · GMT+1 (BST)', tzDetected:true, language:'English (UK)', currency:'GBP £', currencyLocked:true, channel:'Email' },
};
Object.assign(window, { ACCOUNT });
