// InstagramHook.jsx — 1080x1080-style hook card
function InstagramHook() {
  return (
    <div style={ihStyle.outer}>
      <div style={ihStyle.brandRow}>
        <img src="../../assets/site-icon.png" style={{ width: 36, height: 36, borderRadius: 8 }} />
        <div>
          <div style={ihStyle.handle}>@maslayehhai</div>
          <div style={ihStyle.tag}>Sach · Soch · Samjh</div>
        </div>
      </div>
      <div style={ihStyle.body}>
        <div style={ihStyle.eyebrow}>Masla yeh hai —</div>
        <div style={ihStyle.urdu}>Degree hai,<br/><span style={{ color: 'var(--truth-orange)' }}>direction nahi.</span></div>
        <div style={ihStyle.english}>We have degrees. We don't have direction.</div>
      </div>
      <div style={ihStyle.foot}>
        <span style={ihStyle.cta}>Save · Share · Discuss</span>
        <span style={ihStyle.swipe}>Swipe →</span>
      </div>
    </div>
  );
}
const ihStyle = {
  outer: { width: 460, height: 460, background: 'var(--steam-cream)', borderRadius: 24, padding: 36, position: 'relative', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-md)', border: '1px solid var(--cream-border)' },
  brandRow: { display: 'flex', alignItems: 'center', gap: 10 },
  handle: { fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 13, color: 'var(--masla-black)' },
  tag: { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--truth-orange)', letterSpacing: '0.08em', textTransform: 'uppercase' },
  body: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  eyebrow: { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--truth-orange)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 },
  urdu: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 56, lineHeight: 0.98, color: 'var(--masla-black)', letterSpacing: '-0.025em' },
  english: { fontFamily: 'var(--font-body)', fontStyle: 'italic', fontSize: 16, color: 'var(--slate-gray)', marginTop: 14 },
  foot: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--cream-divider)', paddingTop: 14 },
  cta: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-tertiary)', letterSpacing: '0.06em', textTransform: 'uppercase' },
  swipe: { fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 14, color: 'var(--truth-orange)' },
};
window.InstagramHook = InstagramHook;
