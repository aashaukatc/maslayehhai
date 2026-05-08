// InstagramCarouselSlide.jsx — interior carousel slide (data + insight)
function InstagramCarouselSlide() {
  return (
    <div style={icStyle.outer}>
      <div style={icStyle.head}>
        <span style={icStyle.no}>02 / 07</span>
        <span style={icStyle.cat}>Reality</span>
      </div>
      <div style={icStyle.body}>
        <div style={icStyle.bigStat}>62<span style={icStyle.unit}>%</span></div>
        <div style={icStyle.statLine}>graduates feel directionless within<br/>12 months of getting their degree.</div>
        <div style={icStyle.src}>Internal poll · n=412 · Sep 2025</div>
      </div>
      <div style={icStyle.foot}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <img src="../../assets/site-icon.png" style={{ width: 24, height: 24, borderRadius: 5 }} />
          <span style={icStyle.handle}>@maslayehhai</span>
        </div>
        <span style={icStyle.swipe}>Next →</span>
      </div>
    </div>
  );
}
const icStyle = {
  outer: { width: 460, height: 460, background: 'var(--steam-cream)', borderRadius: 24, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'var(--shadow-md)', border: '1px solid var(--cream-border)' },
  head: { display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase' },
  no: { color: 'var(--fg-tertiary)' },
  cat: { color: 'var(--truth-orange)', fontWeight: 700 },
  body: { },
  bigStat: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 160, lineHeight: 0.85, letterSpacing: '-0.04em', color: 'var(--truth-orange)' },
  unit: { fontSize: 80 },
  statLine: { fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 22, lineHeight: 1.25, color: 'var(--masla-black)', marginTop: 18 },
  src: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--reform-green)', marginTop: 14, letterSpacing: '0.04em' },
  foot: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--cream-divider)', paddingTop: 12, fontFamily: 'var(--font-body)', fontSize: 12 },
  handle: { fontWeight: 700, color: 'var(--masla-black)' },
  swipe: { color: 'var(--truth-orange)', fontWeight: 700 },
};
window.InstagramCarouselSlide = InstagramCarouselSlide;
