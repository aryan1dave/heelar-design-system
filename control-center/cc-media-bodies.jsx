/* global React, Icon, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — C2b bodies · AUDIO / VIDEO / BLOG
// The woven items — the blast-radius map is the heart here.
// ════════════════════════════════════════════════════════════════
const { useState } = React;

// ─── woven-in map (shared) ───
function WovenMap({ woven, onNavigate, verb }) {
  return (
    <div className="cc-card" style={{ padding: 0 }}>
      <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="bolt" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Where this lives</span>{woven.length > 0 && <span className="cc-rsection-count">{woven.length}</span>}</div>
      {woven.length === 0 ? (
        <div className="cc-dt-empty" style={{ padding: 22 }}>Not woven into anything — standalone.</div>
      ) : (<>
        {woven.map((w) => (
          <button key={w.label} className="cc-listrow" style={{ width: "100%", border: "none", background: "none", padding: "11px 16px", cursor: "pointer", textAlign: "left" }} onClick={() => onNavigate(w.route)}>
            <span className="cc-cthumb" style={{ width: 34, height: 34, fontSize: 13, background: w.soft, color: w.tone }}>{w.label[1]}</span>
            <div className="cc-listrow-main"><span className="cc-listrow-t">{w.label}</span><span className="cc-listrow-s">{w.pos}</span></div>
            <span className="cc-sesschip" style={{ background: w.soft, color: w.tone }}>{w.type}</span>
            <Icon name="arrowRight" size={14} color="var(--cc-text-4)" />
          </button>
        ))}
        <p className="cc-privacy-note" style={{ padding: "10px 16px", margin: 0 }}>{verb} makes this unavailable in {woven.length} container{woven.length > 1 ? "s" : ""} — you'll see them again before confirming.</p>
      </>)}
    </div>
  );
}

const EngStrip = ({ items, caption }) => (
  <div className="cc-card" style={{ display: "flex", gap: 26, alignItems: "baseline", flexWrap: "wrap" }}>
    {items.map(([n, l, tip]) => <span key={l} title={tip || ""} style={{ fontSize: 12.5, color: "var(--cc-text-3)" }}><b style={{ color: "var(--cc-text)", fontSize: 16, fontWeight: 700, marginRight: 6, fontVariantNumeric: "tabular-nums" }}>{n}</b>{l}</span>)}
    {caption && <span className="cc-privacy-note" style={{ margin: 0, width: "100%" }}>{caption}</span>}
  </div>
);
const MKV = ({ k, v }) => <div className="cc-kv"><span className="cc-kv-k">{k}</span><span className="cc-kv-v" style={{ fontSize: 12.5, maxWidth: 260, textAlign: "right" }}>{v}</span></div>;

// ─── AUDIO ───
function AudioBody({ d, onNavigate }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="cc-card" style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
        <span className="cc-cthumb" style={{ width: 200, height: 200, borderRadius: 16, fontSize: 56, background: "var(--cc-circle-soft)", color: "var(--cc-circle)" }}>{d.name[0]}</span>
        <div style={{ flex: 1, minWidth: 240, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button className="cc-btn primary" style={{ width: 44, height: 44, borderRadius: "50%", padding: 0, justifyContent: "center" }} onClick={() => setPlaying((p) => !p)}>
              <Icon name={playing ? "close" : "arrowRight"} size={16} style={playing ? {} : { marginLeft: 2 }} />
            </button>
            <div style={{ flex: 1 }}>
              <div className="cc-segment-bar" style={{ marginBottom: 6, height: 7 }}><span style={{ width: playing ? "42%" : "28%", background: "var(--cc-circle)", transition: "width 1s linear" }} /></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--cc-text-4)", fontVariantNumeric: "tabular-nums" }}><span>{playing ? "5:02" : "3:24"} / {d.duration}</span><span>{playing ? "playing" : "paused"}</span></div>
            </div>
          </div>
          <div className="cc-card" style={{ background: "var(--cc-surface-2)", boxShadow: "none", padding: "10px 14px" }}>
            <MKV k="Background" v={d.background} /><MKV k="Closing bell" v={d.bell ? "On" : "Off"} /><MKV k="Guidance" v={d.guidance} /><MKV k="Access" v={d.access} />
          </div>
        </div>
      </div>
      <WovenMap woven={d.woven} onNavigate={onNavigate} verb="Unpublishing" />
      <EngStrip items={[["1.2k", "plays"], ["74%", "completion"], ["89", "reflections"], ["212", "saves"]]} caption="Reflections are private to each listener." />
    </div>
  );
}

// ─── VIDEO ───
function VideoBody({ d, onNavigate, failed, pushToast }) {
  const [enc, setEnc] = useState(failed ? "failed" : "ready"); // failed | retrying | progress | ready
  const retry = () => { setEnc("retrying"); setTimeout(() => { setEnc("progress"); pushToast("Re-encoding started — usually ~10 min"); }, 800); };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {enc === "ready" ? (
        <div className="cc-card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ aspectRatio: "16/9", background: "var(--cc-session-soft)", display: "grid", placeItems: "center", position: "relative" }}>
            <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 120, fontFamily: "'Poppins',sans-serif", fontWeight: 600, color: "var(--cc-session)", opacity: .25 }}>{d.name[0]}</span>
            <button className="cc-btn primary" style={{ width: 58, height: 58, borderRadius: "50%", padding: 0, justifyContent: "center", zIndex: 1 }} onClick={() => pushToast("Opens the live player")}><Icon name="arrowRight" size={20} style={{ marginLeft: 2 }} /></button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 16px" }}>
            <span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}>Encoded · ready</span>
            <span className="cc-listrow-s">{d.duration}</span>
          </div>
        </div>
      ) : (
        <div className="cc-card" style={enc === "progress" ? null : { borderColor: "var(--cc-amber-line)", background: "var(--cc-amber-soft)" }}>
          {enc === "progress" ? (<>
            <div className="cc-card-head" style={{ marginBottom: 6 }}><span className="cc-card-title">Encoding · in progress</span><span className="cc-listrow-s">started just now</span></div>
            <div className="cc-progress"><span style={{ animationDuration: "8s" }} /></div>
          </>) : (<>
            <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
              <Icon name="alert" size={18} color="var(--cc-amber)" />
              <div style={{ flex: 1 }}><div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--cc-amber)" }}>Encoding failed · 2h ago</div><div className="cc-listrow-s" style={{ marginTop: 2 }}>{d.prac} has been notified. Playback is unavailable until re-encoded.</div></div>
              <button className="cc-btn sm" disabled={enc === "retrying"} onClick={retry}>{enc === "retrying" ? "Retrying…" : "Retry encoding"}</button>
            </div>
          </>)}
        </div>
      )}
      <div className="cc-card">
        <div className="cc-card-head"><span className="cc-card-title">Accessibility</span>{d.warning && <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}>Carries a content note: {d.warning}</span>}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span className="cc-kv-k" style={{ fontSize: 12 }}>Captions: on —</span>
          {d.captions.map((c) => <span key={c} className="cc-togchip" style={{ cursor: "default" }}>{c}</span>)}
        </div>
      </div>
      <WovenMap woven={d.woven} onNavigate={onNavigate} verb="Unpublishing" />
      <EngStrip items={[["980", "plays"], ["68%", "completion"], ["141", "saves"]]} />
    </div>
  );
}

// ─── BLOG ───
function BlogBody({ d, onNavigate, pushToast, variant }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {variant === "private" && <div className="cc-care"><Icon name="lock" size={15} />Private — visible only via direct link.</div>}
      {variant === "scheduled" && <div className="cc-care" style={{ background: "var(--cc-accent-soft)", borderColor: "transparent", color: "var(--cc-accent)" }}><Icon name="clock" size={15} />Scheduled — goes live 18 Jun.</div>}
      <div className="cc-card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ height: 150, background: "var(--cc-journey-soft)", display: "grid", placeItems: "center", fontSize: 64, fontFamily: "'Lora',Georgia,serif", fontStyle: "italic", color: "var(--cc-journey)", opacity: .8 }}>{d.name.split(" ")[1]?.[0] || "B"}</div>
        <div style={{ padding: "20px 26px 22px", maxWidth: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <span className="cc-pill sm" style={variant === "public" ? { background: "var(--cc-accent-soft)", color: "var(--cc-ok)" } : { background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{variant === "public" ? "Public" : variant === "private" ? "Private" : "Scheduled · 18 Jun"}</span>
            {d.tags.map((t) => <span key={t} className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{t}</span>)}
          </div>
          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 22, fontWeight: 600, color: "var(--cc-text)", margin: "0 0 6px", lineHeight: 1.25 }}>{d.name}</h2>
          <div className="cc-listrow-s" style={{ marginBottom: 14 }}>{d.prac} · 4 Jun 2026</div>
          {d.paras.map((p, i) => <p key={i} style={{ fontSize: 13.5, lineHeight: 1.65, color: "var(--cc-text-2)", margin: "0 0 12px" }}>{p}</p>)}
          <div style={{ position: "relative", marginTop: -40, paddingTop: 48, background: "linear-gradient(transparent, var(--cc-surface) 70%)", textAlign: "center" }}>
            <span className="cc-listrow-s">Reading view — full post opens in the live page</span>
            <button className="cc-btn sm" style={{ marginLeft: 10 }} onClick={() => pushToast("Opens the live page")}>View <Icon name="arrowRight" size={13} style={{ transform: "rotate(-45deg)" }} /></button>
          </div>
        </div>
      </div>
      <WovenMap woven={d.woven} onNavigate={onNavigate} verb="Unpublishing" />
      <EngStrip items={[["1.4k", "reads"], ["96", "reactions"]]} />
    </div>
  );
}

window.CCMediaBodies = { AudioBody, VideoBody, BlogBody, WovenMap };
