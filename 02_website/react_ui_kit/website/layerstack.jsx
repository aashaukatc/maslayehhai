// LayerStack.jsx — three-layer architecture
function LayerStack({ onNavigate }) {
  const layers = [
    { id: 1, title: 'Movement', urdu: 'Soch ka silsila', desc: 'Public reasoning around dignity, responsibility, civic clarity, competence, self-sufficiency.', color: 'var(--truth-orange)', go: 'about' },
    { id: 2, title: 'EdTech',   urdu: 'Practical seekho', desc: 'Real audience problems → courses, sprints, quizzes, badges, cohorts, toolkits.', color: 'var(--reform-green)', go: 'courses' },
    { id: 3, title: 'Research', urdu: 'Evidence pe baat', desc: 'Polls, surveys, dashboards, public reports. Opinion separated from evidence.', color: 'var(--chai-brown)', go: 'research' },
  ];
  return (
    <section style={lsStyle.outer}>
      <div style={lsStyle.inner}>
        <span style={lsStyle.eyebrow}>The three layers</span>
        <h2 style={lsStyle.title}>Not a content page. A practical-education company.</h2>
        <div style={lsStyle.grid}>
          {layers.map(l => (
            <div key={l.id} style={lsStyle.card} onClick={() => onNavigate(l.go)}>
              <div style={{ ...lsStyle.bar, background: l.color }} />
              <div style={lsStyle.layerNum}>0{l.id}</div>
              <div style={lsStyle.layerTitle}>{l.title}</div>
              <div style={lsStyle.layerUrdu}>{l.urdu}</div>
              <div style={lsStyle.layerDesc}>{l.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const lsStyle = {
  outer: { background: 'var(--masla-black)', padding: '72px 24px' },
  inner: { maxWidth: 1100, margin: '0 auto' },
  eyebrow: { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--truth-orange)', letterSpacing: '0.1em', textTransform: 'uppercase' },
  title: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 46, color: 'var(--steam-cream)', letterSpacing: '-0.01em', lineHeight: 1.12, margin: '12px 0 36px', maxWidth: 760 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 },
  card: {
    background: '#1A1A1A', borderRadius: 22, padding: 26,
    cursor: 'pointer', transition: 'transform 200ms, background 200ms',
  },
  bar: { width: 56, height: 5, borderRadius: 99, marginBottom: 18 },
  layerNum: { fontFamily: 'var(--font-mono)', fontSize: 11, color: '#888', letterSpacing: '0.1em' },
  layerTitle: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 30, color: 'var(--steam-cream)', marginTop: 4, letterSpacing: '-0.01em' },
  layerUrdu: { fontFamily: 'var(--font-body)', fontStyle: 'italic', fontSize: 14, color: 'var(--truth-orange)', marginTop: 4 },
  layerDesc: { fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.55, color: 'var(--fg-on-dark-muted)', marginTop: 16 },
};

window.LayerStack = LayerStack;
