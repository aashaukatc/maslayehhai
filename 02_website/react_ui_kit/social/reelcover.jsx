// ReelCover.jsx — 9:16 reel cover (dark)
function ReelCover() {
  return (
    <div style={rcStyle.outer}>
      <div style={rcStyle.tag}>REEL · 47s</div>
      <div style={rcStyle.titleWrap}>
        <div style={rcStyle.urdu}>Sirf<br/><span style={{ color: 'var(--truth-orange)' }}>degree</span><br/>kaafi nahi.</div>
        <div style={rcStyle.eng}>Why a degree alone won't get you anywhere — and what to add to it this month.</div>
      </div>
      <div style={rcStyle.foot}>
        <img src="../../assets/site-icon.png" style={{ width: 26, height: 26, borderRadius: 6 }} />
        <span style={rcStyle.handle}>@maslayehhai</span>
        <span style={rcStyle.cta}>Watch ▸</span>
      </div>
      <div style={rcStyle.glow} />
    </div>
  );
}
const rcStyle = {
  outer: { width: 280, height: 498, background: 'var(--masla-black)', color: 'var(--steam-cream)', borderRadius: 18, padding: 22, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'var(--shadow-md)' },
  tag: { fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.12em', color: 'var(--truth-orange)', fontWeight: 700, textTransform: 'uppercase' },
  titleWrap: { },
  urdu: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 56, lineHeight: 0.95, letterSpacing: '-0.02em' },
  eng: { fontFamily: 'var(--font-body)', fontStyle: 'italic', fontSize: 13, color: 'var(--fg-on-dark-muted)', marginTop: 14, lineHeight: 1.45, maxWidth: 220 },
  foot: { display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700, position: 'relative', zIndex: 1 },
  handle: { },
  cta: { marginLeft: 'auto', color: 'var(--truth-orange)' },
  glow: { position: 'absolute', width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,106,26,0.22), transparent 70%)', bottom: -100, right: -100, pointerEvents: 'none' },
};
window.ReelCover = ReelCover;
