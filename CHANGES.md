# Redesign — what changed and why

## Measured results (Lighthouse 12, local production build, headless Chrome)

| | Performance | Accessibility | Best Practices | SEO | LCP | TBT | Page weight |
|---|---|---|---|---|---|---|---|
| Before, mobile | 46 | 90 | 100 | 100 | 4.3 s | very high (WebGL fluid in software rendering) | 877 KB |
| After, mobile (4 runs) | 96–99 | 100 | 100 | 100 | 2.2–2.6 s | 30–80 ms | ~320 KB |
| Before, desktop | 59 | 94 | 100 | 100 | 0.8 s | very high | 853 KB |
| After, desktop | 100 | 100 | 100 | 100 | 0.7 s | 10 ms | 331 KB |

Home route First Load JS went from 215 KB to 106 KB. Scores on Vercel will differ a little, so re-run Lighthouse after deploying.

## Removed (with reasons)

- **Fake 0→100 loader.** It delayed the hero by about 4 s and locked scrolling.
- **LiquidEther WebGL fluid simulation.** It was the main performance cost, and the particle field replaces it.
- **GSAP, React Spring and parallax-js.** These competed with each other. The animations they powered have been rebuilt with CSS plus small hooks (see below), and Lenis remains for smooth scrolling.
- **Unused dependencies:** three, @react-three/*, Spline, MediaPipe, mathjs, lamina, lil-gui, countup.js, nice-color-palettes, three-addons, react-intersection-observer, lucide-react, @fontsource/inter, tailwindcss-3d, webpack-glsl-loader.
- **Unused components:** Character, FeaturedWork, Particles, Loaders, utils, GradualBlur, Skiggle.
- **`/about` route.** It was a template page that showed "SMATIK", and nothing linked to it. It now redirects to `/#about`.
- **Footer Instagram, TikTok and YouTube icons.** They actually linked to GitHub and LinkedIn. The real GitHub and LinkedIn links stay.
- **Global `user-select: none`.** Visitors can now select and copy text, including the email address.
- **Duplicate Inter `@import` from Google Fonts and missing Aeonik `@font-face` rules.**

## Original hero motion, rebuilt without GSAP or parallax-js

- **"SHIVAM" wordmark** with the letter-by-letter reveal, the portrait and both brush strokes in the original layout. It now plays as soon as the page loads, with no counter loader in front.
- **Mouse parallax** on four depth layers (wordmark 0.1, back stroke 0.2, front stroke 0.3, portrait 0.5), on desktop only. It's in `components/HeroMotion.jsx`.
- **Bottom line** that fades in over the first 300px of scroll.
- **Pinned sideways statement** "i don't just train models. i validate them.", where letters start scattered and settle as they cross the screen. It's in `components/HorizontalStatement.jsx`. It uses `position: sticky` and one scroll listener instead of ScrollTrigger.
- **Reduced motion:** with animations turned off, the hero is static and the statement becomes a normal wrapped heading.
- **Phones:** the old gyroscope tilt is not included. On iPhone it required asking for motion-sensor permission.
- **Portrait size:** capped at about 26rem wide, because the source image is only 426×585 and the old hero stretched it to about 52rem.
- **Hero copy:** the headline and calls to action moved into an intro block directly under the hero.

## Added

- `data/projects.js`, the single place to edit projects, images, extra GitHub rows and skills.
- **DataGenie AI** (github.com/shivamnsingh/DataGenie, live at datageniee.vercel.app) as a featured project.
- A real SmartCrop screenshot from the SmartCrop repository, plus repo links for SmartCrop and DataGenie.
- An "AI & LLM Engineering" skill group, taken from the DataGenie stack.
- Interactive 3D project cards, canvas particles, scroll reveals and a scroll-linked statement. All of them respect reduced motion.
- An accessible mobile menu (Escape closes it, focus is managed, scroll is locked), a skip link, active-section highlighting and a hide-on-scroll nav.
- SEO: canonical URL on shivammsingh.vercel.app (it was shivamnsingh.dev), a generated Open Graph image, robots.txt, sitemap.xml and Person JSON-LD.
- The theme now follows the system preference until the visitor picks one.

## Needs your input

- **Attrition Predictor, WheresMyMoneyGoing and AQI Forecasting.** I couldn't find their repositories, so their GitHub buttons point to your profile and they use placeholder covers. Their one-line descriptions only restate the project titles, so please check them. WheresMyMoneyGoing has no tech stack listed.
- **DataGenie screenshot.** Add one to `public/projects/` and set `image` in `data/projects.js`.
- **Unused files.** `public/Svg_Stroke.png`, `public/Vector 1.svg`, `public/arrow-right.svg` and the root `d7e3f658-….jpg` are no longer used, and you can delete them.

## Mobile pass

Tested at 320×568 (small Android / iPhone SE), 360×740, 390×844, 430×932, 844×390 (phone landscape) and 768×1024 (tablet). There is no horizontal scrolling at any of these sizes.

- **Hero on phones and tablets (portrait):** the wordmark is larger (25vw) and the portrait bigger, so the hero fills the screen instead of leaving empty bands above and below.
- **Hero in landscape and on short screens:** sizes are based on screen height so nothing is cut off. The caption text is hidden there because the intro right below repeats it.
- **Intro buttons:** full-width and stacked on phones, with the GitHub and LinkedIn icons on one row.
- **Areas of work:** the labels no longer break across lines.
- **Contact buttons:** "Say hello" and "WhatsApp" sit side by side, with the icons on a row below.
- **Tap targets:** the footer links, logo, nav links, email and scroll cue are now at least 44px tall.
- **Small text:** raised to at least 12px everywhere.
- **Pinned statement:** larger text on phones (minimum 4.25rem).
- **Lighthouse mobile after this pass:** Performance 97–99, Accessibility 100, Best Practices 100, SEO 100.
