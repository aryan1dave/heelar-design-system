/* global React */

// ════════════════════════════════════════════════════════════════
// LISTING CARDS V2 — Airbnb-disciplined.
//
// Why v2: at scale (100s of listings in a For You feed), the v1 cards
// are too busy. Airbnb's discipline is: ONE image, ONE title, TWO facts,
// ONE price. The chrome earns its place only when meaningful.
//
// What we kept from Heelar: the small star marker as the type cue,
// the warm sand surface, the display-italic title accents.
//
// What we cut: cover dot-overlays, in-cover practitioner rows, slot pills,
// stamp dates, run-of-show, application chips. All of those move to the
// detail page.
//
// Three densities:
//   • Compact   — feed default. ~240 wide. Image, title, one fact, price.
//   • Discovery — featured row. ~320 wide. Compact + practitioner row.
//   • Hero      — top of section. ~720 wide. Editorial moment.
//
// Plus FeedGrid — 12 cards at the actual feed grid scale.
// ════════════════════════════════════════════════════════════════

const V2_ROYALE = "var(--royale-green)";
const V2_PURPLE = "var(--purple-900)";
const V2_ORANGE = "var(--orange-500, #E2693C)";
const V2_TEAL   = "var(--teal-600, #1B7E7F)";
const V2_SAND_50  = "var(--sand-50)";
const V2_SAND_100 = "var(--sand-100)";
const V2_SAND_200 = "var(--sand-200)";
const V2_FG1 = "var(--fg-1)";
const V2_FG3 = "var(--fg-3)";
const V2_FG4 = "var(--fg-4)";

// One single shadow — softer than v1, more like Airbnb's "breathing" photo cards.
// Most of the lift comes from contrast between white card and sand surface;
// shadow only steps up on hover.
const V2_SHADOW = "0 1px 2px rgba(26,23,16,0.04)";
const V2_SHADOW_HOVER = "0 1px 2px rgba(26,23,16,0.06), 0 8px 20px -6px rgba(26,23,16,0.10)";

// Tiny Heelar star — kept as the only badge that earns its place.
const V2Star = ({ color = V2_ROYALE, size = 9 }) => (
  <svg width={size} height={size} viewBox="140 5 16 16" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path fill={color} d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/>
  </svg>
);

// Type accent palette
const TYPE_ACCENT = {
  session:  V2_ROYALE,
  course:   V2_PURPLE,
  workshop: V2_ORANGE,
  circle:   V2_TEAL,
};

// Subtle cover hue per type — solid, no gradients.
const TYPE_COVER = {
  session:  "#9c8466",
  course:   "var(--purple-800, #2c2452)",
  workshop: "#8b4f3a",
  circle:   "var(--teal-700, #155556)",
};

// Type label
const TYPE_LABEL = {
  session: "Session",
  course: "Course",
  workshop: "Workshop",
  circle: "Circle",
};

// ─────────────────────────────────────────────────────────────────
// COMPACT CARD — the feed default.
// Width ~240. Just image, title, one line of facts, price.
// Optional: one heart/save on cover. NOTHING else.
// ─────────────────────────────────────────────────────────────────
const CompactCard = ({
  type = "session",
  title,
  titleAccent,
  fact,
  price,
  priceUnit,
  coverHue, // override
  saved = false,
  width = "100%",
}) => {
  const cover = coverHue || TYPE_COVER[type];
  const accent = TYPE_ACCENT[type];
  return (
    <div style={{
      width, fontFamily: "var(--font-text)", color: V2_FG1, cursor: "pointer",
      display: "flex", flexDirection: "column", gap: 10,
    }}>
      {/* Cover — painted Heelar cover, save heart overlay */}
      <div style={{ position: "relative", aspectRatio: "1 / 1", borderRadius: 14, overflow: "hidden" }}>
        {window.HeelarCover
          ? <window.HeelarCover type={type} seed={(title || "").length + (type || "").length} aspect="1 / 1" style={{ position: "absolute", inset: 0 }} />
          : <div style={{ position: "absolute", inset: 0, background: cover }} />}
        {/* Save heart — top right. Only chrome on the cover. */}
        <button aria-label="Save" style={{
          position: "absolute", top: 10, right: 10, width: 28, height: 28,
          borderRadius: 14, border: "none", background: "transparent",
          color: "rgba(255,255,255,0.9)", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: 0,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill={saved ? "#fff" : "none"} stroke="#fff" strokeWidth="2" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      {/* Body — extremely tight. Title takes the most weight. */}
      <div>
        {/* Type marker — tiny, single line, NEVER all caps */}
        <div style={{
          fontSize: 11, color: V2_FG4, fontWeight: 500,
          display: "flex", alignItems: "center", gap: 5, marginBottom: 4,
        }}>
          <V2Star color={accent} size={9} />
          {TYPE_LABEL[type]}
        </div>

        {/* Title — 1 line max in feed grid */}
        <div style={{
          fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 400,
          lineHeight: 1.25, letterSpacing: "-0.01em", color: V2_FG1,
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {title}{titleAccent && <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}> {titleAccent}</em>}
        </div>

        {/* One fact — location/date/duration */}
        <div style={{ fontSize: 12.5, color: V2_FG4, marginTop: 2,
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {fact}
        </div>

        {/* Price — same line as fact would be Airbnb-strict, but we want the type marker
            to breathe. Use a margin-top dot-separated price, not a strip. */}
        <div style={{ fontSize: 13, color: V2_FG1, marginTop: 6, fontWeight: 500 }}>
          ${price}
          <span style={{ color: V2_FG4, fontWeight: 400 }}> · {priceUnit}</span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────
// DISCOVERY CARD — for featured rows + side-rail listings.
// Adds: practitioner row + small rating. Still ONE image, ONE CTA.
// ─────────────────────────────────────────────────────────────────
const DiscoveryCard = ({
  type = "session",
  title,
  titleAccent,
  fact,
  price,
  priceUnit,
  practitioner,
  rating,
  reviews,
  saved = false,
  width = "100%",
}) => {
  const cover = TYPE_COVER[type];
  const accent = TYPE_ACCENT[type];
  return (
    <div style={{
      width, background: "#fff", borderRadius: 16, overflow: "hidden",
      border: "1px solid " + V2_SAND_100, fontFamily: "var(--font-text)", color: V2_FG1,
      boxShadow: V2_SHADOW, cursor: "pointer",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{ position: "relative", aspectRatio: "5 / 4", overflow: "hidden" }}>
        {window.HeelarCover
          ? <window.HeelarCover type={type} seed={(title || "").length + 3} aspect="5 / 4" style={{ position: "absolute", inset: 0 }} />
          : <div style={{ position: "absolute", inset: 0, background: cover }} />}
        <button aria-label="Save" style={{
          position: "absolute", top: 10, right: 10, width: 28, height: 28,
          borderRadius: 14, border: "none", background: "transparent",
          color: "#fff", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", padding: 0,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill={saved ? "#fff" : "none"} stroke="#fff" strokeWidth="2" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      <div style={{ padding: "14px 16px 16px", display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{
          fontSize: 11, color: V2_FG4, fontWeight: 500,
          display: "flex", alignItems: "center", gap: 5,
        }}>
          <V2Star color={accent} size={9} /> {TYPE_LABEL[type]}
          <span style={{ flex: 1 }} />
          {rating && (
            <span style={{ fontSize: 11.5, color: V2_FG3, fontWeight: 500, display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill={V2_FG1}><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              {rating}
              <span style={{ color: V2_FG4 }}>· {reviews}</span>
            </span>
          )}
        </div>

        <div style={{
          fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 400,
          lineHeight: 1.25, letterSpacing: "-0.01em",
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {title}{titleAccent && <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}> {titleAccent}</em>}
        </div>
        <div style={{ fontSize: 12.5, color: V2_FG4 }}>{fact}</div>

        {practitioner && (
          <div style={{ fontSize: 12.5, color: V2_FG3, marginTop: 4 }}>
            with <span style={{ color: V2_FG1 }}>{practitioner}</span>
          </div>
        )}

        <div style={{ fontSize: 14, color: V2_FG1, marginTop: 8, fontWeight: 500 }}>
          ${price}<span style={{ color: V2_FG4, fontWeight: 400 }}> · {priceUnit}</span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────
// HERO CARD — for the top-of-feed editorial moment.
// Wide, image-led, pull-quote allowed. Used sparingly.
// ─────────────────────────────────────────────────────────────────
const HeroCard = ({
  type = "circle",
  eyebrow = "This week's circle",
  title,
  titleAccent,
  subtitle,
  practitioner,
  cta = "Open the room →",
  fact,
  width = "100%",
}) => {
  const cover = TYPE_COVER[type];
  const accent = TYPE_ACCENT[type];
  return (
    <div style={{
      width, background: "#fff", borderRadius: 18, overflow: "hidden",
      border: "1px solid " + V2_SAND_100, fontFamily: "var(--font-text)", color: V2_FG1,
      boxShadow: V2_SHADOW,
      display: "grid", gridTemplateColumns: "1.2fr 1fr",
    }}>
      <div style={{ position: "relative", aspectRatio: "auto", minHeight: 280 }}>
        {window.HeelarCover
          ? <window.HeelarCover type={type} seed={(title || "").length + 9} aspect="4 / 3" style={{ position: "absolute", inset: 0, height: "100%" }} />
          : <div style={{ position: "absolute", inset: 0, background: cover }} />}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.4))" }} />
        <div style={{ position: "absolute", left: 22, bottom: 18, color: "rgba(255,255,255,0.9)", fontSize: 12 }}>
          {fact}
        </div>
      </div>
      <div style={{ padding: "26px 28px 28px", display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 11.5, color: V2_FG4, fontWeight: 500, display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <V2Star color={accent} size={10} /> {eyebrow}
        </div>
        <h3 style={{
          fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 300,
          margin: 0, letterSpacing: "-0.02em", lineHeight: 1.15,
        }}>
          {title} {titleAccent && <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontWeight: 400 }}>{titleAccent}</em>}
        </h3>
        <p style={{ fontSize: 13.5, color: V2_FG3, margin: "10px 0 0", lineHeight: 1.55 }}>
          {subtitle}
        </p>
        <span style={{ flex: 1 }} />
        <div style={{
          marginTop: 22, paddingTop: 16, borderTop: "1px solid " + V2_SAND_100,
          display: "flex", alignItems: "center", gap: 12,
        }}>
          {practitioner && <span style={{ fontSize: 12.5, color: V2_FG3 }}>with <span style={{ color: V2_FG1 }}>{practitioner}</span></span>}
          <span style={{ flex: 1 }} />
          <span style={{ fontSize: 13, color: accent, fontWeight: 500 }}>{cta}</span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────
// FeedGrid — the real test. 12 cards in the For You feed grid.
// Demonstrates the compact card system at scale.
// ─────────────────────────────────────────────────────────────────
const FEED_DATA = [
  { type: "session",  title: "Sunset",            titleAccent: "sound bath",   fact: "Sat 17:00 · Ubud",         price: 85,  priceUnit: "session",  cover: "#9c8466" },
  { type: "circle",   title: "The Stillness",     titleAccent: "Circle",       fact: "Monthly · 1st Sundays",    price: 22,  priceUnit: "monthly",  cover: "var(--teal-700, #155556)" },
  { type: "course",   title: "Inner Child",       titleAccent: "homecoming",   fact: "6 weeks · self-paced",     price: 148, priceUnit: "course",   cover: "var(--purple-900)" },
  { type: "workshop", title: "Singing-bowl",      titleAccent: "gathering",    fact: "Apr 28 · 14 of 20 seats",  price: 45,  priceUnit: "ticket",   cover: "#8b4f3a" },

  { type: "session",  title: "Breathwork",        titleAccent: "mornings",     fact: "Mon · Wed · 7am",          price: 65,  priceUnit: "session",  cover: "#7a8a72" },
  { type: "course",   title: "Reading the body",  titleAccent: "",             fact: "4 weeks · live cohort",    price: 220, priceUnit: "cohort",   cover: "#3d3a52" },
  { type: "session",  title: "Therapeutic",       titleAccent: "yoga",         fact: "Tue · Fri · varies",       price: 95,  priceUnit: "session",  cover: "#6b7a6e" },
  { type: "workshop", title: "Cacao & journaling", titleAccent: "",            fact: "May 12 · evening",         price: 38,  priceUnit: "ticket",   cover: "#5a3530" },

  { type: "circle",   title: "Mothers'",          titleAccent: "circle",       fact: "Bi-weekly · Tue evenings", price: 18,  priceUnit: "monthly",  cover: "#1f5f60" },
  { type: "course",   title: "Grief, gently",     titleAccent: "",             fact: "8 weeks · with Maya",      price: 180, priceUnit: "course",   cover: "#2a253a" },
  { type: "session",  title: "Reiki",             titleAccent: "remembering",  fact: "By appointment",           price: 110, priceUnit: "session",  cover: "#a87a4f" },
  { type: "workshop", title: "Full moon",         titleAccent: "ceremony",     fact: "May 23 · open seats",      price: 30,  priceUnit: "ticket",   cover: "#3a2030" },
];

const FeedGrid = () => (
  <div style={{
    width: "100%", height: "100%", overflow: "hidden",
    background: V2_SAND_50, fontFamily: "var(--font-text)", color: V2_FG1,
    display: "flex", flexDirection: "column",
  }}>
    {/* Tab strip — sets the feed context */}
    <div style={{
      padding: "26px 40px 0", display: "flex", alignItems: "baseline", gap: 24,
      borderBottom: "1px solid " + V2_SAND_200,
    }}>
      {["For You", "Sessions", "Circles", "Workshops", "Courses", "Bali", "Online"].map((t, i) => (
        <span key={t} style={{
          fontSize: 13, color: i === 0 ? V2_FG1 : V2_FG4, fontWeight: i === 0 ? 500 : 400,
          paddingBottom: 14, borderBottom: i === 0 ? "2px solid " + V2_FG1 : "2px solid transparent",
          cursor: "pointer",
        }}>{t}</span>
      ))}
      <span style={{ flex: 1 }} />
      <span style={{ fontSize: 12, color: V2_FG4, paddingBottom: 14 }}>1,284 offerings</span>
    </div>

    {/* Hero — top of feed */}
    <div style={{ padding: "26px 40px 0" }}>
      <HeroCard
        type="circle"
        eyebrow="This week's circle"
        title="The Stillness"
        titleAccent="Circle"
        subtitle="For people committed to slowness — reading, reflecting, meeting our edges in good company. Bi-monthly Sunday gatherings, online."
        practitioner="Gaurav Harchwani"
        fact="Monthly · 1st & 3rd Sundays · 14 of 40 seats"
      />
    </div>

    {/* Grid — 4 columns at this width */}
    <div style={{
      flex: 1, padding: "28px 40px 40px", overflow: "hidden",
      display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "28px 24px",
      alignContent: "start",
    }}>
      {FEED_DATA.map((c, i) => (
        <CompactCard key={i} {...c} coverHue={c.cover} saved={i === 1 || i === 7} />
      ))}
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────
// DensityCompare — same listing in all three densities.
// Side-by-side artboard so the user can see the gradient of busy-ness.
// ─────────────────────────────────────────────────────────────────
const DensityCompare = () => (
  <div style={{
    width: "100%", height: "100%", overflow: "hidden",
    background: V2_SAND_100,
    backgroundImage: "radial-gradient(120% 60% at 50% -10%, rgba(255,255,255,0.7), transparent 60%)",
    fontFamily: "var(--font-text)", color: V2_FG1,
    padding: "26px 40px 36px", display: "flex", flexDirection: "column", gap: 22,
  }}>
    <div>
      <div style={{ fontSize: 11, color: V2_FG4, fontWeight: 600, marginBottom: 6 }}>
        Listing card · three densities
      </div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 300, margin: 0, letterSpacing: "-0.02em" }}>
        Less, then less, then a little <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>more</em>.
      </h2>
      <p style={{ fontSize: 13, color: V2_FG3, margin: "6px 0 0", maxWidth: 760, lineHeight: 1.6 }}>
        Same offering — The Stillness Circle — at three densities. The Compact card is what runs in the For You feed at scale (4 across). Discovery is for featured rows and side rails. Hero is editorial, used sparingly. The chrome that crowded v1 has moved off the card and onto the detail page where it belongs.
      </p>
    </div>

    <div style={{
      display: "grid", gridTemplateColumns: "240px 320px 1fr", gap: 28,
      alignItems: "start",
    }}>
      {/* Compact */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontSize: 10.5, color: V2_FG4, fontWeight: 600, letterSpacing: "0.02em" }}>1 · Compact</div>
        <CompactCard
          type="circle"
          title="The Stillness"
          titleAccent="Circle"
          fact="Monthly · 1st Sundays"
          price={22}
          priceUnit="monthly"
        />
        <div style={{ fontSize: 11.5, color: V2_FG4, lineHeight: 1.5, marginTop: 2 }}>
          Feed default. ~240 wide. Image, type, title, one fact, price.
        </div>
      </div>

      {/* Discovery */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontSize: 10.5, color: V2_FG4, fontWeight: 600, letterSpacing: "0.02em" }}>2 · Discovery</div>
        <DiscoveryCard
          type="circle"
          title="The Stillness"
          titleAccent="Circle"
          fact="Monthly · 1st & 3rd Sundays"
          price={22}
          priceUnit="monthly"
          practitioner="Gaurav Harchwani"
          rating="4.9"
          reviews="14 members"
        />
        <div style={{ fontSize: 11.5, color: V2_FG4, lineHeight: 1.5, marginTop: 2 }}>
          Featured rows and side rails. Adds practitioner + rating.
        </div>
      </div>

      {/* Hero */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontSize: 10.5, color: V2_FG4, fontWeight: 600, letterSpacing: "0.02em" }}>3 · Hero</div>
        <HeroCard
          type="circle"
          eyebrow="This week's circle"
          title="The Stillness"
          titleAccent="Circle"
          subtitle="For people committed to slowness — reading, reflecting, meeting our edges in good company."
          practitioner="Gaurav Harchwani"
          fact="Monthly · 1st & 3rd Sundays · 14 of 40 seats"
        />
        <div style={{ fontSize: 11.5, color: V2_FG4, lineHeight: 1.5, marginTop: 2 }}>
          Editorial moment. One per feed at most. Earns the cover.
        </div>
      </div>
    </div>
  </div>
);

window.ListingCardsV2 = { CompactCard, DiscoveryCard, HeroCard, FeedGrid, DensityCompare };
