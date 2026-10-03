const I18N = {
  en: {
    nav_about: "About", nav_work: "Featured", nav_projects: "Projects", nav_exp: "Experience",
    nav_contact: "Contact", nav_hire: "Get in touch",
    hero_eye: "Full-Stack Developer · Damascus / Remote",
    hero_name: "Mohammad Waleed Alselek",
    hero_line: "I build mobile apps, backends, and the work that gets them into people’s hands.",
    hero_lede: "More than four years shipping apps to the stores, leading teams, and taking a product from requirements to release. Manual testing is part of how I work, not a last-minute step.",
    cta_work: "See the work",
    stat_apps: "Shipped apps & tools", stat_years: "Years of experience", stat_stores: "App stores", stat_teams: "Teams led",
    about_kicker: "01 — About", about_title: "I stay with a product until it is out and working.",
    about_p1: "I work as a mobile developer and a backend developer. What I care about is the link between the two: a clear interface, a stable API, and a release that holds up with real users.",
    about_p2: "I now work as a full-stack developer at SanaYad Tech. I have published apps on Google Play and the App Store, led delivery at W.erver and Jebly, and built my graduation platform Baladeyate — citizens, field inspectors, and staff in one workflow.",
    about_p3: "I also work with computer vision and document-based AI, and with the delivery side: requirements, code review, Agile planning, and talking to the client. Arabic is excellent. English is good.",
    about_now: "Currently",
    about_now1: "Full-Stack Developer — SanaYad Tech",
    about_now2: "B.Eng. Computer Engineering — Damascus University, 2026",
    about_now3: "Open to full-stack, product, and delivery roles",
    feat_kicker: "02 — Featured", feat_title: "A few projects that show how I work.",
    proj_kicker: "03 — Selected work", proj_title: "The rest of the work, in one place.",
    exp_kicker: "04 — Experience", exp_title: "Where I worked and what I did.",
    sk_kicker: "05 — Skills", sk_title: "What I can cover on a team.",
    ct_kicker: "06 — Contact", ct_title: "If you have a role or a product, write to me.",
    ct_lede: "Open to full-time work, contracts, and product collaborations. I reply in Arabic or English.",
    foot: "Damascus · 2026",
    all: "All", mobile: "Mobile", backend: "Backend", ai: "AI", tools: "Tools", more: "More apps",
  },
  ar: {
    nav_about: "نبذة", nav_work: "أعمال مميزة", nav_projects: "المشاريع", nav_exp: "الخبرة",
    nav_contact: "تواصل", nav_hire: "راسلني",
    hero_eye: "مطور فول ستاك · دمشق / عن بعد",
    hero_name: "محمد وليد السلق",
    hero_line: "أبني تطبيقات موبايل وأنظمة خلفية، وأتابعها حتى تصل للمستخدم.",
    hero_lede: "أكثر من أربع سنوات في تطوير تطبيقات نُشرت على المتاجر، وقيادة فرق، والعمل من جمع المتطلبات حتى الإطلاق. الاختبار اليدوي جزء من عملي، وليس خطوة أخيرة.",
    cta_work: "شاهد الأعمال",
    stat_apps: "تطبيقات وأدوات أُطلقت", stat_years: "سنوات خبرة", stat_stores: "متاجر تطبيقات", stat_teams: "فرق قدتها",
    about_kicker: "01 — نبذة", about_title: "أبقى مع المنتج حتى يصدر ويعمل.",
    about_p1: "أعمل كمطور موبايل وكمطور باكند. ما يهمني هو الربط بين الاثنين: واجهة واضحة، واجهة برمجية ثابتة، وإصدار يتحمل استخدام حقيقي.",
    about_p2: "أعمل حالياً مطور فول ستاك في SanaYad Tech. نشرت تطبيقات على Google Play وApp Store، وقدت فرق التسليم في W.erver وJebly، وبنيت مشروع تخرجي «بلديتي»: منصة تجمع المواطن والمندوب الميداني وموظف البلدية في مسار واحد.",
    about_p3: "أعمل أيضاً على الرؤية الحاسوبية والذكاء الاصطناعي المعتمد على الوثائق، وعلى الجانب الإداري: جمع المتطلبات، مراجعة الكود، التخطيط بأجايل، والتواصل مع العميل. عربيتي ممتازة، وإنجليزيتي جيدة.",
    about_now: "حالياً",
    about_now1: "مطور فول ستاك — SanaYad Tech",
    about_now2: "هندسة حاسوب — جامعة دمشق، 2026",
    about_now3: "أبحث عن فرص فول ستاك وتطوير المنتجات",
    feat_kicker: "02 — أعمال مميزة", feat_title: "مشاريع توضّح طريقة عملي.",
    proj_kicker: "03 — مشاريع مختارة", proj_title: "باقي الأعمال في مكان واحد.",
    exp_kicker: "04 — الخبرة", exp_title: "أين عملت وماذا فعلت.",
    sk_kicker: "05 — المهارات", sk_title: "ما أستطيع تغطيته ضمن الفريق.",
    ct_kicker: "06 — تواصل", ct_title: "إذا كان لديك فرصة أو منتج، راسلني.",
    ct_lede: "متاح دوام كامل أو عقد أو تعاون على منتج. أرد بالعربية أو الإنجليزية.",
    foot: "دمشق · 2026",
    all: "الكل", mobile: "موبايل", backend: "باكند", ai: "ذكاء اصطناعي", tools: "أدوات", more: "تطبيقات ثانية",
  },
};

const PROJECTS = [
  {
    featured: true, cat: "backend",
    en: { no: "01", title: "Baladeyate — Smart Urban Services", role: "Graduation project · Full-stack", blurb: "Municipal platform connecting citizens, field inspectors, and staff. Complaints, civic transactions, digital documents with QR, donations, cemetery bookings, field surveys, and real-time notifications. AI recommends; staff decide. Manual QA across all three roles.", tags: ["Mobile", "Backend", "AI", "Manual QA"] },
    ar: { no: "01", title: "بلديتي — خدمات حضرية ذكية", role: "مشروع تخرج · تطوير شامل", blurb: "منصة بلدية تربط المواطن والمندوب الميداني وموظف الإدارة. فيها شكاوى ومعاملات ووثائق رقمية بـ QR وتبرعات وحجوزات مقابر ومسح ميداني وإشعارات فورية. الذكاء الاصطناعي يقترح، والموظف يقرر. اختبرت المسارات يدوياً للأدوار الثلاثة.", tags: ["موبايل", "باكند", "ذكاء اصطناعي", "اختبار يدوي"] },
    links: [{ label: "GitHub", href: "https://github.com/waledo321/urban-services-api" }],
  },
  {
    featured: true, cat: "ai",
    en: { no: "02", title: "Smart Health Consultant", role: "AI & Backend Developer", blurb: "Multimodal medical assistant: pneumonia screening from chest X-rays plus grounded medical answers. Vision pipeline, retrieval-based generation, backend microservices, and a bilingual Telegram interface.", tags: ["Computer Vision", "RAG", "Backend"] },
    ar: { no: "02", title: "المستشار الصحي الذكي", role: "ذكاء اصطناعي وباكند", blurb: "مساعد طبي يفحص التهاب الرئة من صور الأشعة الصدرية، ويرد على أسئلة طبية اعتماداً على مصادر. مسار رؤية حاسوبية، توليد مبني على وثائق، خدمات خلفية، وواجهة تيليغرام بالعربية والإنجليزية.", tags: ["رؤية حاسوبية", "RAG", "باكند"] },
    links: [{ label: "GitHub", href: "https://github.com/waledo321/Smart-Health-Consultant.git" }],
  },
  {
    featured: true, cat: "mobile",
    en: { no: "03", title: "Face Recognition Attendance", role: "Full-stack Developer", blurb: "Mobile capture for student enrollment and live attendance, with a backend for records, biometric encodings, and logs. Validation stops duplicate IDs and redundant faces.", tags: ["Mobile", "Backend", "Computer Vision"] },
    ar: { no: "03", title: "حضور بالتعرف على الوجه", role: "تطوير شامل", blurb: "تطبيق موبايل لتسجيل الطلاب وأخذ الحضور من الكاميرا، مع سيرفر للسجلات والترميز الحيوي. النظام يمنع تكرار الرقم الجامعي والوجه نفسه.", tags: ["موبايل", "باكند", "رؤية حاسوبية"] },
    links: [{ label: "GitHub", href: "https://github.com/waledo321/FaceRecognitionAttendance.git" }],
  },
  {
    featured: true, cat: "mobile",
    en: { no: "04", title: "HAL Platform", role: "Mobile Developer", blurb: "Community app for local services, products, and opportunities: authentication, posts, listings, real-time data, and deep linking. Live on Google Play.", tags: ["Mobile", "Deep linking"] },
    ar: { no: "04", title: "منصة هال", role: "مطور موبايل", blurb: "تطبيق مجتمعي للخدمات والمنتجات والفرص المحلية. فيه تسجيل ومنشورات وإعلانات وبيانات لحظية وروابط عميقة. موجود على Google Play.", tags: ["موبايل", "روابط عميقة"] },
    links: [{ label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.halplatform1.app&hl=ar" }],
  },
  {
    cat: "mobile",
    en: { title: "Nice Style", role: "Mobile Developer", blurb: "Cross-platform e-commerce: browse, order, pay. Published on Google Play and the App Store. UI, state, APIs, payment gateway.", tags: ["E-commerce", "Payments"] },
    ar: { title: "Nice Style", role: "مطور موبايل", blurb: "متجر إلكتروني على أكثر من منصة: تصفح وطلب ودفع. منشور على المتجرين. اشتغلت على الواجهة وإدارة الحالة وربط الـ API وبوابة الدفع.", tags: ["تجارة إلكترونية", "دفع"] },
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/nice-style/id6664063270" }],
  },
  {
    cat: "mobile",
    en: { title: "Horoofi", role: "Mobile Developer", blurb: "Interactive learning with video, quizzes, and progress. Cloud services and custom notifications.", tags: ["Education"] },
    ar: { title: "حروفي", role: "مطور موبايل", blurb: "تطبيق تعليمي فيه فيديو واختبارات وتتبع للتقدم. خدمات سحابية وإشعارات مخصصة.", tags: ["تعليم"] },
    links: [{ label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.edrakapp.app" }],
  },
  {
    cat: "mobile",
    en: { title: "Takeh", role: "Mobile Developer", blurb: "Delivery with live maps, notifications, and order tracking.", tags: ["Delivery", "Maps"] },
    ar: { title: "Takeh", role: "مطور موبايل", blurb: "تطبيق توصيل بخرائط حية وإشعارات وتتبع للطلب.", tags: ["توصيل", "خرائط"] },
  },
  {
    cat: "mobile",
    en: { title: "Mosh Tasks / Taj Tasks", role: "Mobile Developer", blurb: "Task assignment and team communication. UI, APIs, push notifications.", tags: ["Productivity"] },
    ar: { title: "Mosh Tasks / Taj Tasks", role: "مطور موبايل", blurb: "توزيع مهام وتواصل بين الفريق. واجهة وربط API وإشعارات.", tags: ["إنتاجية"] },
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/mosh-tasks/id6736707736" }],
  },
  {
    cat: "mobile",
    en: { title: "Holo Attendance", role: "Mobile Developer", blurb: "Employee check-in/out and HR reporting, wired to a company backend over REST.", tags: ["Internal", "HR"] },
    ar: { title: "Holo Attendance", role: "مطور موبايل", blurb: "دخول وخروج الموظفين وتقارير موارد بشرية، مربوطة بسيرفر الشركة عبر REST.", tags: ["داخلي"] },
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
    ar: { title: "النوادر سكول", role: "مطور موبايل", blurb: "نظام مدرسي للطلاب والجداول وتواصل الإدارة مع الأهل. فيه واجهة ويب واستيراد من Excel.", tags: ["تعليم"] },
  },
  {
    cat: "mobile",
    en: { title: "Travilo", role: "Mobile Developer", blurb: "Book and pay for tourist trips in a simple booking flow.", tags: ["Travel", "Payments"] },
    ar: { title: "Travilo", role: "مطور موبايل", blurb: "حجز ودفع لرحلات سياحية بمسار بسيط.", tags: ["سفر"] },
  },
  {
    cat: "mobile",
    en: { title: "Medi Top", role: "Mobile Developer", blurb: "Medical platform connecting parties in the health sector so they can communicate and collaborate in one place.", tags: ["Health"] },
    ar: { title: "Medi Top", role: "مطور موبايل", blurb: "منصة طبية تجمع أطراف القطاع الصحي للتواصل والعمل من مكان واحد.", tags: ["صحة"] },
    links: [{ label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.medi_top.consulting_project&hl=nl" }],
  },
  {
    cat: "ai",
    en: { title: "CIFAR-10 Image Classifier", role: "Machine Learning Developer", blurb: "Classify objects in real-world images. Designed a CNN, trained the model, and built an inference pipeline.", tags: ["CNN", "Vision"] },
    ar: { title: "مصنّف صور CIFAR-10", role: "تعلم آلي", blurb: "تصنيف أجسام في صور حقيقية. صممت شبكة التفافية، درّبت النموذج، وبنيت مسار الاستدلال.", tags: ["CNN"] },
    links: [{ label: "GitHub", href: "https://github.com/waledo321/cifar_10_image_classifier.git" }],
  },
  {
    cat: "tools",
    en: { title: "w_builder", role: "Developer", blurb: "CLI that scaffolds mobile projects, generates feature modules, and injects architecture so teams start faster and stay consistent.", tags: ["CLI", "Architecture"] },
    ar: { title: "w_builder", role: "مطوّر", blurb: "أداة سطر أوامر تنشئ مشاريع موبايل وتولّد وحدات الميزات وتحقن المعمارية، حتى يبدأ الفريق بنفس الأسلوب.", tags: ["CLI"] },
  },
  {
    cat: "more",
    en: { title: "Also shipped", role: "Mobile & experiments", blurb: "Golden Gate · Al Nawader SMS · Digital Star · Event Match · Lylian · Travel Mate · Notes · Weather · and a game shelf: Tic Tac, Dino, Puzzle, Drag & Drop, Flappy Bird, Snake, Tetris, Minesweeper, Memory, Pong, Spin to Win.", tags: ["Apps", "Games"] },
    ar: { title: "أعمال إضافية", role: "موبايل وتجارب", blurb: "Golden Gate · رسائل النوادر · Digital Star · Event Match · Lylian · Travel Mate · ملاحظات · طقس · وألعاب: إكس أو، دينو، ألغاز، سحب وإفلات، فلابي، ثعبان، تتريس، ألغام، ذاكرة، بونغ، عجلة.", tags: ["تطبيقات", "ألعاب"] },
  },
];

const EXPERIENCE = [
  {
    en: { when: "09/2026 — Present", title: "Full-Stack Developer — SanaYad Tech", items: ["Develop and maintain full-stack business applications across backend, frontend, APIs, databases, and system architecture.", "Build backend services and REST APIs with Node.js and Express.js, Vanilla JavaScript, and SQLite in a modular monolith.", "Improve operational workflows for task assignment, dispatching, scheduling, deliveries, and staff management.", "Work with Next.js, React, TypeScript, PostgreSQL, authentication, RBAC, and Row-Level Security.", "Contribute to WhatsApp Business Platform integrations, including Meta APIs, webhooks, and customer onboarding."] },
    ar: { when: "09/2026 — الآن", title: "مطور فول ستاك — SanaYad Tech", items: ["أطور وأصون تطبيقات أعمال كاملة: باكند وواجهة وواجهات برمجية وقواعد بيانات ومعمارية النظام.", "أبني خدمات خلفية وواجهات REST بـ Node.js وExpress.js وجافاسكربت وSQLite ضمن معمارية modular monolith.", "أحسّن مسارات العمل: توزيع مهام، إرسال، جدولة، توصيل، وإدارة موظفين.", "أعمل على Next.js وReact وTypeScript وPostgreSQL والمصادقة وRBAC وRow-Level Security.", "أساهم في ربط WhatsApp Business: واجهات Meta والويب هوك واستقبال العملاء."] },
  },
  {
    en: { when: "05/2026 — 08/2026", title: "Team Leader — Jebly", items: ["Organized tasks across the software team and kept the schedule real.", "Coordinated developers and designers.", "Supervised development, wrote code, and reviewed it."] },
    ar: { when: "05/2026 — 08/2026", title: "قائد فريق — Jebly", items: ["نظّمت المهام بين أعضاء الفريق وأبقيت الجدول واقعي.", "نسّقت بين المطوّرين والمصممين.", "أشرفت على التطوير، كتبت كود، وراجعت الأكواد."] },
  },
  {
    en: { when: "10/2024 — 02/2026", title: "Founder & Team Leader — W.erver", items: ["Led a mobile team through the full lifecycle of four applications.", "Mentored developers, ran Agile + Jira, and kept delivery on track.", "Owned architecture, code reviews, and client communication from brief to launch."] },
    ar: { when: "10/2024 — 02/2026", title: "مؤسس وقائد فريق — W.erver", items: ["قدت فريق موبايل في دورة حياة أربعة تطبيقات كاملة.", "درّبت المطوّرين وأدرت الشغل بأجايل وJira.", "مسؤول عن المعمارية ومراجعة الكود والتواصل مع العميل من البداية حتى الإطلاق."] },
  },
  {
    en: { when: "06/2023 — 09/2024", title: "Mobile Developer — Holool Tech", items: ["Shipped mobile and web apps to Play Store and App Store: commerce, education, delivery, tasks, internal ops.", "Payments (Floosi, MyFatoorah, Stripe), maps, cloud, push, REST.", "Requirements, planning, reviews, and manual QA before and after release."] },
    ar: { when: "06/2023 — 09/2024", title: "مطور موبايل — Holool Tech", items: ["أطلقت تطبيقات موبايل وويب على المتجرين: تجارة وتعليم وتوصيل ومهام وأنظمة داخلية.", "بوابات دفع وخرائط وسحابة وإشعارات وREST.", "تحليل متطلبات وتخطيط ومراجعات واختبار يدوي قبل الإطلاق وبعده."] },
  },
  {
    en: { when: "2022 — 2023", title: "Robotics Trainer", items: ["Taught hardware and programming to middle-school students and ran competitions."] },
    ar: { when: "2022 — 2023", title: "مدرب روبوتات", items: ["درّست العتاد والبرمجة لطلاب إعدادي، وأدرت مسابقات."] },
  },
  {
    en: { when: "2021 — 2022", title: "Administrative Assistant — Badr Al-Din Al-Hasani High School", items: ["Classroom supervision and school administration."] },
    ar: { when: "2021 — 2022", title: "مساعد إداري — ثانوية بدر الدين الحسني", items: ["إشراف صفوف وأعمال إدارية."] },
  },
  {
    en: { when: "09/2020 — 08/2026", title: "B.Eng. Computer Engineering — Damascus University", items: ["Graduated 2026."] },
    ar: { when: "09/2020 — 08/2026", title: "هندسة حاسوب — جامعة دمشق", items: ["تخرجت سنة 2026."] },
  },
];

const SKILLS = [
  { en: { t: "Mobile", d: "Cross-platform apps, responsive UI, state management, clean architecture, deep linking, Android & iOS deployment." }, ar: { t: "موبايل", d: "تطبيقات على أكثر من منصة، واجهات متجاوبة، إدارة حالة، معمارية نظيفة، روابط عميقة، نشر أندرويد وiOS." } },
  { en: { t: "Backend", d: "REST APIs, authentication, roles, databases, files, notifications, staff dashboards." }, ar: { t: "باكند", d: "واجهات REST، مصادقة، أدوار، قواعد بيانات، ملفات، إشعارات، لوحات موظفين." } },
  { en: { t: "Quality", d: "Manual QA, debugging, code review, requirement analysis, post-release care." }, ar: { t: "جودة", d: "اختبار يدوي، تتبع أعطال، مراجعة كود، تحليل متطلبات، متابعة بعد الإطلاق." } },
  { en: { t: "Leadership", d: "Team lead, mentoring, Agile / Jira, plan-driven scoping, client delivery." }, ar: { t: "قيادة", d: "قيادة فريق، توجيه، أجايل وJira، تخطيط واضح، تسليم للعميل." } },
  { en: { t: "AI", d: "Computer vision, CNNs, RAG, local and cloud language models, bilingual assistants." }, ar: { t: "ذكاء اصطناعي", d: "رؤية حاسوبية، شبكات التفافية، RAG، نماذج لغة، مساعدات بالعربية والإنجليزية." } },
  { en: { t: "More", d: "Maps, payments, NFC, push, cloud, Python, SQL, HTML/CSS/JS, Java, Arduino." }, ar: { t: "المزيد", d: "خرائط، دفع، NFC، إشعارات، سحابة، بايثون، SQL، ويب، جافا، أردوينو." } },
];

let lang = localStorage.getItem("wa-lang") || "en";
let filter = "all";

function t(key) {
  return I18N[lang][key] || key;
}

function applyI18n() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = lang === "ar"
    ? "محمد وليد السلق — معرض أعمال"
    : "Mohammad Waleed Alselek — Portfolio";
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
      return `<article class="feat reveal">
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
      return `<article class="card reveal">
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
    return `<li class="reveal">
      <div class="when">${c.when}</div>
      <div>
        <h3>${c.title}</h3>
        <ul>${c.items.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>
    </li>`;
  }).join("");

  document.getElementById("skillsGrid").innerHTML = SKILLS.map((s) => {
    const c = s[lang];
    return `<article class="skill reveal"><h3>${c.t}</h3><p>${c.d}</p></article>`;
  }).join("");
  observeReveal();
}

const revealIo = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealIo.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

function observeReveal() {
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => revealIo.observe(el));
}

const navMap = [
  ["#about", "about"],
  ["#work", "work"],
  ["#projects", "projects"],
  ["#experience", "experience"],
  ["#contact", "contact"],
];

function updateActiveNav() {
  const y = window.scrollY + 120;
  let current = "";
  navMap.forEach(([href, id]) => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= y) current = href;
  });
  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === current);
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });

document.getElementById("langBtn").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("wa-lang", lang);
  applyI18n();
});

document.getElementById("filters").addEventListener("click", (ev) => {
  const btn = ev.target.closest("button");
  if (!btn) return;
  filter = btn.dataset.cat;
  render();
});

applyI18n();
updateActiveNav();
