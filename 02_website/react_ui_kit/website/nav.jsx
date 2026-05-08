// Nav.jsx — sticky cream navigation with bottom hairline
const { useState } = React;

function Nav({ current, onNavigate }) {
  const items = [
    { id: 'home',     label: 'Home' },
    { id: 'blog',     label: 'Blog' },
    { id: 'courses',  label: 'Courses' },
    { id: 'research', label: 'Research' },
    { id: 'about',    label: 'About' },
  ];
  return (
    <nav style={navStyle.bar}>
      <div style={navStyle.inner}>
        <a style={navStyle.brand} onClick={() => onNavigate('home')}>
          <img src="../../assets/site-icon.png" alt="" style={{ width: 36, height: 36, borderRadius: 8 }} />
          <span style={navStyle.brandText}>Masla Yeh Hai</span>
        </a>
        <div style={navStyle.links}>
          {items.map(it => (
            <a key={it.id} onClick={() => onNavigate(it.id)} style={{
              ...navStyle.link,
              color: current === it.id ? 'var(--truth-orange)' : 'var(--masla-black)',
            }}>{it.label}</a>
          ))}
        </div>
        <div style={navStyle.right}>
          <button className="my-btn my-btn--ghost" style={{ padding: '10px 16px', fontSize: 13 }} onClick={() => onNavigate('research')}>Take the Survey</button>
          <button className="my-btn my-btn--primary" style={{ padding: '10px 16px', fontSize: 13 }} onClick={() => onNavigate('courses')}>Start the Sprint</button>
        </div>
      </div>
    </nav>
  );
}

const navStyle = {
  bar: {
    position: 'sticky', top: 0, zIndex: 50,
    background: 'rgba(244,237,227,0.85)',
    backdropFilter: 'saturate(140%) blur(8px)',
    borderBottom: '1px solid var(--cream-divider)',
  },
  inner: {
    maxWidth: 1200, margin: '0 auto', padding: '14px 24px',
    display: 'flex', alignItems: 'center', gap: 24,
  },
  brand: { display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', textDecoration: 'none' },
  brandText: { fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, color: 'var(--masla-black)', letterSpacing: '-0.01em' },
  links: { display: 'flex', gap: 22, marginLeft: 18 },
  link: { fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, cursor: 'pointer', textDecoration: 'none', transition: 'color 200ms' },
  right: { marginLeft: 'auto', display: 'flex', gap: 8 },
};

window.Nav = Nav;
