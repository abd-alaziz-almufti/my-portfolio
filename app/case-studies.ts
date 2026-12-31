import { projectLinks, healthyLifeUrl, links, type Lang } from "./content";
import { pictures } from "./pictures";

/**
 * One page per featured project: /work/<slug> and /ar/work/<slug>.
 * Every statement here was checked against the project's public repository,
 * so keep it that way when editing: describe what the code does today.
 * QAWAMIX is the exception: the public repository holds its first version, and what
 * the live version adds is described the way its own site, qawamix.com, describes it.
 */

/** The colour and the tiny copy stand in while the picture loads. */
export type Picture = { src: string; color: string; blur: string; alt: string };

export type CaseSection = {
  id: string;
  heading: string;
  body?: string[];
  /** Pictures under the opening words, each with a line that ties it to them. */
  pictures?: (Picture & { caption: string })[];
  points?: { lead: string; text: string }[];
  code?: { file: string; text: string };
  after?: string[];
  link?: { label: string; url: string };
};

export type CaseStudy = {
  slug: string;
  /** Date the page content last changed (YYYY-MM-DD). Feeds the sitemap and structured data. */
  updated: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  /** Short name for breadcrumbs and links from other pages. */
  shortTitle: string;
  lead: string;
  facts: { label: string; value: string }[];
  links: { label: string; url: string }[];
  /** The picture that stands for the project. */
  cover: Picture & { paper: string };
  /** Real screens of the product, shown one at a time. */
  screens: Screen[];
  sections: CaseSection[];
};

export type Screen = Picture & { id: string; tab: string; caption: string; focus: number };

export const PUBLISHED = "2026-12-23";

/* ---------- Code excerpts, shared by both languages ---------- */

const nutritionistScope = `class NutritionistScope implements Scope
{
    public function apply(Builder $builder, Model $model): void
    {
        $user = Auth::user();

        if ($user === null || $user->hasRole('admin')) {
            return;
        }

        $nutritionistId = $user->hasRole('nutritionist')
            ? $user->id
            : $user->nutritionist_id;

        if ($nutritionistId !== null) {
            $builder->where(
                $model->qualifyColumn('nutritionist_id'),
                $nutritionistId,
            );
        }
    }
}`;

const companyScope = `public function apply(Builder $builder, Model $model): void
{
    // hasUser() avoids an endless loop when the scoped model is User itself
    if (! Auth::hasUser()) {
        return;
    }

    $user = Auth::user();

    if ($user->isSuperAdmin() || $user->isTenant()) {
        return;
    }

    $builder->where(
        $model->getTable() . '.company_id',
        $user->company_id,
    );
}`;

const budgetParsing = `$content = trim($response->choices[0]->message->content);

// The model sometimes wraps its JSON in a Markdown block
$content = trim(preg_replace('/\`\`\`(json)?/i', '', $content));

$plan = json_decode($content, true);

if (! is_array($plan)) {
    Log::error('AI budget optimization failed', ['response' => $content]);

    return [];
}

return collect($plan)
    ->mapWithKeys(fn ($amount, $category) => [$category => (float) $amount])
    ->toArray();`;

/* ---------- English ---------- */

const en: CaseStudy[] = [
  {
    slug: "healthylife-ai",
    updated: "2026-12-30",
    metaTitle: "HealthyLife AI case study: a multi-tenant Laravel SaaS",
    metaDescription:
      "How I built HealthyLife AI, an Arabic platform for nutrition clinics: patient data isolation in Laravel, AI output checked by code, and tests on every change.",
    title: "HealthyLife AI, an Arabic platform for nutrition clinics",
    shortTitle: "HealthyLife AI",
    lead: "Nutritionists use it to manage patients, build meal plans from Arabic dishes, and see who needs attention between visits. I founded it and lead the team, and I own the architecture, the database, the Laravel API and the web dashboard.",
    facts: [
      { label: "Role", value: "Founder & Tech Lead" },
      { label: "Since", value: "July 2026" },
      { label: "Status", value: "Live in production" },
      { label: "Stack", value: "Laravel 13, Next.js 16, MySQL 8, Flutter" },
    ],
    links: [
      { label: "Visit the platform", url: healthyLifeUrl("en") },
      { label: "Backend code", url: links.healthyLifeBackend },
      { label: "Dashboard code", url: links.healthyLifeFrontend },
    ],
    cover: {
      ...pictures.healthyLife.cover,
      alt: "A sunlit breakfast table: a laptop open on a patient's meal plan, the same breakfast on a plate beside it, and an apricot note on the laptop that reads nutritionist_id",
    },
    screens: [
      {
        id: "dashboard",
        tab: "Clinic dashboard",
        caption: "Each specialist starts the day with the patients who need attention and the alerts they haven't read.",
        ...pictures.healthyLife.dashboard,
        alt: "HealthyLife AI clinic dashboard in Arabic: the day's appointments, three requests from patients, and nine patients of whom four stopped logging meals",
      },
      {
        id: "meal-plan",
        tab: "Meal plan builder",
        caption: "Plans are built meal by meal from local dishes, with alternatives, and the calories and macros update with every change.",
        ...pictures.healthyLife.mealPlan,
        alt: "HealthyLife AI meal plan builder in Arabic: breakfast items with an alternative for each, and a daily summary showing 1539 of 1827 calories",
      },
      {
        id: "alerts",
        tab: "Adherence alerts",
        caption: "The system flags patients who stopped logging or went over their targets, and celebrates progress, before the next visit.",
        ...pictures.healthyLife.alerts,
        alt: "HealthyLife AI alerts page in Arabic: a new request from a patient, check-in answers that need attention, a patient who lost two kilograms and one who has not logged a meal for three days",
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "The problem",
        body: [
          "Before writing code I interviewed four practicing nutritionists. All four lost time in the same two places: designing meal plans by hand, and following up with every patient every day. The product is built around those two jobs.",
        ],
        pictures: [
          {
            ...pictures.healthyLife.phone,
            caption: "The patient opens the plan on a phone, and it is made of food from their own kitchen.",
            alt: "A phone with a patient's meal plan beside the breakfast it describes: eggs, hummus, labneh, bread and vegetables",
          },
        ],
      },
      {
        id: "data-isolation",
        heading: "Keeping each clinic's patients separate",
        body: [
          "Every nutritionist works in the same database, so one missing filter could show a patient's file to the wrong clinic. I put that rule in one place: a global scope on the model adds the nutritionist's id to every query, and new records get that id automatically.",
        ],
        pictures: [
          {
            ...pictures.healthyLife.note,
            caption: "The rule behind every screen. Not your patient? The answer is 404.",
            alt: "An apricot sticky note on a laptop, written by hand: nutritionist_id, not your patient, 404",
          },
        ],
        code: { file: "app/Models/Scopes/NutritionistScope.php", text: nutritionistScope },
        after: [
          "The scope has one blind spot. Laravel loads the patient named in the URL before our token check knows who is asking, so those endpoints run a second ownership check and answer with a 404. A separate set of tests signs in as one nutritionist and tries to open another's patients, plans, summaries and alerts.",
        ],
      },
      {
        id: "ai",
        heading: "AI output is checked before anyone reads it",
        body: ["The platform uses a language model in two places, and trusts neither on its own."],
        points: [
          {
            lead: "Weekly summary",
            text: "The model writes a short note from the patient's figures, then code checks it. A number that is not in the figures, or a claim that the weight fell when it rose, gets the note refused. After a second failed try, a fixed template is used instead.",
          },
          {
            lead: "Draft meal plan",
            text: "The model can only pick from foods that are safe for that patient's allergies. If it returns a food that was not on the list, the whole answer is dropped and a rule-based generator takes over.",
          },
          {
            lead: "Approval",
            text: "A draft stays a draft until the nutritionist activates it, the same way as a plan built by hand.",
          },
        ],
      },
      {
        id: "sign-in",
        heading: "Sign-in that reacts to a stolen token",
        body: [
          "Access tokens last 15 minutes. Refresh tokens work once, are stored only as a hash, and are replaced on every use. If an old one shows up again, every session of that account is closed. In the dashboard the refresh token sits in an HttpOnly cookie, out of reach of page scripts.",
        ],
      },
      {
        id: "schedule",
        heading: "Alerts and backups that run on their own",
        body: [
          "Every morning the system looks for patients who stopped logging meals or went over their calorie target for several days, and opens an alert for the nutritionist. It closes the alert by itself when the patient is back on track. Weekly summaries are prepared on Monday morning, and an encrypted database backup runs every night.",
        ],
      },
      {
        id: "releases",
        heading: "From pull request to production",
        body: [
          "The backend has more than 1,500 automated tests. Every pull request runs the whole suite on MySQL 8, the engine used in production, and again on SQLite. Merging to main releases the new version.",
        ],
      },
      {
        id: "today",
        heading: "Where it stands",
        body: [
          "The pilot with nutritionists in Gaza and Yemen is complete, and what they asked for (BMI, an editable calorie target, private notes on a plan) is in the product. Taqat chose HealthyLife AI as one of its success stories.",
          "I lead a team of three developers. The Flutter patient app and part of the backend support are their work.",
        ],
      },
    ],
  },
  {
    slug: "real-estate-saas",
    updated: "2026-12-30",
    metaTitle: "QAWAMIX, a real estate SaaS in Laravel: case study",
    metaDescription:
      "How a partner and I built QAWAMIX, a real estate SaaS in Laravel and Filament: company data isolation, contracts checked before signing, and SQL reports.",
    title: "QAWAMIX, one system for real estate companies",
    shortTitle: "QAWAMIX",
    lead: "Real estate companies run their projects, units, sales, contracts and payments on one shared platform, in Arabic and English. I built it with a partner.",
    facts: [
      { label: "Role", value: "Backend developer, with a partner" },
      { label: "Status", value: "Live at qawamix.com" },
      { label: "Stack", value: "Laravel 12, Filament 3, Next.js 16, MySQL, Stripe" },
    ],
    links: [
      { label: "Visit the site", url: projectLinks.realEstate.site },
      { label: "Backend code", url: projectLinks.realEstate.backend },
      { label: "Frontend code", url: projectLinks.realEstate.frontend },
    ],
    cover: {
      ...pictures.realEstate.cover,
      alt: "The QAWAMIX sales board on a tablet that stands on an architect's floor plan, beside a white model of three buildings. The keys on the plan carry one tag per company, and an apricot tag that reads company_id",
    },
    screens: [
      {
        id: "sales",
        tab: "Sales",
        caption: "Every deal is a card. The team drags it from stage to stage until it is won.",
        ...pictures.realEstate.salesEn,
        alt: "Sales board with five stages, from new to won. Two deals wait on cards with their price, one of them already won",
      },
      {
        id: "contracts",
        tab: "Contracts",
        caption: "Sale and lease contracts with their status, and a warning while a contract type has no legal text.",
        ...pictures.realEstate.contractsEn,
        alt: "Contracts page: a warning that off-plan sales have no legal template yet, above a table of sale and lease contracts marked active, under review or draft",
      },
      {
        id: "report",
        tab: "Reports",
        caption: "Approved budgets and actual costs, next to how many units are rented, vacant or under repair.",
        ...pictures.realEstate.reportEn,
        alt: "Financial report: one approved budget, 10,000 riyals of actual costs, 54.5% occupancy, six rented units, one vacant and one under maintenance",
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "The problem",
        body: [
          "Each company needs one place for projects, units, sales, contracts, payments, expenses and maintenance. They all share one database, and no company may ever see another's data.",
        ],
      },
      {
        id: "data-isolation",
        heading: "Isolation that nobody has to remember",
        body: [
          "I wrote a global scope and a small trait for it. Any model that uses the trait is filtered by the signed-in user's company, and new records get their company id automatically. In the code on GitHub twelve models use it, from properties and leases to expenses.",
        ],
        pictures: [
          {
            ...pictures.realEstate.keys,
            caption: "Every company has its own key. In the database it is called company_id.",
            alt: "Three keys on one ring over a floor plan, with a tag for each company and an apricot tag that reads company_id",
          },
        ],
        code: { file: "app/Models/Scopes/CompanyScope.php (shortened)", text: companyScope },
        after: [
          "Two cases follow a different rule. Super admins see every company. Renters browse units from all companies, so the scope steps aside for them, and they reach their own leases and payments through their account.",
        ],
      },
      {
        id: "contracts",
        heading: "Mistakes stop before the signature",
        body: [
          "A lead moves through the sales stages as a card, and a won deal turns into a sale or lease contract. The contract prints the company's own legal text in Arabic and carries its payment schedule.",
          "Two rules are checked before anyone signs: a unit with an active sale contract cannot be sold again, and the payments have to add up to the agreed price. The system says what is wrong and how to fix it.",
        ],
      },
      {
        id: "renter-portal",
        heading: "A portal for renters",
        body: [
          "The first version also has a renter side, a Next.js app on a Laravel API with Sanctum tokens. Renters see their leases, payments and notifications, and send maintenance requests. They can also apply for a unit: the app opens a Stripe checkout, and once the payment is confirmed the rental request is created.",
        ],
      },
      {
        id: "reports",
        heading: "Reports calculated in the database",
        body: [
          "The financial report of the first version shows revenue, expenses, profit and pending payments, filtered by property and date. Its totals come from SQL aggregates instead of loading every record into PHP, and it exports to PDF.",
          "The live version also measures every project against its approved budget, and its reports work in six currencies.",
        ],
        pictures: [
          {
            ...pictures.realEstate.office,
            caption: "The same buildings from the company's desk: what was approved, what it cost, and what is still empty.",
            alt: "The QAWAMIX financial report on a laptop, on top of the floor plan, next to the white model of the buildings",
          },
        ],
      },
      {
        id: "roles",
        heading: "Who built what",
        body: [
          "The code on GitHub is the first version. My part of it: the company isolation, the renter API and portal, the lease checkout, the financial report and the agency directory. My partner's part includes the plan subscriptions, the payment schedules and the AI-written unit descriptions.",
          "PHPUnit tests cover lease balances, unit availability and the AI descriptions. The AI provider is faked, so they run without a key or a connection.",
          "The two of us have kept building since, and QAWAMIX now runs on its own domain.",
        ],
      },
    ],
  },
  {
    slug: "ai-expense-manager",
    updated: "2026-12-30",
    metaTitle: "AI expense manager with Laravel and OpenAI: case study",
    metaDescription:
      "How I connected a Laravel and Filament expense manager to the OpenAI API: a monthly analysis in Arabic, a budget plan returned as JSON, and errors handled safely.",
    title: "An expense manager with an AI adviser",
    shortTitle: "AI expense manager",
    lead: "You record income and spending, set a budget for each category, and ask for an analysis of your month in plain Arabic. I built it on my own with Laravel, Filament and the OpenAI API.",
    facts: [
      { label: "Role", value: "Backend developer, solo project" },
      { label: "Status", value: "Live demo" },
      { label: "Stack", value: "Laravel 12, Filament 4, OpenAI API, MySQL" },
    ],
    links: [
      { label: "Live demo", url: projectLinks.expense.demo },
      { label: "Code", url: projectLinks.expense.code },
    ],
    cover: {
      ...pictures.expense.cover,
      alt: "A phone showing the month's spending by category, among crumpled receipts and a few coins. An apricot note beside it holds the budget as JSON, with a tick after every amount",
    },
    screens: [
      {
        id: "categories",
        tab: "Categories",
        caption: "Every category with its budget, what was spent this month, and what is left.",
        ...pictures.expense.categories,
        alt: "Categories page of the expense manager: seven categories, each with its budget, this month's spending and what remains. Groceries are $34.50 over and eating out is $36 over",
      },
      {
        id: "analysis",
        tab: "Monthly analysis",
        caption: "A short report on the month in Arabic, with three ways to save.",
        ...pictures.expense.analysis,
        alt: "The AI adviser window in Arabic: a summary of the month, the two categories that went over budget, and three tips",
      },
      {
        id: "budget",
        tab: "Budget plan",
        caption: "The current budget beside the suggested one. Nothing changes until the user applies it.",
        ...pictures.expense.budget,
        alt: "The AI budget window: every category with its current amount, the suggested amount and the difference",
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "The problem",
        body: [
          "AI advice is easy to demo and hard to build on. The answer can come back in the wrong shape, the provider can be busy, and the numbers have to make sense next to the user's real budget.",
        ],
      },
      {
        id: "two-answers",
        heading: "Two requests, two kinds of answer",
        pictures: [
          {
            ...pictures.expense.advice,
            caption: "The analysis is written for a person to read.",
            alt: "A phone standing on a desk with the AI adviser's report in Arabic, behind three receipts",
          },
          {
            ...pictures.expense.note,
            caption: "The plan is only names and numbers, checked before the app uses it.",
            alt: "An apricot note with a budget written by hand as JSON, and a red tick after each amount",
          },
        ],
        points: [
          {
            lead: "Monthly analysis, for a person to read",
            text: "The model gets the month's totals and each category's budget, and writes a short report in Arabic with three ways to save.",
          },
          {
            lead: "Budget plan, for the app to use",
            text: "The model is asked for JSON only, with the same category names and the same overall total. The app removes any Markdown around the answer, parses it, and turns every amount into a number. Anything that does not parse is thrown away.",
          },
        ],
        code: { file: "app/Services/AiExpenseAdvisor.php", text: budgetParsing },
        after: ["The user then sees the current and suggested budget side by side, and decides whether to apply a new one."],
      },
      {
        id: "privacy",
        heading: "What leaves the app",
        body: [
          "The model receives category names and totals. It never sees the individual transactions or who the user is.",
        ],
      },
      {
        id: "failures",
        heading: "When the provider is down",
        body: [
          "Rate limits and other errors are caught, logged and turned into a clear message in Arabic. If the month has no expenses yet, the app says so and does not call the provider at all.",
        ],
      },
      {
        id: "scoping",
        heading: "Each user sees only their own money",
        body: [
          "Expenses, income sources, categories, budgets and the dashboard charts are all filtered by the signed-in user. The dashboard also warns when a category goes over its budget.",
        ],
      },
    ],
  },
  {
    slug: "university-platform",
    updated: "2026-12-30",
    metaTitle: "University ticketing platform in Laravel: case study",
    metaDescription:
      "My graduation project at the Islamic University of Gaza: a Laravel, Livewire and Filament platform that routes each student request to the right staff member.",
    title: "One place for student requests at a university",
    shortTitle: "Unified University Platform",
    lead: "My graduation project at the Islamic University of Gaza, defended with distinction. A student sends a request once, and it reaches the staff member who can answer it.",
    facts: [
      { label: "Role", value: "Developer, graduation project" },
      { label: "Status", value: "Live demo" },
      { label: "Stack", value: "Laravel 12, Livewire 3, Filament 4, PostgreSQL" },
    ],
    links: [
      { label: "Live demo", url: projectLinks.university.demo },
      { label: "Code", url: projectLinks.university.code },
    ],
    cover: {
      ...pictures.university.cover,
      alt: "A student's desk: the university portal open on a laptop, lecture notes, a graduation cap on a stack of books, and an apricot request slip stamped as received",
    },
    screens: [
      {
        id: "portal",
        tab: "Student portal",
        caption: "Everything a student can ask for starts from one page.",
        ...pictures.university.portal,
        alt: "Home page of the student portal in Arabic, with entries for academic services, enquiries, advising and contacting a department",
      },
      {
        id: "requests",
        tab: "Student requests",
        caption: "Each request shows where it went and whether it is still open.",
        ...pictures.university.requests,
        alt: "A student's requests in Arabic, each with its number, the department it was sent to, its status and its dates",
      },
      {
        id: "tickets",
        tab: "Staff panel",
        caption: "Staff see the tickets they are allowed to handle, with the priority, the category and who is on it.",
        ...pictures.university.tickets,
        alt: "Tickets table in the staff panel in Arabic, with status, priority, category, student and assignee",
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "The problem",
        body: [
          "Student services and enquiries at the university needed one place, with every request routed to the right staff.",
        ],
      },
      {
        id: "routing",
        heading: "Routing a ticket to the right person",
        body: [
          "A ticket can be addressed to a course instructor, the dean, the admission office or an academic supervisor. The platform works out who holds that role, in the right department where it matters, and notifies them. Replies work like a chat, and the student is told when the ticket is resolved or closed.",
        ],
        pictures: [
          {
            ...pictures.university.slip,
            caption: "On paper, someone has to carry the request. Here the platform finds who should get it.",
            alt: "An apricot request slip with the course instructor ticked and a stamp that says it reached them, beside a rubber stamp",
          },
        ],
      },
      {
        id: "approvals",
        heading: "Changes to student records wait for approval",
        body: [
          "When staff correct a student's name, email or university number, nothing changes yet. The edit is saved as a request, and the record is updated only when that request is approved.",
        ],
      },
      {
        id: "access",
        heading: "Seven staff roles, one admin panel",
        body: [
          "Administrators, support agents, content managers, academic supervisors, deans, instructors and admission officers share one Filament panel, and policies decide what each of them can open. Students have their own interface, built with Livewire.",
        ],
        pictures: [
          {
            ...pictures.university.staff,
            caption: "The other side of the desk: requests arrive in one list instead of a pile.",
            alt: "The staff panel on a laptop, beside a pile of apricot request slips, a rubber stamp and an ink pad",
          },
        ],
      },
      {
        id: "speed",
        heading: "Keeping pages fast",
        body: [
          "Tables load their related records together instead of running a query for every row. The FAQ and the department contacts are cached, and the cache is cleared as soon as an editor changes them.",
        ],
      },
      {
        id: "deployment",
        heading: "Deployment and tests",
        body: [
          "It runs on Render in Docker, with PostgreSQL. Feature tests cover the student sign-in: a student gets in, a staff account is refused, and wrong details show an error.",
        ],
      },
    ],
  },
];

/* ---------- Arabic ---------- */

const ar: CaseStudy[] = [
  {
    ...en[0],
    metaTitle: "HealthyLife AI: منصة SaaS لعيادات التغذية بـ Laravel",
    metaDescription:
      "كيف بنيت HealthyLife AI، منصة عربية لأخصائيي التغذية بـ Laravel و Next.js: عزل بيانات المرضى بين العيادات، وفحص مخرجات الذكاء الاصطناعي، واختبارات مع كل تعديل.",
    title: "HealthyLife AI، منصة عربية لعيادات التغذية",
    lead: "يستخدمها أخصائيو التغذية لإدارة المرضى، وتصميم الخطط من أطباق عربية، ومعرفة من يحتاج متابعة بين الزيارات. أسّستها وأقود فريقها، وأتولى المعمارية وقاعدة البيانات و Laravel API ولوحة التحكم على الويب.",
    facts: [
      { label: "الدور", value: "المؤسس والقائد التقني" },
      { label: "منذ", value: "يوليو 2026" },
      { label: "الحالة", value: "تعمل في بيئة الإنتاج" },
      { label: "التقنيات", value: "Laravel 13, Next.js 16, MySQL 8, Flutter" },
    ],
    links: [
      { label: "زيارة المنصة", url: healthyLifeUrl("ar") },
      { label: "كود الـ Backend", url: links.healthyLifeBackend },
      { label: "كود لوحة التحكم", url: links.healthyLifeFrontend },
    ],
    cover: {
      ...pictures.healthyLife.cover,
      alt: "طاولة فطور مشمسة: حاسوب مفتوح على خطة غذائية لمريض، وبجانبه الفطور نفسه في طبق، وعلى الحاسوب ورقة مشمشية كُتب عليها nutritionist_id",
    },
    screens: [
      {
        id: "dashboard",
        tab: "لوحة العيادة",
        caption: "يبدأ كل أخصائي يومه بالمرضى الذين يحتاجون متابعة والتنبيهات التي لم يقرأها بعد.",
        ...pictures.healthyLife.dashboard,
        alt: "لوحة العيادة في HealthyLife AI: مواعيد اليوم، وثلاثة طلبات من المرضى، وتسعة مرضى توقّف أربعة منهم عن تسجيل وجباتهم",
      },
      {
        id: "meal-plan",
        tab: "منشئ الخطط الغذائية",
        caption: "تُبنى الخطط وجبةً وجبة من أطباق محلية مع بدائل، وتتحدّث السعرات والعناصر الغذائية مع كل تعديل.",
        ...pictures.healthyLife.mealPlan,
        alt: "منشئ الخطط الغذائية في HealthyLife AI: أصناف الفطور وبديل لكل صنف، وملخص يومي يظهر 1539 من 1827 سعرة",
      },
      {
        id: "alerts",
        tab: "تنبيهات الالتزام",
        caption: "يرصد النظام المرضى الذين توقفوا عن التسجيل أو تجاوزوا أهدافهم، ويحتفي بالتقدّم، قبل الزيارة التالية.",
        ...pictures.healthyLife.alerts,
        alt: "صفحة التنبيهات في HealthyLife AI: طلب جديد من مريض، وإجابات استبيان تحتاج انتباهًا، ومريض خسر كيلوغرامين، ومريضة لم تسجّل وجبة منذ ثلاثة أيام",
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "المشكلة",
        body: [
          "قبل كتابة الكود قابلت أربعة أخصائيي تغذية يمارسون المهنة. كلهم يضيع وقتهم في المكانين نفسيهما: تصميم الخطط يدويًا، ومتابعة كل مريض يوميًا. بُني المنتج حول هاتين المهمتين.",
        ],
        pictures: [
          {
            ...pictures.healthyLife.phone,
            caption: "يفتح المريض خطته على هاتفه، فيجدها من أكل بيته.",
            alt: "هاتف عليه خطة غذائية لمريض، وبجانبه الفطور المكتوب فيها: بيض وحمص ولبنة وخبز وخضار",
          },
        ],
      },
      {
        id: "data-isolation",
        heading: "مرضى كل عيادة معزولون عن غيرها",
        body: [
          "يعمل كل الأخصائيين على قاعدة بيانات واحدة، فنسيان فلتر واحد قد يُظهر ملف مريض لعيادة أخرى. لذلك وضعت القاعدة في مكان واحد: global scope على الـ model يضيف رقم الأخصائي إلى كل استعلام، وكل سجل جديد يأخذ هذا الرقم تلقائيًا.",
        ],
        pictures: [
          {
            ...pictures.healthyLife.note,
            caption: "القاعدة خلف كل شاشة. ليس مريضك؟ الجواب 404.",
            alt: "ورقة لاصقة مشمشية على حاسوب، مكتوب عليها بخط اليد: nutritionist_id، مريض مش إلك؟ 404",
          },
        ],
        code: { file: "app/Models/Scopes/NutritionistScope.php", text: nutritionistScope },
        after: [
          "لهذا الأسلوب ثغرة واحدة: يحمّل Laravel المريض المذكور في الرابط قبل أن يعرف فحص الـ token من صاحب الطلب. لذلك تُجري هذه المسارات فحص ملكية ثانيًا وترد بـ 404. وتوجد مجموعة اختبارات مستقلة تدخل بحساب أخصائي وتحاول فتح مرضى أخصائي آخر وخططه وملخصاته وتنبيهاته.",
        ],
      },
      {
        id: "ai",
        heading: "مخرجات الذكاء الاصطناعي تُفحص قبل أن يقرأها أحد",
        body: ["تستخدم المنصة نموذجًا لغويًا في موضعين، ولا تعتمد على أي منهما وحده."],
        points: [
          {
            lead: "الملخص الأسبوعي",
            text: "يكتب النموذج ملاحظة قصيرة من أرقام المريض، ثم يفحصها الكود. تُرفض إذا ذكرت رقمًا غير موجود في البيانات، أو قالت إن الوزن نزل وهو قد زاد. وبعد محاولة ثانية فاشلة يُستخدم قالب ثابت.",
          },
          {
            lead: "مسودة الخطة الغذائية",
            text: "يختار النموذج فقط من أطعمة آمنة لحساسية المريض. وإذا أعاد طعامًا ليس في القائمة تُهمل الإجابة كلها، ويتولى الأمر مولّد مبني على قواعد.",
          },
          {
            lead: "الاعتماد",
            text: "تبقى المسودة مسودة حتى يفعّلها الأخصائي، تمامًا مثل خطة صمّمها بيده.",
          },
        ],
      },
      {
        id: "sign-in",
        heading: "تسجيل دخول ينتبه إلى سرقة الـ token",
        body: [
          "يعيش الـ access token خمس عشرة دقيقة. أما الـ refresh token فيُستخدم مرة واحدة، ولا يُخزَّن منه إلا hash، ويتبدّل مع كل استخدام. وإذا ظهر واحد قديم مرة أخرى تُغلق كل جلسات الحساب. وفي لوحة التحكم يُحفظ في HttpOnly cookie لا تصل إليه سكربتات الصفحة.",
        ],
      },
      {
        id: "schedule",
        heading: "تنبيهات ونسخ احتياطية تعمل وحدها",
        body: [
          "كل صباح يبحث النظام عن المرضى الذين توقفوا عن تسجيل وجباتهم أو تجاوزوا هدف السعرات عدة أيام، ويفتح تنبيهًا للأخصائي، ثم يغلقه وحده عندما يعود المريض إلى المسار. وتُجهَّز الملخصات الأسبوعية صباح كل اثنين، وتؤخذ نسخة احتياطية مشفّرة من قاعدة البيانات كل ليلة.",
        ],
      },
      {
        id: "releases",
        heading: "من الـ pull request إلى الإنتاج",
        body: [
          "في الـ Backend أكثر من 1500 اختبار آلي. مع كل pull request تعمل الاختبارات كلها على MySQL 8، وهو المحرك المستخدم في الإنتاج، ثم مرة أخرى على SQLite. والدمج في main ينشر النسخة الجديدة.",
        ],
      },
      {
        id: "today",
        heading: "أين وصلت",
        body: [
          "اكتملت التجربة مع أخصائيي تغذية في غزة واليمن، وما طلبوه (BMI، وهدف سعرات قابل للتعديل، وملاحظات خاصة على الخطة) موجود في المنتج. واختارت طاقات HealthyLife AI ضمن قصص نجاحها.",
          "أقود فريقًا من ثلاثة مطورين. تطبيق Flutter للمرضى وجزء من المساندة في الـ Backend من عملهم.",
        ],
      },
    ],
  },
  {
    ...en[1],
    metaTitle: "قواميكس، نظام SaaS لشركات العقارات بـ Laravel",
    metaDescription:
      "كيف بنيت مع شريكي قواميكس، نظام SaaS لشركات العقارات بـ Laravel و Filament: عزل بيانات الشركات، وعقود تُفحص قبل توقيعها، وتقارير مالية بـ SQL.",
    title: "قواميكس، نظام واحد لشركات العقارات",
    shortTitle: "قواميكس",
    lead: "تدير شركات العقارات مشاريعها ووحداتها ومبيعاتها وعقودها ودفعاتها على منصة مشتركة، بالعربية والإنجليزية. بنيته مع شريك.",
    facts: [
      { label: "الدور", value: "مطوّر Backend، مع شريك" },
      { label: "الحالة", value: "يعمل الآن على qawamix.com" },
      { label: "التقنيات", value: "Laravel 12, Filament 3, Next.js 16, MySQL, Stripe" },
    ],
    links: [
      { label: "زيارة الموقع", url: projectLinks.realEstate.site },
      { label: "كود الـ Backend", url: projectLinks.realEstate.backend },
      { label: "كود الواجهة", url: projectLinks.realEstate.frontend },
    ],
    cover: {
      ...pictures.realEstate.cover,
      alt: "لوحة المبيعات في قواميكس على جهاز لوحي فوق مخطط معماري، وبجانبه مجسّم أبيض لثلاثة مبانٍ. على المفاتيح بطاقة لكل شركة، وبطاقة مشمشية كُتب عليها company_id",
    },
    screens: [
      {
        id: "sales",
        tab: "المبيعات",
        caption: "كل صفقة بطاقة يسحبها الفريق من مرحلة إلى أخرى حتى تنجح.",
        ...pictures.realEstate.salesAr,
        alt: "لوحة المبيعات بخمس مراحل، من جديد إلى صفقة ناجحة. فيها صفقتان على بطاقتين مع السعر، إحداهما نجحت",
      },
      {
        id: "contracts",
        tab: "العقود",
        caption: "عقود البيع والإيجار وحالة كل منها، وتنبيه ما دام نوع من العقود بلا نص قانوني.",
        ...pictures.realEstate.contractsAr,
        alt: "صفحة العقود: تنبيه بأن البيع على المخطط لا قالب قانوني له بعد، وتحته جدول عقود بيع وإيجار حالاتها نشط وقيد المراجعة ومسودة",
      },
      {
        id: "report",
        tab: "التقارير",
        caption: "الميزانيات المعتمدة والتكاليف الفعلية، وإلى جانبها عدد الوحدات المؤجرة والشاغرة وقيد الصيانة.",
        ...pictures.realEstate.reportAr,
        alt: "التقرير المالي: ميزانية معتمدة واحدة، وتكاليف فعلية بقيمة 10,000 ريال، ونسبة إشغال 54.5%، وست وحدات مؤجرة وواحدة شاغرة وواحدة قيد الصيانة",
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "المشكلة",
        body: [
          "تحتاج كل شركة مكانًا واحدًا للمشاريع والوحدات والمبيعات والعقود والدفعات والمصاريف والصيانة. وكل الشركات في قاعدة بيانات واحدة، ولا يجوز أن ترى شركة بيانات غيرها أبدًا.",
        ],
      },
      {
        id: "data-isolation",
        heading: "عزل لا يعتمد على ذاكرة المبرمج",
        body: [
          "كتبت لهذه المهمة global scope و trait صغيرًا. أي model يستخدم الـ trait تُفلتر بياناته حسب شركة المستخدم المسجّل، وكل سجل جديد يأخذ رقم الشركة تلقائيًا. يستخدمه في الكود المنشور على GitHub اثنا عشر model، من العقارات والعقود إلى المصاريف.",
        ],
        pictures: [
          {
            ...pictures.realEstate.keys,
            caption: "لكل شركة مفتاحها، واسمه في قاعدة البيانات company_id.",
            alt: "ثلاثة مفاتيح في حلقة واحدة فوق مخطط شقق، ولكل شركة بطاقة، وبطاقة مشمشية كُتب عليها company_id",
          },
        ],
        code: { file: "app/Models/Scopes/CompanyScope.php (مختصر)", text: companyScope },
        after: [
          "حالتان لهما قاعدة مختلفة: المدير العام يرى كل الشركات، والمستأجر يتصفح وحدات الشركات كلها، فلا يُطبَّق عليه الفلتر ويصل إلى عقوده ودفعاته من خلال حسابه.",
        ],
      },
      {
        id: "contracts",
        heading: "الخطأ يتوقف قبل التوقيع",
        body: [
          "ينتقل العميل المحتمل بين مراحل البيع على شكل بطاقة، وتتحول الصفقة الناجحة إلى عقد بيع أو إيجار. يُطبع العقد بالعربية بالنص القانوني الخاص بالشركة، ومعه جدول دفعاته.",
          "قاعدتان تُفحصان قبل التوقيع: الوحدة التي لها عقد بيع نشط لا تُباع مرة أخرى، ومجموع الدفعات يجب أن يساوي المبلغ المتفق عليه. ويوضّح النظام المشكلة وطريقة إصلاحها.",
        ],
      },
      {
        id: "renter-portal",
        heading: "بوابة للمستأجرين",
        body: [
          "في النسخة الأولى واجهة للمستأجر أيضًا، وهي تطبيق Next.js فوق Laravel API بمصادقة Sanctum. يرى فيها عقوده ودفعاته وإشعاراته، ويرسل طلبات الصيانة. ويمكنه التقديم على وحدة: يفتح التطبيق صفحة دفع Stripe، وبعد تأكيد الدفع يُنشأ طلب الإيجار.",
        ],
      },
      {
        id: "reports",
        heading: "تقارير تُحسب داخل قاعدة البيانات",
        body: [
          "يعرض التقرير المالي في النسخة الأولى الإيرادات والمصاريف والربح والدفعات المعلّقة، مع فلترة حسب العقار والتاريخ. تُحسب مجاميعه بـ SQL بدل تحميل كل السجلات في PHP، ويمكن تصديره PDF.",
          "وتقيس النسخة الحالية كل مشروع بميزانيته المعتمدة، وتعمل تقاريرها بست عملات.",
        ],
        pictures: [
          {
            ...pictures.realEstate.office,
            caption: "المباني نفسها من مكتب الشركة: ما اعتُمد، وما صُرف، وما بقي شاغرًا.",
            alt: "التقرير المالي في قواميكس على حاسوب فوق مخطط الشقق، وبجانبه المجسّم الأبيض للمباني",
          },
        ],
      },
      {
        id: "roles",
        heading: "من بنى ماذا",
        body: [
          "الكود المنشور على GitHub هو النسخة الأولى. عملي فيها: عزل بيانات الشركات، والـ API وبوابة المستأجرين، ودفع العقد عبر Stripe، والتقرير المالي، ودليل الشركات العقارية. ومن عمل شريكي: اشتراكات الباقات، وجدولة الدفعات، ووصف الوحدات بالذكاء الاصطناعي.",
          "تغطي اختبارات PHPUnit أرصدة العقود، وتوفّر الوحدات، ووصف الذكاء الاصطناعي، مع مزوّد وهمي حتى تعمل دون مفتاح أو اتصال.",
          "وواصلنا العمل عليه معًا بعدها، ويعمل قواميكس اليوم على نطاقه الخاص.",
        ],
      },
    ],
  },
  {
    ...en[2],
    metaTitle: "مدير مصاريف بالذكاء الاصطناعي: Laravel و OpenAI",
    metaDescription:
      "كيف ربطت مدير مصاريف مبنيًا بـ Laravel و Filament مع OpenAI API: تحليل شهري بالعربية، وخطة ميزانية بصيغة JSON، ومعالجة آمنة للأخطاء.",
    title: "مدير مصاريف فيه مستشار ذكي",
    shortTitle: "مدير المصاريف الذكي",
    lead: "تسجّل دخلك ومصاريفك، وتحدّد ميزانية لكل فئة، ثم تطلب تحليلًا لشهرك بالعربية. بنيته وحدي بـ Laravel و Filament و OpenAI API.",
    facts: [
      { label: "الدور", value: "مطوّر Backend، مشروع فردي" },
      { label: "الحالة", value: "عرض حي" },
      { label: "التقنيات", value: "Laravel 12, Filament 4, OpenAI API, MySQL" },
    ],
    links: [
      { label: "عرض حي", url: projectLinks.expense.demo },
      { label: "الكود", url: projectLinks.expense.code },
    ],
    cover: {
      ...pictures.expense.cover,
      alt: "هاتف يعرض مصاريف الشهر حسب الفئة بين إيصالات مجعّدة وبعض النقود، وبجانبه ورقة مشمشية كُتبت عليها الميزانية بصيغة JSON مع علامة صح بعد كل مبلغ",
    },
    screens: [
      {
        id: "categories",
        tab: "الفئات",
        caption: "كل فئة مع ميزانيتها، وما صُرف منها هذا الشهر، وما بقي.",
        ...pictures.expense.categories,
        alt: "صفحة الفئات في مدير المصاريف: سبع فئات، ولكل فئة ميزانيتها ومصروف هذا الشهر والباقي. البقالة تجاوزت ميزانيتها بـ 34.50 دولارًا، والمطاعم بـ 36",
      },
      {
        id: "analysis",
        tab: "تحليل الشهر",
        caption: "تقرير قصير عن الشهر بالعربية، وفيه ثلاث نصائح للتوفير.",
        ...pictures.expense.analysis,
        alt: "نافذة المستشار الذكي: ملخص الشهر، والفئتان اللتان تجاوزتا الميزانية، وثلاث نصائح",
      },
      {
        id: "budget",
        tab: "خطة الميزانية",
        caption: "الميزانية الحالية بجانب المقترحة، ولا يتغيّر شيء حتى يطبّقها المستخدم.",
        ...pictures.expense.budget,
        alt: "نافذة الميزانية المقترحة: كل فئة ومبلغها الحالي والمبلغ المقترح والفرق بينهما",
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "المشكلة",
        body: [
          "نصائح الذكاء الاصطناعي سهلة العرض وصعبة البناء عليها. قد تصل الإجابة بصيغة خاطئة، وقد يكون المزوّد مشغولًا، ويجب أن تكون الأرقام منطقية أمام ميزانية المستخدم الحقيقية.",
        ],
      },
      {
        id: "two-answers",
        heading: "طلبان، ونوعان من الإجابة",
        pictures: [
          {
            ...pictures.expense.advice,
            caption: "التحليل مكتوب ليقرأه إنسان.",
            alt: "هاتف واقف على مكتب وعليه تقرير المستشار الذكي بالعربية، وأمامه ثلاثة إيصالات",
          },
          {
            ...pictures.expense.note,
            caption: "أما الخطة فأسماء وأرقام فقط، تُفحص قبل أن يستخدمها التطبيق.",
            alt: "ورقة مشمشية عليها ميزانية مكتوبة بخط اليد بصيغة JSON، وبعد كل مبلغ علامة صح حمراء",
          },
        ],
        points: [
          {
            lead: "تحليل شهري يقرأه إنسان",
            text: "يستلم النموذج مجاميع الشهر وميزانية كل فئة، ويكتب تقريرًا قصيرًا بالعربية فيه ثلاث نصائح للتوفير.",
          },
          {
            lead: "خطة ميزانية يستخدمها التطبيق",
            text: "يُطلب من النموذج JSON فقط، بأسماء الفئات نفسها وبالمجموع الكلي نفسه. ثم يزيل التطبيق أي Markdown حول الإجابة، ويحلّلها، ويحوّل كل مبلغ إلى رقم. وما لا يمكن تحليله يُهمل.",
          },
        ],
        code: { file: "app/Services/AiExpenseAdvisor.php", text: budgetParsing },
        after: ["بعدها يرى المستخدم الميزانية الحالية والمقترحة جنبًا إلى جنب، ويقرّر إن كان يريد تطبيق ميزانية جديدة."],
      },
      {
        id: "privacy",
        heading: "ما الذي يخرج من التطبيق",
        body: ["يستلم النموذج أسماء الفئات والمجاميع فقط، ولا يرى العمليات نفسها ولا هوية المستخدم."],
      },
      {
        id: "failures",
        heading: "عندما يتعطّل المزوّد",
        body: [
          "تُلتقط أخطاء حد الطلبات وغيرها وتُسجَّل، ثم تتحوّل إلى رسالة واضحة بالعربية. وإذا لم يكن في الشهر مصاريف بعد، يخبر التطبيق المستخدم بذلك ولا يتصل بالمزوّد أصلًا.",
        ],
      },
      {
        id: "scoping",
        heading: "كل مستخدم يرى أمواله فقط",
        body: [
          "المصاريف ومصادر الدخل والفئات والميزانيات ورسوم لوحة التحكم كلها مفلترة حسب المستخدم المسجّل. وتنبّه اللوحة أيضًا عندما تتجاوز فئة ميزانيتها.",
        ],
      },
    ],
  },
  {
    ...en[3],
    metaTitle: "منصة تذاكر جامعية بـ Laravel: مشروع تخرج",
    metaDescription:
      "مشروع تخرجي في الجامعة الإسلامية بغزة: منصة بـ Laravel و Livewire و Filament توجّه طلب كل طالب إلى الموظف المناسب، مع صلاحيات وموافقات على التعديلات.",
    title: "مكان واحد لطلبات الطلبة في الجامعة",
    shortTitle: "المنصة الجامعية الموحدة",
    lead: "مشروع تخرجي في الجامعة الإسلامية بغزة، ناقشته بامتياز. يرسل الطالب طلبه مرة واحدة، فيصل إلى الموظف القادر على الرد عليه.",
    facts: [
      { label: "الدور", value: "مطوّر، مشروع التخرج" },
      { label: "الحالة", value: "عرض حي" },
      { label: "التقنيات", value: "Laravel 12, Livewire 3, Filament 4, PostgreSQL" },
    ],
    links: [
      { label: "عرض حي", url: projectLinks.university.demo },
      { label: "الكود", url: projectLinks.university.code },
    ],
    cover: {
      ...pictures.university.cover,
      alt: "مكتب طالب: المنصة الجامعية مفتوحة على حاسوب، ودفتر محاضرات، وقبعة تخرّج فوق كتب، وورقة طلب مشمشية عليها ختم الوصول",
    },
    screens: [
      {
        id: "portal",
        tab: "بوابة الطالب",
        caption: "كل ما قد يطلبه الطالب يبدأ من صفحة واحدة.",
        ...pictures.university.portal,
        alt: "الصفحة الرئيسية لبوابة الطالب، وفيها الخدمات الأكاديمية والاستفسارات ومركز الإرشاد والتواصل مع الدوائر",
      },
      {
        id: "requests",
        tab: "طلبات الطالب",
        caption: "يظهر مع كل طلب إلى أين ذهب، وهل ما زال مفتوحًا.",
        ...pictures.university.requests,
        alt: "قائمة طلبات أحد الطلبة، ولكل طلب رقمه والجهة المرسل إليها وحالته وتواريخه",
      },
      {
        id: "tickets",
        tab: "لوحة الموظفين",
        caption: "يرى الموظفون التذاكر ضمن صلاحياتهم، ومع كل تذكرة أولويتها وتصنيفها والموظف المسؤول.",
        ...pictures.university.tickets,
        alt: "جدول التذاكر في لوحة الموظفين، وفيه الحالة والأولوية والتصنيف واسم الطالب والموظف المعيّن",
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "المشكلة",
        body: ["احتاجت خدمات الطلبة واستفساراتهم في الجامعة مكانًا واحدًا، مع توجيه كل طلب إلى الموظف المناسب."],
      },
      {
        id: "routing",
        heading: "توجيه التذكرة إلى الشخص المناسب",
        body: [
          "يمكن توجيه التذكرة إلى مدرّس المساق، أو العميد، أو مكتب القبول، أو المشرف الأكاديمي. تحدّد المنصة من يحمل هذا الدور، وفي القسم الصحيح حين يلزم ذلك، ثم ترسل له إشعارًا. الردود بأسلوب المحادثة، ويصل للطالب إشعار عندما تُحل التذكرة أو تُغلق.",
        ],
        pictures: [
          {
            ...pictures.university.slip,
            caption: "على الورق يحتاج الطلب من يحمله. هنا تجد المنصة من يستلمه.",
            alt: "ورقة طلب مشمشية مؤشَّر فيها على مدرّس المادة وعليها ختم الوصول، وبجانبها ختم خشبي",
          },
        ],
      },
      {
        id: "approvals",
        heading: "تعديل بيانات الطالب ينتظر الموافقة",
        body: [
          "عندما يصحّح الموظف اسم الطالب أو بريده أو رقمه الجامعي لا يتغيّر شيء بعد. يُحفظ التعديل كطلب، ولا يتحدّث السجل إلا بعد الموافقة عليه.",
        ],
      },
      {
        id: "access",
        heading: "سبعة أدوار للموظفين في لوحة واحدة",
        body: [
          "المدير وموظف الدعم ومدير المحتوى والمشرف الأكاديمي والعميد والمدرّس وموظف القبول يستخدمون لوحة Filament واحدة، وتحدّد الـ policies ما يفتحه كل منهم. وللطلبة واجهة خاصة مبنية بـ Livewire.",
        ],
        pictures: [
          {
            ...pictures.university.staff,
            caption: "الجهة الأخرى من المكتب: تصل الطلبات في قائمة واحدة بدل كومة أوراق.",
            alt: "لوحة الموظفين على حاسوب، وبجانبها كومة من أوراق الطلبات المشمشية وختم خشبي ومحبرة",
          },
        ],
      },
      {
        id: "speed",
        heading: "صفحات سريعة",
        body: [
          "تحمّل الجداول السجلات المرتبطة دفعة واحدة بدل استعلام لكل صف. وتُحفظ الأسئلة الشائعة وبيانات تواصل الأقسام في الـ cache، وتُمسح منه فور أن يعدّلها المحرّر.",
        ],
      },
      {
        id: "deployment",
        heading: "النشر والاختبارات",
        body: [
          "تعمل على Render داخل Docker مع PostgreSQL. وتغطي اختبارات feature دخول الطالب: يدخل الطالب، ويُرفض حساب الموظف، وتظهر رسالة خطأ عند إدخال بيانات خاطئة.",
        ],
      },
    ],
  },
];

export const caseStudies: Record<Lang, CaseStudy[]> = { en, ar };

export const caseSlugs = en.map((study) => study.slug);

export function getCaseStudy(lang: Lang, slug: string): CaseStudy | undefined {
  return caseStudies[lang].find((study) => study.slug === slug);
}

/** Path of a case study page, without the host. */
export function casePath(lang: Lang, slug: string): string {
  return lang === "ar" ? `/ar/work/${slug}` : `/work/${slug}`;
}

/** Every picture on a case study page, the one that stands for the project first. */
export function casePictures({ cover, screens, sections }: CaseStudy): string[] {
  return [cover, ...screens, ...sections.flatMap((section) => section.pictures ?? [])].map(({ src }) => src);
}
