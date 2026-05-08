// Dashboard.jsx — research dashboard
function Dashboard({ onNavigate }) {
  return (
    <div style={dbStyle.outer}>
      <header style={dbStyle.head}>
        <a style={dbStyle.back} onClick={() => onNavigate('home')}>← Back to home</a>
        <div style={dbStyle.titleRow}>
          <div>
            <span style={dbStyle.eyebrow}>Public Intelligence · Q4 2025</span>
            <h1 style={dbStyle.h1}>Direction Index</h1>
            <p style={dbStyle.dek}>How clear are early-career Pakistanis on what they're building toward?</p>
          </div>
          <div style={dbStyle.tagWrap}>
            <span className="my-pill my-pill--green">Internal · n=412</span>
            <span className="my-pill" style={{ background: 'var(--brown-soft)', color: 'var(--chai-brown)' }}>Anonymised</span>
          </div>
        </div>
      </header>

      <section style={dbStyle.kpiRow}>
        <KPI title="Direction Index" v="38" delta="+4 vs Q3" col="var(--truth-orange)" />
        <KPI title="Trust Score"     v="72" delta="+12 evidence" col="var(--reform-green)" />
        <KPI title="Self-Sufficiency" v="44" delta="+2 vs Q3" col="var(--chai-brown)" />
        <KPI title="Action Rate"     v="29%" delta="−1 pp" col="var(--slate-gray)" />
      </section>

      <section style={dbStyle.gridSection}>
        <div style={dbStyle.chartCard}>
          <div style={dbStyle.chartTitle}>Direction Index — last 7 quarters</div>
          <BarSeven />
        </div>
        <div style={dbStyle.chartCard}>
          <div style={dbStyle.chartTitle}>Reasons cited (multiple choice)</div>
          <Stack />
        </div>
      </section>

      <section style={dbStyle.tableSection}>
        <div style={dbStyle.tableTitle}>Cohort breakdown</div>
        <table style={dbStyle.table}>
          <thead>
            <tr>
              {['Cohort','Sample','Direction','Trust','Action'].map(h => <th key={h} style={dbStyle.th}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {[
              ['Students',         142, 32, 68, 22],
              ['Job seekers',      128, 28, 71, 19],
              ['Early-career',      96, 44, 76, 38],
              ['Family builders',   46, 52, 74, 41],
            ].map((r, i) => (
              <tr key={i} style={i % 2 ? { background: 'var(--cream-100)' } : null}>
                {r.map((c, j) => (
                  <td key={j} style={{ ...dbStyle.td, fontWeight: j === 0 ? 700 : 400, color: j === 0 ? 'var(--masla-black)' : 'var(--slate-gray)' }}>
                    {j > 1 && j < 5 ? c : c}
                    {j > 1 && j < 5 ? <span style={{ marginLeft: 4, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-tertiary)' }}>/100</span> : null}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

function KPI({ title, v, delta, col }) {
  return (
    <div style={dbStyle.kpi}>
      <div style={dbStyle.kpiTitle}>{title}</div>
      <div style={{ ...dbStyle.kpiV, color: col }}>{v}</div>
      <div style={dbStyle.kpiDelta}>{delta}</div>
    </div>
  );
}

function BarSeven() {
  const data = [{ q: 'Q1', v: 30 }, { q: 'Q2', v: 32 }, { q: 'Q3', v: 34 }, { q: 'Q4', v: 36 }, { q: 'Q1', v: 35 }, { q: 'Q2', v: 34 }, { q: 'Q3', v: 38 }];
  const max = 50;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 140, marginTop: 16 }}>
      {data.map((d, i) => {
        const last = i === data.length - 1;
        return (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ position: 'relative', width: '100%', height: 110, display: 'flex', alignItems: 'flex-end' }}>
              <div style={{ width: '100%', height: `${(d.v / max) * 100}%`, background: last ? 'var(--truth-orange)' : 'var(--orange-soft)', borderRadius: 4 }} />
              {last && <span style={{ position: 'absolute', top: -16, left: '50%', transform: 'translateX(-50%)', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: 'var(--truth-orange)' }}>{d.v}</span>}
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-tertiary)' }}>{d.q}</span>
          </div>
        );
      })}
    </div>
  );
}

function Stack() {
  const data = [
    { l: 'Wrong reason for degree', v: 62, c: 'var(--truth-orange)' },
    { l: 'No real practice',         v: 48, c: 'var(--reform-green)' },
    { l: 'Family pressure',          v: 41, c: 'var(--chai-brown)' },
    { l: 'No mentors',               v: 33, c: 'var(--slate-gray)' },
  ];
  return (
    <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {data.map((o, i) => (
        <div key={i}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600, color: 'var(--masla-black)' }}>{o.l}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--slate-gray)' }}>{o.v}%</span>
          </div>
          <div style={{ height: 8, borderRadius: 4, background: 'var(--cream-divider)' }}>
            <div style={{ width: `${o.v}%`, height: '100%', background: o.c, borderRadius: 4 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

const dbStyle = {
  outer: { background: 'var(--steam-cream)', padding: '40px 24px 80px' },
  head: { maxWidth: 1100, margin: '0 auto 32px' },
  back: { fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 13, color: 'var(--slate-gray)', cursor: 'pointer' },
  titleRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 18, gap: 24, flexWrap: 'wrap' },
  eyebrow: { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--reform-green)', letterSpacing: '0.1em', textTransform: 'uppercase' },
  h1: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 56, lineHeight: 1, letterSpacing: '-0.02em', margin: '8px 0 12px', color: 'var(--masla-black)' },
  dek: { fontFamily: 'var(--font-body)', fontSize: 17, color: 'var(--slate-gray)', maxWidth: 600, margin: 0, lineHeight: 1.5 },
  tagWrap: { display: 'flex', gap: 8 },
  kpiRow: { maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 32 },
  kpi: { background: '#fff', border: '1px solid var(--cream-border)', borderRadius: 22, padding: 20, boxShadow: 'var(--shadow-sm)' },
  kpiTitle: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-tertiary)', letterSpacing: '0.04em', textTransform: 'uppercase' },
  kpiV: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 52, lineHeight: 1, letterSpacing: '-0.02em', marginTop: 10 },
  kpiDelta: { fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--slate-gray)', marginTop: 6, fontWeight: 600 },
  gridSection: { maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 32 },
  chartCard: { background: '#fff', border: '1px solid var(--cream-border)', borderRadius: 22, padding: 22, boxShadow: 'var(--shadow-sm)' },
  chartTitle: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, color: 'var(--masla-black)' },
  tableSection: { maxWidth: 1100, margin: '0 auto', background: '#fff', border: '1px solid var(--cream-border)', borderRadius: 22, padding: 22, boxShadow: 'var(--shadow-sm)' },
  tableTitle: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, color: 'var(--masla-black)', marginBottom: 14 },
  table: { width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)', fontSize: 14 },
  th: { textAlign: 'left', padding: '10px 14px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-tertiary)', letterSpacing: '0.04em', textTransform: 'uppercase', borderBottom: '1px solid var(--cream-divider)' },
  td: { padding: '12px 14px', borderBottom: '1px solid var(--cream-divider)' },
};

window.Dashboard = Dashboard;
