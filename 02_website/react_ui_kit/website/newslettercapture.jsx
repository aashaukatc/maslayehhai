// NewsletterCapture.jsx + Footer.jsx
function NewsletterCapture() {
  const [email, setEmail] = React.useState('');
  const [done, setDone] = React.useState(false);
  return (
    <section style={ncStyle.outer}>
      <div style={ncStyle.inner}>
        <div style={ncStyle.left}>
          <span style={ncStyle.eyebrow}>The weekly Masla</span>
          <h2 style={ncStyle.title}>One issue. One real problem. One way to think about it.</h2>
          <p style={ncStyle.p}>Sundays, Karachi time. No filler. No "🔥🔥🔥". Unsubscribe with one click.</p>
        </div>
        <div style={ncStyle.right}>
          {done ? (
            <div style={ncStyle.thanks}>Aap shamil ho gaye. Check your inbox for issue #12.</div>
          ) : (
            <form style={ncStyle.form} onSubmit={(e) => { e.preventDefault(); if (email) setDone(true); }}>
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="aap ka email" style={ncStyle.input} />
              <button type="submit" className="my-btn my-btn--primary">Subscribe</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={ftStyle.outer}>
      <div style={ftStyle.inner}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <img src="../../assets/site-icon.png" style={{ width: 36, height: 36, borderRadius: 8 }} />
            <strong style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, color: 'var(--steam-cream)' }}>Masla Yeh Hai</strong>
          </div>
          <p style={ftStyle.tagline}>Sach. Soch. Samjh.</p>
          <p style={ftStyle.copy}>© 2026 Masla Yeh Hai · Karachi · All rights reserved.</p>
        </div>
        <FootCol title="Read"      links={['Editorials', 'Issues archive', 'Founder notes']} />
        <FootCol title="Learn"     links={['Direction Sprint', 'Soch Practice', 'Samjh Toolkit', 'Cohorts']} />
        <FootCol title="Research"  links={['Live polls', 'Surveys', 'Dashboards', 'Public reports']} />
        <FootCol title="About"     links={['Mission', 'Governance', 'Contact', 'Press']} />
      </div>
    </footer>
  );
}

function FootCol({ title, links }) {
  return (
    <div>
      <div style={ftStyle.colTitle}>{title}</div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {links.map(l => <li key={l}><a style={ftStyle.link}>{l}</a></li>)}
      </ul>
    </div>
  );
}

const ncStyle = {
  outer: { background: 'var(--masla-black)', padding: '64px 24px', color: 'var(--steam-cream)' },
  inner: { maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 36, alignItems: 'center' },
  left: {},
  eyebrow: { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--truth-orange)', letterSpacing: '0.1em', textTransform: 'uppercase' },
  title: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 36, lineHeight: 1.15, margin: '8px 0 12px', letterSpacing: '-0.01em' },
  p: { fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--fg-on-dark-muted)', margin: 0, lineHeight: 1.55 },
  right: {},
  form: { display: 'flex', gap: 8 },
  input: { flex: 1, background: '#1a1a1a', border: '1px solid #2a2a2a', color: 'var(--steam-cream)', padding: '14px 18px', borderRadius: 999, fontFamily: 'var(--font-body)', fontSize: 14, outline: 'none' },
  thanks: { fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 18, color: 'var(--truth-orange)' },
};

const ftStyle = {
  outer: { background: '#0a0a0a', color: 'var(--steam-cream)', padding: '56px 24px 36px' },
  inner: { maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1fr', gap: 28 },
  tagline: { fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 14, color: 'var(--truth-orange)', margin: '0 0 14px' },
  copy: { fontFamily: 'var(--font-body)', fontSize: 12, color: '#888', margin: 0, lineHeight: 1.5 },
  colTitle: { fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 12, color: '#888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 },
  link: { fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--steam-cream)', cursor: 'pointer', textDecoration: 'none' },
};

window.NewsletterCapture = NewsletterCapture;
window.Footer = Footer;
