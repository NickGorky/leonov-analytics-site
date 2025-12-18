"use client";

import React, { useState } from "react";

type Lang = "en" | "ru" | "he";

// --- Простейшие "Card" и "Button" прямо в этом файле ---

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={
        "bg-slate-900/60 border border-slate-700/80 rounded-3xl " + className
      }
    >
      {children}
    </div>
  );
}

function CardHeader({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={"px-5 pt-5 pb-2 " + className}>{children}</div>;
}

function CardTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3 className={"font-semibold text-slate-100 " + className}>{children}</h3>
  );
}

function CardContent({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={"px-5 pb-5 space-y-2 " + className}>{children}</div>;
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
  size?: "sm" | "md";
  className?: string;
  asChild?: boolean; // будем просто игнорировать, чтобы не ломать JSX
};

function Button({
  children,
  variant = "default",
  size = "md",
  className = "",
  asChild, // eslint-disable-line @typescript-eslint/no-unused-vars
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-950";
  const sizeCls = size === "sm" ? "px-4 py-2 text-xs md:text-sm" : "px-5 py-2";
  const variantCls =
    variant === "outline"
      ? "border border-slate-600 bg-transparent text-slate-100 hover:bg-slate-900/60"
      : "bg-sky-500 text-white hover:bg-sky-400";

  return (
    <button className={`${base} ${sizeCls} ${variantCls} ${className}`} {...rest}>
      {children}
    </button>
  );
}

// --- Тексты трёх языков (тот вариант, который уже работал и тебе понравился) ---

type TextBlock = {
  dir: "ltr" | "rtl";
  navTagline: string;
  heroBadge: string;
  heroTitle: React.ReactNode;
  heroIntro: string;
  heroSub: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;

  aboutTitle: string;
  aboutP1: React.ReactNode;
  aboutP2: string;

  servicesTitle: string;
  servicesIntro: string;
  s1Title: string;
  s1P1: string;
  s1List: string[];
  s2Title: string;
  s2P1: string;
  s3Title: string;
  s3P1: string;

  advTitle: string;
  advP1: string | React.ReactNode;
  advP2: string | React.ReactNode;
  advP3: string | React.ReactNode;
  advP4: string | React.ReactNode;

  casesTitle: string;
  casesIntro: string;
  case1Title: string;
  case1Goal: string;
  case1Approach: string;
  case1Outcome: string;
  case2Title: string;
  case2Goal: string;
  case2Approach: string;
  case2Outcome: string;
  case3Title: string;
  case3Goal: string;
  case3Approach: string;
  case3Outcome: string;

  contactTitle: string;
  contactP1: string;
  emailLabel: string;
  locationLabel: string;
  locationText: string;
  contactCardTitle: string;
  contactCardIntro: string;
  contactCardList: string[];

  footerLine1: string;
  footerLine2: string;
};

const TEXT: Record<Lang, TextBlock> = {
  en: {
    dir: "ltr",
    navTagline: "Statistical & Analytical Consulting",

    heroBadge: "Statistical & Analytical Consulting",
    heroTitle: (
      <>
        From data to clarity
        <span className="text-sky-300"> and decisions.</span>
      </>
    ),
    heroIntro:
      "A research-focused consulting group based in Israel, working internationally. We help transform complex datasets and statistical models into clear analytical insights.",
    heroSub:
      "We work with clients in Israel and worldwide, supporting both one-time analytical tasks and long-term research collaborations.",
    heroPrimaryCta: "Discuss a project",
    heroSecondaryCta: "Services",

    aboutTitle: "About",
    aboutP1: (
      <>
        Leonov Analytics is led by{" "}
        <span className="font-semibold">Nickolay Leonov, Ph.D.</span>, an
        applied mathematician with more than fifty years of experience in
        probability theory, optimization, applied statistics, and
        interdisciplinary research. He has worked with medical, sociological,
        marketing, and business data, combining mathematical thinking with
        practical constraints.
      </>
    ),
    aboutP2:
      "Depending on the project, we involve a global network of external experts in applied statistics, sociology, and marketing research. The team configuration is adapted to each task.",

    servicesTitle: "Services",
    servicesIntro:
      "Our work spans several areas. They can be combined into an analytical framework tailored to your needs.",
    s1Title: "Research consulting (medicine, sociology, marketing)",
    s1P1:
      "Methodological and analytical support for empirical research where both domain expertise and a clear analytical methodology are required.",
    s1List: [
      "Questionnaire and study design, operationalization of concepts",
      "Choosing appropriate metrics and endpoints",
      "Analysis of observational and experimental data",
      "Support for publications, theses, and reports",
    ],
    s2Title: "Mathematical modelling & simulation",
    s2P1:
      "Building models for complex systems where experiments are costly or infeasible: simulation, exploration of scenarios, and robustness checks.",
    s3Title: "Python tools & LLM-based automation",
    s3P1:
      "Practical tools for data analysis and automation: scripts, analysis templates, and LLM-based utilities for classification, automatic reports, or model interpretation.",

    advTitle: "Advanced methods & research",
    advP1:
      "In addition to widely used statistical tools, we apply analytical methods developed within our own structural–approximation framework. This approach focuses on achieving clear interpretability and aligning analytical structure with the substantive structure of the data.",
    advP2:
      "The framework assumes that both the input information and the research goals should be organized on a shared methodological foundation while allowing for a wider variety of mathematical structures than those used in classical statistics.",
    advP3: (
      <>
        One example is the <span className="font-semibold">Parliament method</span>: a
        family of techniques for constructing relatively small sets of
        representative objects that summarize the population under study.
        Depending on the research goal, different variants of the method
        highlight different types of representativeness—ranging from
        generalizations of familiar clustering methods such as k-means to
        conceptually distinct approaches aimed at stability, conservativeness,
        or compromise.
      </>
    ),
    advP4:
      "These methods are used when questions of interpretability, robustness, or structural clarity are central to the analysis, or when standard tools provide unstable or insufficiently meaningful solutions.",

    casesTitle: "Case studies",
    casesIntro:
      "Below are illustrative examples of typical projects. More detailed descriptions can be provided on request, subject to confidentiality constraints.",
    case1Title: "Oncology: survival analysis",
    case1Goal:
      "Goal: evaluate prognostic factors and compare treatment strategies based on time-to-event data.",
    case1Approach:
      "Approach: careful data cleaning, selection of appropriate survival models, treatment of censoring, and sensitivity checks.",
    case1Outcome:
      "Outcome: a clear statistical report with interpretable conclusions and visual tools for the clinical team.",
    case2Title: "Sociological research: segmentation",
    case2Goal:
      "Goal: divide respondents into groups based on attitudes and behaviour to inform communication strategies.",
    case2Approach:
      "Approach: variable selection, clustering methods, stability checks, and joint interpretation of types with stakeholders.",
    case2Outcome:
      "Outcome: a clear typology, profiles of each group, and recommendations for further research and practical work.",
    case3Title: "Business & operations: forecasting",
    case3Goal:
      "Goal: build demand or workload forecasts under uncertainty to support resource planning.",
    case3Approach:
      "Approach: analysis of historical data, selection and calibration of appropriate models, scenario analysis, and forecast quality assessment.",
    case3Outcome:
      "Outcome: a practical forecasting tool and recommendations on how to integrate it into decision-making processes.",

    contactTitle: "Contact",
    contactP1:
      "For an initial contact, a short description of your data and question is usually sufficient. We can then propose several options for collaboration.",
    emailLabel: "Email",
    locationLabel: "Location",
    locationText:
      "Based in Israel, working online with clients in Israel and worldwide.",
    contactCardTitle: "A possible structure of the first message",
    contactCardIntro: "You may briefly mention:",
    contactCardList: [
      "Who you are and what your field is.",
      "What data or research question you have.",
      "What kind of result you would like to obtain.",
      "Any constraints (timeline, format, budget considerations, etc.).",
    ],

    footerLine1: "Statistical & analytical consulting based in Israel.",
    footerLine2: "From data to clarity and decisions.",
  },

  ru: {
    dir: "ltr",
    navTagline: "Статистический и аналитический консалтинг",

    heroBadge: "Статистический и аналитический консалтинг",
    heroTitle: (
      <>
        Аналитические решения для данных — ясно,
        <span className="text-sky-300"> надежно, профессионально.</span>
      </>
    ),
    heroIntro:
      "Мы помогаем организациям принимать взвешенные решения на основе данных, используя современные методы анализа, статистики и моделирования.",
    heroSub:
      "Работаем в Израиле и онлайн с клиентами из разных стран. Возможны как разовые задачи, так и долгосрочные исследовательские проекты.",
    //heroPrimaryCta: "Обсудить проект",
    heroSecondaryCta: "Услуги",

    aboutTitle: "О нас",
    aboutP1: (
      <>
        Leonov Analytics возглавляет{" "}
        <span className="font-semibold">Николай Леонов, Ph.D.</span> — прикладной
        математик с более чем пятидесятилетним опытом в теории вероятностей,
        оптимизации, прикладной статистике и междисциплинарных исследованиях.
      </>
    ),
    aboutP2:
      "В разных проектах мы привлекаем внешних экспертов в области прикладной статистики, социологии и маркетинговых исследований. Состав команды подбирается под задачу.",

    servicesTitle: "Услуги",
    servicesIntro:
      "Наши услуги можно комбинировать в единую аналитическую схему, адаптированную под ваши задачи.",
    s1Title:
      "Исследовательский консалтинг (медицина, социология, маркетинг)",
    s1P1:
      "Методологическое и аналитическое сопровождение эмпирических исследований, где важны и предметная экспертиза, и ясная аналитическая методология.",
    s1List: [
      "Разработка программы исследования и анкет, операционализация понятий",
      "Выбор показателей и конечных точек",
      "Анализ наблюдательных и экспериментальных данных",
      "Поддержка при подготовке статей, отчетов, диссертаций",
    ],
    s2Title: "Математическое моделирование и имитация",
    s2P1:
      "Построение моделей для сложных систем, где эксперименты дороги или затруднены: моделирование, перебор сценариев, проверка устойчивости решений.",
    s3Title: "Инструменты на Python и LLM",
    s3P1:
      "Практические инструменты для анализа данных и автоматизации: скрипты, шаблоны анализа, утилиты на базе LLM для классификации, отчетности и интерпретации моделей.",

    advTitle: "Продвинутые методы и исследовательская методология",
    advP1:
      "Помимо широко используемых статистических инструментов, мы применяем методы, разработанные в рамках собственной структурно-аппроксимативной методологии.",
    advP2:
      "Этот подход нацелен на интерпретируемость и согласование аналитической структуры с содержательной структурой данных.",
    advP3:
      "Методология исходит из того, что и входная информация, и цели исследования должны быть согласованы на общей методологической основе, при этом допускается более широкий спектр математических структур, чем в классической статистике.",
    advP4:
      "Одним из примеров является метод парламента — семейство процедур, которые строят относительно небольшие множества репрезентативных объектов, представляющих изучаемую совокупность. В зависимости от цели исследования используются варианты, акцентирующие типичность, устойчивость, консервативность или компромисс.",

    casesTitle: "Примеры проектов",
    casesIntro:
      "Ниже приведены типичные примеры задач. Более подробные описания возможны при сохранении конфиденциальности исходных данных.",
    case1Title: "Онкология: анализ выживаемости",
    case1Goal:
      "Цель: оценка прогностических факторов и сравнение стратегий лечения по данным «время до события».",
    case1Approach:
      "Подход: очистка данных, выбор моделей выживаемости, учет цензурирования, проверка устойчивости выводов.",
    case1Outcome:
      "Результат: понятный статистический отчет с интерпретацией для клинической команды и визуальными материалами.",
    case2Title: "Социология: сегментация респондентов",
    case2Goal:
      "Цель: выделить группы респондентов по установкам и поведению для выработки коммуникационных стратегий.",
    case2Approach:
      "Подход: отбор переменных, методы кластеризации, проверка устойчивости, совместная интерпретация типов с заказчиком.",
    case2Outcome:
      "Результат: типология, профили групп и рекомендации для дальнейшей работы.",
    case3Title: "Бизнес и операции: прогнозирование нагрузки",
    case3Goal:
      "Цель: построить прогноз спроса или нагрузки в условиях неопределенности для планирования ресурсов.",
    case3Approach:
      "Подход: анализ исторических данных, выбор и калибровка моделей, сценарный анализ, оценка качества прогнозов.",
    case3Outcome:
      "Результат: практический инструмент прогнозирования и рекомендации по его встраиванию в процессы принятия решений.",

    contactTitle: "Контакты",
    contactP1:
      "Для первого контакта обычно достаточно кратко описать свои данные и вопрос. Затем мы сможем предложить варианты сотрудничества.",
    emailLabel: "Электронная почта",
    locationLabel: "Местоположение",
    locationText:
      "Мы работаем из Израиля, сотрудничая онлайн с заказчиками в разных странах.",
    contactCardTitle: "Как может выглядеть первое письмо",
    contactCardIntro: "Вы можете коротко указать:",
    contactCardList: [
      "кто вы и в какой области работаете;",
      "какие данные или исследовательский вопрос у вас есть;",
      "какого результата вы ожидаете;",
      "каковы ограничения (сроки, формат, бюджет и т.п.).",
    ],

    footerLine1: "Статистический и аналитический консалтинг, Израиль.",
    footerLine2: "От данных к ясности и решениям.",
  },

  he: {
    dir: "rtl",
    navTagline: "ייעוץ סטטיסטי ואנליטי",

    heroBadge: "ייעוץ סטטיסטי ואנליטי",
    heroTitle: (
      <>
        מניתוחי נתונים
        <span className="text-sky-300"> לבהירות ולהחלטות.</span>
      </>
    ),
    heroIntro:
      "קבוצת ייעוץ ממוקדת־מחקר הפועלת מישראל ועובדת עם לקוחות בארץ ובעולם. אנחנו מסייעים להפוך מאגרי נתונים מורכבים ומודלים סטטיסטיים לתובנות ברורות.",
    heroSub:
      "אנחנו עובדים גם עם משימות חד־פעמיות וגם עם שיתופי פעולה ארוכי טווח, בהתאם לצורך של הארגון.",
    heroPrimaryCta: "לדון בפרויקט",
    heroSecondaryCta: "שירותים",

    aboutTitle: "עלינו",
    aboutP1: (
      <>
        Leonov Analytics מנוהלת על ידי{" "}
        <span className="font-semibold">Nickolay Leonov, Ph.D.</span>, מתמטיקאי
        יישומי עם ניסיון של למעלה מחמישים שנה בתורת ההסתברות, אופטימיזציה,
        סטטיסטיקה יישומית ומחקר בין־תחומי.
      </>
    ),
    aboutP2:
      "בהתאם לפרויקט, אנחנו משלבים מומחים חיצוניים בסטטיסטיקה יישומית, סוציולוגיה ומחקר שיווקי. הרכב הצוות מותאם לכל משימה.",

    servicesTitle: "שירותים",
    servicesIntro:
      "תחומי הפעילות שלנו יכולים להשתלב למסגרת אנליטית אחת, המותאמת לצרכים של כל לקוח.",
    s1Title: "ליווי מחקרי (רפואה, סוציולוגיה, שיווק)",
    s1P1:
      "ליווי מתודולוגי ואנליטי למחקר אמפירי, שבו נדרשים גם ידע מקצועי בתחום וגם מסגרת אנליטית ברורה.",
    s1List: [
      "תכנון מחקר ושאלונים, הגדרת מדדים ומושגים",
      "בחירת מדדי תוצאה מתאימים",
      "ניתוח נתונים תצפיתיים וניסיוניים",
      "סיוע בהכנת דוחות, מאמרים ותזות",
    ],
    s2Title: "מודלים מתמטיים וסימולציה",
    s2P1:
      "בניית מודלים למערכות מורכבות, כאשר ניסויים יקרים או כמעט בלתי אפשריים: סימולציה, בחינת תרחישים ובדיקת רובוסטיות.",
    s3Title: "כלי Python ואוטומציה מבוססת LLM",
    s3P1:
      "פיתוח כלים מעשיים לניתוח נתונים ולאוטומציה: סקריפטים, תבניות ניתוח וכלים מבוססי LLM לסיווג, דיווח והסבר מודלים.",

    advTitle: "שיטות מתקדמות ומחקר",
    advP1:
      "בנוסף לכלים הסטטיסטיים המקובלים, אנחנו מיישמים גישות אנליטיות שפותחו במסגרת מתודולוגית ייחודית – מסגרת אנליטית בעלת גישה מבנית־אפרוקסימטיבית.",
    advP2:
      "מטרת הגישה היא לאפשר פרשנות ברורה ולבנות מבנים אנליטיים המתואמים למבנה המהותי של הנתונים.",
    advP3:
      "המסגרת מניחה שגם הנתונים וגם מטרות המחקר צריכים להיות מאורגנים על בסיס מתודולוגי משותף, תוך פתיחת אפשרות למגוון רחב יותר של מבנים מתמטיים בהשוואה לסטטיסטיקה קלאסית.",
    advP4:
      "אחד הכלים המרכזיים במסגרת זו הוא שיטת הפרלמנט – משפחה של שיטות ליצירת קבוצות ייצוגיות קטנות יחסית המסכמות את האוכלוסייה הנבחנת. וריאנטים שונים של השיטה מדגישים סוגים שונים של ייצוגיות: מהרחבות של שיטות מוכרות כמו k-means ועד גישות שונות לחלוטין, המתמקדות ביציבות, שמרנות או פשרה.",

    casesTitle: "דוגמאות לפרויקטים",
    casesIntro:
      "להלן דוגמאות טיפוסיות לסוגי פרויקטים. פרטים נוספים יכולים להינתן בכפוף לשיקולי סודיות.",
    case1Title: "אונקולוגיה: ניתוח הישרדות",
    case1Goal:
      "מטרה: הערכת גורמים פרוגנוסטיים והשוואת אסטרטגיות טיפול על סמך נתוני זמן־עד־אירוע.",
    case1Approach:
      "גישה: ניקוי נתונים, בחירת מודלי הישרדות מתאימים, התייחסות לצנזור ובדיקות רגישות.",
    case1Outcome:
      "תוצאה: דו״ח סטטיסטי ברור עם מסקנות ניתנות־לפרשנות וכלים ויזואליים לצוות הקליני.",
    case2Title: "מחקר סוציולוגי: סגמנטציה",
    case2Goal:
      "מטרה: חלוקת נחקרים לקבוצות לפי עמדות והתנהגות לצורך גיבוש אסטרטגיות תקשורת.",
    case2Approach:
      "גישה: בחירת משתנים, שיטות אשכול, בדיקות יציבות ופרשנות משותפת של הטיפוסים עם הגורמים הרלוונטיים.",
    case2Outcome:
      "תוצאה: טיפולוגיה ברורה, פרופילים לכל קבוצה והמלצות להמשך עבודה.",
    case3Title: "עסקים ותפעול: תחזית עומסים",
    case3Goal:
      "מטרה: בניית תחזיות לביקוש או לעומס בתנאי אי־ודאות לצורך תכנון משאבים.",
    case3Approach:
      "גישה: ניתוח נתונים היסטוריים, בחירה וכיול מודלים, ניתוח תרחישים והערכת איכות תחזיות.",
    case3Outcome:
      "תוצאה: כלי תחזית מעשי והמלצות לשילובו בתהליכי קבלת החלטות.",

    contactTitle: "יצירת קשר",
    contactP1:
      "לפנייה ראשונית מספיק לרוב תיאור קצר של הנתונים והשאלה המחקרית. נוכל להציע אפשרויות לשיתוף פעולה.",
    emailLabel: "דוא״ל",
    locationLabel: "מיקום",
    locationText:
      "עובדים מישראל, בשיתוף פעולה מקוון עם לקוחות בארץ ובעולם.",
    contactCardTitle: "איך יכולה להיראות הפנייה הראשונה",
    contactCardIntro: "אפשר לציין בקצרה:",
    contactCardList: [
      "מי אתם ובאיזה תחום אתם פועלים;",
      "אילו נתונים או שאלה מחקרית יש לכם;",
      "איזה סוג תוצאה הייתם רוצים לקבל;",
      "אילו מגבלות קיימות (לוחות זמנים, פורמט, תקציב וכד׳).",
    ],

    footerLine1: "ייעוץ סטטיסטי ואנליטי מישראל.",
    footerLine2: "מהנתונים — לבהירות ולהחלטות.",
  },
};

// --- Основной компонент страницы ---

export default function Page() {
  const currentYear = new Date().getFullYear();
  const [lang, setLang] = useState<Lang>("en");

  const t = TEXT[lang];
  const isRtl = t.dir === "rtl";

  return (
    <div
      className={`min-h-screen bg-slate-950 text-slate-100 ${
        isRtl ? "text-right" : "text-left"
      }`}
      dir={t.dir}
    >
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl border border-sky-400/60 flex items-center justify-center text-xs font-semibold text-sky-300">
              LA
            </div>
            <div className="leading-tight">
              <div className="text-sm md:text-base font-semibold text-white tracking-tight">
                Leonov Analytics
              </div>
              <div className="text-[11px] md:text-xs text-slate-400">
                {t.navTagline}
              </div>
            </div>
          </div>

          {/* Language switcher */}
          <nav className="hidden md:flex items-center gap-4 text-slate-200/80 text-sm md:text-base">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={
                lang === "en"
                  ? "text-white font-semibold"
                  : "hover:text-white"
              }
            >
              EN
            </button>
            <span className="text-slate-500">|</span>
            <button
              type="button"
              onClick={() => setLang("ru")}
              className={
                lang === "ru"
                  ? "text-white font-semibold"
                  : "hover:text-white"
              }
            >
              RU
            </button>
            <span className="text-slate-500">|</span>
            <button
              type="button"
              onClick={() => setLang("he")}
              className={
                lang === "he"
                  ? "text-white font-semibold"
                  : "hover:text-white"
              }
            >
              HE
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              size="sm"
              className="rounded-full"
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {t.heroPrimaryCta}
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-4 pb-16">
        {/* Hero */}
        <section
          id="home"
          className="pt-10 md:pt-16 lg:pt-20 pb-10 md:pb-14 flex flex-col gap-8"
        >
          <div className="max-w-3xl">
            <p className="uppercase tracking-[0.25em] text-[11px] md:text-xs text-sky-400 mb-3">
              {t.heroBadge}
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight mb-4">
              {t.heroTitle}
            </h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
              {t.heroIntro}
            </p>
            <p className="text-slate-400 text-xs md:text-sm mb-6">
              {t.heroSub}
            </p>
            <div
              className={`flex flex-wrap items-center gap-3 ${
                isRtl ? "justify-end" : ""
              }`}
            >
              <Button
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t.heroPrimaryCta}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const el = document.getElementById("services");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t.heroSecondaryCta}
              </Button>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="py-8 md:py-10 border-t border-slate-800/60"
        >
          <div className="max-w-3xl mb-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
              {t.aboutTitle}
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
              {t.aboutP1}
            </p>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {t.aboutP2}
            </p>
          </div>
        </section>

        {/* Services */}
        <section
          id="services"
          className="py-8 md:py-10 border-t border-slate-800/60"
        >
          <div className="max-w-3xl mb-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
              {t.servicesTitle}
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
              {t.servicesIntro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Research consulting */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base md:text-lg">
                  {t.s1Title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-200 space-y-2">
                <p>{t.s1P1}</p>
                <ul className="list-disc pl-4 space-y-1 text-slate-200/90 text-[13px]">
                  {t.s1List.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Mathematical modelling */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base md:text-lg">
                  {t.s2Title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-200 space-y-2">
                <p>{t.s2P1}</p>
              </CardContent>
            </Card>

            {/* Python & LLM tools */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base md:text-lg">
                  {t.s3Title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-200 space-y-2">
                <p>{t.s3P1}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Advanced methods */}
        <section
          id="methods"
          className="py-8 md:py-10 border-t border-slate-800/60"
        >
          <div className="max-w-3xl mb-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
              {t.advTitle}
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
              {t.advP1}
            </p>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
              {t.advP2}
            </p>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
              {t.advP3}
            </p>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {t.advP4}
            </p>
          </div>
        </section>

        {/* Case Studies */}
        <section
          id="cases"
          className="py-8 md:py-10 border-t border-slate-800/60"
        >
          <div className="max-w-3xl mb-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
              {t.casesTitle}
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {t.casesIntro}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 text-sm text-slate-200">
            <Card className="flex flex-col">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  {t.case1Title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[13px] md:text-sm flex-1">
                <p className="text-slate-300">{t.case1Goal}</p>
                <p className="text-slate-300">{t.case1Approach}</p>
                <p className="text-slate-300">{t.case1Outcome}</p>
              </CardContent>
            </Card>

            <Card className="flex flex-col">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  {t.case2Title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[13px] md:text-sm flex-1">
                <p className="text-slate-300">{t.case2Goal}</p>
                <p className="text-slate-300">{t.case2Approach}</p>
                <p className="text-slate-300">{t.case2Outcome}</p>
              </CardContent>
            </Card>

            <Card className="flex flex-col">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  {t.case3Title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[13px] md:text-sm flex-1">
                <p className="text-slate-300">{t.case3Goal}</p>
                <p className="text-slate-300">{t.case3Approach}</p>
                <p className="text-slate-300">{t.case3Outcome}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="py-8 md:py-10 border-t border-slate-800/60"
        >
          <div className="max-w-3xl mb-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
              {t.contactTitle}
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
              {t.contactP1}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-start text-sm md:text-base text-slate-200">
            <div className="space-y-3">
              <div>
                <p className="text-slate-400 text-xs uppercase tracking-[0.22em]">
                  {t.emailLabel}
                </p>
                <a
                  href="mailto:contact@leonovanalytics.com"
                  className="text-sky-300 hover:text-sky-200 text-sm break-all"
                >
                  contact@leonovanalytics.com
                </a>
              </div>
              <div>
                <p className="text-slate-400 text-xs uppercase tracking-[0.22em]">
                  {t.locationLabel}
                </p>
                <p>{t.locationText}</p>
              </div>
            </div>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm md:text-base">
                  {t.contactCardTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs md:text-sm text-slate-200">
                <p>{t.contactCardIntro}</p>
                <ul className="list-decimal pl-4 space-y-1 text-slate-200/90">
                  {t.contactCardList.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-4 mt-4">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 text-[11px] md:text-xs text-slate-500">
          <p>
            © {currentYear} Leonov Analytics. {t.footerLine1}
          </p>
          <p>{t.footerLine2}</p>
        </div>
      </footer>
    </div>
  );
}
