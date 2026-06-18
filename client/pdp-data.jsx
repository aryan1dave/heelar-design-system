/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Bazaar PDP · data
// Product detail, modelled on the admin's real attribute set:
// chakra[] · element · zodiac[] · healing tags · colours ·
// origin (country/region) · cleansing · sizes/variants · reviews.
// Hierarchy follows Moonrise: buy box → Inspired Connection →
// Metaphysical Details → ethical sourcing → reviews → similar.
// ════════════════════════════════════════════════════════════

const PDP = {
  name: 'Amethyst',
  energy: 'Calm Clarity',
  sku: 'HLR-AME-001',
  rating: 4.9,
  reviewCount: 42,
  price: 24.00,
  priceUnit: 'per stone',
  compareAt: null,
  deliveryEta: 'Wednesday, Jun 3rd',
  gallery: [
    'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900&h=900&fit=crop',
    'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=300&fit=crop',
  ],
  sizes: [
    { id: 'lg', label: 'Large', sub: '1.5 in', on: true },
    { id: 'sm', label: 'Small', sub: '1 in', on: false },
  ],
  // Inspired Connection — the emotional blurb (Heart Voice)
  inspired: 'Quiet the noise and come home to yourself. Amethyst steadies an anxious mind, deepens intuition, and holds a calm, protective field around your practice. Let it draw you back to stillness.',
  // Metaphysical Details
  healingTags: ['Calm', 'Clarity', 'Protection', 'Sleep'],
  chakras: ['crown', 'thirdeye'],
  element: 'Air',
  westernZodiac: ['Pisces', 'Aquarius'],
  chineseZodiac: 'Rabbit',
  numerology: ['Three', 'Seven'],
  // Buy-box accordions
  accordions: [
    { id: 'ship', title: 'Free shipping', body: 'Ships next business day, worldwide. Free to the USA. Carbon-neutral, in eco-friendly, crystal-safe packaging.' },
    { id: 'ethical', title: 'Ethically sourced', body: 'Evaluated against our 9 ethical standards protecting the environment and the people who mine and shape each stone.' },
    { id: 'details', title: 'Product details', body: 'A single (1) tumbled Amethyst — fully natural, A-quality. Drum-polished, shiny and smooth. Opaque, irregular tumbled shape; average size and weight vary, as nature intended.' },
    { id: 'care', title: 'Taking care of your crystal', body: 'Cleanse under moonlight or with sound. Avoid prolonged direct sunlight, which can fade the violet. Recharge on selenite.' },
  ],
  productDetails: 'This listing is for a single (1) Tumbled Amethyst — a fully natural, A-quality healing crystal from Brazil. Ethically sourced and evaluated against 9 standards that protect the environment and workers. Drum-polished to a shiny, smooth finish. Mother Nature loves variety: each stone is unique, opaque, and irregular, with size and weight that vary. Amethyst\u2019s energy evokes Calm Clarity. Ships next business day worldwide, with free shipping to the USA in carbon-neutral, eco-friendly packaging.',
  origin: { country: 'Brazil', region: 'Minas Gerais' },
  cleansing: ['Moonlight', 'Sound Bath', 'Selenite Charging'],
  // ethical
  ethicalBadges: [
    { icon: 'leaf', label: 'Eco-friendly mining' },
    { icon: 'shield', label: 'Safe factory' },
    { icon: 'pick', label: 'Safe mining' },
  ],
  stats: [
    { n: '9', label: 'Ethical standards' },
    { n: '42', label: 'Countries' },
    { n: '249', label: 'Types of stones' },
    { n: '4000+', label: 'Hours of research' },
  ],
  supplyChain: [
    { id: 'mine', label: 'Mine', icon: 'pick', note: 'Small-scale miners in Minas Gerais sell rough stones directly to a family-run lapidary.' },
    { id: 'lapidary', label: 'Lapidary', icon: 'gem', note: 'The lapidary tumbles and polishes the stones, then sells directly to Heelar — no middlemen.' },
    { id: 'heelar', label: 'Heelar', icon: 'star', note: 'Heelar sells directly to you, with the story of where it was found and who shaped it.' },
  ],
  article: {
    title: 'Amethyst — Healing, Mineralogy & History',
    meta: 'Published Feb 2024 · Updated Sep 2025 · 8 min read',
    excerpt: 'Amethyst is a violet variety of quartz, coloured by iron and natural irradiation. Prized since antiquity — the Greeks believed it guarded against intoxication and clouded thinking…',
    cover: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=400&fit=crop',
  },
  reviews: [
    { name: 'Ellie W.', place: 'Minnesota', date: 'March 10, 2026', stars: 5, verified: true, text: 'I received the new stones from you today — that was so fast, I didn\u2019t expect them until late in the week. They are wonderful, thank you!' },
    { name: 'Simeon S.', place: 'Nebraska', date: 'April 12, 2025', stars: 5, verified: true, text: 'Beautiful crystals. Fast and free shipping. Thank you for everything including the gifts, the paperwork, and your great customer service.' },
    { name: 'Angela N.', place: 'Rhode Island', date: 'Sep 10, 2024', stars: 5, verified: true, text: 'A beautiful piece with loving energy. Order was shipped quickly, packaged securely, and with kind communication from the seller. Much appreciated!' },
    { name: 'Brigid C.', place: 'Canada', date: 'Feb 26, 2024', stars: 5, verified: true, text: 'I am beyond ecstatic to receive this package — the depth of care in the ethical and loving sourcing of these treasures lights my heart right up.' },
  ],
  ratingBreakdown: [ { s: 5, pct: 92 }, { s: 4, pct: 6 }, { s: 3, pct: 2 }, { s: 2, pct: 0 }, { s: 1, pct: 0 } ],
};

// similar gems (reuse BZ products if present, else inline)
const PDP_SIMILAR = [
  { id: 's1', name: 'Rose Quartz', energy: 'Gentle Love', price: 18.50, cover: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop', rating: 4.9, reviews: 88 },
  { id: 's2', name: 'Selenite Wand', energy: 'Clearing Light', price: 32.00, cover: 'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=600&h=600&fit=crop', rating: 5.0, reviews: 23 },
  { id: 's3', name: 'Clear Quartz', energy: 'Amplified Focus', price: 21.00, cover: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&h=600&fit=crop', rating: 4.9, reviews: 73 },
  { id: 's4', name: 'Citrine Cluster', energy: 'Joyful Abundance', price: 42.00, cover: 'https://images.unsplash.com/photo-1525087740718-9e0f2c58c7ef?w=600&h=600&fit=crop', rating: 5.0, reviews: 29 },
];

Object.assign(window, { PDP, PDP_SIMILAR });
