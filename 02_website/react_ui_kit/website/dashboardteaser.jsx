// DashboardTeaser.jsx — research dashboard preview block
function DashboardTeaser({ onNavigate }) {
  return (
    <section style={dtStyle.outer}>
      <div style={dtStyle.inner}>
        <div style={dtStyle.left}>
          <span style={dtStyle.eyebrow}>Research · Layer 03</span>
          <h2 style={dtStyle.title}>Evidence on the table. Opinion on the side.</h2>
          <p style={dtStyle.dek}>Every claim we publish ships with its source — sample size, method, date. Polls are anonymised. Internal surveys are labelled internal.</p>
          <button className="my-btn my-btn--evidence" onClick={() => onNavigate('research')}>Open the dashboard →</button>
        </div>
        <div style={dtStyle.right}>
          <DashCard title="Direction Index" value="38" delta="+4 vs Q2" color="var(--truth-orange)" />
          <DashCard title="Trust Score" value="72" delta="+12 evidence-backed" color="var(--reform-green)" />
          <BarMini />
        </div>
      </div>
    </section>
  );
}

function DashCard({ title, value, delta, color }) {
  return (
    <div style={dtStyle.dash}>
      <div style={dtStyle.dashTitle}>{title}</div>
      <div style={{ ...dtStyle.dashValue, color }}>{value}</div>
      <div style={dtStyle.dashDelta}>{delta}</div>
    </div>
  );
}

function BarMini() {
  const data = [38, 52, 49, 61, 58, 70, 72];
  const max = 80;
  return (
    <div style={{ ...dtStyle.dash, gridColumn: 'span 2' }}>
      <div style={dtStyle.dashTitle}>Trust score · 7 weeks</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 90, marginTop: 12 }}>
        {data.map((v, i) => (
          <div key={i} style={{ flex: 1, height: `${(v / max) * 100}%`, background: i === data.length - 1 ? 'var(--reform-green)' : 'var(--green-soft)', borderRadius: 4, position: 'relative' }}>
            {i === data.length - 1 && <span style={{ position: 'absolute', top: -16, left: '50%', transform: 'translateX(-50%)', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--reform-green)', fontWeight: 700 }}>{v}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

const dtStyle = {
  outer: { background: 'var(--steam-cream)', padding: '72px 24px' },
  inner: { maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center' },
  left: {},
  eyebrow: { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--reform-green)', letterSpacing: '0.1em', textTransform: 'uppercase' },
  title: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 42, color: 'var(--masla-black)', margin: '8px 0 16px', letterSpacing: '-0.01em', lineHeight: 1.12 },
  dek: { fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.55, color: 'var(--slate-gray)', margin: '0 0 24px', maxWidth: 460 },
  right: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  dash: { background: '#fff', border: '1px solid var(--cream-border)', borderRadius: 18, padding: 18, boxShadow: 'var(--shadow-sm)' },
  dashTitle: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-tertiary)', letterSpacing: '0.04em', textTransform: 'uppercase' },
  dashValue: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 48, lineHeight: 1, marginTop: 8, letterSpacing: '-0.02em' },
  dashDelta: { fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--reform-green)', marginTop: 6, fontWeight: 600 },
};

window.DashboardTeaser = DashboardTeaser;
