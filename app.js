const I18N = {
  en: {
    nav_about: "About", nav_work: "Featured", nav_projects: "Projects", nav_exp: "Experience",
    nav_contact: "Contact", nav_hire: "Let's talk",
    hero_eye: "Mobile & Backend Developer · Damascus / Remote",
    hero_name: "Mohammad Waleed Alselek",
    hero_line: "I ship products people actually use — mobile, backend, and the quiet work in between.",
    hero_lede: "4+ years building store-published apps, leading teams, and taking systems from requirement to release. Manual QA is part of the craft, not an afterthought.",
    cta_work: "See the work",
    stat_apps: "Shipped apps & tools", stat_years: "Years building", stat_stores: "App stores", stat_teams: "Teams led",
    about_kicker: "01 — About", about_title: "A builder who stays until the product is real.",
    about_p1: "I work as a mobile developer and a backend developer. The interesting part is the join: interfaces that feel calm, APIs that stay honest, and releases that survive real users.",
    about_p2: "I have published applications on Google Play and the App Store, led delivery at W.erver and Jebly, and built my graduation platform Baladeyate — citizens, field inspectors, and staff in one digital workflow.",
    about_p3: "I also work with computer vision, retrieval-based AI, and leadership: requirements, reviews, Agile planning, and client communication. Arabic excellent. English good.",
    about_now: "Currently",
    about_now1: "Founder & Team Leader — W.erver",
    about_now2: "B.Eng. Computer Engineering — Damascus University, 2026",
    about_now3: "Open to product, mobile, and backend roles",
    feat_kicker: "02 — Featured", feat_title: "The pieces that define the practice.",
    proj_kicker: "03 — Selected work", proj_title: "Every project, in one room.",
    exp_kicker: "04 — Experience", exp_title: "How the work actually happened.",
    sk_kicker: "05 — Capabilities", sk_title: "What I bring into a team.",
    ct_kicker: "06 — Contact", ct_title: "If the work should exist, let's build it.",
    ct_lede: "Available for full-time, contract, and product partnerships. I reply in Arabic or English.",
    foot: "Designed as a living record of shipped work.",
    all: "All", mobile: "Mobile", backend: "Backend", ai: "AI", tools: "Tools", more: "More apps",
  },
  ar: {
    nav_about: "نبذة", nav_work: "مختار", nav_projects: "المشاريع", nav_exp: "الخبرة",
    nav_contact: "تواصل", nav_hire: "لنتحدث",
    hero_eye: "مطوّر موبايل وباكند · دمشق / عن بُعد",
    hero_name: "محمد وليد السليك",
    hero_line: "أبني منتجات يستخدمها الناس فعلًا — موبايل، باكند، والعمل الهادئ بينهما.",
    hero_lede: "أكثر من أربع سنوات في إطلاق تطبيقات على المتاجر، وقيادة فرق، وأخذ الأنظمة من المتطلب حتى الإطلاق. الاختبار اليدوي جزء من الحرفة لا لاحقًا عليها.",
    cta_work: "شاهد العمل",
    stat_apps: "تطبيقات وأدوات مُطلقة", stat_years: "سنوات بناء", stat_stores: "متاجر تطبيقات", stat_teams: "فرق قُدتُها",
    about_kicker: "01 — نبذة", about_title: "صانع يبقى حتى يصبح المنتج حقيقيًا.",
    about_p1: "أعمل كمطور موبايل ومطور باكند. الجزء المهم هو الوصل: واجهات هادئة، واجهات برمجة صادقة، وإصدارات تصمد أمام المستخدم.",
    about_p2: "نشرت تطبيقات على Google Play وApp Store، وقدت التسليم في W.erver وJebly، وبنيت منصة تخرجي بلديتي: مواطن ومندوب ميداني وموظف في مسار رقمي واحد.",
    about_p3: "أعمل أيضًا مع الرؤية الحاسوبية والذكاء الاسترجاعي والقيادة: المتطلبات، المراجعة، التخطيط المرن، والتواصل مع العميل. العربية ممتازة. الإنجليزية جيدة.",
    about_now: "حاليًا",
    about_now1: "مؤسس وقائد فريق — W.erver",
    about_now2: "هندسة حاسوب — جامعة دمشق، 2026",
    about_now3: "منفتح على أدوار المنتج والموبايل والباكند",
    feat_kicker: "02 — مختار", feat_title: "الأعمال التي تعرّف الممارسة.",
    proj_kicker: "03 — أعمال مختارة", proj_title: "كل المشاريع، في غرفة واحدة.",
    exp_kicker: "04 — الخبرة", exp_title: "كيف حدث العمل فعلًا.",
    sk_kicker: "05 — القدرات", sk_title: "ما أحمله إلى الفريق.",
    ct_kicker: "06 — تواصل", ct_title: "إن كان العمل يستحق الوجود، فلنبنه.",
    ct_lede: "متاح دوامًا كاملًا أو تعاقدًا أو شراكة منتج. أرد بالعربية أو الإنجليزية.",
    foot: "صُمّم كسجل حيّ للعمل المُسلَّم.",
    all: "الكل", mobile: "موبايل", backend: "باكند", ai: "ذكاء", tools: "أدوات", more: "تطبيقات أخرى",
  },
};

const PROJECTS = [
  {
    featured: true, cat: "backend",
    en: { no: "01", title: "Baladeyate — Smart Urban Services", role: "Graduation project · Full-stack", blurb: "Municipal platform connecting citizens, field inspectors, and staff. Complaints, civic transactions, digital documents with QR, donations, cemetery bookings, field surveys, and real-time notifications. AI recommends; staff decide. Manual QA across all three roles.", tags: ["Mobile", "Backend", "AI", "Manual QA"] },
    ar: { no: "01", title: "بلديتي — خدمات حضرية ذكية", role: "مشروع تخرج · مطور شامل", blurb: "منصة بلدية تربط المواطن والمندوب والموظف. شكاوى ومعاملات ووثائق رقمية بـ QR وتبرعات ومقابر ومسح ميداني وإشعارات فورية. الذكاء يقترح والموظف يقرر. اختبار يدوي على الأدوار الثلاثة.", tags: ["موبايل", "باكند", "ذكاء", "QA يدوي"] },
    links: [{ label: "GitHub", href: "https://github.com/waledo321/urban-services-api" }],
  },
  {
    featured: true, cat: "ai",
    en: { no: "02", title: "Smart Health Consultant", role: "AI & Backend Developer", blurb: "Multimodal medical assistant: pneumonia screening from chest X-rays plus grounded medical answers. Vision pipeline, retrieval-based generation, backend microservices, and a bilingual Telegram interface.", tags: ["Computer Vision", "RAG", "Backend"] },
    ar: { no: "02", title: "المستشار الصحي الذكي", role: "ذكاء وباكند", blurb: "مساعد طبي متعدد الوسائط: فحص التهاب رئوي من صور الأشعة مع إجابات طبية موثّقة. مسار رؤية، توليد مرتكز على وثائق، خدمات خلفية، وواجهة تيليغرام بالعربية والإنجليزية.", tags: ["رؤية حاسوبية", "RAG", "باكند"] },
    links: [{ label: "GitHub", href: "https://github.com/waledo321/Smart-Health-Consultant.git" }],
  },
  {
    featured: true, cat: "mobile",
    en: { no: "03", title: "Face Recognition Attendance", role: "Full-stack Developer", blurb: "Mobile capture for student enrollment and live attendance, with a backend for records, biometric encodings, and logs. Validation stops duplicate IDs and redundant faces.", tags: ["Mobile", "Backend", "Computer Vision"] },
    ar: { no: "03", title: "حضور بالتعرف على الوجه", role: "مطور شامل", blurb: "التقاط موبايل لتسجيل الطلاب والحضور الحي، مع باكند للسجلات والترميز الحيوي والسجلات. تحقق يمنع تكرار المعرفات والوجوه.", tags: ["موبايل", "باكند", "رؤية"] },
    links: [{ label: "GitHub", href: "https://github.com/waledo321/FaceRecognitionAttendance.git" }],
  },
  {
    featured: true, cat: "mobile",
    en: { no: "04", title: "HAL Platform", role: "Mobile Developer", blurb: "Community app for local services, products, and opportunities: authentication, posts, listings, real-time data, and deep linking. Live on Google Play.", tags: ["Mobile", "Deep linking"] },
    ar: { no: "04", title: "منصة هال", role: "مطور موبايل", blurb: "تطبيق مجتمعي للخدمات والمنتجات والفرص المحلية: مصادقة ومنشورات وقوائم وبيانات لحظية وروابط عميقة. منشور على Google Play.", tags: ["موبايل", "روابط عميقة"] },
    links: [{ label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.halplatform1.app&hl=ar" }],
  },
  {
    cat: "mobile",
    en: { title: "Nice Style", role: "Mobile Developer", blurb: "Cross-platform e-commerce: browse, order, pay. Published on Google Play and the App Store. UI, state, APIs, payment gateway.", tags: ["E-commerce", "Payments"] },
    ar: { title: "Nice Style", role: "مطور موبايل", blurb: "تجارة إلكترونية متعددة المنصات: تصفح وطلب ودفع. منشور على المتجرين. واجهة وحالة وواجهات برمجة وبوابة دفع.", tags: ["تجارة", "دفع"] },
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/nice-style/id6664063270" }],
  },
  {
    cat: "mobile",
    en: { title: "Horoofi", role: "Mobile Developer", blurb: "Interactive learning with video, quizzes, and progress. Cloud services and custom notifications.", tags: ["Education"] },
    ar: { title: "حروفي", role: "مطور موبايل", blurb: "تعلّم تفاعلي بفيديو واختبارات وتتبع تقدم. خدمات سحابية وإشعارات مخصصة.", tags: ["تعليم"] },
    links: [{ label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.edrakapp.app" }],
  },
  {
    cat: "mobile",
    en: { title: "Takeh", role: "Mobile Developer", blurb: "Delivery with live maps, notifications, and order tracking.", tags: ["Delivery", "Maps"] },
    ar: { title: "Takeh", role: "مطور موبايل", blurb: "توصيل بخرائط حية وإشعارات وتتبع طلب.", tags: ["توصيل", "خرائط"] },
  },
  {
    cat: "mobile",
    en: { title: "Mosh Tasks / Taj Tasks", role: "Mobile Developer", blurb: "Task assignment and team communication. UI, APIs, push notifications.", tags: ["Productivity"] },
    ar: { title: "Mosh Tasks / Taj Tasks", role: "مطور موبايل", blurb: "إسناد مهام وتواصل فريق. واجهة وواجهات برمجة وإشعارات.", tags: ["إنتاجية"] },
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/mosh-tasks/id6736707736" }],
  },
  {
    cat: "mobile",
    en: { title: "Holo Attendance", role: "Mobile Developer", blurb: "Employee check-in/out and HR reporting, wired to a company backend over REST.", tags: ["Internal", "HR"] },
    ar: { title: "Holo Attendance", role: "مطور موبايل", blurb: "دخول وخروج الموظفين وتقارير موارد بشرية مربوطة بباكند الشركة عبر REST.", tags: ["داخلي"] },
  },
  {
    cat: "mobile",
    en: { title: "Knot", role: "Mobile Developer", blurb: "Sell physical NFC tags and write a user profile onto the chip. Read/write, UI, profiles.", tags: ["NFC", "E-commerce"] },
    ar: { title: "Knot", role: "مطور موبايل", blurb: "بيع بطاقات NFC وكتابة ملف المستخدم على الشريحة. قراءة وكتابة وواجهة وملفات.", tags: ["NFC"] },
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/knot-app/id6443559039" }],
  },
  {
    cat: "mobile",
    en: { title: "Al Nawader School", role: "Mobile Developer", blurb: "School system for students, schedules, and parent–admin communication. Web surface and Excel import.", tags: ["Education", "Web"] },
    ar: { title: "النوادر سكول", role: "مطور موبايل", blurb: "نظام مدرسي للطلاب والجداول وتواصل الإدارة مع الأهل. واجهة ويب واستيراد Excel.", tags: ["تعليم"] },
  },
  {
    cat: "mobile",
    en: { title: "Travilo", role: "Mobile Developer", blurb: "Book and pay for tourist trips in a simple booking flow.", tags: ["Travel", "Payments"] },
    ar: { title: "Travilo", role: "مطور موبايل", blurb: "حجز ودفع رحلات سياحية في مسار بسيط.", tags: ["سفر"] },
  },
  {
    cat: "mobile",
    en: { title: "Medi Top", role: "Mobile Developer", blurb: "Medical platform connecting parties in the health sector so they can communicate and collaborate in one place.", tags: ["Health"] },
    ar: { title: "Medi Top", role: "مطور موبايل", blurb: "منصة طبية تجمع أطراف القطاع الصحي للتواصل والتعاون في مكان واحد.", tags: ["صحة"] },
    links: [{ label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.medi_top.consulting_project&hl=nl" }],
  },
  {
    cat: "ai",
    en: { title: "CIFAR-10 Image Classifier", role: "Machine Learning Developer", blurb: "Classify objects in real-world images. Designed a CNN, trained the model, and built an inference pipeline.", tags: ["CNN", "Vision"] },
    ar: { title: "مصنّف صور CIFAR-10", role: "تعلم آلي", blurb: "تصنيف أجسام في صور حقيقية. تصميم شبكة التفافية وتدريب ونموذج استدلال.", tags: ["CNN"] },
    links: [{ label: "GitHub", href: "https://github.com/waledo321/cifar_10_image_classifier.git" }],
  },
  {
    cat: "tools",
    en: { title: "w_builder", role: "Developer", blurb: "CLI that scaffolds mobile projects, generates feature modules, and injects architecture safely so teams start faster and stay consistent.", tags: ["CLI", "Architecture"] },
    ar: { title: "w_builder", role: "مطوّر", blurb: "أداة سطر أوامر تُنشئ مشاريع موبايل وتولّد وحدات الميزات وتحقن المعمارية بأمان لتسريع الفريق وتوحيده.", tags: ["CLI"] },
  },
  {
    cat: "more",
    en: { title: "Also shipped", role: "Mobile & experiments", blurb: "Golden Gate · Al Nawader SMS · Digital Star · Event Match · Lylian · Travel Mate · Notes · Weather · and a game shelf: Tic Tac, Dino, Puzzle, Drag & Drop, Flappy Bird, Snake, Tetris, Minesweeper, Memory, Pong, Spin to Win.", tags: ["Apps", "Games"] },
    ar: { title: "أعمال إضافية", role: "موبايل وتجارب", blurb: "Golden Gate · رسائل النوادر · Digital Star · Event Match · Lylian · Travel Mate · ملاحظات · طقس · وطاولة ألعاب: إكس أو، دينو، ألغاز، سحب وإفلات، فلابي، ثعبان، تتريس، ألغام، ذاكرة، بونغ، عجلة.", tags: ["تطبيقات", "ألعاب"] },
  },
];

const EXPERIENCE = [
  {
    en: { when: "10/2024 — Present", title: "Founder & Team Leader — W.erver", items: ["Led a mobile team through the full lifecycle of four applications.", "Mentored developers, ran Agile + Jira, and kept delivery honest.", "Owned architecture, code reviews, and client communication from brief to launch."] },
    ar: { when: "10/2024 — الآن", title: "مؤسس وقائد فريق — W.erver", items: ["قدت فريق موبايل في دورة حياة أربعة تطبيقات كاملة.", "درّبت المطوّرين وأدرت العمل بأجايل وJira.", "أشرفت على المعمارية ومراجعة الكود وعلاقة العميل من الموجز حتى الإطلاق."] },
  },
  {
    en: { when: "05/2026 — 08/2026", title: "Team Leader — Jebly", items: ["Organized tasks across the software team and kept the schedule real.", "Coordinated developers and designers.", "Supervised development, wrote code, and reviewed it."] },
    ar: { when: "05/2026 — 08/2026", title: "قائد فريق — Jebly", items: ["نظّمت المهام بين أعضاء الفريق البرمجي وأبقيت الجدول صادقًا.", "نسّقت بين المطوّرين والمصممين.", "أشرفت على التطوير وشاركت في البناء وراجعت الأكواد."] },
  },
  {
    en: { when: "06/2023 — 09/2024", title: "Mobile Developer — Holool Tech", items: ["Shipped mobile and web apps to Play Store and App Store: commerce, education, delivery, tasks, internal ops.", "Payments (Floosi, MyFatoorah, Stripe), maps, cloud, push, REST.", "Requirements, planning, reviews, and manual QA before and after release."] },
    ar: { when: "06/2023 — 09/2024", title: "مطور موبايل — Holool Tech", items: ["أطلقت تطبيقات موبايل وويب على المتجرين: تجارة وتعليم وتوصيل ومهام وأنظمة داخلية.", "بوابات دفع وخرائط وسحابة وإشعارات وREST.", "تحليل متطلبات وتخطيط ومراجعات وQA يدوي قبل الإطلاق وبعده."] },
  },
  {
    en: { when: "2022 — 2023", title: "Robotics Trainer", items: ["Taught hardware and programming to middle-school students and ran competitions."] },
    ar: { when: "2022 — 2023", title: "مدرب روبوتات", items: ["درّست العتاد والبرمجة لطلاب إعدادي وأدرت مسابقات."] },
  },
  {
    en: { when: "2021 — 2022", title: "Administrative Assistant — Badr Al-Din Al-Hasani High School", items: ["Classroom supervision and school administration."] },
    ar: { when: "2021 — 2022", title: "مساعد إداري — ثانوية بدر الدين الحسني", items: ["إشراف صفوف وأعمال إدارية."] },
  },
  {
    en: { when: "09/2020 — 08/2026", title: "B.Eng. Computer Engineering — Damascus University", items: ["Graduated 2026."] },
    ar: { when: "09/2020 — 08/2026", title: "هندسة حاسوب — جامعة دمشق", items: ["تخرّج 2026."] },
  },
];

const SKILLS = [
  { en: { t: "Mobile", d: "Cross-platform apps, responsive UI, state management, clean architecture, deep linking, Android & iOS deployment." }, ar: { t: "موبايل", d: "تطبيقات متعددة المنصات، واجهات متجاوبة، إدارة حالة، معمارية نظيفة، روابط عميقة، نشر أندرويد وiOS." } },
  { en: { t: "Backend", d: "REST APIs, authentication, roles, databases, files, notifications, staff dashboards." }, ar: { t: "باكند", d: "واجهات REST، مصادقة، أدوار، قواعد بيانات، ملفات، إشعارات، لوحات موظفين." } },
  { en: { t: "Quality", d: "Manual QA, debugging, code review, requirement analysis, post-release care." }, ar: { t: "جودة", d: "اختبار يدوي، تتبع أعطال، مراجعة كود، تحليل متطلبات، رعاية بعد الإطلاق." } },
  { en: { t: "Leadership", d: "Team lead, mentoring, Agile / Jira, plan-driven scoping, client delivery." }, ar: { t: "قيادة", d: "قيادة فريق، توجيه، أجايل وJira، تخطيط منضبط، تسليم للعميل." } },
  { en: { t: "AI", d: "Computer vision, CNNs, RAG, local and cloud language models, bilingual assistants." }, ar: { t: "ذكاء", d: "رؤية حاسوبية، شبكات التفافية، RAG، نماذج لغة، مساعدات ثنائية اللغة." } },
  { en: { t: "More", d: "Maps, payments, NFC, push, cloud, Python, SQL, HTML/CSS/JS, Java, Arduino." }, ar: { t: "المزيد", d: "خرائط، دفع، NFC، إشعارات، سحابة، بايثون، SQL، ويب، جافا، أردوينو." } },
];

let lang = "en";
let filter = "all";

function t(key) {
  return I18N[lang][key] || key;
}

function applyI18n() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.getElementById("langBtn").textContent = lang === "en" ? "AR" : "EN";
  render();
}

function linkHtml(links) {
  if (!links || !links.length) return "";
  return `<div class="links">${links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${l.label} →</a>`).join("")}</div>`;
}

function render() {
  const featured = PROJECTS.filter((p) => p.featured);
  document.getElementById("featured").innerHTML = featured
    .map((p) => {
      const c = p[lang];
      return `<article class="feat">
        <div class="feat-no">${c.no}</div>
        <div>
          <p class="cat">${c.role}</p>
          <h3 class="serif">${c.title}</h3>
          <p>${c.blurb}</p>
          <div class="tags">${c.tags.map((x) => `<span class="tag">${x}</span>`).join("")}</div>
          ${linkHtml(p.links)}
        </div>
      </article>`;
    })
    .join("");

  const cats = [
    ["all", t("all")],
    ["mobile", t("mobile")],
    ["backend", t("backend")],
    ["ai", t("ai")],
    ["tools", t("tools")],
    ["more", t("more")],
  ];
  document.getElementById("filters").innerHTML = cats
    .map(([id, label]) => `<button type="button" data-cat="${id}" class="${filter === id ? "active" : ""}">${label}</button>`)
    .join("");

  const shown = PROJECTS.filter((p) => filter === "all" || p.cat === filter);
  document.getElementById("grid").innerHTML = shown
    .map((p) => {
      const c = p[lang];
      return `<article class="card">
        <div class="cat">${c.role}</div>
        <h3>${c.title}</h3>
        <p>${c.blurb}</p>
        <div class="tags">${c.tags.map((x) => `<span class="tag">${x}</span>`).join("")}</div>
        ${linkHtml(p.links)}
      </article>`;
    })
    .join("");

  document.getElementById("timeline").innerHTML = EXPERIENCE.map((e) => {
    const c = e[lang];
    return `<li>
      <div class="when">${c.when}</div>
      <div>
        <h3>${c.title}</h3>
        <ul>${c.items.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>
    </li>`;
  }).join("");

  document.getElementById("skillsGrid").innerHTML = SKILLS.map((s) => {
    const c = s[lang];
    return `<article class="skill"><h3>${c.t}</h3><p>${c.d}</p></article>`;
  }).join("");
}

document.getElementById("langBtn").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  applyI18n();
});

document.getElementById("filters").addEventListener("click", (ev) => {
  const btn = ev.target.closest("button");
  if (!btn) return;
  filter = btn.dataset.cat;
  render();
});

applyI18n();
