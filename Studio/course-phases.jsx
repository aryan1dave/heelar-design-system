/* eslint-disable */
// Course phases — definitions for the Course creation flow.
// Phase 1 (Intent) and Phase 2 (Description) reuse Session's components
// directly via window.SessionPhases. Other phases are stubs for now.

const { PhaseIntro, Field, Bullets, Chips } = window.CreationAtoms;
const SessionPhases = window.SessionPhases;
const Icons = window.HSIcons;

// ── Reused phases from Session, wrapped to pass kind="course" ──
const Phase1IntentCourse = {
  Component: (props) => React.createElement(SessionPhases[0].Component, { ...props, kind: "course" }),
  checklist: SessionPhases[0].checklist,
};
const Phase2DescriptionCourse = {
  Component: (props) => React.createElement(SessionPhases[1].Component, { ...props, kind: "course" }),
  checklist: SessionPhases[1].checklist,
};

// ── Lesson type icons ──
const LESSON_TYPE_ICONS = {
  video: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="13" height="14" rx="2" />
      <path d="m22 8-6 4 6 4z" />
    </svg>
  ),
  audio: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h2M9 7v10M14 4v16M19 9v6M21.5 11v2" />
    </svg>
  ),
  text: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 5h14M5 10h14M5 15h9M5 20h7" />
    </svg>
  ),
  live: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  ),
  practice: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-7-5-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6-7 11-7 11z" />
    </svg>
  ),
};

const DragHandle = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <circle cx="8"  cy="6"  r="1.5" /><circle cx="16" cy="6"  r="1.5" />
    <circle cx="8"  cy="12" r="1.5" /><circle cx="16" cy="12" r="1.5" />
    <circle cx="8"  cy="18" r="1.5" /><circle cx="16" cy="18" r="1.5" />
  </svg>
);
const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 6 6 6-6 6" />
  </svg>
);
const CloseX = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M6 6l12 12M18 6l-12 12" />
  </svg>
);

// ── Icons used by lesson-row menu (hoisted above LessonRow / ModuleCard) ──
const DotsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <circle cx="6"  cy="12" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="18" cy="12" r="1.6" />
  </svg>
);
const DuplicateIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </svg>
);
const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14" />
  </svg>
);

// ── Lesson row menu (...) ──
const LessonMenu = ({ lesson, onChangeType, onDuplicate, onDelete, onClose }) => {
  React.useEffect(() => {
    const handler = () => onClose();
    const id = setTimeout(() => document.addEventListener("click", handler), 0);
    return () => { clearTimeout(id); document.removeEventListener("click", handler); };
  }, [onClose]);
  return (
    <div className="crc-menu" onClick={(e) => e.stopPropagation()}>
      <div className="crc-menu-section">change type</div>
      {["video", "audio", "text", "live", "practice"].map((t) => (
        <button
          key={t}
          className={"crc-menu-item" + (lesson.type === t ? " active" : "")}
          onClick={() => { onChangeType(t); onClose(); }}
        >
          <span className={"crc-menu-item-icon " + t}>{LESSON_TYPE_ICONS[t]}</span>
          {t}
        </button>
      ))}
      <div className="crc-menu-section">actions</div>
      <button className="crc-menu-item" onClick={() => { onDuplicate(); onClose(); }}>
        <span className="crc-menu-item-icon" style={{ color: "var(--sand-500)" }}><DuplicateIcon /></span>
        Duplicate lesson
      </button>
      <button className="crc-menu-item danger" onClick={() => { onDelete(); onClose(); }}>
        <span className="crc-menu-item-icon" style={{ color: "var(--error)" }}><TrashIcon /></span>
        Delete lesson
      </button>
    </div>
  );
};

// ── Delete confirmation modal ──
const ConfirmDelete = ({ kind, count, onCancel, onConfirm }) => (
  <div className="crc-confirm-overlay" onClick={onCancel}>
    <div className="crc-confirm" onClick={(e) => e.stopPropagation()}>
      <div className="crc-confirm-eyebrow">irreversible</div>
      <div className="crc-confirm-title">Delete this <em>{kind}</em>?</div>
      <div className="crc-confirm-body">
        {kind === "module" && count > 0
          ? `This will also delete ${count} ${count === 1 ? "lesson" : "lessons"} inside. Their content cannot be recovered.`
          : "This cannot be undone."}
      </div>
      <div className="crc-confirm-actions">
        <button className="crc-confirm-cancel" onClick={onCancel}>Keep it</button>
        <button className="crc-confirm-delete" onClick={onConfirm}>Delete</button>
      </div>
    </div>
  </div>
);

const LessonRow = ({ lesson, onUpdate, onRemove, onDuplicate, onChangeType, onOpen }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  return (
    <div className="crc-lesson" draggable="true" data-lesson-row>
      <span className="crc-lesson-drag" title="Drag to reorder"><DragHandle /></span>
      <button type="button" className={"crc-lesson-type " + lesson.type}
        onClick={onOpen} title="Open lesson editor"
        style={{ border: "none", cursor: "pointer" }}>
        {LESSON_TYPE_ICONS[lesson.type]}
      </button>
      <input
        className="crc-lesson-title"
        value={lesson.title}
        placeholder="Lesson title…"
        onChange={(e) => onUpdate({ title: e.target.value })}
      />
      <span className="crc-lesson-duration">{lesson.duration}</span>
      <button
        type="button"
        className={"crc-lesson-free" + (lesson.free ? " active" : "")}
        onClick={() => onUpdate({ free: !lesson.free })}
        title="Free preview"
      >
        {lesson.free ? "free preview" : "preview off"}
      </button>
      <div className="crc-lesson-menu-wrap">
        <button
          type="button"
          className={"crc-lesson-menu-btn" + (menuOpen ? " open" : "")}
          onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
          aria-label="Lesson menu"
        >
          <DotsIcon />
        </button>
        {menuOpen && (
          <LessonMenu
            lesson={lesson}
            onChangeType={onChangeType}
            onDuplicate={onDuplicate}
            onDelete={onRemove}
            onClose={() => setMenuOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

const LessonTypePicker = ({ onPick, onCancel }) => (
  <div className="crc-add-lesson-picker">
    {["video", "audio", "text", "live", "practice"].map((t) => (
      <button key={t} type="button" className="crc-type-chip" onClick={() => onPick(t)}>
        <span className={"crc-type-chip-icon " + t}>{LESSON_TYPE_ICONS[t]}</span>
        {t}
      </button>
    ))}
    <button type="button" className="crc-type-chip-cancel" onClick={onCancel}>cancel</button>
  </div>
);

const ModuleCard = ({ moduleIdx, module, onUpdate, onAddLesson, onUpdateLesson, onRemoveLesson, onDuplicateLesson, onChangeLessonType, onOpenLesson, onMoveLesson, onToggleExpand, onRemove, onDuplicate, onMoveModule }) => {
  const [picking, setPicking] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const totalDuration = module.lessons.reduce((sum, l) => sum + (parseInt(l.duration) || 0), 0);

  // Drag-reorder for lessons inside this module
  const onLessonDragStart = (e, li) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/lesson", JSON.stringify({ moduleIdx, lessonIdx: li }));
    e.currentTarget.classList.add("dragging");
  };
  const onLessonDragEnd = (e) => {
    e.currentTarget.classList.remove("dragging");
    document.querySelectorAll(".crc-lesson").forEach((el) => el.classList.remove("drop-above", "drop-below"));
  };
  const onLessonDragOver = (e, li) => {
    if (!e.dataTransfer.types.includes("text/lesson")) return;
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const above = e.clientY < rect.top + rect.height / 2;
    e.currentTarget.classList.toggle("drop-above", above);
    e.currentTarget.classList.toggle("drop-below", !above);
  };
  const onLessonDragLeave = (e) => {
    e.currentTarget.classList.remove("drop-above", "drop-below");
  };
  const onLessonDrop = (e, li) => {
    if (!e.dataTransfer.types.includes("text/lesson")) return;
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const above = e.clientY < rect.top + rect.height / 2;
    e.currentTarget.classList.remove("drop-above", "drop-below");
    const src = JSON.parse(e.dataTransfer.getData("text/lesson"));
    onMoveLesson(src, { moduleIdx, lessonIdx: above ? li : li + 1 });
  };

  return (
    <div
      className={"crc-module" + (module.expanded ? " expanded" : "")}
      data-module-card
      draggable="true"
      onDragStart={(e) => {
        if (e.dataTransfer.types.includes("text/lesson")) return;
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/module", String(moduleIdx));
        e.currentTarget.classList.add("dragging");
      }}
      onDragEnd={(e) => {
        e.currentTarget.classList.remove("dragging");
        document.querySelectorAll(".crc-module").forEach((el) => el.classList.remove("drop-above", "drop-below"));
      }}
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes("text/module")) return;
        e.preventDefault();
        const rect = e.currentTarget.getBoundingClientRect();
        const above = e.clientY < rect.top + rect.height / 2;
        e.currentTarget.classList.toggle("drop-above", above);
        e.currentTarget.classList.toggle("drop-below", !above);
      }}
      onDragLeave={(e) => e.currentTarget.classList.remove("drop-above", "drop-below")}
      onDrop={(e) => {
        if (!e.dataTransfer.types.includes("text/module")) return;
        e.preventDefault();
        const rect = e.currentTarget.getBoundingClientRect();
        const above = e.clientY < rect.top + rect.height / 2;
        e.currentTarget.classList.remove("drop-above", "drop-below");
        const srcIdx = parseInt(e.dataTransfer.getData("text/module"));
        onMoveModule(srcIdx, above ? moduleIdx : moduleIdx + 1);
      }}
    >
      <div className="crc-module-head">
        <span className="crc-module-drag" title="Drag to reorder"><DragHandle /></span>
        <span className="crc-module-chevron" onClick={onToggleExpand}><Chevron /></span>
        <input
          className="crc-module-title"
          value={module.title}
          placeholder="Module title…"
          onChange={(e) => onUpdate({ title: e.target.value })}
        />
        <span className="crc-module-meta">
          {module.lessons.length} {module.lessons.length === 1 ? "lesson" : "lessons"}
          {totalDuration > 0 && ` · ~${totalDuration} min`}
        </span>
        <div className="crc-lesson-menu-wrap">
          <button
            type="button"
            className={"crc-lesson-menu-btn" + (menuOpen ? " open" : "")}
            onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
            aria-label="Module menu"
            style={{ opacity: 1 }}
          >
            <DotsIcon />
          </button>
          {menuOpen && (
            <div className="crc-menu" onClick={(e) => e.stopPropagation()}>
              <button className="crc-menu-item" onClick={() => { onDuplicate(); setMenuOpen(false); }}>
                <span className="crc-menu-item-icon" style={{ color: "var(--sand-500)" }}><DuplicateIcon /></span>
                Duplicate module
              </button>
              <button className="crc-menu-item danger" onClick={() => { onRemove(); setMenuOpen(false); }}>
                <span className="crc-menu-item-icon" style={{ color: "var(--error)" }}><TrashIcon /></span>
                Delete module
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="crc-lessons">
        {module.lessons.map((l, li) => (
          <div
            key={l.id}
            onDragStart={(e) => onLessonDragStart(e, li)}
            onDragEnd={onLessonDragEnd}
            onDragOver={(e) => onLessonDragOver(e, li)}
            onDragLeave={onLessonDragLeave}
            onDrop={(e) => onLessonDrop(e, li)}
          >
            <LessonRow
              lesson={l}
              onUpdate={(patch) => onUpdateLesson(li, patch)}
              onRemove={() => onRemoveLesson(li)}
              onDuplicate={() => onDuplicateLesson(li)}
              onChangeType={(t) => onChangeLessonType(li, t)}
              onOpen={() => onOpenLesson(li)}
            />
          </div>
        ))}
        {picking ? (
          <LessonTypePicker
            onPick={(t) => { setPicking(false); onAddLesson(t); }}
            onCancel={() => setPicking(false)}
          />
        ) : (
          <button type="button" className="crc-add-lesson" onClick={() => setPicking(true)}>
            <Icons.plus size={12} stroke={1.8} />
            add a lesson
          </button>
        )}
      </div>
    </div>
  );
};

let lessonIdCounter = 100;
let moduleIdCounter = 100;
const nextLessonId = () => `l${++lessonIdCounter}`;
const nextModuleId = () => `m${++moduleIdCounter}`;

// ══ LESSON STUDIO — drill-in editor for a single lesson ══

const PlayIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M7 5v14l12-7z" fill="currentColor" /></svg>
);
const UploadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
  </svg>
);

const Chapters = ({ lesson, onUpdate, cuePoints }) => {
  const chapters = lesson.chapters || [];
  const updateCh = (i, field, value) => {
    const next = [...chapters];
    next[i] = { ...next[i], [field]: value };
    onUpdate({ chapters: next });
  };
  const add = () => onUpdate({ chapters: [...chapters, { time: "0:00", title: "" }] });
  const remove = (i) => onUpdate({ chapters: chapters.filter((_, idx) => idx !== i) });
  return (
    <>
      <div className="ls-chapters">
        {chapters.map((c, i) => (
          <div className="ls-chapter" key={i}>
            <input className="ls-chapter-time"  value={c.time}  placeholder="0:00"
              onChange={(e) => updateCh(i, "time", e.target.value)} />
            <input className="ls-chapter-title" value={c.title}
              placeholder={cuePoints ? "what happens here…" : "chapter title…"}
              onChange={(e) => updateCh(i, "title", e.target.value)} />
            <button className="ls-chapter-remove" type="button" onClick={() => remove(i)} aria-label="Remove">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6l-12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>
      <button className="ls-add-chapter" type="button" onClick={add}>
        <Icons.plus size={12} stroke={1.8} />
        add {cuePoints ? "cue point" : "chapter"}
      </button>
    </>
  );
};

const Waveform = () => {
  const bars = Array.from({ length: 88 }, (_, i) => {
    const h = 6 + Math.abs(Math.sin(i * 0.42) * 28) + Math.abs(Math.cos(i * 0.17) * 16);
    return Math.min(58, h);
  });
  return (
    <div className="ls-wave">
      {bars.map((h, i) => <div key={i} className="ls-wave-bar" style={{ height: h + "px" }} />)}
    </div>
  );
};

const VideoEditor = ({ lesson, onUpdate }) => {
  if (!lesson.uploaded) {
    return (
      <div className="ls-upload" onClick={() => onUpdate({ uploaded: true, duration: lesson.duration || "18 min" })}>
        <div className="ls-upload-icon"><UploadIcon /></div>
        <div className="ls-upload-title"><em>Drop a video</em>, or click to choose</div>
        <div className="ls-upload-desc">A guided practice, a teaching, a quiet talk. We'll handle quality, thumbnail, and transcoding.</div>
        <div className="ls-upload-formats">MP4 · MOV · WEBM · up to 1 GB</div>
      </div>
    );
  }
  return (
    <>
      <div className="ls-player">
        <div className="ls-player-quality">HD</div>
        <div className="ls-player-play"><PlayIcon /></div>
        <div className="ls-player-meta">{lesson.duration}</div>
      </div>
      <div className="ls-section">
        <div className="ls-section-head">description</div>
        <textarea className="cr-textarea cr-textarea-short"
          placeholder="A line or two about what this lesson holds…"
          value={lesson.description || ""}
          onChange={(e) => onUpdate({ description: e.target.value })} />
      </div>
      <div className="ls-section">
        <div className="ls-section-head">chapters</div>
        <Chapters lesson={lesson} onUpdate={onUpdate} />
        <div className="ls-section-hint">Timestamps that let students jump to the moments that matter.</div>
      </div>
    </>
  );
};

const AudioEditor = ({ lesson, onUpdate }) => {
  if (!lesson.uploaded) {
    return (
      <div className="ls-upload" onClick={() => onUpdate({ uploaded: true, duration: lesson.duration || "12 min" })}>
        <div className="ls-upload-icon"><UploadIcon /></div>
        <div className="ls-upload-title"><em>Drop an audio</em> file</div>
        <div className="ls-upload-desc">A meditation, a soundscape, a guided breath practice. Waveform renders automatically.</div>
        <div className="ls-upload-formats">MP3 · WAV · M4A · OGG · up to 500 MB</div>
      </div>
    );
  }
  return (
    <>
      <div className="ls-waveform">
        <div className="ls-wave-play"><PlayIcon /></div>
        <Waveform />
        <div className="ls-wave-meta">0:00 / {lesson.duration}</div>
      </div>
      <div className="ls-section">
        <div className="ls-section-head">description</div>
        <textarea className="cr-textarea cr-textarea-short"
          placeholder="Set the tone — what arrives when they press play."
          value={lesson.description || ""}
          onChange={(e) => onUpdate({ description: e.target.value })} />
      </div>
      <div className="ls-section">
        <div className="ls-section-head">cue points</div>
        <Chapters lesson={lesson} onUpdate={onUpdate} cuePoints />
        <div className="ls-section-hint">Moments worth returning to — section breaks, key prompts, the close.</div>
      </div>
    </>
  );
};

const TextEditor = ({ lesson, onUpdate }) => (
  <div className="ls-section">
    <div className="ls-section-head">the body</div>
    <textarea className="cr-textarea"
      style={{ minHeight: 280, fontSize: 15, lineHeight: 1.7 }}
      placeholder="Write the lesson — plain prose for now."
      value={lesson.body || ""}
      onChange={(e) => onUpdate({ body: e.target.value })} />
    <div className="ls-section-hint">A rich editor (bold, italic, lists, embedded media) lands in a later round. This view is the structural placeholder.</div>
  </div>
);

const LiveEditor = ({ lesson, onUpdate }) => (
  <>
    <div style={{
      background: "var(--sand-50)", border: "1px solid var(--sand-200)", borderRadius: 14,
      padding: 18, marginBottom: 4, display: "flex", gap: 14, alignItems: "center",
    }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--green-50)", color: "var(--royale-green)",
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="6" width="14" height="12" rx="2" />
          <path d="m22 8-6 4 6 4V8z" />
        </svg>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 14, color: "var(--ink-900)" }}>The Heelar room is ready</div>
        <div style={{ fontFamily: "var(--font-body)", fontStyle: "italic", fontSize: 12.5, color: "var(--sand-500)", marginTop: 2 }}>A fresh link is created and sent in the morning-of email.</div>
      </div>
    </div>
    <div className="ls-section">
      <div className="ls-section-head">when</div>
      <div className="ls-live">
        <div className="ls-live-field">
          <label>date</label>
          <input type="date" value={lesson.scheduledDate || ""}
            onChange={(e) => onUpdate({ scheduledDate: e.target.value })} />
        </div>
        <div className="ls-live-field">
          <label>time</label>
          <input type="time" value={lesson.scheduledTime || ""}
            onChange={(e) => onUpdate({ scheduledTime: e.target.value })} />
        </div>
      </div>
    </div>
    <div className="ls-section">
      <div className="ls-section-head">prep notes for clients</div>
      <textarea className="cr-textarea cr-textarea-short"
        placeholder="What to bring, what to expect, what to have ready before the call begins…"
        value={lesson.prepNotes || ""}
        onChange={(e) => onUpdate({ prepNotes: e.target.value })} />
    </div>
  </>
);

const PRACTICE_RESPONSES = [
  { id: "text",  label: "Open writing" },
  { id: "scale", label: "1–10 scale" },
  { id: "yesno", label: "Yes / no" },
  { id: "none",  label: "No response" },
];
const PracticeEditor = ({ lesson, onUpdate }) => (
  <>
    <div className="ls-section">
      <div className="ls-section-head">the prompt</div>
      <textarea className="ls-practice-prompt"
        placeholder="Write the prompt as if speaking to one person. Notice what arises. What does the body remember?"
        value={lesson.prompt || ""}
        onChange={(e) => onUpdate({ prompt: e.target.value })} />
      <div className="ls-section-hint">Typeset in italic on the student's lesson page — a quiet question, not an assignment.</div>
    </div>
    <div className="ls-section">
      <div className="ls-section-head">how they respond</div>
      <div className="cr-duration">
        {PRACTICE_RESPONSES.map(r => (
          <button key={r.id} type="button"
            className={"cr-duration-chip" + ((lesson.responseType || "text") === r.id ? " active" : "")}
            onClick={() => onUpdate({ responseType: r.id })}>
            {r.label}
          </button>
        ))}
      </div>
      <div className="ls-section-hint">Responses save to the student's private journal — visible only to them unless they share.</div>
    </div>
  </>
);

const LessonStudio = ({ lesson, moduleTitle, onClose, onUpdate, onRemove, onDuplicate }) => (
  <>
    <div className="ls-back-row">
      <button className="ls-back" type="button" onClick={onClose}>
        <Icons.back size={13} />
        back to {moduleTitle || "the curriculum"}
      </button>
      <div className="cr-save saved">
        <span className="cr-save-dot" />
        <span className="cr-save-label">Saved</span>
        <span className="cr-save-when">a moment ago</span>
      </div>
    </div>
    <div className="ls-head">
      <div className={"ls-head-type " + lesson.type}>{LESSON_TYPE_ICONS[lesson.type]}</div>
      <div className="ls-head-body">
        <input className="ls-head-title" value={lesson.title} placeholder="Lesson title…"
          onChange={(e) => onUpdate({ title: e.target.value })} />
        <div className="ls-head-meta">
          {lesson.type} {lesson.duration && "· " + lesson.duration}{lesson.free && " · free preview"}
        </div>
      </div>
      <div className="ls-actions">
        <button className="ls-action-btn" type="button" title="Duplicate" onClick={onDuplicate}><DuplicateIcon /></button>
        <button className="ls-action-btn danger" type="button" title="Delete" onClick={onRemove}><TrashIcon /></button>
      </div>
    </div>
    {lesson.type === "video"    && <VideoEditor    lesson={lesson} onUpdate={onUpdate} />}
    {lesson.type === "audio"    && <AudioEditor    lesson={lesson} onUpdate={onUpdate} />}
    {lesson.type === "text"     && <TextEditor     lesson={lesson} onUpdate={onUpdate} />}
    {lesson.type === "live"     && <LiveEditor     lesson={lesson} onUpdate={onUpdate} />}
    {lesson.type === "practice" && <PracticeEditor lesson={lesson} onUpdate={onUpdate} />}
  </>
);

const Phase3Curriculum = {
  Component: ({ data, update }) => {
    const modules = data.modules || [];
    const [openLesson, setOpenLesson] = React.useState(null);
    const [confirm, setConfirm] = React.useState(null);

    const setModules = (next) => update("modules", next);

    const updateModule = (i, patch) => {
      const next = [...modules];
      next[i] = { ...next[i], ...patch };
      setModules(next);
    };
    const updateLesson = (mi, li, patch) => {
      const next = [...modules];
      const lessons = [...next[mi].lessons];
      lessons[li] = { ...lessons[li], ...patch };
      next[mi] = { ...next[mi], lessons };
      setModules(next);
    };
    const addModule = () => setModules([
      ...modules,
      { id: nextModuleId(), title: "", expanded: true, lessons: [] },
    ]);
    const addLesson = (mi, type = "video") => {
      const next = [...modules];
      next[mi] = {
        ...next[mi],
        expanded: true,
        lessons: [...next[mi].lessons, { id: nextLessonId(), title: "", type, duration: "", free: false, uploaded: false }],
      };
      setModules(next);
    };
    const removeModule = (i) => {
      const m = modules[i];
      if (m.lessons.length > 0 || m.title.trim()) {
        setConfirm({ kind: "module", count: m.lessons.length, fn: () => setModules(modules.filter((_, idx) => idx !== i)) });
      } else {
        setModules(modules.filter((_, idx) => idx !== i));
      }
    };
    const duplicateModule = (i) => {
      const m = modules[i];
      const copy = {
        ...m,
        id: nextModuleId(),
        title: m.title ? m.title + " (copy)" : "Untitled (copy)",
        expanded: true,
        lessons: m.lessons.map((l) => ({ ...l, id: nextLessonId() })),
      };
      const next = [...modules];
      next.splice(i + 1, 0, copy);
      setModules(next);
    };
    const removeLesson = (mi, li) => {
      const next = [...modules];
      next[mi] = { ...next[mi], lessons: next[mi].lessons.filter((_, idx) => idx !== li) };
      setModules(next);
    };
    const duplicateLesson = (mi, li) => {
      const next = [...modules];
      const orig = next[mi].lessons[li];
      const copy = { ...orig, id: nextLessonId(), title: orig.title ? orig.title + " (copy)" : "" };
      const lessons = [...next[mi].lessons];
      lessons.splice(li + 1, 0, copy);
      next[mi] = { ...next[mi], lessons };
      setModules(next);
    };
    const changeLessonType = (mi, li, type) => {
      // Type change clears type-specific fields so the new editor isn't confused
      const next = [...modules];
      const orig = next[mi].lessons[li];
      const reset = {
        id: orig.id, title: orig.title, free: orig.free, duration: orig.duration,
        type, uploaded: false,
      };
      const lessons = [...next[mi].lessons];
      lessons[li] = reset;
      next[mi] = { ...next[mi], lessons };
      setModules(next);
    };
    const toggleExpand = (i) => updateModule(i, { expanded: !modules[i].expanded });

    const moveModule = (srcIdx, destIdx) => {
      if (srcIdx === destIdx || srcIdx === destIdx - 1) return;
      const next = [...modules];
      const [moved] = next.splice(srcIdx, 1);
      const insertAt = destIdx > srcIdx ? destIdx - 1 : destIdx;
      next.splice(insertAt, 0, moved);
      setModules(next);
    };
    const moveLesson = (src, dest) => {
      const next = modules.map((m) => ({ ...m, lessons: [...m.lessons] }));
      const [moved] = next[src.moduleIdx].lessons.splice(src.lessonIdx, 1);
      let { moduleIdx: dMi, lessonIdx: dLi } = dest;
      if (src.moduleIdx === dMi && src.lessonIdx < dLi) dLi -= 1;
      next[dMi].lessons.splice(dLi, 0, moved);
      setModules(next);
    };

    // ── LESSON STUDIO DRILL-IN ──
    if (openLesson) {
      const mod    = modules[openLesson.moduleIdx];
      const lesson = mod && mod.lessons[openLesson.lessonIdx];
      if (!lesson) { setOpenLesson(null); return null; }
      return (
        <LessonStudio
          lesson={lesson}
          moduleTitle={mod.title || "this module"}
          onClose={() => setOpenLesson(null)}
          onUpdate={(patch) => updateLesson(openLesson.moduleIdx, openLesson.lessonIdx, patch)}
          onDuplicate={() => {
            duplicateLesson(openLesson.moduleIdx, openLesson.lessonIdx);
            setOpenLesson({ moduleIdx: openLesson.moduleIdx, lessonIdx: openLesson.lessonIdx + 1 });
          }}
          onRemove={() => {
            setConfirm({
              kind: "lesson",
              count: 0,
              fn: () => {
                removeLesson(openLesson.moduleIdx, openLesson.lessonIdx);
                setOpenLesson(null);
              },
            });
          }}
        />
      );
    }

    const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
    const totalDuration = modules.reduce(
      (sum, m) => sum + m.lessons.reduce((s, l) => s + (parseInt(l.duration) || 0), 0),
      0,
    );
    const freePreviewCount = modules.reduce(
      (sum, m) => sum + m.lessons.filter((l) => l.free).length,
      0,
    );

    return (
      <>
        <PhaseIntro
          num="03" total={8} name="curriculum"
          question="What's <em>the arc</em> of the work?"
          lede="The modules and lessons — how the practice unfolds. Self-paced; clients move at their own rhythm. Drag rows to reorder, click a lesson icon to open its editor, use the menu (…) to duplicate or change type."
        />

        {modules.length === 0 ? (
          <div className="crc-empty">
            <div className="crc-empty-title">A <em>blank arc</em>, waiting to be drawn.</div>
            <div className="crc-empty-desc">
              Begin with one module. Add lessons as you go — video, audio, written practice, a live moment.
            </div>
            <button className="crc-empty-btn" onClick={addModule}>
              <Icons.plus size={13} stroke={1.8} />
              begin with one module
            </button>
          </div>
        ) : (
          <>
            <div className="crc-summary">
              <span><strong>{modules.length}</strong> {modules.length === 1 ? "module" : "modules"}</span>
              <span><strong>{totalLessons}</strong> {totalLessons === 1 ? "lesson" : "lessons"}</span>
              {totalDuration > 0 && <span>~<strong>{totalDuration}</strong> min total</span>}
              {freePreviewCount > 0 && <span><strong>{freePreviewCount}</strong> free preview</span>}
              <em>self-paced · no cohort dates</em>
            </div>
            <div className="crc-tree">
              {modules.map((m, mi) => (
                <ModuleCard
                  key={m.id}
                  moduleIdx={mi}
                  module={m}
                  onUpdate={(patch) => updateModule(mi, patch)}
                  onAddLesson={(type) => addLesson(mi, type)}
                  onUpdateLesson={(li, patch) => updateLesson(mi, li, patch)}
                  onRemoveLesson={(li) => removeLesson(mi, li)}
                  onDuplicateLesson={(li) => duplicateLesson(mi, li)}
                  onChangeLessonType={(li, t) => changeLessonType(mi, li, t)}
                  onOpenLesson={(li) => setOpenLesson({ moduleIdx: mi, lessonIdx: li })}
                  onMoveLesson={moveLesson}
                  onMoveModule={moveModule}
                  onToggleExpand={() => toggleExpand(mi)}
                  onRemove={() => removeModule(mi)}
                  onDuplicate={() => duplicateModule(mi)}
                />
              ))}
              <button className="crc-add-module" type="button" onClick={addModule}>
                <Icons.plus size={14} stroke={1.8} />
                add another module
              </button>
            </div>
          </>
        )}

        {confirm && (
          <ConfirmDelete
            kind={confirm.kind}
            count={confirm.count}
            onCancel={() => setConfirm(null)}
            onConfirm={() => { confirm.fn(); setConfirm(null); }}
          />
        )}
      </>
    );
  },
  checklist: (d) => {
    const modules = d.modules || [];
    const allHaveLessons = modules.length > 0 && modules.every((m) => m.lessons.length >= 1);
    const allNamed = modules.every((m) => m.title.trim());
    const hasFree = modules.some((m) => m.lessons.some((l) => l.free));
    return [
      { done: modules.length >= 1,  required: true,  label: "At least one module" },
      { done: allNamed,             required: true,  label: "Each module has a name" },
      { done: allHaveLessons,       required: true,  label: "Each module has lessons" },
      { done: hasFree,              required: false, label: "At least one free preview" },
    ];
  },
};

// Stub helper for unbuilt phases (no longer used — kept for reference)
const courseStub = (num, name, question, lede) => ({
  Component: () => (
    <>
      <PhaseIntro num={num} total={8} name={name} question={question} lede={lede} />
      <div style={{
        background: 'var(--sand-50)',
        border: '1px dashed var(--sand-300)',
        borderRadius: 14,
        padding: '40px 32px',
        textAlign: 'center',
        marginTop: 24,
      }}>
        <div style={{
          fontFamily: 'var(--font-system)',
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: '0.12em',
          textTransform: 'lowercase',
          color: 'var(--royale-green)',
          marginBottom: 10,
        }}>
          next round
        </div>
        <div style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
          fontSize: 22,
          color: 'var(--ink-900)',
          letterSpacing: '-0.012em',
          marginBottom: 8,
        }}>
          Phase <em style={{ fontStyle: 'italic', color: 'var(--royale-green)' }}>{num}</em> gets its own design pass.
        </div>
        <div style={{
          fontFamily: 'var(--font-body)',
          fontStyle: 'italic',
          fontSize: 13.5,
          color: 'var(--sand-500)',
          maxWidth: 480,
          margin: '0 auto',
          lineHeight: 1.55,
        }}>
          {name === "curriculum" && "The marquee Course surface — module / lesson tree, drag-reorder, inline editing. The biggest Course-specific design moment."}
          {name === "drip schedule" && "How content unlocks over weeks — cohort-based or self-paced, with custom release timing per lesson."}
          {name === "community" && "The space between lessons — discussion threads, cohort introductions, async support."}
          {name === "pricing" && "Same shape as Session's Exchange — price + packages + cancellation. Reuses that pattern with course-specific touches."}
          {name === "welcome cadence" && "The multi-email onboarding for new students — what arrives at day 0, day 3, day 7, halfway, completion."}
          {name === "review" && "A last look at the whole course before publishing."}
        </div>
      </div>
    </>
  ),
  checklist: () => [
    { done: false, required: false, label: "designed in a later round" },
  ],
});

// Stubs for phases 4–7 are replaced by course-phases-rest.jsx after this file loads.
window.CoursePhases = [
  Phase1IntentCourse,
  Phase2DescriptionCourse,
  Phase3Curriculum,
  courseStub("04", "drip schedule",   "When does <em>each piece</em> open?",   "Self-paced or by prerequisite."),
  courseStub("05", "pricing",         "What's the <em>exchange</em>?",         "Price, payment plans, refund window."),
  courseStub("06", "welcome cadence", "What <em>arrives</em>, and when?",      "Multi-email onboarding."),
  courseStub("07", "review",          "Read it once <em>more</em>.",           "A last look before publishing."),
];
