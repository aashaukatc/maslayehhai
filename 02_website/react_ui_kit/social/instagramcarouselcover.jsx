// InstagramCarouselCover.jsx — slide 1 of a carousel (dark-authority variant)
function InstagramCarouselCover() {
  return (
    <div style={cvStyle.outer}>
      <div style={cvStyle.eyebrow}>Issue #12 · Education</div>
      <div style={cvStyle.h}>
        Pakistan ke <span style={{ color: 'var(--truth-orange)' }}>500,000</span><br/>
        graduates ka<br/>asli masla.
      </div>
      <div style={cvStyle.sub}>What 412 of them told us about why direction is missing — and what to do.</div>
      <div style={cvStyle.brandRow}>
        <img src="../../assets/site-icon.png" style={{ width: 32, height: 32, borderRadius: 7 }} />
        <span style={cvStyle.handle}>@maslayehhai</span>
        <span style={cvStyle.dot}>·</span>
        <span style={cvStyle.swipe}>Swipe to read →</span>
      </div>
      <div style={cvStyle.bgGlyph}>?</div>
    </div>
  );
}
const cvStyle = {
  outer: { width: 460, height: 460, background: 'var(--masla-black)', color: 'var(--steam-cream)', borderRadius: 24, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden', boxShadow: 'var(--shadow-md)' },
  eyebrow: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--truth-orange)', letterSpacing: '0.1em', textTransform: 'uppercase' },
  h: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 50, lineHeight: 1.02, letterSpacing: '-0.02em', color: 'var(--steam-cream)' },
  sub: { fontFamily: 'var(--font-body)', fontStyle: 'italic', fontSize: 14, color: 'var(--fg-on-dark-muted)', maxWidth: 320, lineHeight: 1.45 },
  brandRow: { display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-body)', fontSize: 12 },
  handle: { fontWeight: 700 },
  dot: { color: '#666' },
  swipe: { color: 'var(--truth-orange)', fontWeight: 700 },
  bgGlyph: { position: 'absolute', right: -40, bottom: -120, fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 420, color: 'rgba(201,106,26,0.12)', lineHeight: 1, pointerEvents: 'none' },
};
window.InstagramCarouselCover = InstagramCarouselCover;
