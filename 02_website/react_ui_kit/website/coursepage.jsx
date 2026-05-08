// CoursePage.jsx — course landing
function CoursePage({ onNavigate }) {
  const [enrolled, setEnrolled] = React.useState(false);
  return (
    <div style={cpStyle.outer}>
      <header style={cpStyle.hero}>
        <a style={cpStyle.back} onClick={() => onNavigate('home')}>← Back to home</a>
        <span style={cpStyle.eyebrow}>Sprint · 7 days · Cohort 04 starts Nov 4</span>
        <h1 style={cpStyle.h1}>Direction Sprint</h1>
        <p style={cpStyle.dek}>Stop chasing degrees. Decide what you're actually building toward — in seven days.</p>
        <div style={cpStyle.heroRow}>
          {enrolled ? (
            <span style={{ ...cpStyle.enrolled }}>You're in. Day 1 lands tomorrow at 6 PM PKT.</span>
          ) : (
            <>
              <button className="my-btn my-btn--primary" onClick={() => setEnrolled(true)}>Enrol free → Cohort 04</button>
              <button className="my-btn my-btn--ghost" style={{ background: 'rgba(244,237,227,0.08)', color: 'var(--steam-cream)', boxShadow: 'inset 0 0 0 1.5px var(--steam-cream)' }}>Preview Day 1</button>
            </>
          )}
        </div>
      </header>

      <section style={cpStyle.section}>
        <div style={cpStyle.cols}>
          <div>
            <h2 style={cpStyle.h2}>What you'll actually do</h2>
            <ol style={cpStyle.ol}>
              {[
                ['Day 1', 'Audit the last five career decisions you made.'],
                ['Day 2', 'Map ten real-world problems you actually care about.'],
                ['Day 3', 'Cross-reference: which problems can your skills bend?'],
                ['Day 4', 'Talk to two people who already work near that problem.'],
                ['Day 5', 'Draft a 6-month plan, not a 5-year vision.'],
                ['Day 6', 'Run it past the cohort. Get challenged.'],
                ['Day 7', 'Commit. Publicly. With a date attached.'],
              ].map(([d, t]) => (
                <li key={d} style={cpStyle.li}>
                  <span style={cpStyle.day}>{d}</span>
                  <span style={cpStyle.task}>{t}</span>
                </li>
              ))}
            </ol>
          </div>
          <aside style={cpStyle.aside}>
            <h3 style={cpStyle.asideH}>What's included</h3>
            <ul style={cpStyle.includeList}>
              <li>· 7 daily lessons (10 min each)</li>
              <li>· 3 timed quizzes</li>
              <li>· Cohort discussion board</li>
              <li>· Day 7 commitment badge</li>
              <li>· Lifetime access to materials</li>
            </ul>
            <div style={cpStyle.priceRow}>
              <span style={cpStyle.priceLbl}>Cohort 04 · Free</span>
              <span style={cpStyle.priceMeta}>Future cohorts: PKR 2,500</span>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

const cpStyle = {
  outer: { background: 'var(--steam-cream)' },
  hero: { background: 'var(--masla-black)', color: 'var(--steam-cream)', padding: '40px 24px 56px' },
  back: { fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 13, color: 'var(--fg-on-dark-muted)', cursor: 'pointer' },
  eyebrow: { display: 'block', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--truth-orange)', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '24px 0 14px', maxWidth: 1100, marginLeft: 'auto', marginRight: 'auto', padding: '0' },
  h1: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 76, lineHeight: 1, letterSpacing: '-0.02em', maxWidth: 1100, margin: '0 auto', color: 'var(--steam-cream)' },
  dek: { fontFamily: 'var(--font-body)', fontSize: 20, color: 'var(--fg-on-dark-muted)', maxWidth: 700, lineHeight: 1.5, margin: '14px auto 26px', maxWidth: 720 },
  heroRow: { display: 'flex', gap: 10, maxWidth: 1100, margin: '0 auto', alignItems: 'center' },
  enrolled: { fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 18, color: 'var(--truth-orange)' },
  section: { padding: '64px 24px', maxWidth: 1100, margin: '0 auto' },
  cols: { display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 36 },
  h2: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 32, color: 'var(--masla-black)', margin: '0 0 22px', letterSpacing: '-0.01em' },
  ol: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 },
  li: { display: 'grid', gridTemplateColumns: '80px 1fr', gap: 16, padding: '14px 18px', background: '#fff', border: '1px solid var(--cream-border)', borderRadius: 16, alignItems: 'baseline' },
  day: { fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--truth-orange)', letterSpacing: '0.06em', textTransform: 'uppercase' },
  task: { fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--masla-black)', lineHeight: 1.45 },
  aside: { background: '#fff', border: '1px solid var(--cream-border)', borderRadius: 22, padding: 24, height: 'fit-content', boxShadow: 'var(--shadow-sm)' },
  asideH: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, margin: '0 0 14px', color: 'var(--masla-black)' },
  includeList: { listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.9, color: 'var(--slate-gray)' },
  priceRow: { borderTop: '1px solid var(--cream-divider)', marginTop: 18, paddingTop: 16 },
  priceLbl: { display: 'block', fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 22, color: 'var(--reform-green)' },
  priceMeta: { display: 'block', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 4 },
};

window.CoursePage = CoursePage;
