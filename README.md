# Abdalaziz Almufti — Portfolio

Personal portfolio of Abdalaziz Almufti, a backend-focused full stack developer (Laravel, Next.js) based in Gaza.
It presents HealthyLife AI, a production SaaS platform for nutrition specialists, along with other selected projects, experience, skills, and certifications.

**Live site:** https://abdalaziz-almufti.is-a.dev

## Features

- Bilingual: English (`/`) and Arabic (`/ar`)
- One visual idea: the kashida, the stroke that joins Arabic letters, runs behind the portrait, behind every project and out of each heading
- Motion that starts after the page is usable, and stays off for visitors who prefer reduced motion
- A case study page per featured project (`/work/<slug>` and `/ar/work/<slug>`), with real screenshots and code excerpts
- SEO: sitemap with language alternates, a share image per page, structured data, and a redirect from the site's first address
- Search engines that support IndexNow are told about every production deployment (`.github/workflows/indexnow.yml`)
- Downloadable CV (`public/Abdalaziz_Almufti_CV.pdf`)

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP and Lenis (smooth scroll). Typeface: Readex Pro, self-hosted in `app/fonts`.

## Project structure

```
app/
  (en)/            English pages
  (ar)/ar/         Arabic pages
  components/      UI components (PortfolioPage, CaseStudyPage, Stage, Navbar, ...)
  content.ts       Home page copy, links, and project data (English and Arabic)
  case-studies.ts  Copy of the project pages (English and Arabic)
  lettering.ts     The name and the mark as outlines
  globals.css      Colours, type and layout
  lib/motion.ts    Scroll and pointer effects
  lib/seo.ts       Titles, descriptions, share previews and structured data
public/            Images, share images, CV
```

To change text, projects, or links, edit `app/content.ts` and `app/case-studies.ts`. When a project page changes, update its `updated` date: the sitemap uses it.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Deployment

Deployed on Vercel. A `netlify.toml` is also included for Netlify builds.

Keep `public/google*.html` and `public/89ef7a130dcd8201298bdf7a9449dce1.txt`: they prove ownership of the site to Google Search Console and IndexNow.

## Contact

abedalmufti@gmail.com · [LinkedIn](https://www.linkedin.com/in/abdalaziz-almufti-a6a9a53a9/) · [GitHub](https://github.com/abd-alaziz-almufti)
