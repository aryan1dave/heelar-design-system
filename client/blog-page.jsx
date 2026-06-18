/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Blog consumption surface
// Same shell pattern. Body transforms by template.
// Five templates: essay · letter · annotated · broadside · quiet
// Accent: ink-ochre.
// ════════════════════════════════════════════════════════════

const { useState: useBS, useMemo: useBM, useEffect: useBE, useRef: useBR } = React;

const BIco = {
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  arrRsm: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  search: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  more:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>,
  share:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5L8.6 10.5"/></svg>,
  bookmark:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  bookmarkFill:(p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  heart:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  heartFill:(p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  clock:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>,
  starN:  (p={}) => <svg viewBox="0 0 1024 1024" fill="none" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill="currentColor"/><path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill="var(--star-inner, #ffffff)"/></svg>,
  starS:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starH:  (p={}) => <svg viewBox="0 0 24 24" {...p}><defs><linearGradient id="bsH"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="currentColor" stopOpacity="0.25"/></linearGradient></defs><path fill="url(#bsH)" d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  starE:  (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" fillOpacity="0.25" {...p}><path d="M12 1l3.4 7.4 8 1-6 5.7 1.7 8L12 18.7 4.9 23l1.7-8-6-5.7 8-1z"/></svg>,
  pause:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9 9v6M15 9v6"/></svg>,
};

const BRatingStars = ({ value }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) stars.push(<BIco.starS key={i} />);
    else if (value >= i - 0.5) stars.push(<BIco.starH key={i} />);
    else stars.push(<BIco.starE key={i} />);
  }
  return <span className="rep-stars">{stars}</span>;
};

// ─── practitioner ───
const ANYA = {
  name: "Anya Reinhardt",
  where: "Berlin",
  modality: "Somatic therapist",
  bio: "Anya works with the parts of the nervous system that learned to wait — at the desk, with the news, with the person who never came back. Private hours, online and in her Mitte studio.",
  rating: 4.9,
  reviews: 312,
  followers: 4180,
  portrait: "https://i.pravatar.cc/440?img=32",
};

// ─── posts — one per template ───
const POSTS = {
  essay: {
    template: "essay",
    pillar: "Mind",
    title: "On softening — and why it isn't the same as giving up",
    subtitle: "An essay on the difference between yielding and collapsing, and the small daily practice of telling them apart.",
    cover: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1600",
    date: "Sunday, the 11th",
    readingMin: 7,
    tags: ["softening", "the body", "boundaries"],
    paragraphs: [
      "When we talk about softening, we often mean allowing. Allowing the breath to come without effort. Allowing the shoulders to settle a fraction lower than usual. Allowing the day's preferred posture — the held one — to be set down for a moment.",
      "But softening, properly understood, is not the same as collapsing. A field of long grass softens in the wind without breaking. The body, when it softens well, does the same — it bends, it yields, it stays rooted. It does not pour itself onto the floor.",
      { pull: "Softening is the act of meeting the moment with less armour than the moment seems to ask for. It is not surrender. It is a closer kind of attention." },
      "I think we miscalibrate this because the word arrives to us in the wrong company. It tends to sit next to words like *let go*, which most people interpret as *let everything fall*. But softening is closer to *let through*. The thing you've been bracing against — let it pass without taking up residence.",
      "What I notice, with the people I sit with, is that the moment of softening is almost always preceded by a moment of *naming*. Naming the held thing. Naming the bracing. Naming, sometimes, the fact that the body has been on duty for years without anyone telling it the war is over.",
      { pause: "Pause here. Take three slow breaths before reading on." },
      "And so what I want to offer — not as instruction but as a small daily practice — is a noticing. Once a day, find the place in your body that is still on duty. Greet it, briefly. And ask it, gently, whether it might be a degree less braced than it is.",
      "It will not always answer. Some bracings have been with us so long they have become structural. But the asking is the work. The body listens slowly, and it listens, mostly, to the shape of the question.",
    ],
  },

  letter: {
    template: "letter",
    pillar: "Heart",
    title: "On the morning after a hard conversation",
    subtitle: "A short letter to anyone who woke up wondering whether they said too much, or not enough.",
    date: "Berlin, the morning of —",
    cover: null,
    readingMin: 4,
    tags: ["repair", "letters"],
    paragraphs: [
      "Dear reader,",
      "I've been thinking about you this morning — not you specifically, but the particular way someone arrives at a piece of writing about repair. Probably tired. Probably running over the same sentence on a loop. Probably wondering whether to send a clarifying message, and whether that message would be repair or rehearsal.",
      "There is a thing my supervisor used to say, which I'll pass on: the conversation continues even when no one is speaking. The body keeps having it. The dreams keep having it. The walk to the kitchen for water at 2am — that's part of it too.",
      { pull: "What this means, practically, is that the repair you're worrying about is already underway." },
      "What you can do, this morning, is sit with the question of what you wanted to say. Not what you said. What you *wanted* to. The gap between the two is the place where the next conversation lives.",
      "And if you decide, after sitting with it, that there is a small clarification to be made — make it briefly. Repair is rarely long. It is mostly: *here is what I meant.* And then a pause, because the other person also needs the room to land.",
      "Take care of yourself today.",
    ],
    signature: { name: "Anya", place: "Berlin, in the cold sun" },
  },

  annotated: {
    template: "annotated",
    pillar: "Mind",
    title: "What the vagus nerve actually does, briefly and accurately",
    subtitle: "A teaching piece for clients who'd rather understand the mechanism than be told to *just breathe*.",
    cover: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1600",
    date: "9 March",
    readingMin: 11,
    tags: ["nervous system", "teaching", "polyvagal"],
    tag: "Essay · with notes",
    blocks: [
      {
        body: "The body's response to softness has been studied under different names — the relaxation response, the parasympathetic shift, downregulation. Across these frames, the mechanism is roughly the same: a long, slow exhale carries the body, by way of the vagus nerve, out of mobilisation and into rest.",
        note: { eyebrow: "References", text: "Porges, 1995; Benson, 1975; Sapolsky, 2004. The polyvagal account is the most current; the relaxation-response account is the most testable." },
      },
      {
        body: "What's worth knowing — and what is usually skipped — is that the vagus is not one nerve doing one thing. It is two distinct pathways with different evolutionary ages and different jobs. The older, dorsal branch produces the freeze response. The newer, ventral branch produces the felt sense of safety, of *being-with*.",
        note: null,
      },
      {
        body: "Most of the breath work that gets recommended at scale — the four-second-in, eight-second-out, the box-breath, the physiological sigh — is targeting the ventral vagus. It works, mechanically, by lengthening the exhale, which lowers the heart rate, which the brainstem reads as *the threat is over*, which loosens the sympathetic grip.",
        note: { eyebrow: "Worth saying", text: "If you find these techniques don't land, it may not be that they're failing — it may be that the body is still in dorsal freeze, where breath work is the wrong intervention." },
      },
      {
        body: "I tell clients this not to make them clinicians, but because *the body settles faster when it knows what's happening*. Mystery, even benign mystery, keeps the surveillance circuit awake.",
        note: null,
      },
    ],
  },

  broadside: {
    template: "broadside",
    pillar: "Spirit",
    title: "The body is not a problem to be fixed.",
    subtitle: "On the only thing I'll say loudly.",
    cover: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1600",
    date: "March 2025",
    readingMin: 3,
    tags: ["manifesto"],
    paragraphs: [
      "It is a place you live in. Sometimes it asks for less. Sometimes it asks for more. Mostly it asks to be heard.",
      "If the wellness industry has taught you to treat your body like a project, you have my permission to fire it and rehire your body — as roommate, as home, as collaborator. Not as job site.",
      "The thing in you that has been waiting to be told it's okay — that thing is not broken. That thing is the part that kept you alive while the rest of the world told you you were wrong.",
      "Soften towards it. That's all.",
    ],
  },

  quiet: {
    template: "quiet",
    pillar: "Spirit",
    title: "It is enough",
    subtitle: "A short note for a long day.",
    cover: null,
    date: "The 23rd, late",
    readingMin: 1,
    tags: [],
    paragraphs: [
      "It is enough.",
      "The day, the breath, the body holding you up through another hour.",
      { pull: "It is enough." },
      "Anything else, you can do tomorrow.",
    ],
  },
};

// ════════════════════════════════════════════════════════════
//  PIECES
// ════════════════════════════════════════════════════════════

const BChrome = ({ tier, progress }) => (
  <div className="chrome">
    <div className="chrome-left">
      <div className="star-mark"><BIco.starN /></div>
      <div className="chrome-sep" />
      <div className="crumb">
        <a>Reading</a>
        <span className="crumb-sep">/</span>
        <a>Anya Reinhardt</a>
        <span className="crumb-sep">/</span>
        <span className="crumb-current">Essay</span>
      </div>
    </div>
    <div className="chrome-right">
      <div className={"chrome-tier" + (tier === "plus" ? " plus" : "")}>
        <span className="dot" />
        {tier === "plus" ? "Heelar+" : "Free"}
      </div>
      <button className="chrome-btn" aria-label="Search"><BIco.search /></button>
      <button className="chrome-btn" aria-label="Share"><BIco.share /></button>
      <button className="chrome-btn" aria-label="More"><BIco.more /></button>
    </div>
    <div className="read-progress"><span className="fill" style={{ width: `${progress}%` }} /></div>
  </div>
);

// — strip (pillar + reading time + tags) —
const BStrip = ({ post }) => (
  <div className="b-strip">
    <div className="b-strip-eye">
      {post.template === "letter" ? "Letter" : post.template === "broadside" ? "Broadside" : post.template === "annotated" ? "Essay" : post.template === "quiet" ? "A note" : "Essay"}
      <span className="sep" />
      <span style={{ fontFamily: "var(--font-body)", fontStyle: "italic", textTransform: "none", letterSpacing: "-0.002em", color: "var(--sand-500)", fontSize: 12 }}>{post.pillar.toLowerCase()}</span>
    </div>
    <div className="b-strip-time">
      <BIco.clock />
      <strong>{post.readingMin}</strong> min read
    </div>
    {post.tags && post.tags.length > 0 && (
      <div className="b-strip-tags">
        {post.tags.map((t) => <span key={t} className="b-strip-tag">{t}</span>)}
      </div>
    )}
  </div>
);

// — by-line —
const BByline = ({ post }) => (
  <div className="b-byline">
    <div className="by-av"><img src={ANYA.portrait} alt={ANYA.name} /></div>
    <div>
      <span className="by-name">{ANYA.name}</span>
      <span className="by-where">{ANYA.modality} · {ANYA.where}</span>
    </div>
    <div className="by-stand">
      <BIco.starS className="star" />
      <strong>{ANYA.rating}</strong>
      <em>across {ANYA.reviews} reviews</em>
    </div>
    <span className="by-date">{post.date}</span>
  </div>
);

// — body renderers — each handles its template —
const renderParagraph = (p, i) => {
  if (typeof p === "string") return <p key={i}>{p}</p>;
  if (p.pull) return (
    <blockquote className="b-pull" key={i}>
      <p>{p.pull}</p>
    </blockquote>
  );
  if (p.pause) return (
    <div className="b-pause" key={i}>
      <BIco.pause className="pause-mark" />
      <span>{p.pause}</span>
    </div>
  );
  return null;
};

// — masthead: eyebrow + title + subtitle + byline-meta. Lives inside the canvas. —
const BMasthead = ({ post, kindLabel }) => (
  <>
    <div className="b-canvas-eyebrow">
      {kindLabel}
      <span className="sep" />
      <em>{post.pillar.toLowerCase()}</em>
    </div>
    <h1 className="b-canvas-title">{post.title}</h1>
    {post.subtitle && <p className="b-canvas-subtitle">{post.subtitle}</p>}
    <div className="b-canvas-meta">
      <div className="m-av"><img src={ANYA.portrait} alt={ANYA.name} /></div>
      <div className="m-by">
        <span className="m-name">{ANYA.name}</span>
        <span className="m-where">{ANYA.modality} · {ANYA.where}</span>
      </div>
      <span className="m-bullet" />
      <span className="m-date">{post.date}</span>
      <span className="m-bullet" />
      <span className="m-time"><strong>{post.readingMin}</strong> min read</span>
      <div className="m-spacer" />
      <div className="m-stand">
        <BIco.starS className="star" />
        <strong>{ANYA.rating}</strong>
        <em>across {ANYA.reviews} reviews</em>
      </div>
      <div className="m-tools">
        <button className="m-tool" aria-label="Share"><BIco.share /></button>
        <button className="m-tool" aria-label="Save"><BIco.bookmark /></button>
      </div>
    </div>
  </>
);

const BCanvas = ({ post }) => {
  const tmpl = post.template;
  const kindLabel = tmpl === "letter" ? "A letter"
                  : tmpl === "broadside" ? "A broadside"
                  : tmpl === "annotated" ? "Essay · with notes"
                  : tmpl === "quiet" ? "A note"
                  : "An essay";

  // — essay / quiet / broadside: linear paragraphs —
  if (tmpl === "essay" || tmpl === "quiet" || tmpl === "broadside") {
    return (
      <section className="b-canvas">
        <div className="b-canvas-inner">
          <BMasthead post={post} kindLabel={kindLabel} />
          {post.cover && (
            <div className="b-canvas-cover"><img src={post.cover} alt="" /></div>
          )}
          <div className="b-canvas-body">
            {post.paragraphs.map(renderParagraph)}
          </div>
        </div>
      </section>
    );
  }

  // — letter: dateline replaces eyebrow, signature at the bottom —
  if (tmpl === "letter") {
    return (
      <section className="b-canvas">
        <div className="b-canvas-inner">
          <div className="b-canvas-dateline">{post.date}</div>
          <h1 className="b-canvas-title">{post.title}</h1>
          {post.subtitle && <p className="b-canvas-subtitle">{post.subtitle}</p>}
          <div className="b-canvas-meta">
            <div className="m-av"><img src={ANYA.portrait} alt={ANYA.name} /></div>
            <div className="m-by">
              <span className="m-name">{ANYA.name}</span>
              <span className="m-where">{ANYA.modality} · {ANYA.where}</span>
            </div>
            <span className="m-bullet" />
            <span className="m-time"><strong>{post.readingMin}</strong> min read</span>
            <div className="m-spacer" />
            <div className="m-tools">
              <button className="m-tool" aria-label="Share"><BIco.share /></button>
              <button className="m-tool" aria-label="Save"><BIco.bookmark /></button>
            </div>
          </div>
          <div className="b-canvas-body">
            {post.paragraphs.map(renderParagraph)}
          </div>
          {post.signature && (
            <div className="b-canvas-signature">
              <span className="b-canvas-sig-line" />
              <span className="b-canvas-sig-name">{post.signature.name}</span>
              <span className="b-canvas-sig-place">{post.signature.place}</span>
            </div>
          )}
        </div>
      </section>
    );
  }

  // — annotated: tag pill replaces eyebrow, two-column body —
  if (tmpl === "annotated") {
    return (
      <section className="b-canvas">
        <div className="b-canvas-inner">
          <div className="b-canvas-tag">{post.tag}</div>
          <h1 className="b-canvas-title">{post.title}</h1>
          {post.subtitle && <p className="b-canvas-subtitle">{post.subtitle}</p>}
          <div className="b-canvas-meta">
            <div className="m-av"><img src={ANYA.portrait} alt={ANYA.name} /></div>
            <div className="m-by">
              <span className="m-name">{ANYA.name}</span>
              <span className="m-where">{ANYA.modality} · {ANYA.where}</span>
            </div>
            <span className="m-bullet" />
            <span className="m-date">{post.date}</span>
            <span className="m-bullet" />
            <span className="m-time"><strong>{post.readingMin}</strong> min read</span>
            <div className="m-spacer" />
            <div className="m-stand">
              <BIco.starS className="star" />
              <strong>{ANYA.rating}</strong>
              <em>across {ANYA.reviews} reviews</em>
            </div>
          </div>
          {post.cover && (<div className="b-canvas-cover"><img src={post.cover} alt="" /></div>)}
          <div className="b-canvas-body">
            {post.blocks.map((blk, i) => (
              <div key={i} className="b-anno">
                <div className="b-anno-main"><p>{blk.body}</p></div>
                <div>
                  {blk.note && (
                    <div className="b-anno-marg">
                      <strong>{blk.note.eyebrow}</strong>
                      {blk.note.text}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  return null;
};

// — react row (positioned after the body) —
const BReact = ({ saved, setSaved, appreciated, setAppreciated, post }) => {
  const baseReads = post.template === "broadside" ? 12400 :
                    post.template === "essay" ? 3120 :
                    post.template === "letter" ? 1840 :
                    post.template === "annotated" ? 920 : 6720;
  return (
    <section className="react">
      <div className="react-inner">
        <div className="plays">
          <strong>{(baseReads + (appreciated ? 1 : 0)).toLocaleString()}</strong> reads
          <span className="sep" />
          {ANYA.followers.toLocaleString()} <em>read with Anya</em>
        </div>
        <div className="react-tools">
          <button className={"react-tool" + (appreciated ? " appreciated" : "")} onClick={() => setAppreciated(!appreciated)}>
            {appreciated ? <BIco.heartFill /> : <BIco.heart />}
            {appreciated ? "Appreciated" : "Appreciate"}
          </button>
          <button className={"react-tool" + (saved ? " saved" : "")} onClick={() => setSaved(!saved)}>
            {saved ? <BIco.bookmarkFill /> : <BIco.bookmark />}
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </section>
  );
};

// — channel —
const BChannel = () => (
  <section className="channel">
    <div className="channel-inner">
      <div className="channel-portrait"><img src={ANYA.portrait} alt={ANYA.name} /></div>
      <div className="channel-body">
        <div className="channel-eye">Written by</div>
        <div className="channel-name">{ANYA.name}</div>
        <p className="channel-bio">{ANYA.bio}</p>
        <div className="channel-rep">
          <span className="rep-num">{ANYA.rating}</span>
          <BRatingStars value={ANYA.rating} />
          <span className="rep-sep" />
          <span>{ANYA.reviews} reviews across her work</span>
          <span className="rep-sep" />
          <span>{ANYA.followers.toLocaleString()} read with her</span>
        </div>
      </div>
      <button className="channel-cta">Enter Anya's space <BIco.arrRsm /></button>
    </div>
  </section>
);

// — keep-going —
const BKeep = ({ currentTemplate }) => {
  // pick 3 from POSTS not matching current
  const others = Object.values(POSTS).filter((p) => p.template !== currentTemplate).slice(0, 3);
  const labelFor = (t) => t === "letter" ? "Letter" : t === "broadside" ? "Broadside" : t === "annotated" ? "Essay · with notes" : t === "quiet" ? "A note" : "Essay";
  return (
    <section className="keep">
      <div className="keep-inner">
        <div className="keep-head">
          <div>
            <div className="keep-eye">More of Anya's writing</div>
            <h2 className="keep-title">Sit with another <em>quiet hour</em></h2>
          </div>
          <button className="keep-link">All of Anya's writing <BIco.arrRsm /></button>
        </div>
        <div className="more-rail">
          {others.map((p, i) => (
            <button key={i} className="more-card">
              <div className="mc-img">
                <img src={p.cover || "https://images.unsplash.com/photo-1518602164578-cd0074062767?w=800"} alt="" />
                <span className="mc-kind blog">{labelFor(p.template)} · {p.readingMin} min</span>
              </div>
              <div className="mc-body">
                <div className="mc-title">{p.title}</div>
                <div className="mc-meta">{p.tags && p.tags.length > 0 ? p.tags.slice(0, 2).join(" · ") : "—"}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

// — bridge —
const BBridge = () => (
  <section className="bridge">
    <div className="bridge-inner">
      <div className="bridge-av"><img src={ANYA.portrait} alt={ANYA.name} /></div>
      <div className="bridge-body">
        <div className="bridge-from">From <em>Anya</em></div>
        <p className="bridge-quote">
          "If this resonates, I work one-to-one with people learning to soften without losing themselves. <strong>Sixty-minute sessions, online or in Berlin.</strong>"
        </p>
      </div>
      <button className="bridge-cta">See Anya's sessions <BIco.arrRsm /></button>
    </div>
  </section>
);

// ════════════════════════════════════════════════════════════
//  PAGE
//  template: "essay" | "letter" | "annotated" | "broadside" | "quiet"
//  state: "free" | "plus"
// ════════════════════════════════════════════════════════════
// content failed to load · soft Heelar+ gate — shared tiny icons
const Bx = {
  retry:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 4v4h-4"/></svg>,
  page:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 13h6M9 17h4"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
};
const BFail = () => (
  <section className="b-fail">
    <span className="b-fail-ico"><Bx.page /></span>
    <h2 className="b-fail-h">This isn’t loading right now</h2>
    <p className="b-fail-sub">The piece didn’t come through — it’s on our side, not yours. Take a breath and try again in a moment.</p>
    <button className="b-fail-retry"><Bx.retry />Try again</button>
  </section>
);
const BGate = () => (
  <div className="b-gate">
    <div className="b-gate-chip"><Bx.star />Heelar+</div>
    <h3 className="b-gate-h">The rest of this piece is part of <em>Heelar+</em></h3>
    <p className="b-gate-sub">A small, ad-free library of longer writing from the practitioners you follow. Your first 7 days are free — read the rest of this, and everything else.</p>
    <button className="b-gate-cta">Start reading with Heelar+<span className="b-gate-cta-em">7 days free</span></button>
    <div className="b-gate-foot">After the trial, Heelar+ is £8/month — pause or leave any time.</div>
  </div>
);

const BlogPage = ({ template = "essay", state = "free", viewport = "desktop" }) => {
  const isMobile = viewport === "mobile";
  const post = POSTS[template];
  const [saved, setSaved] = useBS(false);
  const [appreciated, setAppreciated] = useBS(false);
  const [progress, setProgress] = useBS(template === "quiet" ? 30 : template === "letter" ? 45 : 22);
  // simulate progress in playing state
  useBE(() => {
    const id = setInterval(() => setProgress((p) => Math.min(100, p + 0.5)), 200);
    return () => clearInterval(id);
  }, []);

  const hostCls = `blog-host tmpl-${template} ${isMobile ? "is-mobile" : "is-desktop"} state-${state}`;

  return (
    <div className={hostCls}>
      <div className="page">
        <BChrome tier={state === "plus" ? "plus" : "free"} progress={progress} />
        <div className="shell">
          <div className="surface">
            {state === "fail" ? <BFail /> : state === "plus" ? (
              <><div className="b-canvas-wrap gated"><BCanvas post={post} /></div><BGate /></>
            ) : <BCanvas post={post} />}
            <BReact post={post} saved={saved} setSaved={setSaved}
              appreciated={appreciated} setAppreciated={setAppreciated} />
            <BChannel />
          </div>
        </div>
        <BKeep currentTemplate={template} />
        <BBridge />
      </div>
    </div>
  );
};

window.BlogPage = BlogPage;
