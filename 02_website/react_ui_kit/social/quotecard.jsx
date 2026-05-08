// QuoteCard.jsx — founder quote on dark
function QuoteCard() {
  return (
    <div style={qcStyle.outer}>
      <div style={qcStyle.mark}>"</div>
      <div style={qcStyle.quote}>
        Degrees ke peeche bhaagne se pehle, ek baar yeh poochho — <span style={{ color: 'var(--truth-orange)' }}>kis cheez ke peeche?</span>
      </div>
      <div style={qcStyle.foot}>
        <div style={qcStyle.avatar}>M</div>
        <div>
          <div style={qcStyle.who}>Founder note</div>
          <div style={qcStyle.where}>Issue #12 · Direction</div>
        </div>
        <img src="../../assets/site-icon.png" style={{ width: 28, height: 28, borderRadius: 6, marginLeft: 'auto' }} />
      </div>
    </div>
  );
}
const qcStyle = {
  outer: { width: 460, background: 'var(--masla-black)', color: 'var(--steam-cream)', borderRadius: 22, padding: 32, position: 'relative', overflow: 'hidden', boxShadow: 'var(--shadow-md)' },
  mark: { position: 'absolute', top: -40, right: 16, fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 220, color: 'rgba(201,106,26,0.18)', lineHeight: 1 },
  quote: { fontFamily: 'Poppins, var(--font-headline)', fontWeight: 600, fontSize: 28, lineHeight: 1.32, color: 'var(--steam-cream)', position: 'relative', letterSpacing: '-0.005em' },
  foot: { display: 'flex', alignItems: 'center', gap: 10, marginTop: 26, paddingTop: 18, borderTop: '1px solid #2a2a2a' },
  avatar: { width: 36, height: 36, borderRadius: 99, background: 'var(--truth-orange)', color: 'var(--masla-black)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-headline)', fontWeight: 800 },
  who: { fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 13, color: 'var(--steam-cream)' },
  where: { fontFamily: 'var(--font-mono)', fontSize: 11, color: '#888', marginTop: 2 },
};
window.QuoteCard = QuoteCard;
