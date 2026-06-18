/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Today (reimagined) · data
// Two worlds share the same content: your one thing (Luna 5pm),
// the check-in spine, a passage to keep. Morning + evening states.
// ════════════════════════════════════════════════════════════
const TD = {
  name:'Sasha', pillar:'Mind',
  morning:{
    dateline:'Tuesday · the 4th of June', greet:'The day hasn’t asked anything of you yet.',
    open:'One hour with Luna this evening. Until then, the morning is yours to keep.',
    sky:'morning',
  },
  evening:{
    dateline:'Tuesday · evening', greet:'The day is loosening its grip.',
    open:'You sat with Luna at five. Let the rest of the evening be soft.',
    sky:'evening',
  },
  thing:{
    eyebrow:'Your one thing today', title:'An hour with Luna', sub:'Somatic unwinding · 5:00pm',
    who:'Luna Vargas', whoMod:'Somatic guide · Lisbon', portrait:'https://i.pravatar.cc/200?img=44',
    cover:'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=1000&h=700&fit=crop',
    rel:'in 6 hours',
  },
  checkin:{ prompt:'Before the day asks anything — how are you arriving?', moods:['Heavy','Tender','Steady','Open','Bright'] },
  passage:{ kind:'Today’s reading', text:'The breath you forgot you were holding is the one worth finding first.',
    who:'from Marcus Chen', cover:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop' },
  // clearing depth layers (distance = time)
  horizon:[
    { d:'near',  label:'Now', t:'A morning breath', sub:'6 min · waiting' },
    { d:'mid',   label:'5:00pm', t:'Luna · somatic', sub:'your one thing' },
    { d:'far',   label:'Tomorrow', t:'Breath & Body · week 3', sub:'on the horizon' },
  ],

  // ── gateways: seamless doorways into the rest of Heelar ──
  gateways:{
    // continue where you left off (Practice)
    continue:{ title:'Breath & Body · week 3', who:'Marcus Chen', sub:'the long exhale', progress:38,
      cover:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop' },
    // Practice — felt-state entry + a few practices
    practice:{
      states:[
        { id:'ground', label:'Ground',     sub:'come back to here',  color:'#0f4e29' },
        { id:'wind',   label:'Wind down',   sub:'soften the day',     color:'#462E8A' },
        { id:'move',   label:'Move energy', sub:'shift what’s stuck', color:'#a96127' },
        { id:'focus',  label:'Find focus',  sub:'clear the noise',    color:'#0e7490' },
        { id:'sit',    label:'Sit with it', sub:'meet a feeling',     color:'#A8553F' },
        { id:'sleep',  label:'Sleep',       sub:'drift off',          color:'#1e3a5f' },
      ],
      tiles:[
        { title:'Five minutes to come back to your body', who:'Aria Thompson', mins:'5 min', kind:'practice', tier:'free',
          cover:'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=500&h=500&fit=crop' },
        { title:'The long exhale — a 4-7-8 breath', who:'Marcus Chen', mins:'6 min', kind:'practice', tier:'free',
          cover:'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=500&h=500&fit=crop' },
        { title:'Morning grounding with crystal bowls', who:'Luna Morales', mins:'12 min', kind:'audio', tier:'free',
          cover:'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=500&h=500&fit=crop' },
        { title:'Vagus nerve reset', who:'Dr. James Okafor', mins:'11 min', kind:'audio', tier:'free',
          cover:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop' },
      ],
    },
    // Discover — ideas from your people
    discover:{
      post:{ by:'Luna Morales', mod:'Sound & somatic', av:'https://i.pravatar.cc/120?img=25',
        cover:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=900&fit=crop',
        caption:'Morning light through the canopy. Where I take new clients to begin.' },
      quote:{ by:'Dr. James Okafor', av:'https://i.pravatar.cc/120?img=44',
        text:'Your nervous system is not broken. It learned to protect you — and it can learn safety again.' },
      writing:{ by:'Dr. James Okafor', read:'6 min read',
        title:'Why your body remembers what your mind forgets',
        cover:'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=400&fit=crop' },
    },
    // Find — someone new to sit with
    find:{
      practitioner:{ name:'Aria Thompson', mod:'Yoga & embodiment · Lisbon', followers:'2.4k',
        portrait:'https://i.pravatar.cc/520?img=38',
        blurb:'Slow, breath-led embodiment for people who live in their heads.' },
      sessions:[
        { title:'Embodiment 1:1', meta:'60 min · online', price:75 },
        { title:'Slow flow morning', meta:'Sat · small group', price:24 },
      ],
    },
    // Bazaar — an object for where you are (tending the Mind → calm/clarity)
    bazaar:{
      featured:{ name:'Amethyst', energy:'Calm Clarity', price:24, origin:'Artigas, Uruguay',
        blurb:'For a mind that won’t go quiet. A crown-chakra stone to hold while you breathe — ethically hand-sourced from a single family mine.',
        cover:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900&h=900&fit=crop' },
      picks:[
        { name:'Clear Quartz', energy:'Amplified focus', price:21, intent:'#1C92AD',
          cover:'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=400&h=400&fit=crop' },
        { name:'Heart Candle', energy:'Warm intention', price:28, intent:'#C13B57',
          cover:'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=400&h=400&fit=crop' },
        { name:'Sage Bundle', energy:'Clean slate', price:12, intent:'#1F7A4D',
          cover:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop' },
      ],
    },
  },
};
Object.assign(window, { TD });
