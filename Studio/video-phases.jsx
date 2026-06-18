/* eslint-disable */
// Video phases — 4-phase structure.
// About merges name + short description + thumbnail upload into one phase.
// The recording shows upload + auto-extracted frames you can re-pick from.

const { PhaseIntro: VPhaseIntro, Field: VField } = window.CreationAtoms;

const PILLARS_V = [
  { id: "heart", label: "Heart" },
  { id: "body",  label: "Body" },
  { id: "mind",  label: "Mind" },
  { id: "soul",  label: "Soul" },
];

const fmtVidTime = (sec) => {
  if (!sec || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};
const fmtVidMB = (mb) => (mb >= 1024 ? `${(mb/1024).toFixed(2)} GB` : `${mb.toFixed(1)} MB`);

// ──────────────────────────────────────────────────────────────────
// PHASE 1 — ABOUT
// Name + short description + (custom) thumbnail + pillar
// ──────────────────────────────────────────────────────────────────

const Phase1About = {
  Component: ({ data, update }) => {
    const currentThumb = data.thumbnail.kind === "custom"
      ? data.thumbnail.customUrl
      : data.processing.autoFrames.find((f) => f.id === data.thumbnail.autoId)?.preview;

    return (
      <>
        <VPhaseIntro
          num="01" total={4} name="about"
          question="What is this <em>video</em>?"
          lede="A video is a short artefact — viewers see a thumbnail, a name, a line about what's inside, and press play. Set those four things here."
        />

        <VField label="name it" required>
          <input
            className="cr-input-title"
            placeholder="On softening — an eight-minute talk"
            value={data.title}
            onChange={(e) => update("title", e.target.value)}
          />
        </VField>

        <VField label="short description"
          hint="One or two lines that explain what's inside. This is what shows under the title in their library, on your profile, and on the player.">
          <textarea
            className="cr-textarea cr-textarea-short"
            style={{ minHeight: 80, fontSize: 14.5, lineHeight: 1.6 }}
            placeholder="A short piece on what the body asks for when we stop performing — three ways tension holds, and a small practice to try as you watch."
            value={data.tagline}
            onChange={(e) => update("tagline", e.target.value)}
          />
        </VField>

        <VField label="thumbnail" required
          hint="A 16:9 image is what viewers see in their library. You can upload one now, or in the next step pick from frames we extract from the video itself.">
          {currentThumb ? (
            <div style={{ position: "relative", width: 320, aspectRatio: "16/9", borderRadius: 14, overflow: "hidden", boxShadow: "var(--shadow-card)" }}>
              <img src={currentThumb} alt="Thumbnail" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              {data.thumbnail.kind === "auto" && (
                <span style={{
                  position: "absolute", top: 8, left: 8,
                  fontFamily: "var(--font-system)", fontSize: 10, fontWeight: 500,
                  letterSpacing: "0.08em", textTransform: "lowercase",
                  color: "#fff", padding: "3px 9px",
                  background: "rgba(0,0,0,0.6)", borderRadius: 100,
                  backdropFilter: "blur(4px)",
                }}>
                  from the video, at {data.processing.autoFrames.find(f => f.id === data.thumbnail.autoId)?.at}
                </span>
              )}
              <div className="aud-cover-actions">
                <button type="button">Replace</button>
                <button type="button" onClick={() => update("thumbnail", { kind: "custom", autoId: null, customUrl: null })}>Remove</button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="aud-cover-empty"
              style={{ width: 320, aspectRatio: "16/9" }}
              onClick={() => update("thumbnail", { kind: "custom", autoId: null, customUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800" })}
            >
              <div className="aud-cover-empty-inner">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24 }}>
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                <span>Add a thumbnail</span>
                <em>16:9, JPG or PNG — or pick from frames after upload</em>
              </div>
            </button>
          )}
        </VField>

        <VField label="anchor it to a pillar"
          hint="Where on the body of practice does this sit? You can change it later.">
          <div className="cr-pillars">
            {PILLARS_V.map((p) => (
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
        </VField>
      </>
    );
  },
  checklist: (d) => [
    { done: !!d.title.trim(),    required: true, label: "Give it a name" },
    { done: !!d.tagline.trim(),  required: true, label: "Write the short description" },
    { done: d.thumbnail.kind === "custom" || !!d.thumbnail.autoId, required: true, label: "Thumbnail set" },
    { done: !!d.pillar,          required: false, label: "Pillar chosen" },
  ],
};

// ──────────────────────────────────────────────────────────────────
// PHASE 2 — THE RECORDING
// Upload + processing + preview + auto-frame picker
// ──────────────────────────────────────────────────────────────────

const VideoProcessingTimeline = ({ encodeDone, transcriptDone }) => (
  <div className="vid-process">
    <div className="vid-process-eyebrow">processing this video</div>
    <div className="vid-process-rows">
      <div className={"vid-process-row" + (encodeDone ? " done" : " active")}>
        <span className="vid-process-row-dot" />
        <div className="vid-process-row-body">
          <div className="vid-process-row-title">Encoding for streaming</div>
          <div className="vid-process-row-sub">{encodeDone ? "ready to watch" : "usually 1–2 minutes"}</div>
        </div>
        {encodeDone
          ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="vid-process-icon done"><polyline points="20 6 9 17 4 12" /></svg>
          : <div className="vid-process-spin" />}
      </div>
      <div className={"vid-process-row" + (transcriptDone ? " done" : " waiting")}>
        <span className="vid-process-row-dot" />
        <div className="vid-process-row-body">
          <div className="vid-process-row-title">Transcribing for captions</div>
          <div className="vid-process-row-sub">{transcriptDone ? "captions drafted, ready to review in step three" : "starts when encoding finishes"}</div>
        </div>
        {transcriptDone
          ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="vid-process-icon done"><polyline points="20 6 9 17 4 12" /></svg>
          : null}
      </div>
    </div>
  </div>
);

const VideoPreview = ({ thumbnailUrl, durationSec }) => {
  const [playing, setPlaying] = React.useState(false);
  return (
    <div className="vid-preview">
      <div className="vid-preview-frame">
        {thumbnailUrl && <img src={thumbnailUrl} alt="Video preview" />}
        <button
          className="vid-preview-play"
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing
            ? <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            : <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>}
        </button>
        <span className="vid-preview-duration">{fmtVidTime(durationSec)}</span>
      </div>
    </div>
  );
};

const Phase2Recording = {
  Component: ({ data, update }) => {
    const setThumbnail = (kind, autoId) =>
      update("thumbnail", { ...data.thumbnail, kind, autoId: autoId || null });
    const currentThumb = data.thumbnail.kind === "custom"
      ? data.thumbnail.customUrl
      : data.processing.autoFrames.find((f) => f.id === data.thumbnail.autoId)?.preview;

    return (
      <>
        <VPhaseIntro
          num="02" total={4} name="the recording"
          question="The <em>video itself</em>."
          lede="Upload your file. While it encodes, we extract three frames you can pick from as the thumbnail — or stick with whatever you uploaded in the first step."
        />

        <VField label="the video file" required>
          {data.videoFile.uploaded ? (
            <div className="vid-file-card">
              <div className="vid-file-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" />
                </svg>
              </div>
              <div className="vid-file-card-body">
                <div className="vid-file-card-name">{data.videoFile.name}</div>
                <div className="vid-file-card-meta">
                  <span>{fmtVidTime(data.videoFile.durationSec)}</span>
                  <span className="dot" />
                  <span>{data.videoFile.resolution}</span>
                  <span className="dot" />
                  <span>{data.videoFile.fps}fps · {data.videoFile.aspectRatio}</span>
                  <span className="dot" />
                  <span>{fmtVidMB(data.videoFile.sizeMB)}</span>
                </div>
              </div>
              <div className="vid-file-card-actions">
                <button type="button" className="vid-file-card-replace">replace</button>
                <button type="button" className="vid-file-card-remove" aria-label="Remove">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6l-12 12" /></svg>
                </button>
              </div>
            </div>
          ) : (
            <div className="aud-dropzone">
              <div className="aud-dropzone-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <div className="aud-dropzone-title">Drag your video here, or click to browse</div>
              <div className="aud-dropzone-sub">MP4, MOV, or WebM · up to 4 GB</div>
            </div>
          )}
        </VField>

        {data.videoFile.uploaded && (
          <>
            <VideoProcessingTimeline
              encodeDone={data.processing.encodeDone}
              transcriptDone={data.processing.transcriptDone}
            />

            <VField label="preview" hint="A quick check before publishing.">
              <VideoPreview thumbnailUrl={currentThumb} durationSec={data.videoFile.durationSec} />
            </VField>

            <VField label="thumbnail (auto-extracted frames)"
              hint="Three frames pulled from your video. Pick one to use instead of the upload from step one.">
              <div className="vid-thumbs">
                {data.processing.autoFrames.map((f, idx) => (
                  <button
                    key={f.id}
                    type="button"
                    className={"vid-thumb"
                      + (data.thumbnail.kind === "auto" && data.thumbnail.autoId === f.id ? " active" : "")}
                    onClick={() => setThumbnail("auto", f.id)}
                  >
                    <img src={f.preview} alt={`Frame ${idx + 1}`} />
                    <span className="vid-thumb-label">at {f.at}</span>
                    {data.thumbnail.kind === "auto" && data.thumbnail.autoId === f.id && (
                      <span className="vid-thumb-check">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </VField>
          </>
        )}
      </>
    );
  },
  checklist: (d) => [
    { done: d.videoFile.uploaded,     required: true,  label: "Video uploaded" },
    { done: d.processing.encodeDone,  required: true,  label: "Encoding complete" },
  ],
};

// ──────────────────────────────────────────────────────────────────
// PHASE 3 — CAPTIONS
// Transcript editor + accessibility + content warning
// ──────────────────────────────────────────────────────────────────

const LANG_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "pt", label: "Portuguese" },
  { value: "ja", label: "Japanese" },
];

const Phase3Captions = {
  Component: ({ data, update }) => {
    const setNested = (key, field, value) =>
      update((prev) => ({ ...prev, [key]: { ...prev[key], [field]: value } }));
    const toggleNested = (key) =>
      update((prev) => ({ ...prev, [key]: { ...prev[key], on: !prev[key].on } }));

    return (
      <>
        <VPhaseIntro
          num="03" total={4} name="captions"
          question="Who can <em>read along</em>?"
          lede="Captions help anyone who can't have sound on, prefers reading, or is deaf or hard of hearing. We've drafted them from the audio — review and approve."
        />

        <VField label="captions"
          hint="We auto-generate captions from the audio. Review them below, fix anything wrong, then approve.">
          <button
            type="button"
            className={"cr-toggle" + (data.captions.on ? " active" : "")}
            onClick={() => toggleNested("captions")}
          >
            <span className="cr-toggle-switch" />
            <span className="cr-toggle-body">
              <span className="cr-toggle-title">Show captions to viewers</span>
              <span className="cr-toggle-desc">Default behaviour: off when video starts, on with a single tap.</span>
            </span>
          </button>
        </VField>

        {data.captions.on && (
          <>
            <VField label="caption language">
              <select
                className="vid-caption-lang"
                value={data.captions.language}
                onChange={(e) => setNested("captions", "language", e.target.value)}
              >
                {LANG_OPTIONS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
              </select>
            </VField>

            <VField label="transcript preview"
              hint="The first six lines, editable inline. The full editor is available on the published page.">
              <div className="vid-transcript">
                <div className="vid-transcript-head">
                  <span className="vid-transcript-eyebrow">
                    <span className="vid-transcript-dot" />
                    auto-transcribed · {data.captions.autoGenerated ? "needs your review" : "edited by you"}
                  </span>
                  <button type="button" className="vid-transcript-edit-all">
                    open the full editor
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                  </button>
                </div>
                <div className="vid-transcript-rows">
                  {data.captions.transcriptPreview.map((row, idx) => (
                    <div className="vid-transcript-row" key={idx}>
                      <span className="vid-transcript-time">{row.at}</span>
                      <input
                        type="text"
                        className="vid-transcript-text"
                        value={row.text}
                        onChange={(e) => {
                          const updated = data.captions.transcriptPreview.map((r, i) =>
                            i === idx ? { ...r, text: e.target.value } : r);
                          setNested("captions", "transcriptPreview", updated);
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="vid-transcript-foot">
                  showing 6 of {Math.round(data.videoFile.durationSec / 5)} lines · the rest live in the full editor
                </div>
              </div>
            </VField>
          </>
        )}

        <div className="cr-section-heading">
          <span className="cr-section-heading-num">i</span>
          Content care
        </div>

        <VField label="content warning"
          hint="If your video touches grief, trauma, or anything that might land hard, a brief warning gives viewers the chance to choose. Not every video needs one.">
          <button
            type="button"
            className={"cr-toggle" + (data.contentWarning.on ? " active" : "")}
            onClick={() => toggleNested("contentWarning")}
          >
            <span className="cr-toggle-switch" />
            <span className="cr-toggle-body">
              <span className="cr-toggle-title">Show a content warning before the video</span>
              <span className="cr-toggle-desc">Shown for three seconds before playback; viewers can dismiss earlier.</span>
            </span>
          </button>
          {data.contentWarning.on && (
            <textarea
              className="cr-textarea cr-textarea-short"
              style={{ marginTop: 10 }}
              placeholder="A short line — what this video touches on, in your own voice."
              value={data.contentWarning.text}
              onChange={(e) => setNested("contentWarning", "text", e.target.value)}
            />
          )}
        </VField>
      </>
    );
  },
  checklist: (d) => [
    { done: d.captions.on,           required: false, label: d.captions.on ? "Captions on" : "Captions off" },
    { done: true,                    required: false, label: d.contentWarning.on ? "Content warning on" : "No content warning" },
  ],
};

// ──────────────────────────────────────────────────────────────────
// PHASE 4 — ACCESS & PUBLISH (mirrors Audio's pattern)
// ──────────────────────────────────────────────────────────────────

const V_ACCESS_TIERS = [
  { id: "free", name: "Open & free",       desc: "Anyone on Heelar can watch. Views count toward your reach.",                            pill: "no cost" },
  { id: "plus", name: "Heelar+ exclusive", desc: "Only Heelar+ subscribers can watch. Views earn from the subscription pool.",            pill: "subscription" },
  { id: "paid", name: "One-time purchase", desc: "Viewers buy this single video. Useful for longer arcs (15+ minutes) or course-like material.", pill: "set a price" },
];

const V_CURRENCY = { GBP: "£", USD: "$", EUR: "€", CAD: "$", AUD: "$" };

const Phase4AccessPublish = {
  Component: ({ data, update }) => {
    const sym = V_CURRENCY[data.currency] || "£";
    const youKeep = Math.round(data.price * 0.85);
    return (
      <>
        <VPhaseIntro
          num="04" total={4} name="access & publish"
          question="Who can <em>watch</em> — and when?"
          lede="Set who finds this, what they pay, and when it lands. Last step."
        />

        <VField label="who can find it" required>
          <div className="aud-access-tiers">
            {V_ACCESS_TIERS.map((t) => (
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
        </VField>

        {data.tier === "paid" && (
          <VField label="price">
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
          </VField>
        )}

        <VField label="visibility">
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
        </VField>

        <VField label="downloads">
          <button
            type="button"
            className={"cr-toggle" + (data.allowDownloads ? " active" : "")}
            onClick={() => update("allowDownloads", !data.allowDownloads)}
          >
            <span className="cr-toggle-switch" />
            <span className="cr-toggle-body">
              <span className="cr-toggle-title">Allow downloads</span>
              <span className="cr-toggle-desc">Viewers with access can save the file to watch offline.</span>
            </span>
          </button>
        </VField>

        <div className="cr-publish">
          <div className="cr-publish-l">
            <div className="cr-publish-eyebrow">phase 04 of 04 · when it lands</div>
            <div className="cr-publish-title">When should this <em>be seen</em>?</div>
            <div className="cr-publish-sub">
              Publish now and viewers can find it within minutes. Schedule and we'll release it at the chosen time. Or save as a draft to keep editing.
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
    { done: !!d.publishMode, required: false, label: "Publish decision" },
  ],
};

// ──────────────────────────────────────────────────────────────────
// EXPORT
// ──────────────────────────────────────────────────────────────────

window.VideoPhases = [
  Phase1About,
  Phase2Recording,
  Phase3Captions,
  Phase4AccessPublish,
];
