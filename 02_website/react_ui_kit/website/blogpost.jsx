// BlogPost.jsx — full editorial layout
function BlogPost({ onNavigate }) {
  return (
    <article style={bpStyle.outer}>
      <header style={bpStyle.header}>
        <a style={bpStyle.back} onClick={() => onNavigate('home')}>← Back to home</a>
        <span style={bpStyle.cat}>Education · Reform · Issue #12</span>
        <h1 style={bpStyle.h1}>
          <span style={{ color: 'var(--truth-orange)' }}>Degree Hai, Direction Nahi.</span><br/>
          <span style={bpStyle.translate}>We have degrees, but no direction.</span>
        </h1>
        <div style={bpStyle.byline}>
          <div style={bpStyle.avatar}>M</div>
          <div>
            <div style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, color: 'var(--masla-black)' }}>The editorial team</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 2 }}>8 min read · Oct 28, 2025</div>
          </div>
        </div>
      </header>

      <div style={bpStyle.body}>
        <p style={bpStyle.lede}>Pakistan produces over 500,000 graduates every year. The system asks for credentials. It rarely asks what you can actually do.</p>
        <p style={bpStyle.p}>Walk into any chai dhaba near a university and listen for ten minutes. The conversation isn't about ideas, building, or repair. It's about <strong>which exam, which form, which seat, which visa</strong>. The degree was the goal. Direction was never on the syllabus.</p>

        <div style={bpStyle.statRow}>
          <Stat n="62%" l="of graduates feel direction-less within 12 months" src="Internal poll · n=412" />
          <Stat n="3.4×" l="trust uplift after evidence-backed format" src="A/B test · n=1,820" col="var(--reform-green)" />
        </div>

        <h2 style={bpStyle.h2}>Reality: degrees are a starting line, not a finish line</h2>
        <p style={bpStyle.p}>The degree is a <em>permission slip</em>. It permits you to apply. It doesn't permit you to know what you're applying for.</p>

        <blockquote style={bpStyle.quote}>
          "Degrees ke peeche bhaagne se pehle, ek baar yeh poochho — kis cheez ke peeche bhaag rahe ho?"
          <span style={bpStyle.qSrc}>— Founder note</span>
        </blockquote>

        <h2 style={bpStyle.h2}>Insight: direction comes before credential</h2>
        <p style={bpStyle.p}>The fix is uncomfortable: pick a problem before you pick a path. Most career counselling does the opposite — pick a path, then go find a problem to fit it.</p>

        <h2 style={bpStyle.h2}>Action: a 7-day sprint</h2>
        <p style={bpStyle.p}>We built the Direction Sprint for this exact gap. Seven days. Three quizzes. One decision at the end.</p>
        <button className="my-btn my-btn--primary" style={{ marginTop: 12 }} onClick={() => onNavigate('course')}>Start the Sprint →</button>
      </div>
    </article>
  );
}

function Stat({ n, l, src, col }) {
  return (
    <div style={bpStyle.stat}>
      <div style={{ ...bpStyle.statN, color: col || 'var(--truth-orange)' }}>{n}</div>
      <div style={bpStyle.statL}>{l}</div>
      <div style={bpStyle.statSrc}>{src}</div>
    </div>
  );
}

const bpStyle = {
  outer: { background: 'var(--steam-cream)', padding: '40px 24px 80px' },
  header: { maxWidth: 720, margin: '0 auto 36px' },
  back: { fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 13, color: 'var(--slate-gray)', cursor: 'pointer', textDecoration: 'none' },
  cat: { fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 12, color: 'var(--truth-orange)', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'block', marginTop: 22 },
  h1: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 56, lineHeight: 1.1, letterSpacing: '-0.02em', margin: '12px 0 28px', color: 'var(--masla-black)' },
  translate: { fontFamily: 'var(--font-body)', fontStyle: 'italic', fontSize: 26, fontWeight: 500, color: 'var(--slate-gray)' },
  byline: { display: 'flex', alignItems: 'center', gap: 12, padding: '16px 0', borderTop: '1px solid var(--cream-divider)', borderBottom: '1px solid var(--cream-divider)' },
  avatar: { width: 40, height: 40, borderRadius: 99, background: 'var(--masla-black)', color: 'var(--truth-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-headline)', fontWeight: 800 },
  body: { maxWidth: 660, margin: '0 auto' },
  lede: { fontFamily: 'var(--font-body)', fontSize: 22, lineHeight: 1.45, color: 'var(--masla-black)', fontWeight: 500, margin: '0 0 28px' },
  p: { fontFamily: 'var(--font-body)', fontSize: 17, lineHeight: 1.7, color: 'var(--slate-gray)', margin: '0 0 22px' },
  h2: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 30, lineHeight: 1.2, color: 'var(--masla-black)', margin: '36px 0 14px', letterSpacing: '-0.01em' },
  quote: { fontFamily: 'Poppins, var(--font-headline)', fontWeight: 600, fontSize: 22, lineHeight: 1.4, color: 'var(--masla-black)', borderLeft: '4px solid var(--truth-orange)', padding: '16px 0 16px 22px', margin: '28px 0' },
  qSrc: { display: 'block', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-tertiary)', marginTop: 8, fontWeight: 400, fontStyle: 'normal', letterSpacing: '0.04em', textTransform: 'uppercase' },
  statRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, margin: '28px 0 32px' },
  stat: { background: '#fff', border: '1px solid var(--cream-border)', borderRadius: 18, padding: 18 },
  statN: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 44, lineHeight: 1, letterSpacing: '-0.02em' },
  statL: { fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--slate-gray)', margin: '8px 0 6px', lineHeight: 1.4 },
  statSrc: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--reform-green)' },
};

window.BlogPost = BlogPost;
