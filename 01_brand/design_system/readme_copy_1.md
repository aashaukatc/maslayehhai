# Masla Yeh Hai — Website UI Kit

A high-fidelity recreation of the Masla Yeh Hai marketing + editorial site. Cream reading surfaces, dark authority blocks, bilingual headlines, evidence-backed cards.

## Files
- `index.html` — clickable demo of the homepage with route-to: blog post, course page, dashboard
- `Nav.jsx`, `Footer.jsx` — chrome
- `Hero.jsx` — bilingual hook + dual CTA
- `LayerStack.jsx` — three-layer architecture row
- `EditorialFeed.jsx` — mixed blog/poll/quote feed
- `CourseStrip.jsx` — sprint preview row
- `DashboardTeaser.jsx` — research dashboard preview
- `NewsletterCapture.jsx` — dark capture block
- `BlogPost.jsx` — full editorial layout
- `CoursePage.jsx` — course landing
- `Dashboard.jsx` — research dashboard

## Routes (in-page)
`/` Home → `/blog/:slug` editorial → `/courses/direction-sprint` → `/research/poll-12`

All routes are simulated client-side via a `view` state in `index.html`.
