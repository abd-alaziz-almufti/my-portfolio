import { projectLinks, healthyLifeUrl, links, type Lang } from "./content";

/**
 * One page per featured project: /work/<slug> and /ar/work/<slug>.
 * Every statement here was checked against the project's public repository,
 * so keep it that way when editing: describe what the code does today.
 */

export type CaseSection = {
  id: string;
  heading: string;
  body?: string[];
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
  /** The illustration that stands for the project. */
  cover: { src: string; color: string; blur: string; alt: string };
  /** A real screen of the product. */
  image: { src: string; alt: string };
  sections: CaseSection[];
};

export const PUBLISHED = "2026-12-23";

/** Pictures in /public/images/covers. The colour and the tiny copy stand in while one loads. */
const covers = {
  healthyLife: {
    src: "/images/covers/healthylife-ai.webp",
    color: "#83c397",
    blur: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAwBACdASoSAAwAPslSoksnpKMhsAgA8BkJbACdMoADYVhQdzjcSMgKGgAA/fy2m33G/DzsJU2R21k7qmkrKGNmw1Zv68M2clc5usi1AKrsIlsrUQy19mAdDxP3JnfnKdZPdeIlrC4vds+Gf/4WfA6rUtsQb74/jgAAAA==",
  },
  realEstate: {
    src: "/images/covers/real-estate-saas.webp",
    color: "#c25f41",
    blur: "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAACQAwCdASoSAAwAPslUo0unpKMhsAgA8BkJagCdAA8Dpq7BmWgAAPuVE4MbN4zNqoN/HhcBhsWO9JHE8XY41xc3k9UevHdH6JyJvqB0E5kHKFBoKlGxb7EeKWLCXofOawYKcwAA",
  },
  expense: {
    src: "/images/covers/ai-expense-manager.webp",
    color: "#8b79cc",
    blur: "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADQAwCdASoSAAwAPslSoksnpKMhsAgA8BkJbACdMoR3AA+Rwj1lSwgAzcOs4TTvpsnVyl4K59hgJ9rNHnHQhY9nKJnlU1cpvVS+tL2JA7bkeN849F6LBJNhvz4But99Xjsjynj4I0M8GIrwAAA=",
  },
  university: {
    src: "/images/covers/university-platform.webp",
    color: "#6899cc",
    blur: "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAAAwBACdASoSAAwAPslSoksnpKMhsAgA8BkJbACdMoRwACaujwmpF2vPyQAA4fR9CEtub3r1fwuCq5lQaAyhRcjl5xKMo/zMs/A91chTAK/wAL5y7yT3QtuKzKgFFudrA9mf4EqSAJBxfXp6PWe9SEaugAA=",
  },
};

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
    updated: "2026-12-26",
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
      ...covers.healthyLife,
      alt: "A breakfast tray laid out like a dashboard: the plate sits inside its calorie ring, next to three nutrient gauges and an alert bell",
    },
    image: {
      src: "/images/hl-dashboard.webp",
      alt: "HealthyLife AI clinic dashboard in Arabic, showing patient counts and patients who stopped logging meals",
    },
    sections: [
      {
        id: "problem",
        heading: "The problem",
        body: [
          "Before writing code I interviewed four practicing nutritionists. All four lost time in the same two places: designing meal plans by hand, and following up with every patient every day. The product is built around those two jobs.",
        ],
      },
      {
        id: "data-isolation",
        heading: "Keeping each clinic's patients separate",
        body: [
          "Every nutritionist works in the same database, so one missing filter could show a patient's file to the wrong clinic. I put that rule in one place: a global scope on the model adds the nutritionist's id to every query, and new records get that id automatically.",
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
    updated: "2026-12-26",
    metaTitle: "Multi-tenant real estate SaaS in Laravel: case study",
    metaDescription:
      "How a partner and I built a real estate SaaS with Laravel, Filament and Next.js: company data isolation, a renter portal, Stripe checkout and SQL reports.",
    title: "A multi-tenant SaaS for real estate companies",
    shortTitle: "Real estate SaaS",
    lead: "Property companies run their units, leases, payments and maintenance on one shared platform, and their renters get a portal of their own. I built it with a partner.",
    facts: [
      { label: "Role", value: "Backend developer, with a partner" },
      { label: "Status", value: "Live demo" },
      { label: "Stack", value: "Laravel 12, Filament 3, Next.js 16, MySQL, Stripe" },
    ],
    links: [
      { label: "Live demo", url: projectLinks.realEstate.demo },
      { label: "Backend code", url: projectLinks.realEstate.backend },
      { label: "Frontend code", url: projectLinks.realEstate.frontend },
    ],
    cover: {
      ...covers.realEstate,
      alt: "Three buildings, each inside its own locked glass case, all standing on one shared base",
    },
    image: {
      src: "/images/real-estate-saas.webp",
      alt: "Home page of the real estate platform, with a search by location, price and bedrooms",
    },
    sections: [
      {
        id: "problem",
        heading: "The problem",
        body: [
          "Each company needs one place for properties, units, leases, payments, expenses and maintenance. They all share one database, and no company may ever see another's data.",
        ],
      },
      {
        id: "data-isolation",
        heading: "Isolation that nobody has to remember",
        body: [
          "I wrote a global scope and a small trait for it. Any model that uses the trait is filtered by the signed-in user's company, and new records get their company id automatically. Twelve models use it today, from properties and leases to expenses.",
        ],
        code: { file: "app/Models/Scopes/CompanyScope.php (shortened)", text: companyScope },
        after: [
          "Two cases follow a different rule. Super admins see every company. Renters browse units from all companies, so the scope steps aside for them, and they reach their own leases and payments through their account.",
        ],
      },
      {
        id: "renter-portal",
        heading: "A portal for renters",
        body: [
          "The renter side is a Next.js app on a Laravel API with Sanctum tokens. Renters see their leases, payments and notifications, and send maintenance requests. They can also apply for a unit: the app opens a Stripe checkout, and once the payment is confirmed the rental request is created.",
        ],
      },
      {
        id: "reports",
        heading: "Reports calculated in the database",
        body: [
          "The financial report shows revenue, expenses, profit and pending payments, filtered by property and date, next to occupancy. The totals come from SQL aggregates instead of loading every record into PHP, and the report exports to PDF.",
        ],
      },
      {
        id: "roles",
        heading: "Who built what",
        body: [
          "My part: the company isolation, the renter API and portal, the lease checkout, the financial report and the agency directory. My partner's part includes the plan subscriptions, the payment schedules and the AI-written unit descriptions.",
          "PHPUnit tests cover lease balances, unit availability and the AI descriptions. The AI provider is faked, so they run without a key or a connection.",
        ],
      },
    ],
  },
  {
    slug: "ai-expense-manager",
    updated: "2026-12-26",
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
      ...covers.expense,
      alt: "Stacks of coins on a receipt, held between two curly braces, with an AI sparkle above them",
    },
    image: {
      src: "/images/ai-expense-manager.webp",
      alt: "Expense manager dashboard with monthly income, spending and a chart of expenses by category",
    },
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
    updated: "2026-12-26",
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
      ...covers.university,
      alt: "A sorting cabinet with a graduation cap on top, and one ticket entering the right slot",
    },
    image: {
      src: "/images/university-platform.webp",
      alt: "Home page of the Unified University Platform in Arabic, with entry points for students and staff",
    },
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
      ...covers.healthyLife,
      alt: "صينية فطور مرتّبة كلوحة تحكم: الطبق داخل حلقة السعرات، وإلى جانبه ثلاثة مؤشرات للعناصر الغذائية وجرس تنبيه",
    },
    image: {
      src: "/images/hl-dashboard.webp",
      alt: "لوحة العيادة في HealthyLife AI تعرض أعداد المرضى ومن توقفوا عن تسجيل وجباتهم",
    },
    sections: [
      {
        id: "problem",
        heading: "المشكلة",
        body: [
          "قبل كتابة الكود قابلت أربعة أخصائيي تغذية يمارسون المهنة. كلهم يضيع وقتهم في المكانين نفسيهما: تصميم الخطط يدويًا، ومتابعة كل مريض يوميًا. بُني المنتج حول هاتين المهمتين.",
        ],
      },
      {
        id: "data-isolation",
        heading: "مرضى كل عيادة معزولون عن غيرها",
        body: [
          "يعمل كل الأخصائيين على قاعدة بيانات واحدة، فنسيان فلتر واحد قد يُظهر ملف مريض لعيادة أخرى. لذلك وضعت القاعدة في مكان واحد: global scope على الـ model يضيف رقم الأخصائي إلى كل استعلام، وكل سجل جديد يأخذ هذا الرقم تلقائيًا.",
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
    metaTitle: "نظام عقارات SaaS متعدد المستأجرين بـ Laravel",
    metaDescription:
      "كيف بنيت مع شريكي نظام SaaS لشركات العقارات بـ Laravel و Filament و Next.js: عزل بيانات الشركات، وبوابة للمستأجرين، ودفع عبر Stripe، وتقارير مالية بـ SQL.",
    title: "نظام SaaS متعدد المستأجرين لشركات العقارات",
    shortTitle: "نظام إدارة العقارات",
    lead: "تدير شركات العقارات وحداتها وعقودها ودفعاتها وصيانتها على منصة مشتركة، وللمستأجرين بوابة خاصة بهم. بنيته مع شريك.",
    facts: [
      { label: "الدور", value: "مطوّر Backend، مع شريك" },
      { label: "الحالة", value: "عرض حي" },
      { label: "التقنيات", value: "Laravel 12, Filament 3, Next.js 16, MySQL, Stripe" },
    ],
    links: [
      { label: "عرض حي", url: projectLinks.realEstate.demo },
      { label: "كود الـ Backend", url: projectLinks.realEstate.backend },
      { label: "كود الواجهة", url: projectLinks.realEstate.frontend },
    ],
    cover: {
      ...covers.realEstate,
      alt: "ثلاثة مبانٍ، كل مبنى داخل صندوق زجاجي مقفل خاص به، وكلها فوق قاعدة واحدة مشتركة",
    },
    image: {
      src: "/images/real-estate-saas.webp",
      alt: "الصفحة الرئيسية لمنصة العقارات وفيها بحث حسب الموقع والسعر وعدد الغرف",
    },
    sections: [
      {
        id: "problem",
        heading: "المشكلة",
        body: [
          "تحتاج كل شركة مكانًا واحدًا للعقارات والوحدات والعقود والدفعات والمصاريف والصيانة. وكل الشركات في قاعدة بيانات واحدة، ولا يجوز أن ترى شركة بيانات غيرها أبدًا.",
        ],
      },
      {
        id: "data-isolation",
        heading: "عزل لا يعتمد على ذاكرة المبرمج",
        body: [
          "كتبت لهذه المهمة global scope و trait صغيرًا. أي model يستخدم الـ trait تُفلتر بياناته حسب شركة المستخدم المسجّل، وكل سجل جديد يأخذ رقم الشركة تلقائيًا. يستخدمه اليوم اثنا عشر model، من العقارات والعقود إلى المصاريف.",
        ],
        code: { file: "app/Models/Scopes/CompanyScope.php (مختصر)", text: companyScope },
        after: [
          "حالتان لهما قاعدة مختلفة: المدير العام يرى كل الشركات، والمستأجر يتصفح وحدات الشركات كلها، فلا يُطبَّق عليه الفلتر ويصل إلى عقوده ودفعاته من خلال حسابه.",
        ],
      },
      {
        id: "renter-portal",
        heading: "بوابة للمستأجرين",
        body: [
          "واجهة المستأجر تطبيق Next.js فوق Laravel API بمصادقة Sanctum. يرى فيها عقوده ودفعاته وإشعاراته، ويرسل طلبات الصيانة. ويمكنه التقديم على وحدة: يفتح التطبيق صفحة دفع Stripe، وبعد تأكيد الدفع يُنشأ طلب الإيجار.",
        ],
      },
      {
        id: "reports",
        heading: "تقارير تُحسب داخل قاعدة البيانات",
        body: [
          "يعرض التقرير المالي الإيرادات والمصاريف والربح والدفعات المعلّقة، مع فلترة حسب العقار والتاريخ، وإلى جانبها نسبة الإشغال. تُحسب المجاميع بـ SQL بدل تحميل كل السجلات في PHP، ويمكن تصدير التقرير PDF.",
        ],
      },
      {
        id: "roles",
        heading: "من بنى ماذا",
        body: [
          "عملي: عزل بيانات الشركات، والـ API وبوابة المستأجرين، ودفع العقد عبر Stripe، والتقرير المالي، ودليل الشركات العقارية. ومن عمل شريكي: اشتراكات الباقات، وجدولة الدفعات، ووصف الوحدات بالذكاء الاصطناعي.",
          "تغطي اختبارات PHPUnit أرصدة العقود، وتوفّر الوحدات، ووصف الذكاء الاصطناعي، مع مزوّد وهمي حتى تعمل دون مفتاح أو اتصال.",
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
      ...covers.expense,
      alt: "أكوام نقود فوق فاتورة بين قوسين معقوفين، وفوقها نجمة الذكاء الاصطناعي",
    },
    image: {
      src: "/images/ai-expense-manager.webp",
      alt: "لوحة مدير المصاريف تعرض الدخل والمصروف الشهري ورسمًا للمصاريف حسب الفئة",
    },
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
      ...covers.university,
      alt: "خزانة فرز فوقها قبعة تخرّج، وتذكرة واحدة تدخل الخانة الصحيحة",
    },
    image: {
      src: "/images/university-platform.webp",
      alt: "الصفحة الرئيسية للمنصة الجامعية الموحدة وفيها مداخل للطلبة والموظفين",
    },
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
