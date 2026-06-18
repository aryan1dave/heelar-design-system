/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Bazaar · data
// The shop. Ethically sourced healing tools. Tone: a trusted,
// knowledgeable shopkeeper. Photography-led (objects in warm
// light / wooden bowls, à la Moonrise), faceted hierarchy.
// ════════════════════════════════════════════════════════════

const BCOV = {
  bowls:   'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=700&h=700&fit=crop',
  candle:  'https://images.unsplash.com/photo-1602192509154-0b900ee1f851?w=700&h=700&fit=crop',
  forest:  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&h=700&fit=crop',
  sage:    'https://images.unsplash.com/photo-1602523069516-9a2f3a3b3b3b?w=700&h=700&fit=crop',
  amethyst:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=700&h=700&fit=crop',
  quartz:  'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=700&h=700&fit=crop',
  stones:  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=700&h=700&fit=crop',
  cacao:   'https://images.unsplash.com/photo-1525087740718-9e0f2c58c7ef?w=700&h=700&fit=crop',
  oracle:  'https://images.unsplash.com/photo-1604881991720-f91add269bed?w=700&h=700&fit=crop',
  journal: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=700&h=700&fit=crop',
  jewelry: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=700&h=700&fit=crop',
  hero:    'https://images.unsplash.com/photo-1528465424850-54d22f092f9d?w=1800&h=1000&fit=crop',
  heroAlt: 'https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=1800&h=1000&fit=crop',
  rose:    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700&h=700&fit=crop',
  selenite:'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=700&h=700&fit=crop',
};

// ─── intentions (how a healer shops — by need, not by SKU) ─── //
const BZ_INTENTIONS = [
  { id: 'calm',     label: 'Calm',        color: '#0E8CA8' },
  { id: 'protect',  label: 'Protection',  color: '#4A2E9E' },
  { id: 'love',     label: 'Love',        color: '#C13B57' },
  { id: 'ground',   label: 'Grounding',   color: '#1F7A4D' },
  { id: 'abundance',label: 'Abundance',   color: '#C6892A' },
  { id: 'clarity',  label: 'Clarity',     color: '#1C92AD' },
];

// ─── categories (the stalls) ─── //
const BZ_CATEGORIES = [
  { id: 'crystals', label: 'Crystals',        sub: 'From the earth',     cover: BCOV.amethyst, count: 142 },
  { id: 'sound',    label: 'Sound Healing',   sub: 'Bowls & chimes',     cover: BCOV.bowls,    count: 38 },
  { id: 'sage',     label: 'Sage & Herbs',    sub: 'Sacred cleansing',   cover: BCOV.cacao,    count: 54 },
  { id: 'candles',  label: 'Candles',         sub: 'Light & intention',  cover: BCOV.candle,   count: 61 },
  { id: 'cards',    label: 'Cards & Oracle',  sub: 'Divine guidance',    cover: BCOV.oracle,   count: 27 },
  { id: 'journals', label: 'Books & Journals',sub: 'Mindful practice',   cover: BCOV.journal,  count: 33 },
];

// ─── facets (Moonrise-style analytical filter) ─── //
const BZ_FACETS = [
  { id: 'intention', label: 'By intention', open: true, options: ['Calm', 'Protection', 'Love', 'Grounding', 'Abundance', 'Clarity'] },
  { id: 'chakra',    label: 'By chakra',    open: true, options: ['Root', 'Sacral', 'Solar plexus', 'Heart', 'Throat', 'Third eye', 'Crown'] },
  { id: 'element',   label: 'By element',   open: false, options: ['Earth', 'Water', 'Fire', 'Air', 'Spirit'] },
  { id: 'stone',     label: 'By stone',     open: false, options: ['Amethyst', 'Rose quartz', 'Clear quartz', 'Selenite', 'Obsidian', 'Citrine'] },
  { id: 'color',     label: 'By color',     open: false, options: ['Purple', 'Pink', 'Clear', 'Black', 'Green', 'Gold'] },
  { id: 'price',     label: 'By price',     open: false, options: ['Under $20', '$20–$50', '$50–$100', '$100+'] },
];

// ─── products (bowl-photographed, à la Moonrise) ─── //
const BZ_PRODUCTS = [
  { id: 'p1',  name: 'Amethyst',         energy: 'Calm Clarity',       price: 24.00, cover: BCOV.amethyst, cat: 'crystals', chakra: 'Crown',  rating: 4.9, reviews: 42, intention: 'calm',     tag: null },
  { id: 'p2',  name: 'Rose Quartz',      energy: 'Gentle Love',        price: 18.50, cover: BCOV.rose,     cat: 'crystals', chakra: 'Heart',  rating: 4.9, reviews: 88, intention: 'love',     tag: 'Bestseller' },
  { id: 'p3',  name: 'Selenite Wand',    energy: 'Clearing Light',     price: 32.00, cover: BCOV.selenite, cat: 'crystals', chakra: 'Crown',  rating: 5.0, reviews: 23, intention: 'clarity',  tag: null },
  { id: 'p4',  name: 'Crystal Bowl',     energy: 'Resonant Stillness', price: 145.00,cover: BCOV.bowls,    cat: 'sound',    chakra: 'Throat', rating: 4.8, reviews: 31, intention: 'calm',     tag: null, priceTo: 210 },
  { id: 'p5',  name: 'Palo Santo · 6',   energy: 'Sacred Cleansing',   price: 14.00, cover: BCOV.cacao,    cat: 'sage',     chakra: 'Root',   rating: 4.7, reviews: 64, intention: 'protect',  tag: 'New' },
  { id: 'p6',  name: 'Heart Candle',     energy: 'Warm Intention',     price: 28.00, cover: BCOV.candle,   cat: 'candles',  chakra: 'Heart',  rating: 4.9, reviews: 51, intention: 'love',     tag: null },
  { id: 'p7',  name: 'Oracle Deck',      energy: 'Inner Knowing',      price: 36.00, cover: BCOV.oracle,   cat: 'cards',    chakra: 'Third eye', rating: 4.8, reviews: 19, intention: 'clarity', tag: null },
  { id: 'p8',  name: 'Clear Quartz',     energy: 'Amplified Focus',    price: 21.00, cover: BCOV.quartz,   cat: 'crystals', chakra: 'Crown',  rating: 4.9, reviews: 73, intention: 'clarity',  tag: null },
  { id: 'p9',  name: 'Black Obsidian',   energy: 'Steady Protection',  price: 19.00, cover: BCOV.stones,   cat: 'crystals', chakra: 'Root',   rating: 4.8, reviews: 47, intention: 'protect',  tag: null },
  { id: 'p10', name: 'Gratitude Journal',energy: 'Mindful Practice',   price: 22.00, cover: BCOV.journal,  cat: 'journals', chakra: 'Heart',  rating: 4.9, reviews: 38, intention: 'abundance',tag: null },
  { id: 'p11', name: 'Citrine Cluster',  energy: 'Joyful Abundance',   price: 42.00, cover: BCOV.cacao,    cat: 'crystals', chakra: 'Solar plexus', rating: 5.0, reviews: 29, intention: 'abundance', tag: 'Bestseller' },
  { id: 'p12', name: 'Sage Bundle',      energy: 'Clean Slate',        price: 12.00, cover: BCOV.forest,   cat: 'sage',     chakra: 'Root',   rating: 4.7, reviews: 92, intention: 'protect',  tag: null },
];

const BZ_byId = (id) => BZ_PRODUCTS.find(p => p.id === id);

// featured spotlight
const BZ_FEATURED = {
  name: 'Amethyst Geode',
  energy: 'Calm Clarity',
  blurb: <>Be at peace in your mind and steady in your body. A cathedral of crown-chakra calm, <em>ethically hand-sourced</em> from a single family mine in Uruguay.</>,
  price: 88.00, priceTo: 240.00,
  cover: BCOV.amethyst,
  origin: 'Artigas, Uruguay',
};

// ethical sourcing stats (Moonrise-style trust band)
const BZ_STATS = [
  { n: '9',     label: 'Ethical standards' },
  { n: '42',    label: 'Countries' },
  { n: '249',   label: 'Types of stones' },
  { n: '4000+', label: 'Hours of research' },
];

const BZ_TRUST = [
  { icon: 'leaf',   label: 'Eco-friendly mining' },
  { icon: 'shield', label: 'Safe factory' },
  { icon: 'pick',   label: 'Safe mining' },
  { icon: 'truck',  label: 'Carbon-neutral shipping' },
];

// ─── chakras (real admin model, warmed to Heelar's palette) ─── //
const BZ_CHAKRAS = [
  { id: 'root',   name: 'Root',         feel: 'Safety',   color: '#B5243C', cover: BCOV.stones,   crystal: 'Black Obsidian' },
  { id: 'sacral', name: 'Sacral',       feel: 'Flow',     color: '#C85A24', cover: BCOV.cacao,    crystal: 'Carnelian' },
  { id: 'solar',  name: 'Solar Plexus', feel: 'Power',    color: '#C28A1E', cover: BCOV.candle,   crystal: 'Citrine' },
  { id: 'heart',  name: 'Heart',        feel: 'Love',     color: '#1F8F5F', cover: BCOV.rose,     crystal: 'Rose Quartz' },
  { id: 'throat', name: 'Throat',       feel: 'Voice',    color: '#0E8CA8', cover: BCOV.bowls,    crystal: 'Crystal Bowl' },
  { id: 'thirdeye',name: 'Third Eye',   feel: 'Insight',  color: '#3D3D9E', cover: BCOV.oracle,   crystal: 'Clear Quartz' },
  { id: 'crown',  name: 'Crown',        feel: 'Spirit',   color: '#7A45B0', cover: BCOV.amethyst, crystal: 'Amethyst' },
];

// ─── curated collections (the admin's "rituals") ─── //
const BZ_COLLECTIONS = [
  { id: 'fullmoon', title: 'Full Moon Favorites', blurb: 'For charging, releasing, and setting fresh intentions under the moon.', count: 20, cover: BCOV.amethyst, accent: '#7C5C9E' },
  { id: 'heart',    title: 'Heart Chakra Collection', blurb: 'Crystals and tools for self-love, compassion, and emotional repair.', count: 18, cover: BCOV.rose, accent: '#3E8E5A' },
  { id: 'ground',   title: 'The Grounding Set', blurb: 'Steadying stones for anxious days and overthinking minds.', count: 12, cover: BCOV.stones, accent: '#C0453B' },
];

Object.assign(window, {
  BCOV, BZ_INTENTIONS, BZ_CATEGORIES, BZ_FACETS, BZ_PRODUCTS, BZ_byId,
  BZ_FEATURED, BZ_STATS, BZ_TRUST, BZ_CHAKRAS, BZ_COLLECTIONS,
});
