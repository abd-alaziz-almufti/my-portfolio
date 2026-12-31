import { links, type Lang } from "./content";
import type { CaseSection } from "./case-studies";

/**
 * One page per service: /services/<slug> and /ar/services/<slug>, and the list at /services.
 * What is included, the extras and the days come from the listings on Khamsat and BrightGaza, so
 * change them together. Prices live there only. Every "I did this" was checked against the code
 * of the project it names: keep it that way when editing.
 */

export type ServiceGroup = "build" | "ai" | "launch";

export type Service = {
  slug: string;
  /** Date the page content last changed (YYYY-MM-DD). Feeds the sitemap and structured data. */
  updated: string;
  /** The shelf it sits on, on the services page. */
  group: ServiceGroup;
  metaTitle: string;
  metaDescription: string;
  title: string;
  /** Short name for breadcrumbs, cards and links from other pages. */
  shortTitle: string;
  /** One line for cards and lists. */
  summary: string;
  lead: string;
  facts: { label: string; value: string }[];
  includes: string[];
  steps: { title: string; text: string }[];
  /** What the work taught him: the part no other page can copy. */
  sections: CaseSection[];
  extras?: string[];
  faq: { question: string; answer: string }[];
  /** Slugs of the case studies that show this at work. */
  proof: string[];
  /** Where it can also be ordered. */
  order?: { label: string; url: string };
};

const khamsat = (path: string) => ({ label: "اطلبها عبر خمسات", url: `https://khamsat.com/${path}` });
const brightGaza = (id: number, label = "Order on BrightGaza") => ({
  label,
  url: `https://brightgaza.com/en/services/${id}`,
});
const VIA_BRIGHTGAZA = "اطلبها عبر BrightGaza";

const ASSISTANT_CODE = `${links.github}/my-portfolio/blob/main/app/api/assistant/route.ts`;

const rowLevelSecurity = `alter table public.orders enable row level security;

create policy "Customers read their own orders"
  on public.orders
  for select
  to authenticated
  using ((select auth.uid()) = user_id);`;

/* ---------- English ---------- */

const en: Service[] = [
  {
    slug: "laravel-backend",
    updated: "2026-12-27",
    group: "build",
    metaTitle: "Laravel backend & REST API development | Abdalaziz Almufti",
    metaDescription:
      "A Laravel REST API with a clean database, roles, automated tests and docs, from the founder of HealthyLife AI. 8 to 12 endpoints take about 4 days.",
    title: "Laravel backend and REST API development",
    shortTitle: "Laravel backend & API",
    summary: "The database, the API and the tests behind your web or mobile app.",
    lead: "I build the part that works behind your website or app: a clean database, a documented Laravel REST API, sign-in and roles, and automated tests. A focused backend of 8 to 12 endpoints takes about 4 days.",
    facts: [
      { label: "Timeline", value: "About 4 days for 8 to 12 endpoints" },
      { label: "Built with", value: "Laravel, MySQL or PostgreSQL, PHPUnit" },
      { label: "You receive", value: "The repository, its tests and API docs" },
    ],
    includes: [
      "A clean relational database, with migrations and seeders",
      "REST endpoints with validation, clear errors and pagination",
      "Sign-in, roles and permissions",
      "Background jobs for anything slow, such as email and reports",
      "Automated tests on the main business logic",
      "API docs your frontend team can use from day one",
    ],
    steps: [
      { title: "We agree in writing", text: "You send the idea or a feature list. I answer with a data model and an endpoint list, and we settle both before any code." },
      { title: "You follow the work", text: "The code grows in a repository you can open from day one, and the first working endpoints come early." },
      { title: "Tests and docs come with it", text: "They are written along with the code, so your frontend team never has to guess." },
      { title: "Launch and handover", text: "I deploy it, then hand over the code and the docs. All of it is yours." },
    ],
    sections: [
      {
        id: "two-checks",
        heading: "Two checks before anyone sees a record",
        body: [
          "In HealthyLife AI many clinics share one database, so one forgotten filter could show a patient's file to the wrong clinic. That filter is written once and added to every query automatically.",
          "Laravel has a catch here. It can load the record named in the address before it knows who is asking, and then the filter has nobody to filter for. So those endpoints check the owner a second time and answer with a 404, and a set of tests signs in as one clinic and tries to open another's patients.",
        ],
      },
      {
        id: "tests",
        heading: "What the tests are for",
        body: [
          "HealthyLife AI has more than 1,500 automated tests. They run on every pull request, on the same database engine as production, so a mistake shows up before it reaches a user. A small backend needs far fewer. The idea is the same: the rules your business depends on are checked by code, every time.",
        ],
      },
    ],
    faq: [
      {
        question: "How long does a Laravel backend take?",
        answer: "A focused backend of 8 to 12 endpoints takes about 4 days. For anything larger you get a written estimate once we have agreed the data model and the endpoint list.",
      },
      {
        question: "Can you work on a Laravel project that already exists?",
        answer: "Yes. I add features, or fix a single bug. For a bug I reproduce it, explain the cause in plain words, and deliver the fix with a test that keeps it from coming back, where the project allows one.",
      },
      {
        question: "Do you build the frontend too?",
        answer: "Yes, when it belongs to the same system: I build dashboards with Next.js or Filament on top of the API. If you have your own web or mobile team, the API docs are written for them.",
      },
      {
        question: "Who owns the code?",
        answer: "You do. You receive the repository, the tests and the docs, and your team can continue without me.",
      },
    ],
    proof: ["healthylife-ai", "real-estate-saas"],
    order: brightGaza(938),
  },
  {
    slug: "saas-mvp",
    updated: "2026-12-27",
    group: "build",
    metaTitle: "SaaS MVP in Laravel & Next.js | Abdalaziz Almufti",
    metaDescription:
      "From an idea to a SaaS your first customers can sign in to: accounts, an admin dashboard and private data per company. Up to 6 core screens in 3 weeks.",
    title: "SaaS MVP development, from idea to first customers",
    shortTitle: "SaaS MVP",
    summary: "Accounts, your core workflow and an admin dashboard, live on your server.",
    lead: "I turn an idea into a SaaS your first customers can sign in to: the database, the API, the web app and the admin dashboard, built with Laravel and Next.js by one developer who answers for all of it. An MVP of up to 6 core screens takes about 3 weeks.",
    facts: [
      { label: "Timeline", value: "About 3 weeks for up to 6 core screens" },
      { label: "Built with", value: "Laravel, Next.js or Filament, MySQL or PostgreSQL" },
      { label: "You receive", value: "A live product, its code and its docs" },
    ],
    includes: [
      "Sign-up, sign-in and user roles",
      "Your core workflow as real, working screens",
      "An admin dashboard for users, data and settings",
      "Private data for each company, if your product serves many",
      "A documented API, ready for a mobile app later",
      "Automated tests on the main features, and launch on your server",
    ],
    steps: [
      { title: "Cut it to the core", text: "You tell me the idea. We pick the one workflow that proves it, in 6 screens at most, and write the rest down for later." },
      { title: "Agree on the data", text: "Who the users are, what each of them owns and who may see what. All of it in writing before the code." },
      { title: "Build in the open", text: "You follow the code in a repository and try the screens as they are finished." },
      { title: "Launch and learn", text: "It goes live on your server, and what your first customers ask for decides what comes next." },
    ],
    sections: [
      {
        id: "isolation",
        heading: "Many customers, one system, no leaks",
        body: [
          "A SaaS usually keeps all its customers in one database. In QAWAMIX, the real estate platform I built with a partner, the rule that separates companies was written once and applied to twelve models, from leases to expenses, and every new record got its company automatically. Nobody has to remember it when they add a feature.",
        ],
      },
      {
        id: "scope",
        heading: "What I cut from my own product",
        body: [
          "HealthyLife AI began as an app for individuals. After interviews with four nutritionists it changed: specialists pay, and their patients follow the plans. When the team shrank I dropped the desktop app, and AI suggestions with scientific references were left for after launch.",
          "It is live today because of what was left out, and I will ask you the same questions about yours.",
        ],
      },
    ],
    faq: [
      {
        question: "How long does a SaaS MVP take?",
        answer: "About 3 weeks for up to 6 core screens or features. Send me the idea first, and I'll tell you whether it fits or estimate its real size.",
      },
      {
        question: "How do you keep each customer's data separate?",
        answer: "With one rule in the data layer that adds the customer's id to every query, a second ownership check where a record is opened from its address, and tests that sign in as one customer and try to read another's data.",
      },
      {
        question: "Can a mobile app be added later?",
        answer: "Yes. The web app and a mobile app use the same documented API. HealthyLife AI works this way: one Laravel API serves its Next.js dashboard and its Flutter app.",
      },
      {
        question: "Can customers pay inside the product?",
        answer: "Yes, payments can be part of the scope. In the first version of QAWAMIX, a real estate platform, renters paid through Stripe, and their request was created only after the payment was confirmed.",
      },
    ],
    proof: ["healthylife-ai", "real-estate-saas"],
    order: brightGaza(1069),
  },
  {
    slug: "landing-page",
    updated: "2026-12-27",
    group: "build",
    metaTitle: "Landing page design & development | Abdalaziz Almufti",
    metaDescription:
      "A fast landing page drawn around your business, not a template: up to 5 sections, contact buttons, basic SEO and the full source code. Ready in 3 days.",
    title: "Landing page design and development",
    shortTitle: "Landing page",
    summary: "One fast page that turns a visitor into a message.",
    lead: "I design and build one page that explains what you offer and makes it easy to reach you. It is drawn around your business, not cut from a template, and it starts from the phone screen. Up to 5 sections, ready in 3 days.",
    facts: [
      { label: "Timeline", value: "3 days for up to 5 sections" },
      { label: "Languages", value: "Arabic, English or both" },
      { label: "You receive", value: "The page and its full source code" },
    ],
    includes: [
      "Up to 5 sections: opening, services, benefits, testimonials and contact",
      "A design in your colours that starts from the phone",
      "Contact or booking buttons where visitors look for them",
      "Basic SEO: title, description and fast loading",
      "A preview link, so you review the page before delivery",
      "The source code as a ZIP, and 2 free changes",
    ],
    steps: [
      { title: "You tell me about the business", text: "What you offer, who it is for and what a visitor should do." },
      { title: "I suggest the sections", text: "In an order that leads to that one action." },
      { title: "I design and build", text: "You get a preview link you can open on your phone." },
      { title: "Your notes, then the files", text: "I apply your notes and hand over the full code." },
    ],
    sections: [
      {
        id: "speed",
        heading: "What makes a page open fast",
        body: [
          "This site is my own test bench. The words can be read from the first moment, the animation library waits until you move, pictures load as you reach them, and the fonts were cut down to the letters the site uses: 61 KB for Latin and 27 KB for Arabic.",
          "Google's page checker, Lighthouse, gives it 100 out of 100 for SEO, accessibility and best practices (December 2026).",
        ],
      },
      {
        id: "one-job",
        heading: "One page, one request",
        body: [
          "A landing page asks for one thing: a message, a booking or a call. I ask you which one before I design, then every section leads to it. What doesn't help comes off the page.",
        ],
      },
    ],
    extras: [
      "One more section",
      "A version of the page in the other language",
      "A contact or booking form that sends you its messages",
      "The page put online and connected to your domain",
    ],
    faq: [
      {
        question: "What do you need from me?",
        answer: "What your business does and for whom, your logo and colours if you have them, and how you want customers to reach you. Quick notes are enough.",
      },
      {
        question: "Can I edit the page later?",
        answer: "Yes. You get the full source in HTML, CSS and JavaScript, ready for any host.",
      },
      {
        question: "Will it appear on Google?",
        answer: "It will be ready for Google: a proper title and description, a clean structure and fast loading. Its position also depends on your competition and on who links to you, so nobody can honestly promise you a rank.",
      },
      {
        question: "Can you put it online for me?",
        answer: "Yes, as an extra. I upload it and connect your domain, and the hosting stays in your name.",
      },
    ],
    proof: ["healthylife-ai"],
  },
  {
    slug: "ai-chatbot",
    updated: "2026-12-27",
    group: "ai",
    metaTitle: "AI chatbot for your website | Abdalaziz Almufti",
    metaDescription:
      "A ChatGPT or Claude chatbot that answers your visitors from information you approve, on Laravel, PHP or WordPress. The basic version is ready in 2 days.",
    title: "An AI chatbot that answers your website's visitors",
    shortTitle: "AI chatbot",
    summary: "Answers your visitors from your own information, day and night.",
    lead: "I add a chat window to your website that answers visitors from the information you approve, using ChatGPT or Claude. It works on Laravel, PHP and WordPress sites, and the basic version is ready in 2 days.",
    facts: [
      { label: "Timeline", value: "2 days for the basic version" },
      { label: "Works on", value: "Laravel, PHP and WordPress" },
      { label: "You receive", value: "The installed chatbot, its code and a guide" },
    ],
    includes: [
      "One chat window that appears on every page of your site",
      "Up to 10 questions and answers, in a file you can edit yourself",
      "A connection to ChatGPT or Claude with an API key from your account",
      "Installation on your site, tested with real customer questions",
      "All of the code, and a short PDF guide",
      "One free change after delivery",
    ],
    steps: [
      { title: "Your customers' questions", text: "You send your site's address and what customers ask you every day." },
      { title: "Build and connect", text: "I build the window, give it your information, and connect it without disturbing your site." },
      { title: "Test", text: "I ask it real questions, including some it should decline." },
      { title: "Handover", text: "It runs on your site, and you get a short explanation of how to edit its answers." },
    ],
    sections: [
      {
        id: "try-it",
        heading: "Try one now",
        body: [
          "The button in the corner of this page opens an assistant I built for this site. It answers only from what is written here.",
          "If the first AI model is slow or down, it tries a second one, then another provider. If none of them answers, it replies from the site's own words instead of showing an error. Its code is public.",
        ],
        link: { label: "The assistant's code on GitHub", url: ASSISTANT_CODE },
      },
      {
        id: "limits",
        heading: "What it says when it doesn't know",
        body: [
          "A chatbot that guesses can cost you a customer. Mine is told to answer from your information only, to say so when the answer isn't there, and to point the visitor to you. AI can still word something badly, so I test it with questions it should refuse, and you can edit its answers at any time.",
        ],
      },
    ],
    extras: [
      "10 more questions and answers",
      "Your colours and logo in the chat window",
      "English and Arabic together, so it replies in the visitor's language",
      "Answers drawn from the text of 5 pages of your site",
      "A password-protected page with every conversation, and export to CSV",
    ],
    faq: [
      {
        question: "Which websites does it work on?",
        answer: "Laravel, PHP and WordPress. If yours is built with something else, send me the address and I'll tell you.",
      },
      {
        question: "What does it cost to run?",
        answer: "You pay the AI provider directly, by usage, with an API key from your own account. The chatbot itself is a one-time job, not a subscription.",
      },
      {
        question: "What happens if ChatGPT or Claude is down?",
        answer: "The visitor sees a suitable message, and your site keeps working as usual.",
      },
      {
        question: "Can it answer in Arabic and English?",
        answer: "Yes. The basic version speaks one language, and the second can be added so it replies in the language of the visitor.",
      },
    ],
    proof: ["ai-expense-manager", "healthylife-ai"],
  },
  {
    slug: "ai-integration",
    updated: "2026-12-27",
    group: "ai",
    metaTitle: "Add ChatGPT or Claude to your web app | Abdalaziz Almufti",
    metaDescription:
      "One AI feature inside the dashboard you already use: product descriptions, summaries, message sorting or reply drafts. You approve before anything goes out.",
    title: "Add a ChatGPT or Claude feature to your web app",
    shortTitle: "AI features",
    summary: "One button that writes, sums up or sorts, inside your own dashboard.",
    lead: "I add one AI feature to the Laravel or Next.js system you already have: a button that writes a product description, sums up a report, sorts messages or drafts a reply. The result arrives as a draft, and nothing is published before you approve it. One feature takes 3 to 6 days.",
    facts: [
      { label: "Timeline", value: "3 to 6 days for one feature" },
      { label: "Works with", value: "Laravel, Next.js and Node.js" },
      { label: "You receive", value: "The feature, its code, its prompt and a guide" },
    ],
    includes: [
      "One feature of your choice, as a button in the dashboard you already use",
      "Results that arrive as a draft you edit and approve",
      "Your API key kept on the server, never in the browser",
      "A time limit on every request, and a clear message when the AI is down",
      "The prompt itself, so you can adjust it later",
      "The code with comments, and a short guide",
    ],
    steps: [
      { title: "We choose the feature", text: "Where the button goes, and what a good result looks like." },
      { title: "I write the instructions", text: "And try them on examples from your data until they give you what you want." },
      { title: "I connect it", text: "Without touching the rest of your system." },
      { title: "We try it together", text: "Then I hand over the code and the guide." },
    ],
    sections: [
      {
        id: "features",
        heading: "Features to choose from",
        points: [
          { lead: "Product descriptions", text: "Ready text from the product's name and specifications." },
          { lead: "Summaries", text: "A long report or text in a few lines." },
          { lead: "Message sorting", text: "Every customer message labelled by type, so the right person sees it first." },
          { lead: "Reply drafts", text: "An answer to the customer that you review before sending." },
        ],
      },
      {
        id: "checks",
        heading: "Why code checks the answer",
        body: [
          "In HealthyLife AI a language model writes a weekly note about each patient. Before the nutritionist sees it, code compares it with the patient's real figures. A number that isn't there, or a claim that the weight fell when it rose, gets the note refused. After a second failed try, a fixed template is used instead.",
          "Your feature gets the same treatment, sized to what a mistake would cost: a strict format, checks in code, and a person who approves.",
        ],
      },
      {
        id: "privacy",
        heading: "What leaves your system",
        body: [
          "Only what the feature needs. In the expense manager I built, the model receives category names and totals. It never sees the individual transactions or who the user is.",
        ],
      },
    ],
    extras: [
      "A second feature in another place in your system",
      "One run over your existing data, up to 1,000 products or messages",
      "A log of every request with its cost, and a monthly cap that stops the feature",
      "Results in Arabic and English, following the language of the content",
    ],
    faq: [
      {
        question: "Who pays for ChatGPT or Claude?",
        answer: "You do, directly to the provider, with an API key from your account. A monthly cap can be added so the cost never surprises you.",
      },
      {
        question: "Can the AI publish something by itself?",
        answer: "No. The result is a draft inside your dashboard, and someone on your side edits or approves it.",
      },
      {
        question: "Which suits me better, ChatGPT or Claude?",
        answer: "Both do these features well. I try your real examples, and we judge the results together.",
      },
    ],
    proof: ["ai-expense-manager", "healthylife-ai"],
    order: brightGaza(1068),
  },
  {
    slug: "lovable-bolt-app-review",
    updated: "2026-12-27",
    group: "launch",
    metaTitle: "Lovable & Bolt app security review | Abdalaziz Almufti",
    metaDescription:
      "Built an app with Lovable, Bolt or Cursor? I check it before your customers do: exposed keys, open data and broken flows. A top-10 report in 2 days.",
    title: "Security review for apps built with Lovable, Bolt or Cursor",
    shortTitle: "Lovable & Bolt app review",
    summary: "Exposed keys and open data, found before you launch.",
    lead: "Lovable, Bolt and Cursor build quickly, and often leave secret keys in the open or data without protection. I review your app before your customers arrive and give you a report of the 10 most important problems, worst first, each with its fix. It takes 2 days.",
    facts: [
      { label: "Timeline", value: "2 days for up to 10 screens" },
      { label: "Covers", value: "Lovable, Bolt and Cursor projects" },
      { label: "You receive", value: "A PDF report and a launch checklist" },
    ],
    includes: [
      "A search for secret keys left in the code or the browser",
      "A check of who can read and change your data",
      "Sign-in, forms and main paths tried the way a customer would",
      "The 10 most important problems, ordered by severity",
      "A fix for each one, and a ready prompt to paste into your tool",
      "A short checklist to repeat before every update",
    ],
    steps: [
      { title: "Read access only", text: "You send the code or invite me to the repository as a reader. I change nothing in it." },
      { title: "Inspection", text: "Security, permissions, the database and visible errors." },
      { title: "A walk through", text: "I go through the main paths as if I were your customer." },
      { title: "The report", text: "You get the list, worst first, and I answer your questions about it." },
    ],
    sections: [
      {
        id: "where-i-look",
        heading: "Where I look first",
        points: [
          { lead: "Keys in the browser", text: "Any visitor can read what reaches the browser. A secret key there means a stranger can spend on your account." },
          { lead: "Tables without rules", text: "Supabase tables need Row Level Security. Without it, a visitor who knows a table's name may read every row in it." },
          { lead: "Somebody else's record", text: "I sign in as one user and try to open another's data by changing the number in the address. My own platform has a whole set of tests that does nothing else." },
          { lead: "Buttons that only look locked", text: "Hiding a button is not a permission. If the server accepts the request, it accepts it from anyone who sends it by hand." },
        ],
      },
      {
        id: "sample",
        heading: "What one entry in the report looks like",
        body: [
          "An example. Problem: the orders table can be read without signing in. Severity: critical, because it holds customers' names and addresses. Fix: turn on Row Level Security, with a rule that lets each customer read only their own orders.",
        ],
        code: { file: "Example fix for a Supabase table (SQL)", text: rowLevelSecurity },
        after: ["Next to the fix is a prompt in plain words to paste into your tool, so you don't have to write SQL yourself."],
      },
    ],
    extras: [
      "I fix the 3 most serious problems in your code myself",
      "10 more screens of the same project",
      "The missing Supabase security rules (RLS) for all of your tables",
      "The report in a second language, Arabic or English",
    ],
    faq: [
      {
        question: "Is an app built with Lovable or Bolt safe to launch?",
        answer: "It can be, once someone has checked it. The code usually works. What tends to be missing is what the screen doesn't show: who can read the data, and where the keys are.",
      },
      {
        question: "Will you change my code?",
        answer: "Not during the review, read access is enough. If you want, I then fix the 3 most serious problems myself.",
      },
      {
        question: "I'm not a programmer. Will I understand the report?",
        answer: "Yes. Every problem is explained simply: what it is, what could happen, and what to do. The fix comes with a prompt you paste into Lovable, Bolt or Cursor.",
      },
    ],
    proof: ["healthylife-ai", "real-estate-saas"],
  },
  {
    slug: "laravel-nextjs-deployment",
    updated: "2026-12-27",
    group: "launch",
    metaTitle: "Deploy Laravel or Next.js to a VPS | Abdalaziz Almufti",
    metaDescription:
      "Your Laravel or Next.js project live on your own Ubuntu server in 2 days: Nginx, domain, free SSL, database, production settings and a written report.",
    title: "Deploy your Laravel or Next.js project to a server",
    shortTitle: "Deployment & SSL",
    summary: "Your project on your own domain, over HTTPS.",
    lead: "Your project works on your computer but isn't on the internet yet? I put it on your Ubuntu server, connect your domain, turn on HTTPS with a free certificate and prepare the database. It takes 2 days, and everything stays in your name.",
    facts: [
      { label: "Timeline", value: "2 days for one project" },
      { label: "Works with", value: "Laravel or Next.js on an Ubuntu VPS" },
      { label: "You receive", value: "A live site and a written report" },
    ],
    includes: [
      "One project, Laravel or Next.js, on your Ubuntu server",
      "Nginx set up, and your domain connected",
      "A free Let's Encrypt certificate that renews itself",
      "MySQL or PostgreSQL with the migrations run, and a user of its own",
      "Production settings, with development mode off",
      "A PDF report: what was set up, and how to release the next update",
    ],
    steps: [
      { title: "Project and server", text: "I make sure the project runs and the server suits it before I change anything." },
      { title: "Prepare the server", text: "What the project needs: PHP or Node.js, the database and Nginx." },
      { title: "Upload and connect", text: "The project, then the domain, then the SSL certificate." },
      { title: "Test and hand over", text: "From a phone and a computer. Then comes the report, and my advice to change the passwords." },
    ],
    sections: [
      {
        id: "checks",
        heading: "What I check before I call it live",
        points: [
          { lead: "Development mode is off", text: "Left on, Laravel shows visitors its internal error pages, with details of your code." },
          { lead: "The settings really arrived", text: "A value typed into a host's panel may not reach the app unchanged: a key full of quotation marks is enough to break sign-in. So I check what arrived from inside the running app." },
          { lead: "Cached settings", text: "Laravel is faster with its settings cached, but any code that reads the environment file directly then gets nothing. I look for that before I turn the cache on." },
          { lead: "An address for each visitor", text: "Behind a proxy, all visitors share one address unless the app knows which proxy to trust. A limit on repeated requests then hits everyone at once." },
        ],
      },
      {
        id: "production",
        heading: "A platform I keep running",
        body: [
          "I own the releases of HealthyLife AI: a Laravel API on a Dokku server, and a Next.js dashboard on Vercel. Every change is tested on the production database engine before it is merged, merging releases it, and an encrypted database backup is taken every night.",
        ],
      },
    ],
    extras: [
      "Docker, so one command brings everything back up",
      "A daily database backup, keeping the last 7",
      "Automatic releases from GitHub with every update to the main branch",
      "Queue workers and scheduled tasks that restart by themselves",
      "A second project on a subdomain of the same server",
    ],
    faq: [
      {
        question: "What do I need before we start?",
        answer: "An Ubuntu VPS, a domain and the project's code. If you don't have a server yet, I suggest a suitable size before you buy one.",
      },
      {
        question: "Is the SSL certificate really free?",
        answer: "Yes. Let's Encrypt issues it at no cost, and it renews by itself.",
      },
      {
        question: "Can I update the site without you?",
        answer: "Yes, the report lists the update commands step by step. Automatic releases from GitHub can be added too, so every update to the main branch reaches the site by itself.",
      },
      {
        question: "Who owns the server?",
        answer: "You do. I work on your server and in your name, and you keep all the access. At handover I advise you to change the passwords.",
      },
    ],
    proof: ["healthylife-ai", "university-platform"],
  },
  {
    slug: "arabic-rtl",
    updated: "2026-12-27",
    group: "launch",
    metaTitle: "Arabic RTL for Next.js & Laravel apps | Abdalaziz Almufti",
    metaDescription:
      "Make your web app bilingual in Arabic and English: a right-to-left layout that holds together, translation files, and wording by a native speaker.",
    title: "Make your web app work in Arabic, with proper RTL",
    shortTitle: "Arabic & RTL",
    summary: "A language switch that works the way Arabic readers expect.",
    lead: "Arabic is not English flipped. Icons point the wrong way, numbers break and mixed text jumps around. I fix the layout, move the words into translation files and write the Arabic myself, as a native speaker. An app of up to 10 pages takes about 5 days.",
    facts: [
      { label: "Timeline", value: "About 5 days for up to 10 pages" },
      { label: "Works with", value: "Next.js, React and Laravel Blade" },
      { label: "You receive", value: "A bilingual app and its translation files" },
    ],
    includes: [
      "A language switch that remembers each user's choice",
      "Right-to-left menus, tables, forms, icons and charts",
      "All interface text in translation files, so a third language is easy",
      "Arabic wording by a native speaker",
      "Fonts, numbers and dates that look right in Arabic",
    ],
    steps: [
      { title: "I go through the app", text: "You send the link and the code, and I list the pages and what breaks on them." },
      { title: "I move the text", text: "Out of the code and into translation files. Then I write the Arabic." },
      { title: "I fix the direction", text: "Menus, tables, forms and icons, screen by screen." },
      { title: "I compare the two", text: "Both languages, on a phone and a computer. Then I hand it over." },
    ],
    sections: [
      {
        id: "what-breaks",
        heading: "What breaks, and how I fix it",
        points: [
          { lead: "Letter spacing", text: "Arabic letters are joined, and a design that spaces out its headings pulls them apart. So in Arabic the spacing goes to zero." },
          { lead: "Line height", text: "Arabic needs more room above and below the line. This site uses 1.6 for English and 1.85 for Arabic." },
          { lead: "Arrows", text: "An arrow that means \"next\" has to turn around. A logo doesn't." },
          { lead: "Emails, code and prices", text: "They stay left to right inside Arabic text, each in a box of its own. Otherwise the punctuation jumps to the wrong side." },
          { lead: "Margins", text: "Written as \"start\" and \"end\" instead of \"left\" and \"right\", so one stylesheet serves both directions." },
        ],
      },
      {
        id: "see-it",
        heading: "See it on this page",
        body: [
          "Press العربية at the top, and you land on this same page in Arabic. The components and the stylesheet are the same. Only the language and the direction change.",
        ],
      },
    ],
    faq: [
      {
        question: "Isn't dir=\"rtl\" enough?",
        answer: "It's the first step, and it turns the text around. Margins written as left and right, icons, charts and lines that mix Arabic and English still have to be fixed, one by one.",
      },
      {
        question: "Do you translate the content too?",
        answer: "I translate the interface: buttons, labels, messages and menus. Long content, such as articles, is agreed separately.",
      },
      {
        question: "Does an Arabic version help me on Google?",
        answer: "Yes, if each language has its own address and the two are linked with hreflang tags, as on this site. A switch that changes the words on the same address leaves search engines no Arabic page to index.",
      },
    ],
    proof: ["healthylife-ai"],
    order: brightGaza(1067),
  },
];

/* ---------- Arabic ---------- */

const ar: Service[] = [
  {
    ...en[0],
    metaTitle: "برمجة Backend و REST API بـ Laravel | عبدالعزيز المفتي",
    metaDescription:
      "مبرمج لارافيل يبني لك قاعدة بيانات منظمة و REST API موثّقًا، مع صلاحيات واختبارات آلية. من 8 إلى 12 endpoint في نحو 4 أيام، والكود كله ملكك.",
    title: "برمجة Backend و REST API بـ Laravel",
    shortTitle: "Backend و API بـ Laravel",
    summary: "قاعدة البيانات والـ API والاختبارات التي يقف عليها تطبيقك.",
    lead: "أبني الجزء الذي يعمل خلف موقعك أو تطبيقك: قاعدة بيانات منظمة، و REST API موثّق بـ Laravel، وتسجيل دخول وصلاحيات، واختبارات آلية. ويستغرق Backend مركّز من 8 إلى 12 endpoint نحو 4 أيام.",
    facts: [
      { label: "المدة", value: "نحو 4 أيام لـ 8 إلى 12 endpoint" },
      { label: "التقنيات", value: "Laravel مع MySQL أو PostgreSQL" },
      { label: "تستلم", value: "المستودع واختباراته وتوثيق الـ API" },
    ],
    includes: [
      "قاعدة بيانات علائقية منظمة، مع migrations و seeders",
      "endpoints تتحقق من المدخلات وتعيد رسائل خطأ واضحة",
      "تسجيل دخول وأدوار وصلاحيات",
      "مهام في الخلفية لكل ما هو بطيء، مثل الإيميلات والتقارير",
      "اختبارات آلية لمنطق العمل الأساسي",
      "توثيق API يبدأ به فريق الواجهة من اليوم الأول",
    ],
    steps: [
      { title: "نتفق كتابيًا", text: "ترسل فكرتك أو قائمة الميزات، فأرد بنموذج بيانات وقائمة endpoints نعتمدهما قبل كتابة أي كود." },
      { title: "تتابع العمل", text: "يكبر الكود في مستودع تفتحه من اليوم الأول، وتصلك أول endpoints تعمل مبكرًا." },
      { title: "الاختبارات والتوثيق معه", text: "أكتبها مع الكود لا بعده، فلا يضطر فريق الواجهة إلى التخمين." },
      { title: "إطلاق وتسليم", text: "أرفع المشروع، ثم أسلّمك الكود والتوثيق. كل شيء ملكك." },
    ],
    sections: [
      {
        id: "two-checks",
        heading: "فحصان قبل أن يظهر أي سجل",
        body: [
          "في HealthyLife AI تعمل عيادات كثيرة على قاعدة بيانات واحدة، ونسيان فلتر واحد قد يُظهر ملف مريض لعيادة أخرى. لذلك كُتب الفلتر مرة واحدة، ويُضاف وحده إلى كل استعلام.",
          "وهنا فخ في Laravel: قد يحمّل السجل المذكور في الرابط قبل أن يعرف من صاحب الطلب، فلا يعمل الفلتر. لذلك تتحقق هذه المسارات من المالك مرة ثانية وترد بـ 404، وتوجد اختبارات تدخل بحساب عيادة وتحاول فتح ملفات مرضى عيادة أخرى.",
        ],
      },
      {
        id: "tests",
        heading: "ما فائدة الاختبارات",
        body: [
          "في HealthyLife AI أكثر من 1500 اختبار آلي تعمل مع كل pull request، على محرك قاعدة البيانات نفسه المستخدم في الإنتاج، فينكشف الخطأ قبل أن يصل إلى مستخدم. يحتاج مشروع صغير إلى عدد أقل بكثير، لكن الفكرة واحدة: القواعد التي يعتمد عليها عملك يفحصها الكود في كل مرة.",
        ],
      },
    ],
    faq: [
      {
        question: "كم يستغرق بناء Backend بـ Laravel؟",
        answer: "Backend مركّز من 8 إلى 12 endpoint يستغرق نحو 4 أيام. وللمشاريع الأكبر تحصل على تقدير مكتوب بعد أن نتفق على نموذج البيانات وقائمة الـ endpoints.",
      },
      {
        question: "هل تعمل على مشروع Laravel قائم؟",
        answer: "نعم، أضيف ميزات أو أصلح خطأ واحدًا. وفي إصلاح الأخطاء أعيد إنتاج المشكلة، وأشرح سببها بلغة واضحة، وأسلّم الحل مع اختبار يمنع عودتها إن سمح المشروع بذلك.",
      },
      {
        question: "هل تبني الواجهة أيضًا؟",
        answer: "نعم، حين تكون جزءًا من النظام نفسه: أبني لوحات التحكم بـ Next.js أو Filament فوق الـ API. وإن كان لديك فريق ويب أو موبايل، فتوثيق الـ API مكتوب لهم.",
      },
      {
        question: "لمن يعود الكود؟",
        answer: "لك. تستلم المستودع والاختبارات والتوثيق، ويستطيع فريقك أن يكمل من دوني.",
      },
    ],
    order: brightGaza(938, VIA_BRIGHTGAZA),
  },
  {
    ...en[1],
    metaTitle: "برمجة منصة SaaS بـ Laravel و Next.js | عبدالعزيز المفتي",
    metaDescription:
      "من فكرة إلى منصة SaaS يدخلها أول عملائك: حسابات وصلاحيات ولوحة إدارة، وبيانات كل شركة معزولة عن غيرها. حتى 6 شاشات أساسية في نحو 3 أسابيع.",
    title: "برمجة منصة SaaS من الفكرة إلى أول عميل",
    shortTitle: "منصة SaaS",
    summary: "حسابات ولوحة إدارة وشاشات عملك الأساسي، تعمل على سيرفرك.",
    lead: "أحوّل فكرتك إلى منصة SaaS يستطيع أول عملائك تسجيل الدخول إليها: قاعدة البيانات والـ API وتطبيق الويب ولوحة الإدارة، بـ Laravel و Next.js، ومبرمج واحد مسؤول عنها كلها. وتستغرق نسخة أولى (MVP) حتى 6 شاشات أساسية نحو 3 أسابيع.",
    facts: [
      { label: "المدة", value: "نحو 3 أسابيع، حتى 6 شاشات أساسية" },
      { label: "التقنيات", value: "Laravel مع Next.js أو Filament" },
      { label: "تستلم", value: "منصة تعمل، مع كودها وتوثيقها" },
    ],
    includes: [
      "إنشاء حساب وتسجيل دخول وأدوار للمستخدمين",
      "عملك الأساسي في شاشات حقيقية تعمل",
      "لوحة إدارة للمستخدمين والبيانات والإعدادات",
      "بيانات خاصة بكل شركة، إن كانت منصتك تخدم شركات كثيرة",
      "API موثّق وجاهز لتطبيق موبايل لاحقًا",
      "اختبارات آلية للميزات الأساسية، وإطلاق على سيرفرك",
    ],
    steps: [
      { title: "نختصر إلى الجوهر", text: "تحكي لي الفكرة، فنختار المسار الذي يثبت نجاحها في 6 شاشات كحد أقصى، ونكتب الباقي لما بعد الإطلاق." },
      { title: "نتفق على البيانات", text: "من المستخدمون، وماذا يملك كل منهم، ومن يرى ماذا. كل ذلك مكتوب قبل الكود." },
      { title: "بناء أمام عينك", text: "تتابع الكود في مستودع، وتجرّب الشاشات فور جاهزيتها." },
      { title: "إطلاق ثم تعلّم", text: "تعمل المنصة على سيرفرك، وما يطلبه أول عملائك يحدد الخطوة التالية." },
    ],
    sections: [
      {
        id: "isolation",
        heading: "عملاء كثيرون ونظام واحد ولا تسرّب",
        body: [
          "تضع منصات SaaS عادةً كل عملائها في قاعدة بيانات واحدة. في قواميكس، نظام العقارات الذي بنيته مع شريك، كُتبت القاعدة التي تفصل الشركات مرة واحدة وطُبّقت على اثني عشر model، من العقود إلى المصاريف، وصار كل سجل جديد يأخذ رقم شركته تلقائيًا. فلا يحتاج أحد إلى تذكّرها عند إضافة ميزة.",
        ],
      },
      {
        id: "scope",
        heading: "ما حذفته من منتجي أنا",
        body: [
          "بدأت HealthyLife AI تطبيقًا للأفراد. وبعد مقابلات مع أربعة أخصائيي تغذية تغيّرت: يدفع الأخصائي، ويتابع مرضاه خططهم. وحين تقلّص الفريق أوقفت تطبيق سطح المكتب، وتُركت اقتراحات الذكاء الاصطناعي المدعومة بمراجع علمية لما بعد الإطلاق.",
          "المنصة تعمل اليوم بفضل ما تُرك خارجها، وسأسألك الأسئلة نفسها عن منصتك.",
        ],
      },
    ],
    faq: [
      {
        question: "كم يستغرق بناء MVP؟",
        answer: "نحو 3 أسابيع لما لا يزيد على 6 شاشات أو ميزات أساسية. أرسل لي الفكرة أولًا، وأخبرك هل تكفيها هذه المدة أو أقدّر لك حجمها الحقيقي.",
      },
      {
        question: "كيف تعزل بيانات كل عميل عن غيره؟",
        answer: "بقاعدة واحدة في طبقة البيانات تضيف رقم العميل إلى كل استعلام، وفحص ملكية ثانٍ عند فتح سجل من رابطه، واختبارات تدخل بحساب عميل وتحاول قراءة بيانات عميل آخر.",
      },
      {
        question: "هل يمكن إضافة تطبيق موبايل لاحقًا؟",
        answer: "نعم، يستخدم تطبيق الويب وتطبيق الموبايل الـ API الموثّق نفسه. هكذا تعمل HealthyLife AI: يخدم API واحد بـ Laravel لوحة Next.js وتطبيق Flutter.",
      },
      {
        question: "هل يستطيع العملاء الدفع داخل المنصة؟",
        answer: "نعم، يمكن أن يدخل الدفع ضمن النطاق. في النسخة الأولى من قواميكس، وهو نظام عقارات، كان المستأجر يدفع عبر Stripe، ولا يُنشأ طلبه إلا بعد تأكيد الدفع.",
      },
    ],
    order: brightGaza(1069, VIA_BRIGHTGAZA),
  },
  {
    ...en[2],
    metaTitle: "تصميم وبرمجة صفحة هبوط | عبدالعزيز المفتي",
    metaDescription:
      "صفحة هبوط سريعة مصممة لنشاطك أنت لا من قالب: حتى 5 أقسام، وأزرار تواصل أو حجز، وتهيئة لمحركات البحث، والكود كاملًا. جاهزة خلال 3 أيام.",
    title: "تصميم وبرمجة صفحة هبوط لنشاطك",
    shortTitle: "صفحة هبوط",
    summary: "صفحة واحدة سريعة تحوّل الزائر إلى رسالة.",
    lead: "أصمّم وأبرمج صفحة واحدة تشرح ما تقدّمه وتسهّل الوصول إليك. أرسمها حول نشاطك أنت لا من قالب جاهز، وأبدأ من شاشة الجوال. حتى 5 أقسام، وجاهزة خلال 3 أيام.",
    facts: [
      { label: "المدة", value: "3 أيام، حتى 5 أقسام" },
      { label: "اللغات", value: "العربية أو الإنجليزية أو كلتاهما" },
      { label: "تستلم", value: "الصفحة وكودها المصدري كاملًا" },
    ],
    includes: [
      "حتى 5 أقسام: الواجهة والخدمات والمميزات وآراء العملاء والتواصل",
      "تصميم بألوان هويتك يبدأ من الجوال",
      "أزرار تواصل أو حجز حيث يبحث عنها الزائر",
      "تهيئة أساسية لمحركات البحث: العنوان والوصف وسرعة التحميل",
      "رابط معاينة تراجع منه الصفحة قبل التسليم",
      "الكود المصدري في ملف ZIP، وتعديلان مجانيان",
    ],
    steps: [
      { title: "تحكي لي عن نشاطك", text: "ما تقدّمه، ولمن، وماذا تريد من الزائر أن يفعل." },
      { title: "أقترح الأقسام", text: "بترتيب يقود إلى ذلك الفعل وحده." },
      { title: "أصمّم وأبرمج", text: "ويصلك رابط معاينة تفتحه من جوالك." },
      { title: "ملاحظاتك ثم الملفات", text: "أنفّذ ملاحظاتك وأسلّمك الكود كاملًا." },
    ],
    sections: [
      {
        id: "speed",
        heading: "ما الذي يجعل الصفحة تُفتح بسرعة",
        body: [
          "هذا الموقع مختبري الخاص. الكلام مقروء من اللحظة الأولى، ومكتبة الحركة تنتظر حتى تتحرك أنت، والصور تُحمّل حين تصل إليها، والخطوط اختُصرت إلى الحروف التي يستخدمها الموقع: 27 كيلوبايت للعربية و61 للاتينية.",
          "ويعطيه Lighthouse، فاحص الصفحات من جوجل، 100 من 100 في السيو وسهولة الوصول وأفضل الممارسات (ديسمبر 2026).",
        ],
      },
      {
        id: "one-job",
        heading: "صفحة واحدة، طلب واحد",
        body: [
          "تطلب صفحة الهبوط شيئًا واحدًا: رسالة، أو حجزًا، أو اتصالًا. أسألك عنه قبل التصميم، ثم يقود إليه كل قسم. وما لا يخدمه يخرج من الصفحة.",
        ],
      },
    ],
    extras: [
      "قسم إضافي",
      "نسخة من الصفحة باللغة الأخرى",
      "نموذج تواصل أو حجز تصلك رسائله",
      "رفع الصفحة على استضافة وربطها بدومينك",
    ],
    faq: [
      {
        question: "ماذا تحتاج مني؟",
        answer: "ما يقدّمه نشاطك ولمن، وشعارك وألوانك إن وُجدت، والطريقة التي تفضّل أن يصلك بها العملاء. تكفي ملاحظات سريعة.",
      },
      {
        question: "هل أستطيع تعديل الصفحة لاحقًا؟",
        answer: "نعم. تستلم الكود كاملًا بـ HTML و CSS و JavaScript، وهو جاهز لأي استضافة.",
      },
      {
        question: "هل ستظهر في جوجل؟",
        answer: "ستكون جاهزة لجوجل: عنوان ووصف صحيحان، وبنية نظيفة، وتحميل سريع. أما ترتيبها فيعتمد أيضًا على المنافسة وعلى من يشير إلى موقعك، ولا أحد يستطيع أن يعدك بمركز محدد بصدق.",
      },
      {
        question: "هل ترفعها لي على الإنترنت؟",
        answer: "نعم، كإضافة: أرفعها وأربطها بدومينك، وتبقى الاستضافة باسمك.",
      },
    ],
    order: khamsat("designing/landing-page-design/4512822"),
  },
  {
    ...en[3],
    metaTitle: "شات بوت ذكاء اصطناعي لموقعك | عبدالعزيز المفتي",
    metaDescription:
      "شات بوت بـ ChatGPT أو Claude يرد على زوار موقعك من المعلومات التي تعتمدها أنت، ويعمل على Laravel و PHP ووردبريس. النسخة الأساسية خلال يومين.",
    title: "شات بوت بالذكاء الاصطناعي يرد على زوار موقعك",
    shortTitle: "شات بوت ذكي",
    summary: "يرد على زوارك من معلوماتك أنت، ليلًا ونهارًا.",
    lead: "أضيف إلى موقعك نافذة محادثة ترد على الزوار من المعلومات التي تعتمدها أنت، باستخدام ChatGPT أو Claude. تعمل على مواقع Laravel و PHP ووردبريس، والنسخة الأساسية جاهزة خلال يومين.",
    facts: [
      { label: "المدة", value: "يومان للنسخة الأساسية" },
      { label: "يعمل على", value: "Laravel و PHP ووردبريس" },
      { label: "تستلم", value: "الشات بوت مركّبًا، مع كوده ودليله" },
    ],
    includes: [
      "نافذة محادثة واحدة تظهر في كل صفحات موقعك",
      "حتى 10 أسئلة وأجوبة في ملف تعدّله بنفسك",
      "ربط بـ ChatGPT أو Claude بمفتاح API من حسابك",
      "تركيب على موقعك، واختبار بأسئلة عملاء حقيقية",
      "الكود كاملًا، ودليل استخدام قصير PDF",
      "تعديل مجاني واحد بعد التسليم",
    ],
    steps: [
      { title: "أسئلة عملائك", text: "ترسل رابط موقعك وما يسألك عنه العملاء كل يوم." },
      { title: "البناء والربط", text: "أبني النافذة وأعطيها معلوماتك، ثم أربطها بموقعك دون أن يتأثر عمله." },
      { title: "الاختبار", text: "أسألها أسئلة حقيقية، ومنها ما يجب أن تعتذر عنه." },
      { title: "التسليم", text: "تعمل على موقعك، ومعها شرح قصير لتعديل إجاباتها." },
    ],
    sections: [
      {
        id: "try-it",
        heading: "جرّب واحدًا الآن",
        body: [
          "الزر في زاوية هذه الصفحة يفتح مساعدًا بنيته لهذا الموقع، ويجيب مما هو مكتوب هنا فقط.",
          "إذا تأخر نموذج الذكاء الاصطناعي الأول أو تعطّل، يجرّب نموذجًا ثانيًا ثم مزوّدًا آخر. وإن لم يرد أحد منهم، يجيب من نصوص الموقع نفسها بدل أن يعرض خطأ. وكوده منشور للجميع.",
        ],
        link: { label: "كود المساعد على GitHub", url: ASSISTANT_CODE },
      },
      {
        id: "limits",
        heading: "ماذا يقول حين لا يعرف",
        body: [
          "شات بوت يخمّن قد يخسّرك عميلًا. لذلك تُعطى له تعليمات بأن يجيب من معلوماتك فقط، وأن يقول بوضوح إن الإجابة غير متوفرة، ويدلّ الزائر عليك. وقد يخطئ الذكاء الاصطناعي في الصياغة أحيانًا، فأختبره بأسئلة يجب أن يعتذر عنها، وتستطيع تعديل إجاباته متى شئت.",
        ],
      },
    ],
    extras: [
      "10 أسئلة وأجوبة إضافية",
      "ألوان موقعك وشعارك في نافذة المحادثة",
      "العربية والإنجليزية معًا، فيرد بلغة الزائر",
      "إجابات من نصوص 5 صفحات من موقعك",
      "صفحة بكلمة مرور تعرض كل المحادثات، مع تصديرها CSV",
    ],
    faq: [
      {
        question: "على أي مواقع يعمل؟",
        answer: "Laravel و PHP ووردبريس. وإن كان موقعك مبنيًا بشيء آخر، فأرسل لي رابطه وأخبرك.",
      },
      {
        question: "كم تكلفة تشغيله؟",
        answer: "تدفع لمزوّد الذكاء الاصطناعي مباشرة حسب الاستخدام، بمفتاح API من حسابك. أما الشات بوت نفسه فعمل لمرة واحدة، لا اشتراك.",
      },
      {
        question: "ماذا يحدث إذا تعطّل ChatGPT أو Claude؟",
        answer: "يرى الزائر رسالة مناسبة، ويبقى موقعك يعمل كالمعتاد.",
      },
      {
        question: "هل يرد بالعربية والإنجليزية؟",
        answer: "نعم. النسخة الأساسية بلغة واحدة، ويمكن إضافة الثانية ليرد بلغة الزائر.",
      },
    ],
    order: khamsat("programming/ai-chatbot/4510417"),
  },
  {
    ...en[4],
    metaTitle: "ربط موقعك بـ ChatGPT أو Claude | عبدالعزيز المفتي",
    metaDescription:
      "ميزة ذكاء اصطناعي داخل لوحة تحكمك: وصف منتجات، أو تلخيص تقارير، أو فرز رسائل العملاء، أو اقتراح ردود. النتيجة مسودة تعتمدها أنت قبل النشر.",
    title: "إضافة ميزة ذكاء اصطناعي إلى موقعك بـ ChatGPT أو Claude",
    shortTitle: "ميزات ذكاء اصطناعي",
    summary: "زر يكتب أو يلخّص أو يفرز، داخل لوحة التحكم التي تستخدمها.",
    lead: "أضيف ميزة ذكاء اصطناعي واحدة إلى نظامك القائم بـ Laravel أو Next.js: زر يكتب وصف منتج، أو يلخّص تقريرًا، أو يفرز الرسائل، أو يقترح ردًا. تصلك النتيجة مسودة، ولا يُنشر شيء قبل موافقتك. وتستغرق الميزة الواحدة من 3 إلى 6 أيام.",
    facts: [
      { label: "المدة", value: "من 3 إلى 6 أيام للميزة الواحدة" },
      { label: "يعمل مع", value: "Laravel و Next.js و Node.js" },
      { label: "تستلم", value: "الميزة وكودها وتعليماتها ودليلها" },
    ],
    includes: [
      "ميزة واحدة تختارها، في زر داخل لوحة التحكم الحالية",
      "نتائج تصلك مسودة تعدّلها وتعتمدها",
      "مفتاح الـ API محفوظ على السيرفر، لا في المتصفح",
      "حد زمني لكل طلب، ورسالة واضحة إذا تعطّل الذكاء الاصطناعي",
      "نص التعليمات (prompt) لتعدّله لاحقًا",
      "الكود مع تعليقات توضحه، ودليل استخدام قصير",
    ],
    steps: [
      { title: "نختار الميزة", text: "أين يظهر الزر، وكيف تبدو النتيجة الجيدة." },
      { title: "أكتب التعليمات", text: "وأجرّبها على أمثلة من بياناتك حتى تعطي ما تريده." },
      { title: "أربطها بنظامك", text: "دون المساس ببقية أجزائه." },
      { title: "نجرّبها معًا", text: "ثم أسلّمك الكود والدليل." },
    ],
    sections: [
      {
        id: "features",
        heading: "ميزات تختار منها",
        points: [
          { lead: "وصف المنتجات", text: "نص جاهز من اسم المنتج ومواصفاته." },
          { lead: "التلخيص", text: "تقرير أو نص طويل في بضعة أسطر." },
          { lead: "فرز الرسائل", text: "تُصنّف كل رسالة حسب نوعها، فتصل أولًا إلى الشخص المناسب." },
          { lead: "اقتراح الردود", text: "رد على العميل تراجعه قبل إرساله." },
        ],
      },
      {
        id: "checks",
        heading: "لماذا يفحص الكود الإجابة",
        body: [
          "في HealthyLife AI يكتب نموذج لغوي ملاحظة أسبوعية عن كل مريض. وقبل أن يراها الأخصائي يقارنها الكود بأرقام المريض الحقيقية: إذا ذكرت رقمًا غير موجود، أو قالت إن الوزن نزل وهو قد زاد، تُرفض. وبعد محاولة ثانية فاشلة يُستخدم قالب ثابت.",
          "تأخذ ميزتك المعاملة نفسها بحجم ما قد يكلّفه الخطأ: صيغة محددة، وفحص في الكود، وإنسان يعتمد.",
        ],
      },
      {
        id: "privacy",
        heading: "ما الذي يخرج من نظامك",
        body: [
          "ما تحتاجه الميزة فقط. في مدير المصاريف الذي بنيته يستلم النموذج أسماء الفئات والمجاميع، ولا يرى العمليات نفسها ولا هوية المستخدم.",
        ],
      },
    ],
    extras: [
      "ميزة ثانية في مكان آخر من نظامك",
      "تشغيلها مرة واحدة على بياناتك السابقة، حتى 1000 منتج أو رسالة",
      "سجل لكل طلب مع تكلفته، وحد شهري يوقف الميزة عند تجاوزه",
      "نتائج بالعربية والإنجليزية حسب لغة المحتوى",
    ],
    faq: [
      {
        question: "من يدفع تكلفة ChatGPT أو Claude؟",
        answer: "أنت، للمزوّد مباشرة، بمفتاح API من حسابك. ويمكن إضافة حد شهري حتى لا تفاجئك التكلفة.",
      },
      {
        question: "هل ينشر الذكاء الاصطناعي شيئًا وحده؟",
        answer: "لا. النتيجة مسودة داخل لوحة التحكم، ويعدّلها أو يعتمدها شخص من طرفك.",
      },
      {
        question: "أيهما أنسب لي، ChatGPT أم Claude؟",
        answer: "كلاهما يؤدي هذه الميزات جيدًا. أجرّب أمثلتك الحقيقية ونحكم على النتائج معًا.",
      },
    ],
    order: khamsat("programming/ai-integrations/4515841"),
  },
  {
    ...en[5],
    metaTitle: "مراجعة أمان تطبيقات Lovable و Bolt | عبدالعزيز المفتي",
    metaDescription:
      "بنيت تطبيقك بـ Lovable أو Bolt أو Cursor؟ أفحصه قبل عملائك: مفاتيح مكشوفة، وبيانات بلا حماية، ومسارات معطّلة. تقرير بأهم 10 مشاكل خلال يومين.",
    title: "مراجعة أمان التطبيقات المبنية بـ Lovable أو Bolt أو Cursor",
    shortTitle: "مراجعة تطبيقات Lovable و Bolt",
    summary: "مفاتيح مكشوفة وبيانات بلا حماية، نكتشفها قبل الإطلاق.",
    lead: "تبني Lovable و Bolt و Cursor بسرعة، لكنها كثيرًا ما تترك مفاتيح سرية مكشوفة أو بيانات بلا حماية. أراجع تطبيقك قبل أن يصل إليه عملاؤك، وأسلّمك تقريرًا بأهم 10 مشاكل مرتبة من الأخطر، ومع كل واحدة طريقة إصلاحها. تستغرق المراجعة يومين.",
    facts: [
      { label: "المدة", value: "يومان، حتى 10 شاشات" },
      { label: "تشمل", value: "مشاريع Lovable و Bolt و Cursor" },
      { label: "تستلم", value: "تقرير PDF وقائمة فحص قبل الإطلاق" },
    ],
    includes: [
      "البحث عن مفاتيح سرية في الكود أو في المتصفح",
      "فحص من يستطيع قراءة بياناتك وتعديلها",
      "تجربة الدخول والنماذج والمسارات الأساسية كما يفعل عميلك",
      "أهم 10 مشاكل مرتبة حسب خطورتها",
      "لكل مشكلة طريقة إصلاحها، وأمر جاهز تلصقه في أداتك",
      "قائمة فحص قصيرة تراجعها قبل كل تحديث",
    ],
    steps: [
      { title: "صلاحية قراءة فقط", text: "ترسل الكود أو تدعوني إلى المستودع كقارئ، ولا أغيّر فيه شيئًا." },
      { title: "الفحص", text: "الأمان والصلاحيات وقاعدة البيانات والأخطاء الظاهرة." },
      { title: "التجربة", text: "أمشي في المسارات الأساسية كأنني عميلك." },
      { title: "التقرير", text: "تستلم القائمة مرتبة من الأخطر، وأجيب عن أسئلتك حولها." },
    ],
    sections: [
      {
        id: "where-i-look",
        heading: "أين أبحث أولًا",
        points: [
          { lead: "مفاتيح في المتصفح", text: "كل ما يصل إلى المتصفح يستطيع أي زائر قراءته. ومفتاح سري هناك يعني أن غريبًا قد يصرف على حسابك." },
          { lead: "جداول بلا قواعد", text: "تحتاج جداول Supabase إلى Row Level Security. ومن دونها قد يقرأ زائر يعرف اسم الجدول كل صفوفه." },
          { lead: "سجل شخص آخر", text: "أدخل بحساب مستخدم وأحاول فتح بيانات غيره بتغيير الرقم في الرابط. وفي منصتي مجموعة اختبارات كاملة لا تفعل إلا هذا." },
          { lead: "أزرار تبدو مقفلة", text: "إخفاء الزر ليس صلاحية. إذا قبل السيرفر الطلب، فسيقبله أيضًا ممن يرسله يدويًا." },
        ],
      },
      {
        id: "sample",
        heading: "كيف يبدو بند واحد في التقرير",
        body: [
          "مثال توضيحي. المشكلة: يمكن قراءة جدول الطلبات دون تسجيل دخول. الخطورة: حرجة، لأن فيه أسماء العملاء وعناوينهم. الإصلاح: تفعيل Row Level Security مع قاعدة تسمح لكل عميل بقراءة طلباته فقط.",
        ],
        code: { file: "Example fix for a Supabase table (SQL)", text: rowLevelSecurity },
        after: ["وإلى جانب الإصلاح أمر بلغة عادية تلصقه في أداتك، فلا تحتاج إلى كتابة SQL بنفسك."],
      },
    ],
    extras: [
      "أصلح بنفسي أخطر 3 مشاكل في كود مشروعك",
      "10 شاشات إضافية من المشروع نفسه",
      "كتابة قواعد حماية Supabase (RLS) الناقصة لكل الجداول",
      "التقرير بلغة ثانية، العربية أو الإنجليزية",
    ],
    faq: [
      {
        question: "هل التطبيق المبني بـ Lovable أو Bolt آمن للإطلاق؟",
        answer: "يمكن أن يكون كذلك بعد أن يفحصه أحد. الكود يعمل غالبًا، وما ينقص عادةً هو ما لا يظهر على الشاشة: من يستطيع قراءة البيانات، وأين توجد المفاتيح.",
      },
      {
        question: "هل ستغيّر الكود؟",
        answer: "ليس أثناء المراجعة، فصلاحية القراءة تكفي. وإن أردت، أصلح بعدها أخطر 3 مشاكل بنفسي.",
      },
      {
        question: "لست مبرمجًا، هل سأفهم التقرير؟",
        answer: "نعم. كل مشكلة مشروحة ببساطة: ما هي، وما الذي قد يحدث، وما الحل. ومع الحل أمر جاهز تلصقه في Lovable أو Bolt أو Cursor.",
      },
    ],
    order: khamsat("programming/code-review/4515838"),
  },
  {
    ...en[6],
    metaTitle: "رفع مشروع Laravel أو Next.js على سيرفر | عبدالعزيز المفتي",
    metaDescription:
      "مشروعك على سيرفرك ودومينك خلال يومين: Nginx وشهادة SSL مجانية تتجدد وحدها، وقاعدة بيانات، وإعدادات إنتاج صحيحة، وتقرير مكتوب لتحديثه لاحقًا.",
    title: "رفع مشروع Laravel أو Next.js على سيرفر",
    shortTitle: "رفع المشاريع و SSL",
    summary: "مشروعك على دومينك، وباتصال آمن HTTPS.",
    lead: "مشروعك يعمل على جهازك ولم يصل إلى الإنترنت بعد؟ أرفعه على سيرفر Ubuntu الخاص بك، وأربطه بدومينك، وأفعّل HTTPS بشهادة مجانية، وأجهّز قاعدة البيانات. يستغرق ذلك يومين، ويبقى كل شيء باسمك.",
    facts: [
      { label: "المدة", value: "يومان لمشروع واحد" },
      { label: "يعمل مع", value: "Laravel أو Next.js على سيرفر Ubuntu" },
      { label: "تستلم", value: "موقعًا يعمل وتقريرًا مكتوبًا" },
    ],
    includes: [
      "رفع مشروع واحد، Laravel أو Next.js، على سيرفر Ubuntu",
      "إعداد Nginx وربط المشروع بدومينك",
      "شهادة Let's Encrypt مجانية تتجدد وحدها",
      "قاعدة MySQL أو PostgreSQL مع تشغيل الـ migrations، ومستخدم خاص بالمشروع",
      "إعدادات الإنتاج، مع إيقاف وضع التطوير",
      "تقرير PDF بما أُعدّ، وطريقة رفع التحديث القادم",
    ],
    steps: [
      { title: "المشروع والسيرفر", text: "أتأكد أن المشروع يعمل وأن السيرفر يناسبه قبل أي تعديل." },
      { title: "تجهيز السيرفر", text: "ما يحتاجه المشروع: PHP أو Node.js وقاعدة البيانات و Nginx." },
      { title: "الرفع والربط", text: "المشروع، ثم الدومين، ثم شهادة SSL." },
      { title: "الاختبار والتسليم", text: "من الجوال والكمبيوتر، ثم التقرير، ومعه نصيحتي بتغيير كلمات المرور." },
    ],
    sections: [
      {
        id: "checks",
        heading: "ما أفحصه قبل أن أقول إنه يعمل",
        points: [
          { lead: "وضع التطوير متوقف", text: "إذا بقي مفتوحًا يعرض Laravel للزوار صفحات الخطأ الداخلية بتفاصيل من الكود." },
          { lead: "الإعدادات وصلت فعلًا", text: "القيمة التي تكتبها في لوحة الاستضافة قد لا تصل إلى التطبيق كما هي: يكفي مفتاح مليء بعلامات الاقتباس ليعطّل تسجيل الدخول. لذلك أتحقق مما وصل من داخل التطبيق وهو يعمل." },
          { lead: "الإعدادات المخزّنة مؤقتًا", text: "يصبح Laravel أسرع حين تُخزَّن إعداداته مؤقتًا، لكن كل كود يقرأ ملف البيئة مباشرة لا يحصل بعدها على شيء. أبحث عن ذلك قبل تفعيله." },
          { lead: "عنوان لكل زائر", text: "خلف الـ proxy يظهر الزوار كلهم بعنوان واحد ما لم يعرف التطبيق أي proxy يثق به، فيصيب حد الطلبات الجميع دفعة واحدة." },
        ],
      },
      {
        id: "production",
        heading: "منصة أديرها كل يوم",
        body: [
          "أتولى إصدارات HealthyLife AI، وفيها API بـ Laravel على سيرفر Dokku ولوحة Next.js على Vercel. يُختبر كل تعديل قبل دمجه على محرك قاعدة البيانات المستخدم في الإنتاج، والدمج ينشر النسخة الجديدة، وتؤخذ نسخة احتياطية مشفّرة كل ليلة.",
        ],
      },
    ],
    extras: [
      "تشغيل المشروع داخل Docker، فيعود كل شيء بأمر واحد",
      "نسخة احتياطية يومية لقاعدة البيانات، مع الاحتفاظ بآخر 7",
      "نشر تلقائي من GitHub مع كل تحديث للفرع الرئيسي",
      "Queue Worker ومهام مجدولة تعود إلى العمل وحدها",
      "مشروع ثانٍ على دومين فرعي في السيرفر نفسه",
    ],
    faq: [
      {
        question: "ماذا أحتاج قبل أن نبدأ؟",
        answer: "سيرفر VPS بنظام Ubuntu، ودومين، وكود المشروع. وإن لم يكن لديك سيرفر بعد، أقترح عليك الحجم المناسب قبل أن تشتريه.",
      },
      {
        question: "هل شهادة SSL مجانية فعلًا؟",
        answer: "نعم. تصدرها Let's Encrypt دون مقابل، وتتجدد وحدها.",
      },
      {
        question: "هل أستطيع تحديث الموقع من دونك؟",
        answer: "نعم، في التقرير أوامر التحديث خطوة بخطوة. ويمكن إضافة نشر تلقائي من GitHub، فيصل كل تحديث للفرع الرئيسي إلى الموقع وحده.",
      },
      {
        question: "لمن يعود السيرفر؟",
        answer: "لك. أعمل على سيرفرك وباسمك، وتبقى كل الصلاحيات عندك. وعند التسليم أنصحك بتغيير كلمات المرور.",
      },
    ],
    order: khamsat("programming/linux/4515833"),
  },
  {
    ...en[7],
    metaTitle: "تعريب المواقع ودعم RTL | عبدالعزيز المفتي",
    metaDescription:
      "موقعك أو تطبيقك بالعربية والإنجليزية كما يجب: واجهة من اليمين إلى اليسار، ونصوص في ملفات ترجمة، وصياغة عربية سليمة. حتى 10 صفحات في نحو 5 أيام.",
    title: "تعريب موقعك أو تطبيقك مع دعم RTL صحيح",
    shortTitle: "التعريب و RTL",
    summary: "زر لغة يعمل كما يتوقعه القارئ العربي.",
    lead: "العربية ليست إنجليزية مقلوبة. الأيقونات تشير إلى الجهة الخطأ، والأرقام تنكسر، والنص المختلط يقفز من مكانه. أصلح الواجهة، وأنقل النصوص إلى ملفات ترجمة، وأكتب العربية بنفسي. ويستغرق تطبيق من 10 صفحات نحو 5 أيام.",
    facts: [
      { label: "المدة", value: "نحو 5 أيام، حتى 10 صفحات" },
      { label: "يعمل مع", value: "Next.js و React و Laravel Blade" },
      { label: "تستلم", value: "تطبيقًا بلغتين وملفات ترجمته" },
    ],
    includes: [
      "زر لغة يتذكر اختيار كل مستخدم",
      "قوائم وجداول ونماذج وأيقونات ورسوم من اليمين إلى اليسار",
      "كل نصوص الواجهة في ملفات ترجمة، فتسهل إضافة لغة ثالثة",
      "صياغة عربية سليمة أكتبها بنفسي",
      "خطوط وأرقام وتواريخ تبدو صحيحة بالعربية",
    ],
    steps: [
      { title: "أراجع التطبيق", text: "ترسل الرابط والكود، فأحصي الصفحات وما ينكسر فيها." },
      { title: "أنقل النصوص", text: "من الكود إلى ملفات الترجمة، ثم أكتب العربية." },
      { title: "أصلح الاتجاه", text: "القوائم والجداول والنماذج والأيقونات، شاشة شاشة." },
      { title: "أقارن اللغتين", text: "على الجوال والكمبيوتر، ثم أسلّم." },
    ],
    sections: [
      {
        id: "what-breaks",
        heading: "ما الذي ينكسر، وكيف أصلحه",
        points: [
          { lead: "تباعد الحروف", text: "الحروف العربية متصلة، والتصميم الذي يباعد حروف العناوين يقطّعها. لذلك يصبح التباعد صفرًا في العربية." },
          { lead: "ارتفاع السطر", text: "تحتاج العربية إلى مساحة أكبر فوق السطر وتحته. يستخدم هذا الموقع 1.6 للإنجليزية و1.85 للعربية." },
          { lead: "الأسهم", text: "السهم الذي يعني «التالي» يجب أن ينعكس، أما الشعار فلا." },
          { lead: "الإيميلات والكود والأسعار", text: "تبقى من اليسار إلى اليمين داخل النص العربي، كل منها في إطار مستقل، وإلا قفزت علامات الترقيم إلى الجهة الخطأ." },
          { lead: "الهوامش", text: "تُكتب «بداية» و«نهاية» بدل «يسار» و«يمين»، فيخدم ملف تنسيق واحد الاتجاهين." },
        ],
      },
      {
        id: "see-it",
        heading: "شاهده على هذه الصفحة",
        body: [
          "اضغط English في الأعلى، فتصل إلى الصفحة نفسها بالإنجليزية. المكوّنات واحدة وملف التنسيق واحد، ولا يتغيّر إلا اللغة والاتجاه.",
        ],
      },
    ],
    faq: [
      {
        question: "ألا يكفي أن أضيف dir=\"rtl\"؟",
        answer: "هذه أول خطوة، وهي تعكس اتجاه النص. تبقى الهوامش المكتوبة يسارًا ويمينًا، والأيقونات، والرسوم، والأسطر التي تخلط العربية بالإنجليزية، وتُصلَح واحدة واحدة.",
      },
      {
        question: "هل تترجم المحتوى أيضًا؟",
        answer: "أترجم الواجهة: الأزرار والعناوين والرسائل والقوائم. أما المحتوى الطويل، مثل المقالات، فنتفق عليه منفصلًا.",
      },
      {
        question: "هل تفيدني النسخة العربية في جوجل؟",
        answer: "نعم، إذا كان لكل لغة رابطها ورُبطت الصفحتان بوسوم hreflang، كما في هذا الموقع. أما الزر الذي يغيّر الكلمات على الرابط نفسه فلا يترك لمحركات البحث صفحة عربية تؤرشفها.",
      },
    ],
    order: brightGaza(1067, VIA_BRIGHTGAZA),
  },
];

export const services: Record<Lang, Service[]> = { en, ar };

export const serviceSlugs = en.map((service) => service.slug);

export function getService(lang: Lang, slug: string): Service | undefined {
  return services[lang].find((service) => service.slug === slug);
}

/** Path of a service page, or of the list when no slug is given, without the host. */
export function servicePath(lang: Lang, slug?: string): string {
  return `${lang === "ar" ? "/ar" : ""}/services${slug ? `/${slug}` : ""}`;
}

/* ---------- The list of services ---------- */

type ServicesPage = {
  updated: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  groups: { id: ServiceGroup; title: string }[];
  faqTitle: string;
  faq: Service["faq"];
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
};

export const servicesPage: Record<Lang, ServicesPage> = {
  en: {
    updated: "2026-12-27",
    metaTitle: "Laravel, SaaS and AI development services | Abdalaziz Almufti",
    metaDescription:
      "What I can build for you: Laravel backends, SaaS MVPs, AI chatbots and features, deployment, app security reviews, landing pages and Arabic RTL.",
    title: "What I can build for you",
    lead: "I'm Abdalaziz Almufti, a software developer in Gaza who works remotely, in Arabic and English. Each service has a page of its own: what you get, how long it takes, and what it looked like in a real project.",
    groups: [
      { id: "build", title: "Build a product" },
      { id: "ai", title: "Add AI" },
      { id: "launch", title: "Fix and launch" },
    ],
    faqTitle: "Before you write to me",
    faq: [
      {
        question: "How do we start?",
        answer: "Send me your idea or your problem, even a rough one. I ask what I need to know, then reply with a plan, a timeline and a quote in writing.",
      },
      {
        question: "How much does it cost?",
        answer: "It depends on the scope, so you get a written quote before any work starts. Ready packages with a listed price are on my BrightGaza and Khamsat pages.",
      },
      {
        question: "Do you work remotely?",
        answer: "Yes, with clients anywhere, in Arabic and English. I'm in Gaza, Palestine: UTC+2 in winter and UTC+3 in summer.",
      },
      {
        question: "Are you open to a full-time job?",
        answer: "Yes, to remote backend roles. My experience is on the home page and in the CV you can download there.",
      },
    ],
    ctaTitle: "Not sure which one you need?",
    ctaText: "Describe the problem in your own words, and I'll tell you what would solve it.",
    ctaLabel: "Email me",
  },
  ar: {
    updated: "2026-12-27",
    metaTitle: "خدمات برمجة: Laravel و SaaS وذكاء اصطناعي | عبدالعزيز المفتي",
    metaDescription:
      "مبرمج من غزة يعمل عن بُعد: برمجة Backend بـ Laravel، ومنصات SaaS، وشات بوت وميزات ذكاء اصطناعي، ورفع مشاريع، ومراجعة تطبيقات، وصفحات هبوط.",
    title: "خدمات البرمجة التي أقدّمها",
    lead: "أنا عبدالعزيز المفتي، مبرمج من غزة أعمل عن بُعد بالعربية والإنجليزية. لكل خدمة صفحة خاصة بها: ما تستلمه، وكم يستغرق، وكيف بدا ذلك في مشروع حقيقي.",
    groups: [
      { id: "build", title: "بناء منتج" },
      { id: "ai", title: "إضافة ذكاء اصطناعي" },
      { id: "launch", title: "إصلاح وإطلاق" },
    ],
    faqTitle: "قبل أن تراسلني",
    faq: [
      {
        question: "كيف نبدأ؟",
        answer: "أرسل لي فكرتك أو مشكلتك ولو كانت مبدئية. أسألك عمّا أحتاج إلى معرفته، ثم أرد بخطة ومدة وعرض سعر مكتوب.",
      },
      {
        question: "كم التكلفة؟",
        answer: "تعتمد على حجم المطلوب، لذلك تحصل على عرض سعر مكتوب قبل أن يبدأ أي عمل. وعلى خمسات و BrightGaza باقات جاهزة بأسعار معلنة.",
      },
      {
        question: "هل تعمل عن بُعد؟",
        answer: "نعم، مع عملاء من أي مكان، بالعربية والإنجليزية. أنا في غزة، فلسطين، بتوقيت UTC+2 شتاءً و UTC+3 صيفًا.",
      },
      {
        question: "هل أنت متاح لوظيفة بدوام كامل؟",
        answer: "نعم، لوظائف Backend عن بُعد. تجد خبرتي في الصفحة الرئيسية وفي السيرة الذاتية التي يمكنك تحميلها منها.",
      },
    ],
    ctaTitle: "لست متأكدًا أيها تحتاج؟",
    ctaText: "صف لي المشكلة بكلماتك، وأخبرك بما يحلّها.",
    ctaLabel: "راسلني",
  },
};
