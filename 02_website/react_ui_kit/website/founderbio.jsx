// FounderBio.jsx — Founder card. Source: strategy/01_Bio_Pack.md §7 (medium 200w bio).
function FounderBio() {
  return (
    <section style={fb.section}>
      <div style={fb.inner}>
        <p className="eyebrow" style={fb.eyebrow}>Founder</p>
        <h2 style={fb.h2}>Built by a systems operator, not an influencer.</h2>

        <div style={fb.card}>
          <div style={fb.left}>
            {/* Avatar placeholder — initials block, neutral. Replace with photo when available. */}
            <div style={fb.avatar} aria-label="Aftab Shaukat">
              <span style={fb.avatarInitials}>AS</span>
            </div>
            <div style={fb.meta}>
              <p style={fb.name}>Aftab Shaukat</p>
              <p style={fb.role}>Founder &amp; CEO</p>
              <ul style={fb.tagList}>
                <li style={fb.tag}>US Healthcare RCM</li>
                <li style={fb.tag}>Business Operations</li>
                <li style={fb.tag}>Solutions Architecture</li>
                <li style={fb.tag}>Systems Thinking</li>
              </ul>
            </div>
          </div>

          <div style={fb.right}>
            <p style={fb.body}>
              Aftab Shaukat is the founder and CEO of Masla Yeh Hai, Pakistan's
              digital media, education, and civic intelligence platform. By
              profession a specialist in <strong>US Healthcare Revenue Cycle
              Management</strong>, business process optimization, and solutions
              architecture, Aftab brings the same operational discipline to
              Masla Yeh Hai that those fields demand: systems thinking,
              evidence-backed decisions, and operational clarity.
            </p>
            <p style={fb.body}>
              His motivation is direct. Pakistan does not only suffer from
              poverty of money — it suffers from <em>poverty of thought,
              direction, practical education, and disciplined action</em>. The
              symptoms are visible everywhere: degree inflation, skill confusion,
              financial anxiety, relationship breakdown, civic disconnection.
            </p>
            <p style={fb.body}>
              Masla Yeh Hai is his answer — not outrage, not motivation, not
              cheap advice. A structured, research-backed, culturally fluent
              platform that helps people think more clearly and act more
              effectively.
            </p>

            <blockquote style={fb.quote}>
              "Reform happens through competence, not emotion.
              <br />
              Wake people up without humiliating them.
              <br />
              Make people think, then act."
            </blockquote>

            <div style={fb.signoff}>
              <span style={fb.signoffTag}>Sach. Soch. Samjh.</span>
              <span style={fb.signoffEn}>— Aftab Shaukat</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const fb = {
  section: { padding: "96px 32px", background: "#FFF" },
  inner: { maxWidth: 1180, margin: "0 auto" },
  eyebrow: {
    color: "var(--truth-orange)", fontSize: 13, letterSpacing: "0.18em",
    textTransform: "uppercase", margin: 0, fontWeight: 700,
    fontFamily: "var(--font-mono, var(--font-body))",
  },
  h2: {
    fontFamily: "var(--font-headline)", fontWeight: 800,
    fontSize: "clamp(36px, 4.5vw, 56px)", lineHeight: 1.05,
    letterSpacing: "-0.02em", color: "var(--masla-black)",
    margin: "12px 0 48px", textWrap: "balance", maxWidth: 900,
  },
  card: {
    display: "grid", gridTemplateColumns: "320px 1fr", gap: 48,
    background: "var(--steam-cream)", borderRadius: 28, padding: 48,
    border: "1px solid var(--cream-border)",
  },
  left: { },
  avatar: {
    width: 240, height: 240, borderRadius: 22,
    background: "linear-gradient(135deg, #1A1A1A 0%, #2A2018 100%)",
    display: "flex", alignItems: "center", justifyContent: "center",
    boxShadow: "var(--shadow-sm)",
    borderTop: "6px solid var(--truth-orange)",
  },
  avatarInitials: {
    fontFamily: "var(--font-headline)", fontWeight: 800,
    fontSize: 96, color: "var(--steam-cream)", letterSpacing: "-0.03em",
  },
  meta: { marginTop: 24 },
  name: {
    fontFamily: "var(--font-headline)", fontWeight: 800, fontSize: 28,
    color: "var(--masla-black)", margin: 0, letterSpacing: "-0.02em",
  },
  role: { fontFamily: "var(--font-body)", fontSize: 15, color: "var(--chai-brown)", margin: "4px 0 16px", fontWeight: 600 },
  tagList: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: 6 },
  tag: {
    fontFamily: "var(--font-body)", fontSize: 12, color: "var(--slate-gray)",
    background: "#FFF", border: "1px solid var(--cream-border)",
    borderRadius: 999, padding: "5px 10px", fontWeight: 500,
  },

  right: { },
  body: {
    fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.7,
    color: "var(--slate-gray)", margin: "0 0 20px",
  },
  quote: {
    margin: "32px 0", padding: "24px 28px",
    borderLeft: "4px solid var(--truth-orange)",
    background: "#FFF", borderRadius: "0 16px 16px 0",
    fontFamily: "var(--font-quote)", fontWeight: 600,
    fontSize: 19, lineHeight: 1.5, color: "var(--masla-black)",
    fontStyle: "normal",
  },
  signoff: { display: "flex", alignItems: "baseline", gap: 12, marginTop: 32, flexWrap: "wrap" },
  signoffTag: {
    fontFamily: "var(--font-headline)", fontWeight: 800, fontSize: 22,
    color: "var(--truth-orange)", letterSpacing: "-0.01em",
  },
  signoffEn: { fontFamily: "var(--font-body)", fontSize: 14, color: "var(--fg-tertiary)" },
};
