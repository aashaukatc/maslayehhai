// Hero.jsx — bilingual hook + dual CTA
function Hero({ onNavigate }) {
  return (
    <section style={heroStyle.outer}>
      <div style={heroStyle.inner}>
        <div style={heroStyle.tagPill}>Sach · Soch · Samjh</div>
        <h1 style={heroStyle.urdu}>
          Masla Yeh Hai: <span style={{ color: 'var(--truth-orange)' }}>Degree Hai,<br/>Direction Nahi.</span>
        </h1>
        <p style={heroStyle.english}>
          We have degrees. We don't have direction.<br/>
          A Pakistan-first movement to fix that — through media, research and practical learning.
        </p>
        <div style={heroStyle.ctas}>
          <button className="my-btn my-btn--primary" onClick={() => onNavigate('blog')}>Read the Reality →</button>
          <button className="my-btn my-btn--ghost" onClick={() => onNavigate('research')}>Take the Survey</button>
        </div>
        <div style={heroStyle.trust}>
          <Trust label="11k readers" />
          <Trust label="412 surveyed" />
          <Trust label="3 cohorts shipped" />
        </div>
      </div>
    </section>
  );
}

function Trust({ label }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-tertiary)',
      letterSpacing: '0.04em', textTransform: 'uppercase',
    }}>· {label}</span>
  );
}

const heroStyle = {
  outer: { background: 'var(--steam-cream)', padding: '64px 24px 56px' },
  inner: { maxWidth: 900, margin: '0 auto' },
  tagPill: {
    display: 'inline-flex', padding: '6px 14px',
    background: 'var(--orange-soft)', color: 'var(--orange-deep)',
    borderRadius: 999, fontFamily: 'var(--font-body)', fontWeight: 700,
    fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase',
    marginBottom: 22,
  },
  urdu: {
    fontFamily: 'var(--font-headline)', fontWeight: 800,
    fontSize: 72, lineHeight: 1.05, letterSpacing: '-0.02em',
    color: 'var(--masla-black)', margin: 0,
  },
  english: {
    fontFamily: 'var(--font-body)', fontSize: 19, lineHeight: 1.5,
    color: 'var(--slate-gray)', margin: '20px 0 28px', maxWidth: 620,
  },
  ctas: { display: 'flex', gap: 10, flexWrap: 'wrap' },
  trust: { display: 'flex', gap: 14, marginTop: 30 },
};

window.Hero = Hero;
