# Shivam — Portfolio

Personal portfolio for Shivam: data science, data analytics, machine learning, AI engineering and LLM applications.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production build
npm run lint
```

## Stack

- Next.js 14 (App Router). The page is a server component, and only the interactive parts ship JavaScript.
- Tailwind CSS, with design tokens defined as CSS variables in `app/globals.css`.
- Lenis for smooth wheel scrolling. It is turned off for users who prefer reduced motion.
- No animation framework. The hero reveal and parallax, the pinned statement, the 3D cards and the scroll reveals use CSS transforms plus small hooks.
- Self-hosted fonts in `app/fonts`: Inter (variable) and Instrument Serif, both under the SIL Open Font License.

## Editing content

| What | Where |
| --- | --- |
| Name, role, email, phone, WhatsApp, GitHub, LinkedIn, hero disciplines, nav | `data/site.js` |
| Projects, "More on GitHub" rows, skills | `data/projects.js` |
| Project screenshots | `public/projects/` |
| Colours, spacing, motion timing | top of `app/globals.css` |

### Adding a project (or a screenshot)

1. Save the screenshot to `public/projects/` with a descriptive name, for example `public/projects/datagenie-sql-console.png`. Aim for at least 1600px wide. `next/image` generates AVIF/WebP and responsive sizes automatically.
2. Add or edit one entry in `data/projects.js`:

```js
{
  id: "my-project",
  title: "My Project",
  tagline: "One-line subtitle",          // optional
  description: "One or two plain sentences.",
  highlight: "A measured project finding.", // optional
  category: "Machine Learning",
  image: "/projects/my-project-dashboard.png", // or null → neutral placeholder
  imageAlt: "Dashboard showing …",
  imagePosition: "center top",           // optional crop focus
  technologies: ["Python", "XGBoost"],
  githubUrl: "https://github.com/…",
  liveUrl: null,                          // or a URL → "Live demo" button
  featured: false,                        // true → large card in the top row
}
```

You don't need to change any component. Cards display at a 16:10 ratio with `object-fit: cover`, so screenshots are never stretched. Use `imagePosition` to choose which part stays visible.

The Paid Acquisition Analysis GitHub button is hidden unless `NEXT_PUBLIC_PAID_ACQUISITION_REPOSITORY_URL` is set. Set it only after the repository is publicly accessible.

## Structure

```
app/
  layout.js            fonts, metadata, theme bootstrap, JSON-LD
  page.js              section order
  globals.css          tokens, components, motion, reduced-motion rules
  opengraph-image.js   social card (generated at build)
  robots.js, sitemap.js
components/
  Navbar.jsx           desktop nav + accessible mobile menu
  Hero.jsx             SHIVAM wordmark, portrait, brush strokes, particles
  HeroMotion.jsx       hero mouse parallax + scroll-faded bottom line
  Intro.jsx            headline, CTAs, disciplines strip
  ParticleField.jsx    canvas particles (paused off-screen / hidden tab)
  Projects.jsx         work grid + "More on GitHub"
  ProjectCard.jsx      reusable 3D tilt card
  HorizontalStatement.jsx  pinned sideways-scrolling statement
  About.jsx, Contact.jsx, Footer.jsx
  SmoothScroll.jsx, RevealObserver.jsx, ThemeToggle.jsx, Icons.jsx
data/
  site.js, projects.js
```
