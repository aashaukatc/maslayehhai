// About.jsx — About page using canonical Bio Pack copy (strategy/01_Bio_Pack.md)
// Roman Urdu lead + bilingual structure. Cream surface, dark authority block, founder card.

function About({ onNavigate }) {
  return (
    <div style={{ background: "var(--steam-cream)" }}>
      {/* HERO — Roman Urdu lead, English translation, hook strip */}
      <section style={aboutStyle.hero}>
        <div style={aboutStyle.heroInner}>
          <div className="my-pill" style={aboutStyle.heroPill}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--truth-orange)" }} />
            About — Sach. Soch. Samjh.
          </div>
          <h1 style={aboutStyle.heroH1}>
            Masla Yeh Hai:
            <br />
            <span style={{ color: "var(--truth-orange)" }}>Hum Sirf Baat Nahi Karte,</span>
            <br />
            Samajhte Aur Kaam Karte Hain.
          </h1>
          <p style={aboutStyle.heroEn}>
            We don't just talk about Pakistan's problems. We help you think through them — and act on them.
          </p>

          <div style={aboutStyle.heroMeta}>
            <span style={aboutStyle.metaItem}><strong>Founded</strong> May 2026</span>
            <span style={aboutStyle.metaDot}>·</span>
            <span style={aboutStyle.metaItem}><strong>Headquartered</strong> Pakistan + diaspora</span>
            <span style={aboutStyle.metaDot}>·</span>
            <span style={aboutStyle.metaItem}><strong>Stack</strong> Media · EdTech · Civic Intelligence</span>
          </div>
        </div>
      </section>

      {/* THE PROBLEMS — Roman Urdu list, bilingual cadence */}
      <section style={aboutStyle.problemsSection}>
        <div style={aboutStyle.problemsInner}>
          <p className="eyebrow" style={aboutStyle.eyebrow}>The Reality</p>
          <h2 style={aboutStyle.h2}>Pakistan ke masle koi naye nahi hain.</h2>
          <p style={aboutStyle.h2En}>Pakistan's problems aren't new. The way we discuss them is.</p>

          <ul style={aboutStyle.couplets}>
            {[
              { ur: "Jobs nahi hain. Ya hain toh dignity nahi.", en: "Jobs are missing. Or when they exist, dignity doesn't." },
              { ur: "Inflation hai. Savings nahi.", en: "Inflation is here. Savings aren't." },
              { ur: "Degree hai. Direction nahi.", en: "We have degrees. We don't have direction." },
              { ur: "Rishte hain. Samajh nahi.", en: "Relationships exist. Understanding doesn't." },
              { ur: "Awaz hai. Samjh nahi.", en: "There's noise. There's no action." },
            ].map((c, i) => (
              <li key={i} style={aboutStyle.couplet}>
                <span style={aboutStyle.coupletUr}>{c.ur}</span>
                <span style={aboutStyle.coupletEn}>{c.en}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DARK AUTHORITY — what we are / are not */}
      <section style={aboutStyle.darkSection}>
        <div style={aboutStyle.darkInner}>
          <p className="eyebrow" style={{ ...aboutStyle.eyebrow, color: "var(--truth-orange)" }}>Doctrine</p>
          <h2 style={{ ...aboutStyle.h2, color: "var(--steam-cream)" }}>
            We are a practical education company
            <br />
            disguised as a cultural movement.
          </h2>

          <div style={aboutStyle.areAreNotGrid}>
            <div style={aboutStyle.areCard}>
              <p style={aboutStyle.areLabel}>Hum kya karte hain</p>
              <p style={aboutStyle.areLabelEn}>What we do</p>
              <ul style={aboutStyle.areList}>
                <li>Real problems diagnose, bina outrage ke.</li>
                <li>Clearly explain, bina lecture ke.</li>
                <li>Practical thinking, frameworks, aur skills share.</li>
                <li>Data aur research se cheezein samjhana.</li>
                <li>Courses jo actually kaam aate hain.</li>
              </ul>
            </div>
            <div style={aboutStyle.areNotCard}>
              <p style={aboutStyle.areLabel}>Hum kya nahi hain</p>
              <p style={aboutStyle.areLabelEn}>What we are not</p>
              <ul style={aboutStyle.areList}>
                <li>Fake motivation page nahi.</li>
                <li>Political rant platform nahi.</li>
                <li>Cheap clickbait machine nahi.</li>
                <li>Outrage farming, kabhi nahi.</li>
                <li>Corporate jargon, never.</li>
              </ul>
            </div>
          </div>

          <p style={aboutStyle.darkPullquote}>
            Sirf ek kaam — sach baat, samajhdar andaaz mein, amal ke irade ke saath.
          </p>
          <p style={aboutStyle.darkPullquoteEn}>
            One job — true words, in a thinking voice, with the intent to act.
          </p>
        </div>
      </section>

      {/* THREE LAYERS — Movement / EdTech / Research */}
      <section style={aboutStyle.layersSection}>
        <div style={aboutStyle.layersInner}>
          <p className="eyebrow" style={aboutStyle.eyebrow}>The Architecture</p>
          <h2 style={aboutStyle.h2}>Three layers. One mission.</h2>
          <p style={aboutStyle.lede}>
            We diagnose, we teach, we measure. The platform is built so each layer
            feeds the next — editorial sharpens curriculum, research sharpens both.
          </p>

          <div style={aboutStyle.layersGrid}>
            {[
              {
                kicker: "Layer 01",
                title: "Movement",
                ur: "Sach — public reasoning",
                body: "Editorial articles, dual-voice headlines, cultural commentary. Roman Urdu hooks, evidence-led arguments. No outrage; reform through competence.",
                color: "var(--truth-orange)",
              },
              {
                kicker: "Layer 02",
                title: "EdTech",
                ur: "Soch — practical learning",
                body: "Courses, sprints, cohorts, memberships. Jobs, money, relationships, discipline, AI/automation. Content that shows, not tells.",
                color: "var(--reform-green)",
              },
              {
                kicker: "Layer 03",
                title: "Civic Intelligence",
                ur: "Samjh — measured action",
                body: "Surveys, salary studies, skill-gap reports, public BI dashboards. The honest numbers behind every editorial claim.",
                color: "var(--chai-brown)",
              },
            ].map((l) => (
              <article key={l.title} style={aboutStyle.layerCard}>
                <div style={{ ...aboutStyle.layerBar, background: l.color }} />
                <div style={aboutStyle.layerCardInner}>
                  <p style={aboutStyle.layerKicker}>{l.kicker}</p>
                  <h3 style={aboutStyle.layerTitle}>{l.title}</h3>
                  <p style={{ ...aboutStyle.layerUr, color: l.color }}>{l.ur}</p>
                  <p style={aboutStyle.layerBody}>{l.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section style={aboutStyle.serveSection}>
        <div style={aboutStyle.serveInner}>
          <p className="eyebrow" style={aboutStyle.eyebrow}>Who we serve</p>
          <h2 style={aboutStyle.h2}>Tired of fake advice. Ready for honest, grounded guidance.</h2>
          <div style={aboutStyle.serveGrid}>
            {[
              { age: "16–24", role: "Students", note: "Stuck between degree and direction." },
              { age: "25–35", role: "Early-career", note: "Building income, identity, decisions." },
              { age: "35–46", role: "Family builders", note: "Money, marriage, kids, meaning." },
              { age: "Global", role: "Diaspora", note: "Urdu/Hindi audiences abroad." },
            ].map((s) => (
              <div key={s.role} style={aboutStyle.serveCard}>
                <p style={aboutStyle.serveAge}>{s.age}</p>
                <p style={aboutStyle.serveRole}>{s.role}</p>
                <p style={aboutStyle.serveNote}>{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <FounderBio />

      {/* TAGLINE CTA */}
      <section style={aboutStyle.ctaSection}>
        <div style={aboutStyle.ctaInner}>
          <p style={aboutStyle.ctaTagline}>Sach. Soch. Samjh.</p>
          <p style={aboutStyle.ctaTaglineEn}>Truth. Thinking. Action.</p>
          <div style={aboutStyle.ctaButtons}>
            <button className="my-btn my-btn--primary" onClick={() => onNavigate?.('research')}>Take the Survey</button>
            <button className="my-btn my-btn--ghost" onClick={() => onNavigate?.('blog')}>Read the Reality</button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ────────────────────────────────────────────────────────── */
const aboutStyle = {
  hero: { padding: "96px 32px 64px" },
  heroInner: { maxWidth: 1080, margin: "0 auto" },
  heroPill: {
    display: "inline-flex", alignItems: "center", gap: 8,
    background: "#FFF", border: "1px solid var(--cream-border)",
    color: "var(--masla-black)", marginBottom: 32,
  },
  heroH1: {
    fontFamily: "var(--font-headline)", fontWeight: 800,
    fontSize: "clamp(48px, 7vw, 96px)", lineHeight: 0.98,
    letterSpacing: "-0.03em", margin: "0 0 24px",
    color: "var(--masla-black)", textWrap: "balance",
  },
  heroEn: {
    fontFamily: "var(--font-quote)", fontWeight: 500, fontStyle: "italic",
    fontSize: "clamp(20px, 2.2vw, 28px)", lineHeight: 1.4,
    color: "var(--slate-gray)", maxWidth: 760, margin: "0 0 40px",
  },
  heroMeta: {
    display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center",
    fontFamily: "var(--font-body)", fontSize: 14, color: "var(--fg-secondary)",
  },
  metaItem: { },
  metaDot: { color: "var(--cream-divider)" },

  problemsSection: { padding: "64px 32px 96px", background: "var(--steam-cream)" },
  problemsInner: { maxWidth: 1080, margin: "0 auto" },
  eyebrow: { color: "var(--truth-orange)", fontSize: 13, letterSpacing: "0.18em", textTransform: "uppercase", margin: 0 },
  h2: {
    fontFamily: "var(--font-headline)", fontWeight: 800,
    fontSize: "clamp(36px, 4.5vw, 64px)", lineHeight: 1.05,
    letterSpacing: "-0.02em", color: "var(--masla-black)",
    margin: "12px 0 8px", textWrap: "balance",
  },
  h2En: {
    fontFamily: "var(--font-body)", fontWeight: 400, fontStyle: "italic",
    fontSize: 20, lineHeight: 1.4, color: "var(--fg-secondary)",
    margin: "0 0 48px",
  },
  couplets: { listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 4 },
  couplet: {
    display: "grid", gridTemplateColumns: "minmax(280px, 1fr) minmax(280px, 1.1fr)",
    gap: 32, padding: "20px 0", borderBottom: "1px solid var(--cream-divider)",
    alignItems: "baseline",
  },
  coupletUr: {
    fontFamily: "var(--font-headline)", fontWeight: 700,
    fontSize: 28, color: "var(--masla-black)", letterSpacing: "-0.01em",
  },
  coupletEn: {
    fontFamily: "var(--font-body)", fontSize: 17, color: "var(--slate-gray)",
    lineHeight: 1.5,
  },

  darkSection: { background: "var(--masla-black)", color: "var(--steam-cream)", padding: "96px 32px" },
  darkInner: { maxWidth: 1080, margin: "0 auto" },
  areAreNotGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 48 },
  areCard: { background: "#1A1A1A", borderRadius: 22, padding: 32, borderTop: "6px solid var(--reform-green)" },
  areNotCard: { background: "#1A1A1A", borderRadius: 22, padding: 32, borderTop: "6px solid var(--truth-orange)" },
  areLabel: {
    fontFamily: "var(--font-headline)", fontWeight: 800,
    fontSize: 24, margin: 0, color: "var(--steam-cream)",
  },
  areLabelEn: {
    fontFamily: "var(--font-body)", fontSize: 13, fontStyle: "italic",
    color: "#9D9387", margin: "4px 0 24px", letterSpacing: "0.02em",
  },
  areList: {
    listStyle: "none", padding: 0, margin: 0,
    fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.7,
    color: "#D8CDBE",
  },
  darkPullquote: {
    fontFamily: "var(--font-quote)", fontWeight: 600,
    fontSize: "clamp(24px, 3vw, 36px)", lineHeight: 1.3,
    margin: "64px 0 8px", color: "var(--steam-cream)",
    maxWidth: 900, textWrap: "balance",
  },
  darkPullquoteEn: {
    fontFamily: "var(--font-body)", fontSize: 17, fontStyle: "italic",
    color: "#9D9387", margin: 0,
  },

  layersSection: { padding: "96px 32px", background: "var(--steam-cream)" },
  layersInner: { maxWidth: 1280, margin: "0 auto" },
  lede: {
    fontFamily: "var(--font-quote)", fontWeight: 500,
    fontSize: 22, lineHeight: 1.5, color: "var(--slate-gray)",
    margin: "0 0 48px", maxWidth: 720,
  },
  layersGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 },
  layerCard: {
    background: "#FFF", borderRadius: 22, overflow: "hidden",
    border: "1px solid var(--cream-border)", boxShadow: "var(--shadow-sm)",
  },
  layerBar: { height: 6 },
  layerCardInner: { padding: 32 },
  layerKicker: {
    fontFamily: "var(--font-mono, var(--font-body))", fontSize: 12,
    letterSpacing: "0.18em", textTransform: "uppercase",
    color: "var(--fg-tertiary)", margin: 0, fontWeight: 700,
  },
  layerTitle: {
    fontFamily: "var(--font-headline)", fontWeight: 800,
    fontSize: 36, color: "var(--masla-black)", margin: "8px 0 4px",
    letterSpacing: "-0.02em",
  },
  layerUr: {
    fontFamily: "var(--font-body)", fontWeight: 600,
    fontSize: 14, margin: "0 0 16px", letterSpacing: "0.01em",
  },
  layerBody: {
    fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.6,
    color: "var(--slate-gray)", margin: 0,
  },

  serveSection: { padding: "0 32px 96px", background: "var(--steam-cream)" },
  serveInner: { maxWidth: 1280, margin: "0 auto" },
  serveGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 32 },
  serveCard: {
    background: "#FFF", borderRadius: 22, padding: 28,
    border: "1px solid var(--cream-border)",
  },
  serveAge: {
    fontFamily: "var(--font-headline)", fontWeight: 800,
    fontSize: 28, color: "var(--truth-orange)", margin: 0, letterSpacing: "-0.02em",
  },
  serveRole: {
    fontFamily: "var(--font-headline)", fontWeight: 800,
    fontSize: 20, color: "var(--masla-black)", margin: "4px 0 8px",
  },
  serveNote: { fontFamily: "var(--font-body)", fontSize: 14, color: "var(--slate-gray)", margin: 0, lineHeight: 1.5 },

  ctaSection: { padding: "96px 32px", background: "var(--brown-soft, #EFE3D2)", textAlign: "center" },
  ctaInner: { maxWidth: 800, margin: "0 auto" },
  ctaTagline: {
    fontFamily: "var(--font-headline)", fontWeight: 800,
    fontSize: "clamp(48px, 6vw, 80px)", lineHeight: 1, letterSpacing: "-0.03em",
    color: "var(--masla-black)", margin: 0,
  },
  ctaTaglineEn: {
    fontFamily: "var(--font-quote)", fontWeight: 500, fontStyle: "italic",
    fontSize: 22, color: "var(--chai-brown)", margin: "12px 0 32px",
  },
  ctaButtons: { display: "inline-flex", gap: 12, flexWrap: "wrap", justifyContent: "center" },
};
