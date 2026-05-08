// PollCard.jsx — standalone poll/survey card
function PollCard() {
  const [vote, setVote] = React.useState(null);
  const opts = [
    { id: 0, l: 'Wrong reason for degree', p: 62, c: 'var(--truth-orange)' },
    { id: 1, l: 'No real practice',         p: 23, c: 'var(--reform-green)' },
    { id: 2, l: 'Family pressure',          p: 15, c: 'var(--chai-brown)' },
  ];
  return (
    <div style={pcStyle.outer}>
      <div style={pcStyle.head}>
        <span className="my-pill my-pill--green">LIVE POLL</span>
        <span style={pcStyle.meta}>1,284 votes · open</span>
      </div>
      <h3 style={pcStyle.q}>Why do most graduates feel directionless?</h3>
      <div style={pcStyle.opts}>
        {opts.map(o => (
          <button key={o.id} onClick={() => setVote(o.id)} style={{ ...pcStyle.opt, borderColor: vote === o.id ? o.c : 'var(--cream-border)', cursor: 'pointer' }}>
            <div style={{ position: 'absolute', inset: 0, width: vote !== null ? `${o.p}%` : 0, background: o.c, opacity: 0.15, transition: 'width 400ms ease' }} />
            <span style={pcStyle.optL}>{o.l}</span>
            {vote !== null && <span style={pcStyle.optP}>{o.p}%</span>}
          </button>
        ))}
      </div>
      <div style={pcStyle.foot}>{vote !== null ? 'Aap ka vote dard ho gaya.' : 'Tap to vote'}</div>
    </div>
  );
}
const pcStyle = {
  outer: { width: 380, background: '#fff', border: '1px solid var(--cream-border)', borderRadius: 22, padding: 24, boxShadow: 'var(--shadow-sm)' },
  head: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  meta: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-tertiary)' },
  q: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 22, lineHeight: 1.25, color: 'var(--masla-black)', margin: '14px 0 16px', letterSpacing: '-0.005em' },
  opts: { display: 'flex', flexDirection: 'column', gap: 10 },
  opt: { position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', background: '#fff', border: '1.5px solid var(--cream-border)', borderRadius: 12, transition: 'border-color 200ms', textAlign: 'left' },
  optL: { fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, color: 'var(--masla-black)', position: 'relative' },
  optP: { fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--slate-gray)', position: 'relative' },
  foot: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--reform-green)', marginTop: 14, letterSpacing: '0.04em', textTransform: 'uppercase' },
};
window.PollCard = PollCard;
