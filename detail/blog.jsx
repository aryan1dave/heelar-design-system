/* BLOG / ARTICLE DETAIL — Heelar editorial reading page.
   Mirrors fields from the article creation flow:
   • title + subtitle + tags
   • cover image
   • pull-quote (set during creation, lifted into the article)
   • body — paragraphs, sub-headings, blockquotes
   • author byline (practitioner)
   • read time, word count, published date
   • related pieces from the same author
   • newsletter footer (matches "Send it to your readers" toggle) */

const BlogDetail = () => {
  const author = {
    name: 'Maya Aronson',
    role: 'Somatic therapist · Writes monthly for Heelar',
    portrait: 'assets/portrait-1.jpg',
  };

  return (
    <article className="dpPage blog" data-screen-label="04 Article">
      <AppNav active="journal" />

      <div className="dpWrap">
        <BackRow to="Journal" kind="article" />
        <IssueLine kind="Article" issue="7 min read" date="Oct 14, 2026" />
      </div>

      {/* ─── Article header — title-first, no chrome ─── */}
      <header className="dpArtHead">
        <div className="dpWrap">
          <div className="tags">
            <span className="t">Meditation</span>
            <span className="d">·</span>
            <span className="t">Practice</span>
            <span className="d">·</span>
            <span className="t">Reflection</span>
          </div>
          <h1 className="title">Why I stopped teaching <em>meditation</em>.</h1>
          <p className="subtitle">And what I do instead, on the cushion at six in the morning.</p>

          <div className="byline">
            <div className="av"><img src={author.portrait} alt={author.name} /></div>
            <div className="info">
              <div className="nm">By <strong>{author.name}</strong></div>
              <div className="meta">{author.role}</div>
            </div>
            <div className="acts">
              <button className="iconBtn" aria-label="Save"><Icon name="bookmark" size={16}/></button>
              <button className="iconBtn" aria-label="Share"><Icon name="share" size={16}/></button>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Cover ─── */}
      <div className="dpWrap">
        <figure className="dpArtCover">
          <img src="assets/cover-bali.jpg" alt="An empty cushion at first light" />
          <figcaption>Empty cushion at first light · photographed by the author.</figcaption>
        </figure>
      </div>

      {/* ─── Body — single column, generous reading measure ─── */}
      <div className="dpArtBody">
        <p className="dropcap">For seven years I taught a thing called mindfulness meditation. I had decks. I had timing. I had a soft voice I would put on when I said the word <em>arrive</em>.</p>

        <p>Then one Sunday in February, fifteen minutes into a session with a woman in her sixties who had just lost her husband, I heard myself say <em>let the thoughts pass like clouds</em> and I wanted to stop the call. Her thoughts were not clouds. Her thoughts were her dead husband. They were not passing. They were not supposed to.</p>

        <p>I finished the session — gently, I hope — and that afternoon I cancelled the next four weeks of my group classes. I told my students I was taking a sabbatical. I told myself I was tired. Both of these were true and neither of them was the whole truth.</p>

        <h2>The whole truth, as best I can put it.</h2>

        <p>The truth is that practice, when you've been doing it long enough, stops being a thing you teach and starts being a thing you sit beside someone in. The instructions begin to feel small. They were never wrong, exactly — they were just the wrong size for the rooms I was now in.</p>

        <p>What I had been teaching was a technique for managing the mind. What people were coming to me with was a body in grief, a nervous system that had been on for a decade, a relationship to time that had collapsed. The technique was real. It worked, in its own way. But it was not, on its own, what was being asked for.</p>

        <blockquote>Practice, when you've been doing it long enough, stops being a thing you teach and starts being a thing you sit beside someone in.</blockquote>

        <p>I've spent the last two years figuring out what to do instead. I'm still figuring it out. What follows is closer to a working note than a thesis.</p>

        <h2>What I do now.</h2>

        <p>I sit with people. That's the first sentence and the most honest one. I sit with them, and I notice what's happening in their body before I ask them what's happening in their mind. I work somatically — polyvagal-informed, mostly — and I keep my instructions to a minimum. The body is allowed to do whatever it's already doing. Only now it's being noticed.</p>

        <p>I don't say <em>arrive</em> any more. The word started to feel like an instruction to perform, and the people I see have performed enough. I say <em>see if you can let your shoulders be where they are</em>. I say <em>notice the floor of your chest, don't move it, just say hello</em>. The language is less elegant. The room is more honest.</p>

        <p>I don't have a tidy ending for this piece yet. I'll keep writing.</p>

        {/* ─── Footer meta — word count, published, etc. ─── */}
        <div className="dpArtMeta">
          <div className="row">
            <span className="dot"></span>
            <span>1,247 words · 7 min read</span>
            <span className="sep">·</span>
            <span>Published Oct 14, 2026</span>
            <span className="sep">·</span>
            <span>Updated 3 days ago</span>
          </div>
        </div>

        {/* ─── Inline author card ─── */}
        <aside className="dpArtAuthor">
          <div className="portrait"><img src={author.portrait} alt={author.name} /></div>
          <div className="body">
            <div className="lbl">ABOUT THE AUTHOR</div>
            <h3>Maya <em>Aronson</em></h3>
            <p>Maya is a somatic therapist licensed in California and New York. She writes monthly for Heelar on practice, grief, and the slow work of nervous-system repair. Her 1:1 sessions and group circles are listed on her studio.</p>
            <div className="acts">
              <a className="lnk">Read her studio →</a>
              <a className="lnk">See more from Maya →</a>
            </div>
          </div>
        </aside>
      </div>

      {/* ─── Newsletter footer ─── */}
      <section className="dpArtSub">
        <div className="dpWrap inner">
          <div className="left">
            <div className="eyebrow"><span className="dot"></span>HEELAR JOURNAL</div>
            <h2>A piece like this, every <em>Sunday morning</em>.</h2>
            <p>Slow writing on practice, rest, and the small things that change a week. Free. No tracking. Unsubscribe in one click — but most people don't.</p>
          </div>
          <form className="form" onSubmit={(e)=>e.preventDefault()}>
            <input type="email" placeholder="your@email" />
            <button type="submit">Subscribe</button>
            <div className="fine">Joining 12,400 readers. Sundays at 9 a.m. local.</div>
          </form>
        </div>
      </section>

      {/* ─── More from author ─── */}
      <div className="dpWrap">
        <section className="dpMore">
          <div className="head">
            <h3>More from <em>Maya</em></h3>
            <a className="all" href="#">VIEW ALL 14 PIECES →</a>
          </div>
          <div className="dpRel">
            <div className="card">
              <div className="img"><img src="assets/tile-3.jpg" alt="" /><div className="badge">Article</div></div>
              <div className="meta">5 MIN READ · SEP 2026</div>
              <div className="t">On the morning the body asks for slower air</div>
              <div className="s">Notes from a practice that doesn't have a name yet.</div>
            </div>
            <div className="card">
              <div className="img"><img src="assets/tile-5.jpg" alt="" /><div className="badge">Article</div></div>
              <div className="meta">8 MIN READ · AUG 2026</div>
              <div className="t">Rest is not a reward, and other small repairs</div>
              <div className="s">A short essay against productivity-as-virtue.</div>
            </div>
            <div className="card">
              <div className="img"><img src="assets/tile-6.jpg" alt="" /><div className="badge">Article</div></div>
              <div className="meta">6 MIN READ · JUL 2026</div>
              <div className="t">What the floor of the chest is for</div>
              <div className="s">A felt-sense exercise, written down for the first time.</div>
            </div>
          </div>
        </section>

        <DpFoot />
      </div>
    </article>
  );
};

window.BlogDetail = BlogDetail;
