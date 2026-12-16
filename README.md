# Ikram Ul Haq — Personal Portfolio

A responsive, recruiter-focused single-page portfolio for **Ikram Ul Haq**, a Brighton-based Product Owner and Business Analyst specialising in FinTech, payments, digital product delivery and applied data analytics.

The site is designed to help hiring managers quickly understand verified experience, measurable impact, delivery approach and selected case studies — supported by an original interactive 3D hero visual.

## Original Design Statement

This project is an original design and implementation built from scratch. No source code, layout, copy, illustrations, avatars or assets were copied, forked or extracted from any reference portfolio.

The visual identity pairs an editorial “delivery ledger” aesthetic with a dark navy product-constellation hero, a dark technical engineering band and warm off-white content sections:

- **Hero visual:** an original abstract 3D model built from Three.js primitives (an icosahedral product/data core connected to five orbiting delivery nodes: Discovery, Requirements, Design, Engineering and Outcomes). As the visitor begins scrolling, the separated orbits converge into a single aligned delivery plane; a hand-built SVG fallback renders while WebGL loads or if it is unavailable.
- **Signature journey system:** a slim 7-stage progress pathway (*Discover → Define → Align → Build → Validate → Release → Learn*) below the navbar on tablet/desktop and a compact stepper with a jump menu on mobile. The *Learn* stage links to Writing & Analysis.
- **Writing & Analysis:** curated essays from Substack and Medium with topic and platform filters, cross-post links and original typographic cards (no external images or layout shift).
- **Working with Engineering:** an interactive five-stage explorer pairing collaboration explanations with original SVG/DOM artifacts (dependency map, behaviour specification, Given/When/Then scenarios, validation checklist and release-readiness loop).
- **Technical case studies:** category filters and a four-tab structure (*Overview → Technical Approach → Artifacts → Outcomes*), including a six-stage sanitized Visa+ delivery flow and an applied-ML methodology explorer with an accessible SVG model-comparison chart and data-table alternative.
- **Typography:** self-hosted Fraunces (editorial display), Inter (UI and body) and IBM Plex Mono (labels, indices, technical metadata and metrics).
- **Iconography:** Lucide icons plus lightweight inline brand-mark SVGs for LinkedIn and GitHub.
- **Motion:** restrained scroll reveals, state transitions and pointer parallax using Motion, all respecting `prefers-reduced-motion`.

## Technology Stack

- **Framework:** React 19 + TypeScript (strict mode)
- **Build tool:** Vite 8
- **Styling:** Tailwind CSS 4 (CSS-first `@theme` tokens in `src/index.css`)
- **Animation:** Motion (`motion/react`)
- **3D:** Three.js with `@react-three/fiber` and `@react-three/drei` (lazy-loaded)
- **Icons:** Lucide React + custom inline SVG brand marks
- **Linting:** Oxlint
- **Fonts:** Self-hosted WOFF2 subsets (no external font requests)

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (developed and verified on Node.js 24)
- npm 10+

### Local Installation and Development

```bash
# Clone the repository
git clone https://github.com/Ikram-Awan/ikram-ul-haq-portfolio.git
cd ikram-ul-haq-portfolio

# Install dependencies
npm install

# Start the local development server
npm run dev
```

Open the URL printed in your terminal (by default `http://localhost:5173`).

### Linting and Production Build

```bash
# Run static analysis / lint checks
npm run lint

# Type-check and build the production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

## Project Structure

```text
public/
  favicon.svg              Original geometric core/node favicon
  og-image.png             1200×630 social preview image
  robots.txt               Crawler policy
scripts/
  og-image-source.svg      Editable source artwork for the OG image
src/
  assets/fonts/            Self-hosted WOFF2 files and OFL licences
  components/
    artifacts/             Original SVG/DOM diagrams, flows, checklists and ML chart
    hero/                  Hero section, lazy 3D wrapper, SVG fallback, R3F scene
    journey/               7-stage sticky journey bar (desktop pathway + mobile stepper)
    layout/                Sticky navbar (with mobile menu) and footer
    sections/              Impact, About, WorkingWithEngineering, Experience,
                           CaseStudies, Writing, Skills, Education,
                           OutcomesAndRecap, Contact
    ui/                    Reveal animation, SectionHeading, ExternalLink, BrandIcons
  data/
    portfolio.ts           Single source of truth for portfolio content
    writing.ts             Curated publication profiles and verified articles
  hooks/
    useActiveSection.ts    IntersectionObserver-based navigation highlighting
    useJourneyProgress.ts  Scroll-linked journey stage and progress tracking
    useWebGLSupport.ts     Cached WebGL capability detection
  App.tsx                  Page composition and skip link
  index.css                Font faces, design tokens, base styles, utilities
```

## Editing Content

Almost all text, links, metrics, roles, case studies, skills and education entries live in **`src/data/portfolio.ts`**.

- **Profile and links:** edit `profile` (email, LinkedIn, GitHub, location, specialisms).
- **Navigation:** edit `navLinks` (keep `id` values aligned with section `id` attributes in `src/App.tsx` / `src/components/sections/`).
- **Journey stages:** edit `journeyStages` (keep `target` values aligned with section `id` attributes).
- **Selected Impact:** edit `impactMetrics` (including employer/role attribution shown on selection).
- **Working with Engineering:** edit `engineeringStages` and their structured artifact payloads.
- **Experience:** edit `experience` (dates, titles, highlights and focus tags).
- **Case studies:** edit `caseStudies` (Overview, Technical Approach, Artifacts and Outcomes data). Deep links such as `#case-bnpl-predictor` open the matching case study automatically. Model-comparison figures come from the public BNPL dissertation repository README.
- **Skills / Education / Certifications:** edit `skillGroups`, `education` and `professionalDevelopment`.
- **SEO and social metadata:** update `<title>`, `<meta name="description">` and Open Graph tags in `index.html`. After deploying to a custom domain or Vercel URL, set absolute `og:url` and `og:image` URLs in `index.html` so all social crawlers resolve the preview image reliably.

### Updating Writing & Analysis

Articles and publication profiles live in **`src/data/writing.ts`** as a curated TypeScript collection. The site never scrapes feeds in the browser and never renders fabricated fallback articles.

To add a newly published article:

1. Open the article on Substack or Medium and copy its exact title, canonical URL and publication date.
2. Add a new object to `writingArticles` in `src/data/writing.ts`:

   ```ts
   {
     id: 'unique-url-safe-id',
     title: 'Exact article title',
     platform: 'Substack', // or 'Medium'
     url: 'https://ikramawan.substack.com/p/your-article-slug',
     publishedAt: '2026-12-16', // ISO YYYY-MM-DD for <time dateTime>
     dateLabel: '16 Dec 2026',  // human-readable label
     category: 'Technology & FinTech', // 'Technology & FinTech' | 'AI & Data' | 'Geopolitics'
     summary: 'One or two factual sentences based on the actual article content.',
     tags: ['Digital Payments', 'FinTech'],
     // Optional when the same essay is cross-posted on the other platform:
     // alsoOn: { platform: 'Medium', url: 'https://medium.com/@ikramulhaqse/...' },
   }
   ```

3. Keep cross-posted essays as a single entry using `alsoOn` so the index never shows duplicates.
4. If you change publication handles or profile URLs, update `publicationProfiles` in the same file.

To refresh the curated list from the public feeds at authoring time, you can inspect `https://ikramawan.substack.com/feed` and `https://medium.com/feed/@ikramulhaqse`, verify each article manually, and add it using the steps above.

### Adding a CV Download Button (Optional)

No CV file is included by default, so no download button is rendered. If you want to publish a CV:

1. Place the real PDF in `public/`, for example `public/ikram-ul-haq-cv.pdf`.
2. Add an anchor in `src/components/hero/Hero.tsx` pointing to `/ikram-ul-haq-cv.pdf` with the `download` attribute.

## Environment Variables

This site is fully static and requires **no environment variables**, API keys or backend services.

- There is no contact form backend; contact uses a direct `mailto:` link plus real LinkedIn and GitHub links.
- No analytics scripts are included. If you add privacy-friendly analytics later, supply your own IDs via environment variables and never commit real `.env` files (`.env` and `.env.*` are git-ignored).

## Deployment to Vercel

The project uses standard Vite defaults and deploys to Vercel with zero custom build configuration:

1. Push the repository to GitHub (`Ikram-Awan/ikram-ul-haq-portfolio`).
2. In the [Vercel dashboard](https://vercel.com/new), choose **Add New… → Project** and import the repository.
3. Vercel auto-detects **Vite**. Confirm the defaults:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**. No environment variables are needed.
5. (Optional) After deployment, update `og:url` and `og:image` in `index.html` to your live Vercel or custom domain URL and redeploy.

To regenerate `public/og-image.png` after editing `scripts/og-image-source.svg`, run:

```bash
npx -y sharp-cli -i scripts/og-image-source.svg -o public/og-image.png
```

## Asset and Dependency Licensing

- **Original graphics:** the favicon, 3D product-constellation scene, SVG fallback, CSS grid textures and OG artwork were created specifically for this project.
- **Fonts (SIL Open Font License 1.1):** Fraunces, Inter and IBM Plex Mono are self-hosted under the SIL OFL 1.1. Licence texts are included in `src/assets/fonts/licenses/`.
- **Icons:** [Lucide](https://lucide.dev/) is used under the ISC licence. LinkedIn and GitHub marks are used solely to identify links to those services and remain trademarks of their respective owners.
- **Key runtime dependencies:** React and React DOM (MIT), Motion (MIT), Three.js (MIT), `@react-three/fiber` (MIT), `@react-three/drei` (MIT), Tailwind CSS (MIT). No trial, Club-only or restricted plugins are used.

## Accessibility and Reduced Motion

- Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`) and logical `h1` → `h2` → `h3` → `h4` heading hierarchy.
- Skip-to-content link for keyboard and screen-reader users.
- Visible `:focus-visible` indicators with high-contrast teal outlines on both dark and light surfaces.
- Colour contrast meeting WCAG 2.2 AA for text and interactive controls.
- Keyboard-accessible sticky navigation, focus-trapped mobile menu (`Escape` closes and restores focus), WAI-ARIA accordion patterns (`Enter`/`Space` toggles, `ArrowUp`/`ArrowDown`/`Home`/`End` move between headers), and WAI-ARIA tablists for the engineering explorer, case-study panels, Visa+ flow and ML pipeline (`ArrowLeft`/`ArrowRight` or `ArrowUp`/`ArrowDown`, `Home`/`End`, `Tab` into panel).
- The SVG model-comparison chart includes an accessible text summary and a toggleable exact data table.
- External links open in new tabs with `rel="noopener noreferrer"` and screen-reader-only “(opens in a new tab)” announcements.
- **Reduced motion:** when `prefers-reduced-motion: reduce` is enabled:
  - Smooth scrolling and CSS keyframe animations are disabled.
  - Scroll reveals render immediately without transforms.
  - The 3D canvas switches to `frameloop="demand"` (a static composed frame with no ambient or pointer animation).
- **WebGL fallback:** if WebGL is unavailable, fails to initialise, or the context is lost, an accessible original SVG diagram is displayed instead.
- No scroll hijacking, autoplay audio, preloader gates, hover-only content, or published telephone number.
