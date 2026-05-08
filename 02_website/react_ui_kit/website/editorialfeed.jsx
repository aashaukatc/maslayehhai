// EditorialFeed.jsx — mixed blog/poll/quote feed
function EditorialFeed({ onNavigate }) {
  return (
    <section style={efStyle.outer}>
      <div style={efStyle.inner}>
        <div style={efStyle.head}>
          <div>
            <span style={efStyle.eyebrow}>Editorial · Issue #12</span>
            <h2 style={efStyle.title}>This week's reality.</h2>
          </div>
          <a style={efStyle.all} onClick={() => onNavigate('blog')}>All editorials →</a>
        </div>
        <div style={efStyle.grid}>
          <article style={{ ...efStyle.card, gridRow: 'span 2', gridColumn: 'span 2' }} onClick={() => onNavigate('post')}>
            <span style={efStyle.cat}>Education · Reform</span>
            <h3 style={efStyle.headline}>
              <span style={{ color: 'var(--truth-orange)' }}>Degree Hai, Direction Nahi.</span><br/>
              We have degrees, but no direction.
            </h3>
            <p style={efStyle.dek}>Pakistan produces 500,000+ graduates each year. The system asks for credentials. It doesn't ask what you can do.</p>
            <div style={efStyle.meta}><span>8 min read</span><span>·</span><span>By the editorial team</span></div>
          </article>

          <article style={efStyle.card}>
            <span style={{ ...efStyle.cat, color: 'var(--reform-green)' }}>Live Poll · 1,284 votes</span>
            <h4 style={efStyle.smallH}>Why do most graduates feel directionless?</h4>
            <PollMini />
          </article>

          <article style={{ ...efStyle.card, background: 'var(--masla-black)', color: 'var(--steam-cream)' }}>
            <span style={{ ...efStyle.cat, color: 'var(--truth-orange)' }}>Founder note</span>
            <h4 style={{ ...efStyle.smallH, color: 'var(--steam-cream)', fontFamily: 'Poppins,var(--font-headline)', fontWeight: 600, fontSize: 19, lineHeight: 1.32 }}>
              "Degrees ke peeche bhaagne se pehle, ek baar yeh poochho — kis cheez ke peeche?"
            </h4>
            <div style={{ ...efStyle.meta, color: '#888' }}><span>Issue #12</span><span>·</span><span>2 min</span></div>
          </article>
        </div>
      </div>
    </section>
  );
}

function PollMini() {
  return (
    <div style={{ marginTop: 10 }}>
      {[
        { l: 'Wrong reason for degree', p: 62, c: 'var(--truth-orange)' },
        { l: 'No real practice',         p: 23, c: 'var(--reform-green)' },
        { l: 'Family pressure',          p: 15, c: 'var(--chai-brown)' },
      ].map((o, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
          <div style={{ flex: 1, height: 22, background: 'var(--cream-divider)', borderRadius: 6, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, width: `${o.p}%`, background: o.c }} />
            <span style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', fontSize: 11, fontWeight: 700, color: 'var(--masla-black)' }}>{o.l}</span>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--slate-gray)', width: 32 }}>{o.p}%</span>
        </div>
      ))}
    </div>
  );
}

const efStyle = {
  outer: { background: 'var(--steam-cream)', padding: '72px 24px' },
  inner: { maxWidth: 1100, margin: '0 auto' },
  head: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 26 },
  eyebrow: { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--truth-orange)', letterSpacing: '0.1em', textTransform: 'uppercase' },
  title: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 42, color: 'var(--masla-black)', margin: '8px 0 0', letterSpacing: '-0.01em' },
  all: { fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, color: 'var(--masla-black)', cursor: 'pointer', textDecoration: 'underline', textDecorationThickness: 2, textUnderlineOffset: 4 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: 'minmax(200px, auto)', gap: 14 },
  card: { background: '#fff', border: '1px solid var(--cream-border)', borderRadius: 22, padding: 22, cursor: 'pointer', boxShadow: 'var(--shadow-sm)', transition: 'transform 200ms, box-shadow 200ms' },
  cat: { fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--truth-orange)' },
  headline: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 36, lineHeight: 1.15, letterSpacing: '-0.01em', margin: '10px 0 12px', color: 'var(--masla-black)' },
  smallH: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, lineHeight: 1.25, margin: '8px 0', color: 'var(--masla-black)' },
  dek: { fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.55, color: 'var(--slate-gray)', margin: 0 },
  meta: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-tertiary)', marginTop: 14, display: 'flex', gap: 8 },
};

window.EditorialFeed = EditorialFeed;
