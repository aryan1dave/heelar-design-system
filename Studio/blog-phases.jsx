/* eslint-disable */
// Blog phases — 4 phases. About → Template → Write → Publish.
// The marquee surface is Phase 2: 5 templates rendered as live previews,
// each visually distinct. Phase 3 (Write) renders the canvas styled by
// the chosen template — what you write IS what the published page looks like.

const { PhaseIntro: BPhaseIntro, Field: BField } = window.CreationAtoms;

const PILLARS_B = [
  { id: "heart", label: "Heart" },
  { id: "body",  label: "Body" },
  { id: "mind",  label: "Mind" },
  { id: "soul",  label: "Soul" },
];

// ──────────────────────────────────────────────────────────────────
// TEMPLATES — 5 visually distinct editorial styles.
// Each defines:
//   - name, tagline
//   - sampleBody (used when previewing and when the user lands on Write
//     with a freshly-chosen template — they replace it with their own)
//   - className: applied to the writing canvas so CSS draws the style
// ──────────────────────────────────────────────────────────────────
const BLOG_TEMPLATES = [
  {
    id: "essay",
    name: "The Essay",
    tagline: "Quiet long-form. Serif body, drop-cap opening, generous margins. The default for anything that wants to be read slowly.",
    feels: "considered · serif · breathable",
    className: "blog-tmpl-essay",
    sampleBody: `When we talk about softening, we often mean allowing.\n\nAllowing the breath to come without effort. Allowing the shoulders to settle a fraction lower than usual. Allowing the day's pace to slow, just for a moment.\n\nThe body is always listening for permission to soften — and most of the time, we are the ones holding the brake.\n\nThis isn't a thing to master. It's a thing to keep noticing.`,
  },
  {
    id: "letter",
    name: "The Letter",
    tagline: "A note to one person. Italic dateline at the top, hand-set signature at the bottom. Use when the writing is intimate.",
    feels: "intimate · italic · signed",
    className: "blog-tmpl-letter",
    sampleBody: `Dear reader,\n\nI've been thinking about you this morning — not you specifically, but the particular way someone arrives at a piece of writing about softening. Probably tired. Probably braced. Probably about to read with one eye on the next thing.\n\nSo I'll keep this short.\n\nThe body knows how to soften. It's been doing it since you were a child, every time you fell asleep on a long car ride. The only thing it needs from you is permission.\n\nWith care, —`,
  },
  {
    id: "annotated",
    name: "The Annotated",
    tagline: "Two columns — your writing on the left, marginalia on the right. For teaching, footnotes, references.",
    feels: "scholarly · two-column · referenced",
    className: "blog-tmpl-annotated",
    sampleBody: `The body's response to softness has been studied under different names — the relaxation response, the parasympathetic shift, downregulation.[1]\n\nAcross these frames, the mechanism is consistent: when we stop performing, the body's autonomic system reorganises. Heart rate slows. Vasodilation increases. Digestion resumes.\n\nWhat we call this in lay terms is "rest". What the body experiences is closer to "permission".[2]`,
  },
  {
    id: "broadside",
    name: "The Broadside",
    tagline: "Bold, single-statement. Massive type. One image. Use for declarations, manifestos, the things you say once.",
    feels: "bold · single-statement · loud",
    className: "blog-tmpl-broadside",
    sampleBody: `The body is not a problem to be fixed.\n\nIt is a place you live in. Sometimes it asks for less. Sometimes it asks for more. Mostly it asks to be heard.\n\nThis is the only essay I'll write on this. The rest is practice.`,
  },
  {
    id: "quiet",
    name: "The Quiet",
    tagline: "Almost no chrome. Centred narrow column, ample white. For the pieces that don't want to compete.",
    feels: "minimal · centred · spare",
    className: "blog-tmpl-quiet",
    sampleBody: `It is enough.\n\nThe day, the breath, the body holding you up through another hour.\n\nIt is enough.`,
  },
];

const TEMPLATE_BY_ID = Object.fromEntries(BLOG_TEMPLATES.map((t) => [t.id, t]));

// ──────────────────────────────────────────────────────────────────
// PHASE 1 — ABOUT
// Title + subtitle + cover image + pillar
// ──────────────────────────────────────────────────────────────────

const Phase1About = {
  Component: ({ data, update }) => (
    <>
      <BPhaseIntro
        num="01" total={4} name="about"
        question="What is this <em>piece</em>?"
        lede="Begin with the bones. Give the piece a title, the line that sits underneath, and a cover image. These three things are what a reader sees before they decide to read on."
      />

      <BField label="title" required>
        <input
          className="cr-input-title"
          placeholder="On softening"
          value={data.title}
          onChange={(e) => update("title", e.target.value)}
        />
      </BField>

      <BField label="subtitle"
        hint="A single line — what this piece is really about. Sits beneath the title in every template.">
        <input
          className="cr-input-sub"
          placeholder="What the body asks for when we stop performing."
          value={data.subtitle}
          onChange={(e) => update("subtitle", e.target.value)}
        />
      </BField>

      <BField label="cover image"
        hint="A horizontal image is what readers see on the listing and at the top of the published page. Most templates use this in a different way — pick one image and let the template treat it.">
        {data.coverImage.uploaded ? (
          <div className="blog-cover-preview">
            <img src={data.coverImage.preview} alt="Cover" />
            <div className="aud-cover-actions">
              <button type="button">Replace</button>
              <button type="button" onClick={() => update("coverImage", { uploaded: false, preview: null })}>Remove</button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="blog-cover-empty"
            onClick={() => update("coverImage", { uploaded: true, preview: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1400" })}
          >
            <div className="aud-cover-empty-inner">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24 }}>
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span>Add a cover image</span>
              <em>landscape (3:2 or wider), 1400 px or larger</em>
            </div>
          </button>
        )}
      </BField>

      <BField label="anchor it to a pillar"
        hint="Where on the body of practice does this sit? You can change it later.">
        <div className="cr-pillars">
          {PILLARS_B.map((p) => (
            <button
              key={p.id}
              className={"cr-pillar" + (data.pillar === p.id ? " active" : "")}
              onClick={() => update("pillar", p.id)}
            >
              <span className="dot" />
              {p.label}
            </button>
          ))}
        </div>
      </BField>
    </>
  ),
  checklist: (d) => [
    { done: !!d.title.trim(),    required: true,  label: "Give it a title" },
    { done: !!d.subtitle.trim(), required: false, label: "Write a subtitle" },
    { done: d.coverImage.uploaded, required: false, label: "Cover image" },
    { done: !!d.pillar,          required: false, label: "Pillar chosen" },
  ],
};

// ──────────────────────────────────────────────────────────────────
// PHASE 2 — TEMPLATE
// 5 live previews. Click to pick. Selected one gets the ochre border.
// Each preview is a real miniature of the published page.
// ──────────────────────────────────────────────────────────────────

const TemplatePreview = ({ tmpl, data, scale = 0.5 }) => {
  // Render a miniature using the same className that Phase 3 / publish uses
  return (
    <div className={"blog-canvas blog-preview " + tmpl.className}>
      <div className="blog-canvas-inner">
        {tmpl.id === "letter" && <div className="blog-canvas-dateline">{tmpl.id === "letter" ? "London, the morning of —" : ""}</div>}
        {tmpl.id === "annotated" && <div className="blog-canvas-tag">essay · with notes</div>}
        <h1 className="blog-canvas-title">{data.title || "On softening"}</h1>
        {data.subtitle && tmpl.id !== "broadside" && (
          <p className="blog-canvas-subtitle">{data.subtitle}</p>
        )}
        {data.coverImage.uploaded && tmpl.id !== "quiet" && tmpl.id !== "letter" && (
          <div className="blog-canvas-cover">
            <img src={data.coverImage.preview} alt="" />
          </div>
        )}
        <div className="blog-canvas-body">
          {tmpl.sampleBody.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        {tmpl.id === "letter" && (
          <div className="blog-canvas-signature">
            <span className="blog-canvas-sig-line" />
            <span>Luna Morales</span>
          </div>
        )}
      </div>
    </div>
  );
};

const Phase2Template = {
  Component: ({ data, update }) => (
    <>
      <BPhaseIntro
        num="02" total={4} name="template"
        question="How should it <em>look</em>?"
        lede="Each template is a real visual style — fonts, layout, voice. Click one to see the writing canvas take its shape. You can switch any time without losing what you've written."
      />

      <div className="blog-templates">
        {BLOG_TEMPLATES.map((tmpl) => (
          <button
            key={tmpl.id}
            type="button"
            className={"blog-tmpl-card" + (data.template === tmpl.id ? " active" : "")}
            onClick={() => update("template", tmpl.id)}
          >
            <div className="blog-tmpl-card-preview-wrap">
              <div className="blog-tmpl-card-preview">
                <TemplatePreview tmpl={tmpl} data={data} />
              </div>
            </div>
            <div className="blog-tmpl-card-body">
              <div className="blog-tmpl-card-head">
                <span className="blog-tmpl-card-name">{tmpl.name}</span>
                {data.template === tmpl.id && (
                  <span className="blog-tmpl-card-check">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    chosen
                  </span>
                )}
              </div>
              <div className="blog-tmpl-card-feels">{tmpl.feels}</div>
              <div className="blog-tmpl-card-tagline">{tmpl.tagline}</div>
            </div>
          </button>
        ))}
      </div>
    </>
  ),
  checklist: (d) => [
    { done: !!d.template, required: true, label: "Template chosen" },
  ],
};

// ──────────────────────────────────────────────────────────────────
// PHASE 3 — WRITE
// The writing surface. Styled by the chosen template — what you see is
// what the published page looks like. Floating word/reading-time meter.
// ──────────────────────────────────────────────────────────────────

const Phase3Write = {
  Component: ({ data, update }) => {
    const tmpl = TEMPLATE_BY_ID[data.template] || BLOG_TEMPLATES[0];
    const wordCount = (data.body.trim().match(/\S+/g) || []).length;
    const readingTime = Math.max(1, Math.round(wordCount / 220));

    const onBodyChange = (e) => update("body", e.target.value);
    const onSeedClick = () => update("body", tmpl.sampleBody);

    return (
      <>
        <div className="blog-write-bar">
          <div className="blog-write-bar-l">
            <div className="blog-write-bar-eyebrow">
              <span className="blog-write-bar-dot" />
              writing in
            </div>
            <div className="blog-write-bar-tmpl">
              {tmpl.name}
              <em>{tmpl.feels}</em>
            </div>
          </div>
          <div className="blog-write-bar-r">
            <span className="blog-write-meter">
              <strong>{wordCount}</strong>
              <em>{wordCount === 1 ? "word" : "words"}</em>
            </span>
            <span className="blog-write-meter">
              <strong>{readingTime}</strong>
              <em>min read</em>
            </span>
          </div>
        </div>

        <div className={"blog-canvas blog-canvas-edit " + tmpl.className}>
          <div className="blog-canvas-inner">
            {tmpl.id === "letter" && (
              <div className="blog-canvas-dateline" contentEditable suppressContentEditableWarning>
                London, the morning of —
              </div>
            )}
            {tmpl.id === "annotated" && (
              <div className="blog-canvas-tag">essay · with notes</div>
            )}
            <h1 className="blog-canvas-title">
              {data.title || <em style={{ opacity: 0.4 }}>Title (set in step 01)</em>}
            </h1>
            {data.subtitle && tmpl.id !== "broadside" && (
              <p className="blog-canvas-subtitle">{data.subtitle}</p>
            )}
            {data.coverImage.uploaded && tmpl.id !== "quiet" && tmpl.id !== "letter" && (
              <div className="blog-canvas-cover">
                <img src={data.coverImage.preview} alt="" />
              </div>
            )}
            {data.body.trim().length === 0 ? (
              <div className="blog-canvas-empty">
                <textarea
                  className="blog-write-area"
                  placeholder="Start writing. The first paragraph sets the tone…"
                  value={data.body}
                  onChange={onBodyChange}
                />
                <button type="button" className="blog-write-seed" onClick={onSeedClick}>
                  or start from a template sample →
                </button>
              </div>
            ) : (
              <textarea
                className="blog-write-area"
                value={data.body}
                onChange={onBodyChange}
              />
            )}
            {tmpl.id === "letter" && (
              <div className="blog-canvas-signature">
                <span className="blog-canvas-sig-line" />
                <span contentEditable suppressContentEditableWarning>Luna Morales</span>
              </div>
            )}
          </div>
        </div>
      </>
    );
  },
  checklist: (d) => {
    const wordCount = (d.body.trim().match(/\S+/g) || []).length;
    return [
      { done: wordCount > 50,   required: true,  label: `At least 50 words written (${wordCount})` },
      { done: wordCount > 300,  required: false, label: "Past 300 — settling in" },
      { done: wordCount > 800,  required: false, label: "Past 800 — full essay shape" },
    ];
  },
};

// ──────────────────────────────────────────────────────────────────
// PHASE 4 — PUBLISH
// Access tier · visibility · comments · tags · publish-mode
// ──────────────────────────────────────────────────────────────────

const ACCESS_TIERS_B = [
  { id: "free", name: "Open & free",       desc: "Anyone on Heelar can read it. Reads count toward your reach.",                  pill: "no cost" },
  { id: "plus", name: "Heelar+ exclusive", desc: "Only Heelar+ subscribers can read it. Reads earn from the subscription pool.",  pill: "subscription" },
  { id: "paid", name: "One-time purchase", desc: "Readers buy this single piece. Useful for longer or more substantial essays.",  pill: "set a price" },
];

const B_CURRENCY = { GBP: "£", USD: "$", EUR: "€", CAD: "$", AUD: "$" };

const Phase4Publish = {
  Component: ({ data, update }) => {
    const sym = B_CURRENCY[data.currency] || "£";
    const youKeep = Math.round(data.price * 0.85);

    const removeTag = (idx) => update("tags", data.tags.filter((_, i) => i !== idx));
    const addTag = () => {
      const t = window.prompt("Add a tag");
      if (t && t.trim()) update("tags", [...data.tags, t.trim()]);
    };

    return (
      <>
        <BPhaseIntro
          num="04" total={4} name="publish"
          question="Who can <em>read it</em> — and when?"
          lede="Set who finds this, what they pay, and when it lands. Last step."
        />

        <BField label="who can find it" required>
          <div className="aud-access-tiers">
            {ACCESS_TIERS_B.map((t) => (
              <button
                key={t.id}
                type="button"
                className={"aud-access-tier" + (data.tier === t.id ? " active" : "")}
                onClick={() => update("tier", t.id)}
              >
                <div className="aud-access-tier-head">
                  <span className="aud-access-tier-name">{t.name}</span>
                  <span className="aud-access-tier-pill">{t.pill}</span>
                </div>
                <div className="aud-access-tier-desc">{t.desc}</div>
              </button>
            ))}
          </div>
        </BField>

        {data.tier === "paid" && (
          <BField label="price">
            <div className="cr-money">
              <select className="cr-money-currency"
                value={data.currency} onChange={(e) => update("currency", e.target.value)}>
                <option value="GBP">GBP</option><option value="USD">USD</option>
                <option value="EUR">EUR</option><option value="CAD">CAD</option><option value="AUD">AUD</option>
              </select>
              <span className="cr-money-symbol">{sym}</span>
              <input
                type="number" min={0} step={1}
                className="cr-money-input"
                value={data.price || ""}
                onChange={(e) => update("price", Number(e.target.value) || 0)}
                placeholder="0"
              />
            </div>
            <div className="cr-split-foot">
              you keep <strong>{sym}{youKeep}</strong> of every {sym}{data.price || 0} · Heelar takes 15%
            </div>
          </BField>
        )}

        <BField label="visibility">
          <div className="cr-vis" style={{ maxWidth: 400 }}>
            {[
              { id: "public",   label: "Public",   sub: "discoverable" },
              { id: "unlisted", label: "Unlisted", sub: "by link only" },
              { id: "private",  label: "Private",  sub: "draft" },
            ].map((o) => (
              <button key={o.id}
                className={"cr-vis-opt" + (data.visibility === o.id ? " active" : "")}
                onClick={() => update("visibility", o.id)}>
                <span className="cr-vis-dot" />
                {o.label}
                <span className="cr-vis-sub">{o.sub}</span>
              </button>
            ))}
          </div>
        </BField>

        <BField label="tags"
          hint="Help readers find this piece. Two or three is plenty.">
          <div className="blog-tags">
            {data.tags.map((t, i) => (
              <span className="blog-tag" key={i}>
                {t}
                <button type="button" onClick={() => removeTag(i)} aria-label="Remove tag">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6l-12 12" /></svg>
                </button>
              </span>
            ))}
            <button type="button" className="blog-tag-add" onClick={addTag}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
              add a tag
            </button>
          </div>
        </BField>

        <BField label="comments"
          hint="Readers can leave responses below the piece. Each comment notifies you and waits for your approval before it appears publicly.">
          <button
            type="button"
            className={"cr-toggle" + (data.allowComments ? " active" : "")}
            onClick={() => update("allowComments", !data.allowComments)}
          >
            <span className="cr-toggle-switch" />
            <span className="cr-toggle-body">
              <span className="cr-toggle-title">Allow responses</span>
              <span className="cr-toggle-desc">Moderated — nothing appears until you approve it.</span>
            </span>
          </button>
        </BField>

        <div className="cr-publish">
          <div className="cr-publish-l">
            <div className="cr-publish-eyebrow">phase 04 of 04 · when it lands</div>
            <div className="cr-publish-title">When should this <em>be read</em>?</div>
            <div className="cr-publish-sub">
              Publish now and readers can find it within minutes. Schedule and we'll release it at the chosen time. Or save as a draft to keep editing.
            </div>
            <div className="aud-schedule-options">
              {[
                { id: "now",      label: "Publish now",   sub: "available within five minutes" },
                { id: "schedule", label: "Schedule for…", sub: "release at a chosen time" },
                { id: "draft",    label: "Save as draft", sub: "no one else sees it yet" },
              ].map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={"aud-schedule-opt" + (data.publishMode === o.id ? " active" : "")}
                  onClick={() => update("publishMode", o.id)}
                >
                  <span className="aud-schedule-opt-label">{o.label}</span>
                  <span className="aud-schedule-opt-sub">{o.sub}</span>
                </button>
              ))}
            </div>
            {data.publishMode === "schedule" && (
              <input
                type="datetime-local"
                className="aud-schedule-when"
                value={data.scheduleAt}
                onChange={(e) => update("scheduleAt", e.target.value)}
              />
            )}
          </div>
          <div className="cr-publish-actions">
            <button className="cr-publish-btn" type="button">
              {data.publishMode === "now"      ? "Publish now"
              : data.publishMode === "schedule" ? "Schedule release"
              :                                   "Save as draft"}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </>
    );
  },
  checklist: (d) => [
    { done: !!d.tier,        required: true,  label: "Access tier" },
    { done: !!d.visibility,  required: true,  label: "Visibility" },
    { done: d.tier === "paid" ? d.price > 0 : true,
      required: d.tier === "paid",
      label: d.tier === "paid" ? "Set a price" : "Free or H+" },
    { done: d.tags.length >= 1, required: false, label: "At least one tag" },
    { done: !!d.publishMode, required: false, label: "Publish decision" },
  ],
};

// ──────────────────────────────────────────────────────────────────
// EXPORT
// ──────────────────────────────────────────────────────────────────

window.BlogPhases = [
  Phase1About,
  Phase2Template,
  Phase3Write,
  Phase4Publish,
];

// Also export the templates so the public Article page (if/when wired) can
// render with the same className contract.
window.BlogTemplates = BLOG_TEMPLATES;
