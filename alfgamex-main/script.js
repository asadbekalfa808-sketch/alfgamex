/**
 * ALFGAMEX STUDIO - OFFICIAL SCRIPT
 * Multi-Language (EN/UZ) & Dual Monochrome Theme (Dark/Light)
 * Developer: Alfa | Founded: February 17, 2025
 */

// ================= COMPLETE TRANSLATION DICTIONARY =================
const TRANSLATIONS = {
  en: {
    doc_title: "AlfGAmeX Studio | Independent Game & Software Studio",
    nav_studio_tag: "STUDIO",
    nav_home: "Home",
    nav_about: "About",
    nav_projects: "Products",
    nav_features: "Principles",
    nav_contact: "Contact",
    theme_dark: "Dark",
    theme_light: "Light",
    hero_eyebrow: "ALFGAMEX STUDIO &middot; EST. FEBRUARY 17, 2025",
    hero_title: "Precision Mobile Games &amp; Essential Utilities.",
    hero_lead: "Independent software and game development studio led by solo engineer <strong>Alfa</strong>. We design disciplined, distraction-free Android applications and cognitive games engineered for clarity and speed.",
    hero_btn_projects: "Explore Products",
    hero_btn_about: "About Studio",
    hero_stat1_label: "Published Play Store Products",
    hero_stat2_label: "Independent Engineering",
    hero_stat3_label: "Founded February 17",
    plate_kicker: "OFFICIAL IDENTITY",
    plate_spec: "Developer Alfa &middot; Est. 17.02.2025",
    about_eyebrow: "01 / STUDIO PROFILE",
    about_title: "About AlfGAmeX &amp; Founder",
    about_subtitle: "From initial architecture to Google Play deployment, every product is crafted independently with strict attention to detail.",
    profile_role: "Founder &amp; Solo Developer",
    badge_game_dev: "Game Development",
    badge_android: "Android Native",
    badge_uiux: "Systems &amp; UI",
    detail_founded_label: "Founded",
    detail_founded_val: "February 17, 2025",
    detail_format_label: "Structure",
    detail_format_val: "Solo Independent Studio",
    detail_focus_label: "Focus",
    detail_focus_val: "Cognitive Games &amp; Utilities",
    detail_store_label: "Distribution",
    story_title: "Studio Philosophy",
    story_p1: "Founded on <strong>February 17, 2025</strong>, AlfGAmeX Studio operates as a disciplined independent software practice. Every application is designed, engineered, and maintained end-to-end without unnecessary complexity.",
    story_p2: "With <strong>2 live releases</strong> on Google Play and ongoing updates, our focus remains clear: purposeful software, clean typography, dependable offline performance, and respect for the user's attention.",
    value1_title: "Cognitive Focus",
    value1_desc: "Structured mechanics designed to exercise memory, recall, and sustained attention.",
    value2_title: "Native Efficiency",
    value2_desc: "Lightweight builds engineered to launch quickly and operate reliably offline.",
    value3_title: "Restrained Interface",
    value3_desc: "Distraction-free layouts prioritizing clarity, hierarchy, and visual calm.",
    value4_title: "Continuous Iteration",
    value4_desc: "Measured refinements, stability updates, and new features driven by real usage.",
    projects_eyebrow: "02 / PORTFOLIO",
    projects_title: "Published Games &amp; Applications",
    projects_subtitle: "Official Android releases available on Google Play. Select any product to inspect specifications and screenshots.",
    filter_all: "All (2)",
    filter_games: "Games (1)",
    filter_apps: "Apps (1)",
    card_tag_game: "GAME &middot; PUZZLE",
    card_tag_app: "APPLICATION &middot; EDUCATION",
    app_dev_line: "AlfGAmeX Studio &middot; Alfa",
    meta_rating: "5.0",
    meta_puzzle: "Logic Puzzle",
    meta_offline: "Offline",
    meta_education: "Education",
    meta_fast: "Lightweight",
    view_screenshots: "Inspect Gallery",
    memory_desc_short: "A structured cognitive training puzzle built to strengthen spatial recall and pattern recognition across progressively demanding grid levels.",
    testmaker_desc_short: "A dedicated utility for converting plain <code>.TXT</code> question files into interactive multiple-choice assessments with instant scoring for educators and students.",
    memory_chip1: "50+ Levels",
    memory_chip2: "Progressive Difficulty",
    memory_chip3: "Minimalist UI",
    memory_chip4: "100% Offline",
    testmaker_chip1: "TXT File Import",
    testmaker_chip2: "Instant Scoring",
    testmaker_chip3: "Multiple Choice",
    testmaker_chip4: "Result Analytics",
    btn_download_from: "Available on",
    btn_download_now: "Google Play",
    btn_details: "Specifications",
    feat_eyebrow: "03 / STANDARDS",
    feat_title: "Engineering Principles",
    feat_subtitle: "Every release adheres to four non-negotiable product standards.",
    feat1_title: "Classic &amp; Disciplined UI",
    feat1_desc: "Clean interfaces free from visual noise, intrusive menus, or unnecessary decorative clutter.",
    feat2_title: "Privacy &amp; Integrity",
    feat2_desc: "Built in full compliance with Google Play policies with zero unauthorized data collection.",
    feat3_title: "Hardware Compatibility",
    feat3_desc: "Engineered for smooth, low-overhead performance across a broad range of Android hardware.",
    feat4_title: "Direct Accountability",
    feat4_desc: "User feedback is reviewed directly by developer Alfa and integrated into scheduled updates.",
    contact_eyebrow: "04 / CONTACT",
    contact_title: "Get in Touch",
    contact_subtitle: "For product inquiries, partnership proposals, or technical feedback, reach out directly.",
    contact_play_title: "Google Play",
    contact_play_sub: "Alfgamex Developer Profile",
    contact_email_title: "Email",
    contact_loc_title: "Location",
    contact_loc_val: "Uzbekistan",
    footer_desc: "Independent mobile game and software engineering studio. Precision digital products designed for clarity.",
    footer_est: "Founded February 17, 2025 &middot; Uzbekistan",
    footer_quick_links: "Navigation",
    footer_play_projects: "Products",
    footer_all_play: "Google Play Store Profile",
    footer_dev_title: "Studio",
    footer_dev_lead: "Lead Developer: Alfa",
    footer_dev_sub: "Solo Indie Software Studio",
    footer_rights: "All rights reserved.",
    footer_dev_credit: "Alfa &middot; Est. 17.02.2025",
    modal_about_heading: "Overview",
    modal_feat_heading: "Key Specifications",
    modal_btn_copy: "Copy Link",
    modal_btn_play: "Open in Google Play",
    toast_copied: "Google Play link copied to clipboard",
    toast_lang_switched: "Language set to English"
  },
  uz: {
    doc_title: "AlfGAmeX Studio | Mustaqil O'yin va Dasturlar Studiyasi",
    nav_studio_tag: "STUDIO",
    nav_home: "Asosiy",
    nav_about: "Studiya haqida",
    nav_projects: "Mahsulotlar",
    nav_features: "Tamoyillar",
    nav_contact: "Aloqa",
    theme_dark: "Tungi",
    theme_light: "Kunduzgi",
    hero_eyebrow: "ALFGAMEX STUDIO &middot; 2025-YIL 17-FEVRALDA ASOS SOLINGAN",
    hero_title: "Aniqlik bilan yaratilgan mobil o'yinlar va foydali dasturlar.",
    hero_lead: "Mustaqil dasturchi <strong>Alfa</strong> boshchiligidagi mobil o'yin va ilovalar studiyasi. Biz tezkor, ortiqcha bezaklarsiz va foydalanuvchi diqqatini qadrlaydigan jiddiy Android mahsulotlarini yaratamiz.",
    hero_btn_projects: "Mahsulotlarni ko'rish",
    hero_btn_about: "Studiya haqida",
    hero_stat1_label: "Google Play'dagi mahsulotlar",
    hero_stat2_label: "Mustaqil muhandislik",
    hero_stat3_label: "17-fevralda asos solingan",
    plate_kicker: "RASMIY IDENTIKA",
    plate_spec: "Dasturchi Alfa &middot; Est. 17.02.2025",
    about_eyebrow: "01 / STUDIYA PROFILI",
    about_title: "AlfGAmeX va Asoschi haqida",
    about_subtitle: "Arxitekturadan tortib Google Play'da e'lon qilishgacha har bir mahsulot mustaqil va sinchkovlik bilan ishlab chiqiladi.",
    profile_role: "Asoschi va Yakkaxon Dasturchi",
    badge_game_dev: "O'yin ishlab chiqish",
    badge_android: "Android Native",
    badge_uiux: "Tizim va UI",
    detail_founded_label: "Asos solingan",
    detail_founded_val: "17-fevral, 2025-yil",
    detail_format_label: "Format",
    detail_format_val: "Mustaqil Solo Studiya",
    detail_focus_label: "Yo'nalish",
    detail_focus_val: "Intellektual o'yinlar va utilitlar",
    detail_store_label: "Platforma",
    story_title: "Studiya falsafasi",
    story_p1: "<strong>2025-yil 17-fevralda</strong> tashkil etilgan AlfGAmeX Studio intizomli mustaqil dasturiy ta'minot studiyasi sifatida faoliyat yuritadi. Har bir ilova ortiqcha murakkabliklarsiz, boshidan oxirigacha mustaqil loyihalanadi va qo'llab-quvvatlanadi.",
    story_p2: "Google Play'da <strong>2 ta faol mahsulot</strong> va muntazam yangilanishlar bilan bizning maqsadimiz aniq: amaliy foyda keltiruvchi kod, toza tipografika, barqaror oflayn ishlash va foydalanuvchi e'tiboriga hurmat.",
    value1_title: "Aqliy diqqat",
    value1_desc: "Xotira, eslab qolish va diqqatni jamlashni mustahkamlashga qaratilgan mantiqiy mexanika.",
    value2_title: "Yuqori samaradorlik",
    value2_desc: "Tez ishga tushadigan va internet talab qilmaydigan yengil hamda barqaror tuzilma.",
    value3_title: "Jiddiy interfeys",
    value3_desc: "Aniqlik, iyerarxiya va vizual osoyishtalikni birinchi o'ringa qo'yuvchi sof dizayn.",
    value4_title: "Izchil takomillashtirish",
    value4_desc: "Haqiqiy foydalanish tajribasiga asoslangan barqarorlik yangilanishlari va rivojlanish.",
    projects_eyebrow: "02 / PORTFOLIO",
    projects_title: "Nashr etilgan o'yin va ilovalar",
    projects_subtitle: "Google Play'da rasman mavjud Android loyihalari. Texnik tafsilotlar va ekran tasvirlarini ko'rish uchun mahsulotni tanlang.",
    filter_all: "Barchasi (2)",
    filter_games: "O'yinlar (1)",
    filter_apps: "Ilovalar (1)",
    card_tag_game: "O'YIN &middot; BOSHQOTIRMA",
    card_tag_app: "ILOVA &middot; TA'LIM",
    app_dev_line: "AlfGAmeX Studio &middot; Alfa",
    meta_rating: "5.0",
    meta_puzzle: "Mantiqiy boshqotirma",
    meta_offline: "Oflayn",
    meta_education: "Ta'lim",
    meta_fast: "Yengil",
    view_screenshots: "Galereyani ochish",
    memory_desc_short: "Bosqichma-bosqich murakkablashuvchi to'r darajalari orqali fazoviy xotira va naqshlarni eslab qolish qobiliyatini mustahkamlovchi intellektual o'yin.",
    testmaker_desc_short: "O'qituvchi va talabalar uchun oddiy <code>.TXT</code> savol fayllarini bir zumda tezkor baholash tizimiga ega interaktiv testlarga aylantiruvchi amaliy vosita.",
    memory_chip1: "50+ bosqich",
    memory_chip2: "O'sib boruvchi qiyinchilik",
    memory_chip3: "Minimalist UI",
    memory_chip4: "100% Oflayn",
    testmaker_chip1: "TXT fayl importi",
    testmaker_chip2: "Tezkor baholash",
    testmaker_chip3: "Ko'p tanlovli testlar",
    testmaker_chip4: "Natijalar tahlili",
    btn_download_from: "Yuklab olish:",
    btn_download_now: "Google Play",
    btn_details: "Tafsilotlar",
    feat_eyebrow: "03 / STANDARTLAR",
    feat_title: "Muhandislik tamoyillari",
    feat_subtitle: "Har bir nashr to'rtta qat'iy sifat standartiga javob beradi.",
    feat1_title: "Klassik va vazmin UI",
    feat1_desc: "Vizual shovqin, chalg'ituvchi menyular va keraksiz bezaklardan xoli toza interfeys.",
    feat2_title: "Maxfiylik va halollik",
    feat2_desc: "Google Play xavfsizlik talablariga to'liq mos, foydalanuvchi ma'lumotlarini noqonuniy yig'maydigan tizim.",
    feat3_title: "Keng qurilma mosligi",
    feat3_desc: "Turli xil Android smartfonlarida kam resurs sarfi bilan silliq va barqaror ishlash.",
    feat4_title: "To'g'ridan-to'g'ri mas'uliyat",
    feat4_desc: "Foydalanuvchilar fikr-mulohazalari shaxsan dasturchi Alfa tomonidan ko'rib chiqilib, yangilanishlarga kiritiladi.",
    contact_eyebrow: "04 / ALOQA",
    contact_title: "Bog'lanish",
    contact_subtitle: "Mahsulotlar bo'yicha savollar, hamkorlik takliflari yoki texnik fikr-mulohazalar uchun to'g'ridan-to'g'ri murojaat qiling.",
    contact_play_title: "Google Play",
    contact_play_sub: "Alfgamex Dasturchi Sahifasi",
    contact_email_title: "Elektron pochta",
    contact_loc_title: "Joylashuv",
    contact_loc_val: "O'zbekiston",
    footer_desc: "Mustaqil mobil o'yin va dasturlar muhandisligi studiyasi. Aniqlik va sifat uchun yaratilgan raqamli mahsulotlar.",
    footer_est: "2025-yil 17-fevralda asos solingan &middot; O'zbekiston",
    footer_quick_links: "Navigatsiya",
    footer_play_projects: "Mahsulotlar",
    footer_all_play: "Google Play do'kon profili",
    footer_dev_title: "Studiya",
    footer_dev_lead: "Bosh dasturchi: Alfa",
    footer_dev_sub: "Mustaqil dasturiy ta'minot studiyasi",
    footer_rights: "Barcha huquqlar himoyalangan.",
    footer_dev_credit: "Alfa &middot; Est. 17.02.2025",
    modal_about_heading: "Umumiy ma'lumot",
    modal_feat_heading: "Asosiy xususiyatlar",
    modal_btn_copy: "Havolani nusxalash",
    modal_btn_play: "Google Play'da ochish",
    toast_copied: "Google Play havolasi nusxalandi",
    toast_lang_switched: "Til o'zbekchaga o'zgartirildi"
  }
};

// ================= APP DATABASE (BILINGUAL) =================
const APP_DATABASE = {
  memory: {
    icon: "assets/images/memory-icon.png",
    screenshots: [
      "assets/images/memory-screen1.jpg",
      "assets/images/memory-screen2.jpg",
      "assets/images/memory-screen3.jpg"
    ],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.alfgamex.Memory",
    en: {
      title: "Memory: Brain Training Game",
      category: "Logic Puzzle & Cognitive Training",
      description: `Memory: Brain Training Game is a focused cognitive exercise designed to test spatial recall and pattern recognition without distractions.

Featuring more than 50 progressively challenging stages, the game builds short-term memory discipline through clean visual structure.

How to Play:
1. Observe the highlighted tile sequence on the grid.
2. Retain the exact spatial positions.
3. Reconstruct the pattern once the tiles clear to advance.`,
      features: [
        "50+ Structured Levels: Varied grid dimensions and escalating pattern complexity.",
        "Progressive Difficulty: Challenges scale smoothly alongside your recall accuracy.",
        "Restrained Interface: Minimalist layout free from visual clutter.",
        "100% Offline Operation: Trains memory reliably anywhere without internet access.",
        "Cognitive Discipline: Engineered to reinforce short-term recall and concentration."
      ]
    },
    uz: {
      title: "Memory: Brain Training Game",
      category: "Mantiqiy Boshqotirma & Aqliy Mashq",
      description: `Memory: Brain Training Game — chalg'ituvchi unsurlarsiz fazoviy xotira va naqshlarni eslab qolish qobiliyatini rivojlantiruvchi intellektual mashq o'yini.

50 dan ortiq bosqichma-bosqich murakkablashadigan darajalar orqali o'yin qisqa muddatli xotira intizomini toza vizual tuzilma yordamida mustahkamlaydi.

Qanday o'ynaladi:
1. To'rdagi belgilangan plitkalar ketma-ketligini diqqat bilan kuzating.
2. Ularning aniq joylashuvini eslab qoling.
3. Plitkalar yashirilgandan so'ng naqshni tiklab, keyingi bosqichga o'ting.`,
      features: [
        "50+ Tizimli Bosqich: Turli to'r o'lchamlari va ortib boruvchi murakkablik.",
        "Rivojlanuvchi Qiyinchilik: Topshiriqlar sizning aniqligingizga mos ravishda murakkablashadi.",
        "Vazmin Interfeys: Ortiqcha bezaklardan xoli minimalist dizayn.",
        "100% Oflayn Ishlash: Internet aloqasisiz istalgan joyda barqaror ishlaydi.",
        "Aqliy Intizom: Qisqa muddatli xotira va diqqatni mustahkamlash uchun ishlab chiqilgan."
      ]
    }
  },
  testmaker: {
    icon: "assets/images/testmaker-icon.png",
    screenshots: [
      "assets/images/testmaker-screen1.jpg",
      "assets/images/testmaker-screen2.jpg",
      "assets/images/testmaker-screen3.jpg"
    ],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.alfgamex.testmakertxt",
    en: {
      title: "TestMaker.TXT",
      category: "Education & Productivity Utility",
      description: `TestMaker.TXT converts plain .TXT documents into structured, interactive multiple-choice examinations within seconds.

Built for educators, students, tutors, and self-learners, it removes formatting friction and keeps assessment preparation lightweight and organized.

Why TestMaker.TXT:
Import prepared .TXT question banks directly on your Android device, complete timed or untimed sessions, and review detailed answer analytics immediately.`,
      features: [
        "Direct .TXT Import: Parse structured plain-text files into ready-to-run tests.",
        "Immediate Scoring: Receive real-time accuracy feedback and score breakdowns.",
        "Multiple-Choice Format: Cleanly organize questions, options, and answer keys.",
        "Focused Reading Experience: High-legibility interface designed for exam prep.",
        "Performance Tracking: Review completed sessions to identify knowledge gaps."
      ]
    },
    uz: {
      title: "TestMaker.TXT",
      category: "Ta'lim & Foydali Utilit Dastur",
      description: `TestMaker.TXT oddiy .TXT matn hujjatlarini bir necha soniya ichida tizimli va interaktiv ko'p tanlovli imtihonlarga aylantiradi.

O'qituvchilar, talabalar, repetitorlar va mustaqil o'rganuvchilar uchun yaratilgan ushbu vosita test tayyorlash va bilimni tekshirish jarayonini tartibli va yengil qiladi.

Nega TestMaker.TXT:
Tayyor .TXT savollar bazasini to'g'ridan-to'g'ri Android qurilmangizga import qiling, testlarni yeching va natijalar tahlilini darhol ko'ring.`,
      features: [
        "To'g'ridan-to'g'ri .TXT Import: Formatlangan matnli fayllarni bir zumda testga aylantirish.",
        "Tezkor Baholash: Har bir test yakunida aniq ball va natijalar tahlili.",
        "Ko'p Tanlovli Format: Savollar, variantlar va to'g'ri javoblarni qulay boshqarish.",
        "O'qishga Qulay Interfeys: Imtihonga tayyorgarlik uchun yuqori aniqlikdagi dizayn.",
        "Natijalarni Kuzatish: Yechilgan testlar tahlili orqali bilimlarni baholab borish."
      ]
    }
  }
};

let currentModalAppKey = null;

// ================= LANGUAGE CONTROLLER =================
function getStoredLanguage() {
  return localStorage.getItem('alfgamex_lang') || 'en';
}

function applyLanguage(lang, showNotification = false) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;
  localStorage.setItem('alfgamex_lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      if (dict[key].includes('<') || dict[key].includes('&')) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  if (dict.doc_title) {
    document.title = dict.doc_title;
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  updateThemeButtonLabel();

  if (currentModalAppKey && document.getElementById('appModal').classList.contains('active')) {
    openAppModal(currentModalAppKey, false);
  }

  if (showNotification) {
    showToast(dict.toast_lang_switched);
  }
}

function initLanguage() {
  const currentLang = getStoredLanguage();
  applyLanguage(currentLang, false);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      if (selectedLang !== getStoredLanguage()) {
        applyLanguage(selectedLang, true);
      }
    });
  });
}

// ================= THEME CONTROLLER =================
function getStoredTheme() {
  return localStorage.getItem('alfgamex_theme') || 'dark';
}

function updateThemeButtonLabel() {
  const theme = document.documentElement.getAttribute('data-theme') || 'dark';
  const lang = getStoredLanguage();
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const themeLabel = document.getElementById('themeLabel');
  if (themeLabel) {
    themeLabel.textContent = theme === 'dark' ? dict.theme_dark : dict.theme_light;
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('alfgamex_theme', theme);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
  }

  updateThemeButtonLabel();
}

function initTheme() {
  applyTheme(getStoredTheme());

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);

      const lang = getStoredLanguage();
      const msg = newTheme === 'dark'
        ? (lang === 'en' ? 'Dark mode enabled' : 'Tungi rejim yoqildi')
        : (lang === 'en' ? 'Light mode enabled' : 'Kunduzgi rejim yoqildi');
      showToast(msg);
    });
  }
}

// ================= MODAL LOGIC =================
function openAppModal(appKey, setPrimaryScreenshot = true) {
  const app = APP_DATABASE[appKey];
  if (!app) return;

  currentModalAppKey = appKey;
  const lang = getStoredLanguage();
  const localized = app[lang] || app.en;

  const modal = document.getElementById('appModal');
  const icon = document.getElementById('modalAppIcon');
  const title = document.getElementById('modalAppTitle');
  const cat = document.getElementById('modalAppCategory');
  const screenshot = document.getElementById('modalScreenshot');
  const thumbnailsContainer = document.getElementById('modalThumbnails');
  const desc = document.getElementById('modalAppDesc');
  const featuresList = document.getElementById('modalAppFeatures');
  const playLink = document.getElementById('modalPlayLink');

  icon.src = app.icon;
  icon.alt = localized.title;
  title.textContent = localized.title;
  cat.textContent = localized.category;
  desc.textContent = localized.description;
  playLink.href = app.playStoreUrl;

  if (setPrimaryScreenshot) {
    screenshot.src = app.screenshots[0];
    screenshot.alt = `${localized.title} Screenshot`;

    thumbnailsContainer.innerHTML = '';
    app.screenshots.forEach((scr, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `thumb-btn ${idx === 0 ? 'active' : ''}`;
      btn.setAttribute('aria-label', `Screenshot ${idx + 1}`);
      const img = document.createElement('img');
      img.src = scr;
      img.alt = `Thumbnail ${idx + 1}`;
      btn.appendChild(img);
      btn.addEventListener('click', () => {
        document.querySelectorAll('.thumb-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        screenshot.src = scr;
      });
      thumbnailsContainer.appendChild(btn);
    });
  }

  featuresList.innerHTML = '';
  localized.features.forEach(feat => {
    const li = document.createElement('li');
    const checkIcon = document.createElement('i');
    checkIcon.className = 'fa-solid fa-check';
    checkIcon.setAttribute('aria-hidden', 'true');
    const textSpan = document.createElement('span');
    textSpan.textContent = feat;
    li.appendChild(checkIcon);
    li.appendChild(textSpan);
    featuresList.appendChild(li);
  });

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeAppModal() {
  const modal = document.getElementById('appModal');
  if (modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

document.addEventListener('click', (e) => {
  const modal = document.getElementById('appModal');
  if (e.target === modal) {
    closeAppModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAppModal();
  }
});

// Copy link function
function copyCurrentAppLink() {
  if (!currentModalAppKey) return;
  const app = APP_DATABASE[currentModalAppKey];
  const link = app.playStoreUrl;
  const lang = getStoredLanguage();
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(link).then(() => {
      showToast(dict.toast_copied);
    }).catch(() => fallbackCopy(link, dict.toast_copied));
  } else {
    fallbackCopy(link, dict.toast_copied);
  }
}

function fallbackCopy(text, msg) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
  showToast(msg);
}

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMsg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ================= DOM INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initTheme();

  // Keyboard support for screenshot preview triggers
  document.querySelectorAll('.app-media-preview').forEach(preview => {
    preview.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        preview.click();
      }
    });
  });

  // Projects filter tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const visible = filterValue === 'all' || category === filterValue;
        card.style.display = visible ? 'flex' : 'none';
      });
    });
  });

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    const setMenuOpen = (isOpen) => {
      navLinks.classList.toggle('mobile-open', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars', !isOpen);
        icon.classList.toggle('fa-xmark', isOpen);
      }
    };

    mobileToggle.addEventListener('click', () => {
      setMenuOpen(!navLinks.classList.contains('mobile-open'));
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset + 120;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-links a[href*="${sectionId}"]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  });
});
