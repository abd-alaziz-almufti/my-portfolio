# Abdalaziz Almufti — Portfolio

Personal portfolio of Abdalaziz Almufti, a backend-focused full stack developer (Laravel, Next.js) based in Gaza.
It presents HealthyLife AI, a production SaaS platform for nutrition specialists, along with other selected projects, experience, skills, and certifications.

**Live site:** https://abdalaziz-almufti.is-a.dev

## Features

- Bilingual: English (`/`) and Arabic (`/ar`)
- One visual idea: the layer behind. The page is a set of light sheets over one dark layer, and the apricot piece is always the backend: in the logo, behind the headline and in every project cover
- An illustrated cover for each project (`public/images/covers`) that shows what the project does; real screens are on its case study page
- Motion that starts after the page is usable, and stays off for visitors who prefer reduced motion. Project covers glide from the card to their page where the browser supports view transitions
- A case study page per featured project (`/work/<slug>` and `/ar/work/<slug>`), with real screenshots and code excerpts
- A page per service (`/services/<slug>` and `/ar/services/<slug>`): what the client gets, how long it takes, how it goes, and answers to common questions
- SEO: sitemap with language alternates, a share image per page, structured data, and a redirect from the site's first address
- A plain-text summary for AI assistants at `/llms.txt`, built from the same words as the pages
- Search engines that support IndexNow are told about every production deployment (`.github/workflows/indexnow.yml`)
- Downloadable CV (`public/Abdalaziz_Almufti_CV.pdf`)

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP and Lenis (smooth scroll). Typefaces: Almufti Sans (Mona Sans, cut down to what the site uses) for Latin and Alexandria for Arabic, both self-hosted in `app/fonts`.

## Project structure

```
app/
  (en)/            English pages
  (ar)/ar/         Arabic pages
  components/      One file per section (Hero, About, Work, ...), put together in PortfolioPage, CaseStudyPage,
                   ServicePage and ServicesPage
  content.ts       Home page copy, links, and project data (English and Arabic)
  case-studies.ts  Copy of the project pages (English and Arabic)
  services.ts      Copy of the service pages (English and Arabic)
  globals.css      Colours, type and layout; the colours are at the top
  lib/motion.ts    Scroll and pointer effects
  lib/seo.ts       Titles, descriptions, share previews and structured data
public/            Images, share images, CV
```

To change text, projects, or links, edit `app/content.ts`, `app/case-studies.ts` and `app/services.ts`. When a page changes, update its date (`updated`, or `HOME_UPDATED` for the home page): the sitemap uses it.

What a service includes and how many days it takes also appear on its Khamsat or BrightGaza listing. Change both together. Prices are only on the listings.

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
