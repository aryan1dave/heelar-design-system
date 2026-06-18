# Heelar Studio — Dashboard handoff

A focused package for restyling the existing Studio Dashboard to match the
direction we landed on in design. **The IA stays. Only the visual register changes.**

This folder contains everything you need:

```
handoff/
  tokens.css        — design tokens (palette, type, motion, radii)
  patterns.css      — reusable CSS for shell + dashboard surfaces
  style-guide.html  — visual reference; open in a browser to see every pattern
  HANDOFF.md        — this file
```

---

## What changes

The Dashboard's information architecture is correct as it is — crest, page title,
inline stats, today's schedule + alerts/activity, heatmap at the bottom. **Do not
restructure.** Apply the visual system in `patterns.css` to the existing component
tree and the dashboard will land where it should.

Reference: open `style-guide.html` in a browser. Every pattern below is rendered
there so you can see the intended state before you touch code.

---

## Apply order

1. **Load `tokens.css` first** at the root of the app — either `@import` it into the
   canonical token file, or paste its `:root { ... }` block into your existing tokens.
   No changes to the existing colors that overlap; only new tokens add (content
   accents, Heelar+ gold, Learning Journey indigo, motion variables, etc).

2. **Load `patterns.css` next.** The whole tree is scoped under `.cs-app`. Wrap
   the Studio root with `<div className="cs-app">…</div>` — that's the one structural
   change.

3. **Match the existing dashboard component tree to the class names in
   `patterns.css`.** No new components are needed. Class names map cleanly:
   - Topbar → `.cs-topbar` + children
   - Sidebar → `.cs-sidebar-wrap > .cs-sidebar`
   - Content frame → `.cs-content > .cs-content-inner`
   - Morning crest → `.dash-crest`
   - Page head → `.dash-head`
   - Inline stats → `.dash-stats > .dash-stat`
   - Two-col body → `.dash-body`
   - Today card → `.dash-today` with `.dash-event` rows
   - Alerts card → `.dash-card` with `.dash-alert` rows
   - Activity card → `.dash-card` with `.dash-activity-row` rows
   - Heatmap → `.dash-hm-card`

4. **Type:** Poppins (variable, 200–600) is the body face. Inter is reserved for
   data, timestamps, counts, anything tabular. Load via Google Fonts:
   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,200;0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
   ```
   **No serif font.** The "editorial" voice is Poppins-italic, not Lora.

---

## The system in one page

### Voice — italic appears in only three places

The Athelas-italic tone the user knows from prelaunch is now Poppins-italic
(weights 300–400), and it is used **sparingly and intentionally**:

1. The morning crest's tagline — "*Creating change within*"
2. The sidebar section dividers — *manage / business / account*
3. The page-head accent — "*the week, so far*" (one word italicised in the title)

Plus small grace notes: alert prose accents (italic on key client phrases),
activity row accents ("*Threshold breathwork*"), and meta labels ("a moment ago",
"steady"). Italic is the dial that says *human*. It should never carry the bulk
of the text.

### Color — no red, ever

```
Service accents (chromatic, locked):
  --royale-green   #0f4e29    Session, brand primary
  --purple-900     #462E8A    Course
  --orange-600     #a96127    Workshop
  --teal-600       #0e7490    Circle

Content + journey accents (neutral-with-temperature, new):
  --ink-slate      #2a3a44    Video
  --ink-dusk       #7d6b8a    Audio
  --ink-ochre      #8b6940    Blog
  --gold-leaf      #b89058    Heelar+ tier
  --ink-night      #2c3a5e    Learning Journey

Surface:
  --sand-50        #fdfcfa    main background
  --sand-100       #f9f7f4    secondary surface
  --sand-200       #f0ece5    hairline border
  --sand-300       #e0d9ce
  --sand-500       #9c917e    muted text
  --ink-900        #1a1710    primary text
  --ink-700        #3d3929    secondary text

Semantic:
  --warning        #F79009    amber for alerts
  --success        #12B76A
  --info           #2563eb
```

**Alerts are amber, never red.** Warnings on the Dashboard use `--warning`. Error
states elsewhere use `--error` (#B45309), which is dark amber, not red.

### Radii

- `--radius-md` (8px) — buttons, small chips
- `--radius-lg`/`xl` (12–14px) — cards, today rows
- `--radius-2xl` (16px) — heatmap, crest
- `--radius-3xl` (20px) — sidebar wrap, content frame
- `--radius-full` (100px) — pills, segmented toggles, badges

### Shadows

- `--shadow-card` — resting state (1px hairline + soft 16px wash)
- `--shadow-hover` — card hover
- `--shadow-float` — modals, drawers

### Motion — slow breath

Everything moves at one of three rhythms:
- **Hover/transition** — 150–350ms, `cubic-bezier(0.22, 0.61, 0.36, 1)`
- **0.1 Hz breath** — `var(--breath-cycle)` = 10s, used for the morning crest dot
- **Soft 1.4s pulse** — saving indicators, the "now" heatmap cell

`@media (prefers-reduced-motion: reduce)` already kills all of this in `tokens.css`.

---

## Dashboard structure (in order, top to bottom)

```
<div className="cs-app">
  <header className="cs-topbar">…</header>
  <div className="cs-app-body">
    <aside className="cs-sidebar-wrap"><nav className="cs-sidebar">…</nav></aside>
    <main className="cs-content">
      <div className="cs-content-inner">

        <div className="dash-crest">
          <span className="dash-crest-star">{/* heelar star, sized 22 */}</span>
          <span className="dash-crest-mark">heelar</span>
          <span className="dash-crest-sep" />
          <span className="dash-crest-tag">Creating change <em>within</em></span>
          <span className="dash-crest-dot" />
        </div>

        <div className="dash-head">
          <h1 className="dash-head-title">The week, <em>so far</em></h1>
          <div className="dash-head-meta">22 may → 28 may · BST</div>
        </div>

        <div className="dash-stats">
          <div className="dash-stat">…</div>
          {/* 4 stats */}
        </div>

        <div className="dash-body">
          <section>
            <div className="dash-section-head">
              <div>
                <div className="dash-section-eyebrow">today · monday</div>
                <div className="dash-section-title">Three sessions, <em>one workshop</em></div>
              </div>
              <a className="dash-section-link">view calendar →</a>
            </div>
            <div className="dash-today">
              <div className="dash-event">…</div>
              {/* event rows */}
            </div>
          </section>

          <div className="dash-right">
            <div className="dash-card">
              <div className="dash-section-eyebrow">tending to</div>
              <div className="dash-alert">…</div>
              {/* alert rows */}
            </div>
            <div className="dash-card">
              <div className="dash-section-eyebrow">recent activity</div>
              <div className="dash-activity-row">…</div>
              {/* activity rows */}
            </div>
          </div>
        </div>

        <section className="dash-hm-card">
          {/* heatmap centerpiece — at the bottom, full-width */}
        </section>

      </div>
    </main>
  </div>
</div>
```

---

## Things to NOT do

- **Don't add a hero block above the crest.** The crest IS the welcome moment.
  It is intentionally small (~80px tall) and ornamental, not a CTA surface.
- **Don't replace inline stats with KPI cards.** The hairline-rule strip is the
  intended quiet form. Cards would re-introduce the SaaS dashboard register.
- **Don't move the heatmap above the fold.** Today's schedule + alerts are the
  practitioner's morning priority. The heatmap is reflective context — it earns
  the bottom because it rewards a scroll, not a glance.
- **Don't use red for warnings or errors.** Use `--warning` (amber) and `--error`
  (dark amber/ochre). The platform is anti-anxiety in voice; red breaks that.
- **Don't add gradients to cards.** The crest is the only gradient surface on the
  Dashboard. Cards stay flat: `#fff` with `--sand-200` border.
- **Don't add emoji.** Anywhere. The brand doesn't use them.
- **Don't add filled-pill nav active states.** The sidebar's active state is the
  3px green tick on the left + slight bg tone. Filled pills would be the wrong
  visual key for Heelar.

---

## What to read for context

- `style-guide.html` — every pattern rendered, side by side, in one page
- `tokens.css` — the canonical token block (drop into the existing tokens file)
- `patterns.css` — the dashboard-and-shell-specific patterns

If anything is ambiguous, the rule is: **calmer, quieter, more editorial than you
think.** When in doubt, remove a colour, swap a label to italic, or take 4px off
the padding. The brand's discipline is restraint.
