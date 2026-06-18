/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You · Memberships · data
// Circles the user belongs to. Belonging, not a metric — each
// surfaces its rhythm (next gathering). Sort by soonest-next.
// status: active · soon · joined(pre-first) · paused · pending
// ════════════════════════════════════════════════════════════
const mav = (n) => `https://i.pravatar.cc/120?img=${n}`;
const MEMBERSHIPS = [
  { id:'c1', status:'soon', title:'The Sunday Men’s Circle', who:'Theo Imoh',
    cover:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=300&fit=crop',
    cadence:'Monthly · last Sunday', next:'Today', countdown:'in 2 hours', members:[mav(13),mav(12),mav(33),mav(51)], more:7, price:'£18/mo', renews:'29 Jun' },
  { id:'c2', status:'active', title:'Morning Breath Collective', who:'Marcus Chen',
    cover:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop',
    cadence:'Weekly · Tuesdays', next:'Tue 3 Jun', countdown:'in 4 days', members:[mav(32),mav(15),mav(45),mav(25)], more:18, price:'£16/mo', renews:'2 Jun' },
  { id:'c3', status:'joined', title:'The Stillness Circle', who:'Gaurav Harchwani',
    cover:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=300&fit=crop',
    cadence:'Bi-weekly · Sundays', next:'Sun 8 Jun', countdown:'first gathering', members:[mav(68),mav(5),mav(60)], more:11, price:'£22/mo', renews:'8 Jun' },
  { id:'c4', status:'paused', title:'Grief Tending Circle', who:'Priya Sharma',
    cover:'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=400&h=300&fit=crop',
    cadence:'Monthly · first Fridays', next:null, members:[mav(47),mav(39),mav(20)], more:5, price:'£20/mo', paused:'seat held' },
  { id:'c5', status:'pending', title:'The Deep Rest Circle', who:'Naoko Yamada',
    cover:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop',
    cadence:'Monthly · last Saturdays', next:null, members:[mav(35),mav(64)], more:6, price:'£24/mo', applied:'2 days ago' },
];
Object.assign(window, { mav, MEMBERSHIPS });
