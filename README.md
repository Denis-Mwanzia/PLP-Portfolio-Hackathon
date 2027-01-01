# Denis Mwanzia — Developer Portfolio

**Live site:** [denismwanzia.netlify.app](https://denismwanzia.netlify.app)

This repository contains the source code for my personal portfolio. I built it to introduce my work in full-stack development, practical AI, and IT/networking; show selected projects and qualifications; and make it easy to contact me.

The site is a responsive, single-page React application. It is built with Vite and deployed as a static site on Netlify. Project, skill, and profile content is kept separate from most of the presentation code so I can update the portfolio without rebuilding its section layouts.

## What visitors can explore

The page is organized into these sections:

1. **Hero** — introduction, profile image, social links, and a contact call to action.
2. **About** — background, selected career facts, and a downloadable CV.
3. **Skills** — expandable groups for frontend, backend, networking/IT, and tools.
4. **Qualification** — Education, Work, and Certifications tabs. Certificate cards can open a PDF preview, show credential details, and download the certificate.
5. **Services** — frontend engineering, backend/API, and networking/IT summaries with detail dialogs.
6. **Portfolio** — a project carousel with descriptions, outcomes, screenshots, technologies, and demo or source links. It supports arrow controls and swipe/drag navigation.
7. **Project callout and Contact** — a final invitation to get in touch, contact details, copy controls, and a message form.

Other interface details include responsive navigation, a light/dark theme preference saved in local storage, scroll progress and scroll-to-top controls, and motion that respects the visitor's reduced-motion preference. The page also includes a skip link, visible keyboard focus, accessible dialog labels, and form success/error feedback.

## Projects in the portfolio

The current showcase contains:

- **Kitui Reforest AI** — AI-assisted tree recommendations and a restoration map with GIS, NDVI, weather, and planting records.
- **Tuko Maji** — a MERN application for reporting, verifying, assigning, and tracking water repairs.
- **Sentiment Analysis of Customer Reviews** — a comparison of Naive Bayes and SVM models for classifying customer feedback.
- **Mwananchi E-store** — a Django and MySQL online store connected to the customer-review sentiment project.
- **This portfolio** — this React and Vite website.

The project entries include the work's context, my role, approach, outcome, date, technologies, and available links.

## Technology and architecture

- **UI:** React 18, Styled Components, and global CSS design tokens.
- **Build and local server:** Vite 5.
- **Motion and interaction:** Framer Motion and React Icons.
- **Metadata:** React Helmet Async, including page/social metadata and Person structured data.
- **Static hosting:** Netlify.
- **Image processing:** Sharp, used by the optional asset optimization script.

`src/App.jsx` composes the page from section components. `src/components/sections/` contains the portfolio sections, while reusable page-level UI such as scroll progress and scroll-to-top controls lives in `src/components/ui/`. Theme state is provided by `src/context/ThemeContext.jsx`. Static images, the resume, and certificate PDFs are served from `public/assets/`.

There is no application API or database in this repository. The contact form submits to Formspree, and the portfolio's PDFs and images are static assets.

## Run locally

### Requirements

- Node.js 20.9 or newer (required by the installed Sharp version)
- npm

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build and preview

Create a production build and serve it locally:

```bash
npm run build
npm run preview
```

Vite writes the static production site to `dist/`; the preview server uses port `4173`.

## Deploy

The root `netlify.toml` configures Netlify to:

- use Node.js 20;
- run `npm run build`;
- publish `dist/`;
- route page requests back to the single-page app; and
- set security headers and long-lived caching for `/assets/*`.

Connect this repository to Netlify to deploy using that configuration.

The canonical URL and SEO metadata use `VITE_SITE_URL` when it is set. If unset, the site falls back to `https://denismwanzia.netlify.app`. Set `VITE_SITE_URL` to the public site URL in the build environment if deploying to a different domain. Values prefixed with `VITE_` are included in browser code; do not put secrets in them.

## Updating the portfolio

- **Profile, social links, and project entries:** `src/utils/constants.js`
- **Skills:** `skillGroups` in `src/components/sections/Skills.jsx`
- **Certificate titles, issuers, dates, credential IDs, skills, and PDF paths:** `CERTIFICATES_DATA` in `src/components/sections/CertificationsShowcase.jsx`
- **Section content and behavior:** `src/components/sections/`
- **Global colors, typography, and responsive styles:** `src/index.css`
- **Theme initialization and persistence:** `src/context/ThemeContext.jsx`
- **Contact form endpoint:** `src/components/sections/Contact.jsx`. The current form uses Formspree; update the endpoint if adapting the site for another owner.
- **Profile/project images, resume, favicon, and social preview:** `public/`
- **Certificate PDFs:** `public/assets/certificates/`

Static asset paths are referenced from the site root, for example `/assets/resume.pdf`.

## Optimize image assets

Run:

```bash
npm run optimize:assets
```

The script in `scripts/optimize-assets.mjs` uses Sharp to resize and recompress the configured images in `public/assets/` and regenerates `public/assets/og-image.jpg`. **It replaces the configured source images in place**, so back them up first if the originals need to be preserved.

## Tests

No automated test suite is configured yet. The current `npm test` script prints a notice and exits successfully; it does not run tests.
