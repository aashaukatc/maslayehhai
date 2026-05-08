// YoutubeThumbnail.jsx — 16:9 with big bilingual hook
function YoutubeThumbnail() {
  return (
    <div style={ytStyle.outer}>
      <div style={ytStyle.left}>
        <span style={ytStyle.eyebrow}>EPISODE 03</span>
        <div style={ytStyle.h}>Degree<br/>Hai,<br/><span style={{ color: 'var(--truth-orange)' }}>Direction<br/>Nahi.</span></div>
      </div>
      <div style={ytStyle.right}>
        <div style={ytStyle.eng}>"We have degrees. We don't have direction."</div>
        <div style={ytStyle.host}>
          <div style={ytStyle.avatar}>M</div>
          <div>
            <div style={ytStyle.hostName}>Masla Yeh Hai</div>
            <div style={ytStyle.hostMeta}>23 min · with data</div>
          </div>
        </div>
        <div style={ytStyle.tags}>
          <span className="my-pill my-pill--orange">Education</span>
          <span className="my-pill my-pill--green">Evidence</span>
        </div>
      </div>
    </div>
  );
}
const ytStyle = {
  outer: { width: 560, height: 315, background: 'var(--steam-cream)', borderRadius: 16, padding: 28, display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 20, boxShadow: 'var(--shadow-md)', border: '1px solid var(--cream-border)', position: 'relative', overflow: 'hidden' },
  left: { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' },
  eyebrow: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--truth-orange)', letterSpacing: '0.12em', fontWeight: 700 },
  h: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 64, lineHeight: 0.92, letterSpacing: '-0.025em', color: 'var(--masla-black)' },
  right: { background: 'var(--masla-black)', color: 'var(--steam-cream)', borderRadius: 14, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 },
  eng: { fontFamily: 'Poppins, var(--font-headline)', fontWeight: 600, fontSize: 18, lineHeight: 1.3, color: 'var(--steam-cream)' },
  host: { display: 'flex', alignItems: 'center', gap: 10, marginTop: 'auto' },
  avatar: { width: 36, height: 36, borderRadius: 99, background: 'var(--truth-orange)', color: 'var(--masla-black)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-headline)', fontWeight: 800 },
  hostName: { fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 13 },
  hostMeta: { fontFamily: 'var(--font-mono)', fontSize: 10, color: '#888', marginTop: 2 },
  tags: { display: 'flex', gap: 6 },
};
window.YoutubeThumbnail = YoutubeThumbnail;
