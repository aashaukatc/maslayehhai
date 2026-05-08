// CourseStrip.jsx — sprint preview row
function CourseStrip({ onNavigate }) {
  const courses = [
    { id: 1, type: 'Sprint · 7 days',  color: 'var(--reform-green)', title: 'Direction Sprint',         tag: 'Free preview', desc: 'Stop chasing degrees. Decide what you\'re actually building toward.', meta: '7 lessons · 3 quizzes · cohort' },
    { id: 2, type: 'Course · 4 weeks', color: 'var(--chai-brown)',   title: 'Soch Practice: Logical Hygiene', tag: 'Cohort 03',    desc: 'A practical curriculum to spot weak arguments — your own and others\'.', meta: '16 lessons · 4 assignments · badge' },
    { id: 3, type: 'Toolkit',          color: 'var(--truth-orange)', title: 'Samjh Toolkit',             tag: 'New',          desc: 'Templates, scripts and rituals to convert thinking into weekly action.', meta: '24 templates · printable' },
  ];
  return (
    <section style={csStyle.outer}>
      <div style={csStyle.inner}>
        <div style={csStyle.head}>
          <div>
            <span style={csStyle.eyebrow}>EdTech · Layer 02</span>
            <h2 style={csStyle.title}>Practical learning, not motivational fluff.</h2>
          </div>
          <a style={csStyle.all} onClick={() => onNavigate('courses')}>All courses →</a>
        </div>
        <div style={csStyle.grid}>
          {courses.map(c => (
            <div key={c.id} style={csStyle.card} onClick={() => onNavigate('course')}>
              <div style={{ ...csStyle.top, background: c.color }}>
                <span>{c.type}</span><span style={{ opacity: 0.85 }}>{c.tag}</span>
              </div>
              <div style={csStyle.body}>
                <h4 style={csStyle.h}>{c.title}</h4>
                <p style={csStyle.p}>{c.desc}</p>
                <div style={csStyle.meta}>{c.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const csStyle = {
  outer: { background: 'var(--cream-100)', padding: '72px 24px', borderTop: '1px solid var(--cream-divider)', borderBottom: '1px solid var(--cream-divider)' },
  inner: { maxWidth: 1100, margin: '0 auto' },
  head: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 26 },
  eyebrow: { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--reform-green)', letterSpacing: '0.1em', textTransform: 'uppercase' },
  title: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 42, color: 'var(--masla-black)', margin: '8px 0 0', letterSpacing: '-0.01em', maxWidth: 700 },
  all: { fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, color: 'var(--masla-black)', cursor: 'pointer', textDecoration: 'underline', textDecorationThickness: 2, textUnderlineOffset: 4 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 },
  card: { background: '#fff', border: '1px solid var(--cream-border)', borderRadius: 22, overflow: 'hidden', boxShadow: 'var(--shadow-sm)', cursor: 'pointer', transition: 'transform 200ms' },
  top: { color: 'var(--steam-cream)', padding: '12px 18px', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' },
  body: { padding: '18px 20px 22px' },
  h: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 22, color: 'var(--masla-black)', margin: 0, lineHeight: 1.2 },
  p: { fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.5, color: 'var(--slate-gray)', margin: '8px 0 14px' },
  meta: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-tertiary)' },
};

window.CourseStrip = CourseStrip;
