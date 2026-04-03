const publicPage = document.getElementById("publicPage");
const loginPage = document.getElementById("loginPage");
const chatPage = document.getElementById("chatPage");

const loginBtn = document.getElementById("loginBtn");
const heroChatBtn = document.getElementById("heroChatBtn");
const openMapBtn = document.getElementById("openMapBtn");
const exploreCampusBtn = document.getElementById("exploreCampusBtn");
const startChatBtn = document.getElementById("startChatBtn");
const backToHomeBtn = document.getElementById("backToHomeBtn");
const tickerTrack = document.getElementById("tickerTrack");
const tourOpenBtn = document.getElementById("tourOpenBtn");
const dashboardChatCount = document.getElementById("dashboardChatCount");
const dashboardChats = document.getElementById("dashboardChats");
const dashboardBookmarkCount = document.getElementById("dashboardBookmarkCount");
const dashboardBookmarks = document.getElementById("dashboardBookmarks");
const faqAccordion = document.getElementById("faqAccordion");
const downloadGrid = document.getElementById("downloadGrid");
const scholarshipSearch = document.getElementById("scholarshipSearch");
const scholarshipCategory = document.getElementById("scholarshipCategory");
const scholarshipYear = document.getElementById("scholarshipYear");
const scholarshipType = document.getElementById("scholarshipType");
const scholarshipStatusNote = document.getElementById("scholarshipStatusNote");
const scholarshipGrid = document.getElementById("scholarshipGrid");
const transportSearch = document.getElementById("transportSearch");
const transportArea = document.getElementById("transportArea");
const transportStatusNote = document.getElementById("transportStatusNote");
const transportRouteGrid = document.getElementById("transportRouteGrid");
const hostelGrid = document.getElementById("hostelGrid");
const facultySearch = document.getElementById("facultySearch");
const facultyDepartment = document.getElementById("facultyDepartment");
const facultyRole = document.getElementById("facultyRole");
const facultyStatusNote = document.getElementById("facultyStatusNote");
const facultyGrid = document.getElementById("facultyGrid");
const examTypeFilter = document.getElementById("examTypeFilter");
const examYearFilter = document.getElementById("examYearFilter");
const examSemesterFilter = document.getElementById("examSemesterFilter");
const examStatusNote = document.getElementById("examStatusNote");
const examScheduleGrid = document.getElementById("examScheduleGrid");
const calendarGrid = document.getElementById("calendarGrid");
const hallTicketGuide = document.getElementById("hallTicketGuide");
const alumniStoriesGrid = document.getElementById("alumniStoriesGrid");
const mentorDepartmentFilter = document.getElementById("mentorDepartmentFilter");
const mentorFocusFilter = document.getElementById("mentorFocusFilter");
const mentorStatusNote = document.getElementById("mentorStatusNote");
const mentorGrid = document.getElementById("mentorGrid");
const researchDepartmentFilter = document.getElementById("researchDepartmentFilter");
const researchStatusNote = document.getElementById("researchStatusNote");
const researchLabGrid = document.getElementById("researchLabGrid");
const innovationGrid = document.getElementById("innovationGrid");
const clubCategoryFilter = document.getElementById("clubCategoryFilter");
const clubStatusNote = document.getElementById("clubStatusNote");
const clubGrid = document.getElementById("clubGrid");
const clubActivityGrid = document.getElementById("clubActivityGrid");
const impactUnitGrid = document.getElementById("impactUnitGrid");
const impactActivityGrid = document.getElementById("impactActivityGrid");
const parentInfoGrid = document.getElementById("parentInfoGrid");
const parentFaqGrid = document.getElementById("parentFaqGrid");
const syllabusSearch = document.getElementById("syllabusSearch");
const syllabusDept = document.getElementById("syllabusDept");
const syllabusRegulation = document.getElementById("syllabusRegulation");
const syllabusGrid = document.getElementById("syllabusGrid");
const syllabusStatus = document.getElementById("syllabusStatus");
const placementSearch = document.getElementById("placementSearch");
const placementBranch = document.getElementById("placementBranch");
const placementType = document.getElementById("placementType");
const placementStatusFilter = document.getElementById("placementStatus");
const placementStatusNote = document.getElementById("placementStatusNote");
const placementTrackerGrid = document.getElementById("placementTrackerGrid");
const campusMapStatus = document.getElementById("campusMapStatus");
const resultsForm = document.getElementById("resultsForm");
const resultsHallTicket = document.getElementById("resultsHallTicket");
const resultsStatus = document.getElementById("resultsStatus");
const resultsOutput = document.getElementById("resultsOutput");
const admissionForm = document.getElementById("admissionForm");
const admissionStatus = document.getElementById("admissionStatus");
const admissionTrackForm = document.getElementById("admissionTrackForm");
const admissionTrackId = document.getElementById("admissionTrackId");
const admissionTrackStatus = document.getElementById("admissionTrackStatus");
const admissionTrackOutput = document.getElementById("admissionTrackOutput");
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");
const socialRow = document.getElementById("socialRow");
const headerSocial = document.getElementById("headerSocial");
const mobileSocial = document.getElementById("mobileSocial");
const recruiterStrip = document.getElementById("recruiterStrip");
const testimonialViewport = document.getElementById("testimonialViewport");
const testimonialDots = document.getElementById("testimonialDots");
const facilityGrid = document.getElementById("facilityGrid");
const eventsGrid = document.getElementById("eventsGrid");
const eventRegisterForm = document.getElementById("eventRegisterForm");
const eventRegisterSelect = document.getElementById("eventRegisterSelect");
const eventRegisterStatus = document.getElementById("eventRegisterStatus");
const eventRegisterOutput = document.getElementById("eventRegisterOutput");
const eventAttendanceForm = document.getElementById("eventAttendanceForm");
const eventAttendanceCode = document.getElementById("eventAttendanceCode");
const eventAttendanceStatus = document.getElementById("eventAttendanceStatus");
const eventAttendanceOutput = document.getElementById("eventAttendanceOutput");
const newsGrid = document.getElementById("newsGrid");
const qaMapBtn = document.getElementById("qaMapBtn");
const backToTopBtn = document.getElementById("backToTop");

const introSplash = document.getElementById("introSplash");
const introTitle = document.getElementById("introTitle");
const introSkipBtn = document.getElementById("introSkipBtn");

const logoutBtn = document.getElementById("logoutBtn");
const chatHomeBtn = document.getElementById("chatHomeBtn");
const historyBtn = document.getElementById("historyBtn");
const welcomeUser = document.getElementById("welcomeUser");

const leftCampus = document.getElementById("leftCampus");
const leftHistory = document.getElementById("leftHistory");
const openHistoryBtn = document.getElementById("openHistoryBtn");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const newChatBtn = document.getElementById("newChatBtn");
const historySearch = document.getElementById("historySearch");

const emailTabBtn = document.getElementById("emailTabBtn");
const scanTabBtn = document.getElementById("scanTabBtn");
const emailLoginForm = document.getElementById("emailLoginForm");
const scanLoginPanel = document.getElementById("scanLoginPanel");

const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const scanFallbackInput = document.getElementById("scanFallbackInput");
const scanFallbackBtn = document.getElementById("scanFallbackBtn");
const googleLogin = document.getElementById("googleLogin");
const googleBtn = document.getElementById("googleBtn");
const googleFallbackBtn = document.getElementById("googleFallbackBtn");
const googleNote = document.getElementById("googleNote");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuClose = document.getElementById("mobileMenuClose");
const langSelect = document.getElementById("langSelect");
const langSelectChat = document.getElementById("langSelectChat");
const mobileMapBtn = document.getElementById("mobileMapBtn");
const mobileLoginBtn = document.getElementById("mobileLoginBtn");
const offlineBanner = document.getElementById("offlineBanner");
const offlineRetryBtn = document.getElementById("offlineRetryBtn");
const scrollProgressBar = document.getElementById("scrollProgressBar");
const dockChatBtn = document.getElementById("dockChatBtn");
const dockMapBtn = document.getElementById("dockMapBtn");

const scannerVideo = document.getElementById("scannerVideo");
const startScanBtn = document.getElementById("startScanBtn");
const captureScanBtn = document.getElementById("captureScanBtn");
const stopScanBtn = document.getElementById("stopScanBtn");
const scanStatus = document.getElementById("scanStatus");

const messagesEl = document.getElementById("messages");
const chatForm = document.getElementById("chatForm");
const questionInput = document.getElementById("questionInput");
const requestHumanBtn = document.getElementById("requestHumanBtn");
const handoffStatus = document.getElementById("handoffStatus");
const warnText = document.getElementById("warnText");
const sendBtn = document.getElementById("sendBtn");
const historyPanel = document.getElementById("historyPanel");

const lightboxEl = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const storyProgress = document.getElementById("storyProgress");
const storyChips = document.getElementById("storyChips");

const STORAGE_KEYS = {
  user: "college_ai_user",
  userName: "college_ai_user_name",
  userEmail: "college_ai_user_email",
  userId: "college_ai_user_id",
  chats: "college_ai_chats",
  active: "college_ai_active_chat",
  bookmarks: "college_ai_bookmarks",
  theme: "college_ai_theme",
  lang: "college_ai_lang",
  pendingAsk: "college_ai_pending_ask",
};

let chats = [];
let activeChatId = null;
let mediaStream = null;
let scanning = false;
let scanTimer = null;
let leftPanelMode = "campus";
let barcodeDetector = null;
let zxingControls = null;
let storyItems = null;
let storyIndex = 0;
let storyTimer = null;
let storyTick = null;

const PAGE_TRANSITION_MS = 360;
const MEDIA = window.matchMedia ? window.matchMedia.bind(window) : null;
const PREFERS_REDUCED_MOTION = Boolean(MEDIA && MEDIA("(prefers-reduced-motion: reduce)").matches);
const CAN_HOVER_POINTER = Boolean(MEDIA && MEDIA("(hover: hover) and (pointer: fine)").matches);
const IS_COARSE_POINTER = Boolean(MEDIA && MEDIA("(pointer: coarse)").matches);
const IS_LOW_POWER_DEVICE =
  (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4) ||
  (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4);
const DISABLE_POINTER_MOTION = true;
const PERF_LITE = PREFERS_REDUCED_MOTION || IS_COARSE_POINTER || IS_LOW_POWER_DEVICE;

const I18N = {
  en: {
    navHome: "Home",
    navWhy: "Why CMR",
    navResults: "Results",
    navSyllabus: "Syllabus",
    navEventsReg: "Event Access",
    navAdmissions: "Admissions",
    navContact: "Contact",
    heroTag: "WELCOME TO EXCELLENCE",
    heroTitleText: "CMR College of Engineering <span>&amp; Technology</span>",
    heroLocation: "Kandlakoya, Medchal, Hyderabad, Telangana",
    heroSub: "Empowering minds and shaping futures through world-class education, innovative research, and state-of-the-art infrastructure.",
    heroChatBtn: "Chat with Our AI Assistant",
    exploreCampusLabel: "Explore Campus",
    startChatBtn: "Start Chatting Now",
    syllabusTitle: "Syllabus Finder",
    syllabusDesc: "Search and filter syllabus documents by department and regulation.",
    campusMapTitle: "Interactive Campus Map",
    campusMapDesc: "Click any building marker to open location in Google Maps.",
    eventAccessTitle: "Event Registration & Attendance",
    eventAccessDesc: "Register for an event, receive your pass code, and mark attendance at the venue.",
    eventRegisterTitle: "Register for Event",
    eventAttendanceTitle: "Mark Attendance",
    eventRegisterBtn: "Register Now",
    eventAttendanceBtn: "Mark Attendance",
    resultsTitle: "Student Results Checker",
    resultsDesc: "Enter your hall ticket number to view latest semester result details.",
    checkResultBtn: "Check Result",
    admissionTitle: "Admission Application",
    admissionDesc: "Submit your details to receive an application ID and track your admission status.",
    submitApplicationBtn: "Submit Application",
    trackTitle: "Track Application",
    trackDesc: "Check current status using your application ID.",
    checkStatusBtn: "Check Status",
    requestHumanBtn: "Request Human Support",
    sendBtn: "Send",
    chatHomeBtn: "Home",
    historyBtn: "History",
    warnText: "AI can make mistakes. Verify important information with the college administration.",
  },
  te: {
    navHome: "హోమ్",
    navWhy: "ఎందుకు CMR",
    navResults: "ఫలితాలు",
    navSyllabus: "సిలబస్",
    navAdmissions: "అడ్మిషన్స్",
    navContact: "సంప్రదించండి",
    heroTag: "ఉత్కృష్టతకు స్వాగతం",
    heroTitleText: "CMR కాలేజ్ ఆఫ్ ఇంజనీరింగ్ <span>&amp; టెక్నాలజీ</span>",
    heroLocation: "కండ్లకోయ, మెడ్చల్, హైదరాబాద్, తెలంగాణ",
    heroSub: "ప్రపంచ స్థాయి విద్య, సృజనాత్మక పరిశోధన, ఆధునిక సదుపాయాలతో భవిష్యత్తును నిర్మిస్తున్నాం.",
    heroChatBtn: "మా AI సహాయకుడితో చాట్ చేయండి",
    exploreCampusLabel: "క్యాంపస్ చూడండి",
    startChatBtn: "ఇప్పుడే చాట్ ప్రారంభించండి",
    syllabusTitle: "సిలబస్ ఫైండర్",
    syllabusDesc: "శాఖ మరియు రెగ్యులేషన్ ఆధారంగా సిలబస్ పత్రాలను వెతకండి.",
    resultsTitle: "విద్యార్థి ఫలితాల తనిఖీ",
    resultsDesc: "మీ హాల్ టికెట్ నంబర్ ఇవ్వండి, తాజా సెమిస్టర్ ఫలితాన్ని చూడండి.",
    checkResultBtn: "ఫలితం చూడండి",
    admissionTitle: "అడ్మిషన్ అప్లికేషన్",
    admissionDesc: "మీ వివరాలు పంపి అప్లికేషన్ ID పొందండి, స్థితిని ట్రాక్ చేయండి.",
    submitApplicationBtn: "అప్లికేషన్ పంపండి",
    trackTitle: "అప్లికేషన్ ట్రాక్",
    trackDesc: "మీ అప్లికేషన్ ID తో స్థితిని తెలుసుకోండి.",
    checkStatusBtn: "స్థితి చూడండి",
    requestHumanBtn: "మనిషి సహాయం కోరండి",
    sendBtn: "పంపండి",
    chatHomeBtn: "హోమ్",
    historyBtn: "హిస్టరీ",
    warnText: "AI తప్పులు చేయవచ్చు. ముఖ్యమైన సమాచారాన్ని కాలేజ్ పరిపాలనతో ధృవీకరించండి.",
  },
};

if (PERF_LITE) {
  document.documentElement.classList.add("perf-lite");
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function rafThrottle(fn) {
  let rafId = 0;
  let args = null;
  return (...nextArgs) => {
    args = nextArgs;
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      fn(...(args || []));
      args = null;
    });
  };
}

function setTextById(id, value, { html = false } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  if (typeof value !== "string") return;
  if (html) {
    el.innerHTML = value;
  } else {
    el.textContent = value;
  }
}

function getBookmarks() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.bookmarks) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBookmarks(items) {
  localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(items));
}

function isBookmarked(key) {
  return getBookmarks().some((item) => String(item.key || "") === String(key || ""));
}

function toggleBookmark(entry) {
  const current = getBookmarks();
  const key = String(entry?.key || "");
  if (!key) return;
  const exists = current.some((item) => String(item.key || "") === key);
  const next = exists ? current.filter((item) => String(item.key || "") !== key) : [entry, ...current];
  saveBookmarks(next.slice(0, 20));
}

function renderDashboard() {
  if (dashboardChatCount && dashboardChats) {
    dashboardChats.innerHTML = "";
    const recentChats = Array.isArray(chats) ? chats.slice(0, 5) : [];
    dashboardChatCount.textContent = `${recentChats.length} chat${recentChats.length === 1 ? "" : "s"}`;

    if (!recentChats.length) {
      dashboardChats.innerHTML = `<div class="dashboard-item"><strong>No recent chats</strong><span>Start a conversation to see it here.</span></div>`;
    } else {
      recentChats.forEach((chat) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "dashboard-item";
        const title = document.createElement("strong");
        title.textContent = String(chat.title || "Conversation");
        const meta = document.createElement("span");
        meta.textContent = `${Array.isArray(chat.messages) ? chat.messages.length : 0} messages`;
        item.appendChild(title);
        item.appendChild(meta);
        item.addEventListener("click", () => {
          handleStartChat();
          setTimeout(() => setActiveChat(chat.id), 120);
        });
        dashboardChats.appendChild(item);
      });
    }
  }

  if (dashboardBookmarkCount && dashboardBookmarks) {
    dashboardBookmarks.innerHTML = "";
    const bookmarks = getBookmarks().slice(0, 6);
    dashboardBookmarkCount.textContent = `${bookmarks.length} saved`;

    if (!bookmarks.length) {
      dashboardBookmarks.innerHTML = `<div class="dashboard-item"><strong>No bookmarks yet</strong><span>Save downloads to access them quickly.</span></div>`;
    } else {
      bookmarks.forEach((bookmark) => {
        const item = document.createElement("a");
        item.className = "dashboard-item";
        item.href = String(bookmark.url || "#");
        if (/^https?:/i.test(item.href)) {
          item.target = "_blank";
          item.rel = "noopener noreferrer";
        } else {
          item.setAttribute("download", "");
        }
        const title = document.createElement("strong");
        title.textContent = String(bookmark.title || "Saved download");
        const meta = document.createElement("span");
        meta.textContent = String(bookmark.description || "Document");
        item.appendChild(title);
        item.appendChild(meta);
        dashboardBookmarks.appendChild(item);
      });
    }
  }
}

function applyLanguage(langCode) {
  const lang = I18N[langCode] ? langCode : "en";
  const t = I18N[lang];
  const en = I18N.en;

  setTextById("navHome", t.navHome || en.navHome);
  setTextById("navWhy", t.navWhy || en.navWhy);
  setTextById("navResults", t.navResults || en.navResults);
  setTextById("navSyllabus", t.navSyllabus || en.navSyllabus);
  setTextById("navCampusMap", t.navCampusMap || "Campus Map");
  setTextById("navEventsReg", t.navEventsReg || "Event Access");
  setTextById("navAdmissions", t.navAdmissions || en.navAdmissions);
  setTextById("navContact", t.navContact || en.navContact);
  setTextById("heroTag", t.heroTag || en.heroTag);
  setTextById("heroTitleText", t.heroTitleText || en.heroTitleText, { html: true });
  setTextById("heroLocation", t.heroLocation || en.heroLocation);
  setTextById("heroSub", t.heroSub || en.heroSub);
  setTextById("heroChatBtn", t.heroChatBtn || en.heroChatBtn);
  setTextById("exploreCampusLabel", t.exploreCampusLabel || en.exploreCampusLabel);
  setTextById("startChatBtn", t.startChatBtn || en.startChatBtn);
  setTextById("syllabusTitle", t.syllabusTitle || en.syllabusTitle);
  setTextById("syllabusDesc", t.syllabusDesc || en.syllabusDesc);
  setTextById("campusMapTitle", t.campusMapTitle || "Interactive Campus Map");
  setTextById("campusMapDesc", t.campusMapDesc || "Click any building marker to open location in Google Maps.");
  setTextById("eventAccessTitle", t.eventAccessTitle || "Event Registration & Attendance");
  setTextById("eventAccessDesc", t.eventAccessDesc || "Register for an event, receive your pass code, and mark attendance at the venue.");
  setTextById("eventRegisterTitle", t.eventRegisterTitle || "Register for Event");
  setTextById("eventAttendanceTitle", t.eventAttendanceTitle || "Mark Attendance");
  setTextById("eventRegisterBtn", t.eventRegisterBtn || "Register Now");
  setTextById("eventAttendanceBtn", t.eventAttendanceBtn || "Mark Attendance");
  setTextById("resultsTitle", t.resultsTitle || en.resultsTitle);
  setTextById("resultsDesc", t.resultsDesc || en.resultsDesc);
  setTextById("checkResultBtn", t.checkResultBtn || en.checkResultBtn);
  setTextById("admissionTitle", t.admissionTitle || en.admissionTitle);
  setTextById("admissionDesc", t.admissionDesc || en.admissionDesc);
  setTextById("submitApplicationBtn", t.submitApplicationBtn || en.submitApplicationBtn);
  setTextById("trackTitle", t.trackTitle || en.trackTitle);
  setTextById("trackDesc", t.trackDesc || en.trackDesc);
  setTextById("checkStatusBtn", t.checkStatusBtn || en.checkStatusBtn);
  setTextById("requestHumanBtn", t.requestHumanBtn || en.requestHumanBtn);
  setTextById("sendBtn", t.sendBtn || en.sendBtn);
  setTextById("chatHomeBtn", t.chatHomeBtn || en.chatHomeBtn);
  setTextById("historyBtn", t.historyBtn || en.historyBtn);
  if (warnText) warnText.textContent = t.warnText || en.warnText;
  if (campusMapStatus && !campusMapStatus.dataset.activeLabel) {
    campusMapStatus.textContent = t.campusMapStatus || "Tap a marker to open in maps.";
  }

  if (langSelect) langSelect.value = lang;
  if (langSelectChat) langSelectChat.value = lang;
  localStorage.setItem(STORAGE_KEYS.lang, lang);
}

function initLanguageToggle() {
  const saved = localStorage.getItem(STORAGE_KEYS.lang) || "en";
  applyLanguage(saved);

  if (langSelect) {
    langSelect.addEventListener("change", () => {
      applyLanguage(langSelect.value);
    });
  }
  if (langSelectChat) {
    langSelectChat.addEventListener("change", () => {
      applyLanguage(langSelectChat.value);
    });
  }
}

const analyticsCooldown = new Map();

function track(event, meta = {}) {
  const name = String(event || "").trim();
  if (!name) return;

  const key = `${name}:${location.pathname}`;
  const now = Date.now();
  const last = analyticsCooldown.get(key) || 0;
  if (now - last < 1500) return;
  analyticsCooldown.set(key, now);

  const payload = {
    event: name,
    path: `${location.pathname}${location.hash || ""}`,
    meta,
  };

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
      navigator.sendBeacon("/api/analytics", blob);
      return;
    }
  } catch {
    // ignore
  }

  fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {});
}

async function transitionToPage(nextPage) {
  const pages = [publicPage, loginPage, chatPage].filter(Boolean);
  const currentPage = pages.find((page) => !page.classList.contains("hidden"));

  if (!nextPage) return;
  if (currentPage === nextPage) return;

  nextPage.classList.remove("hidden");
  nextPage.classList.add("page-entering");

  // Force layout so the entering state is committed before we animate.
  void nextPage.offsetWidth;

  if (currentPage) currentPage.classList.add("page-leaving");
  nextPage.classList.remove("page-entering");

  await sleep(PAGE_TRANSITION_MS);

  if (currentPage) {
    currentPage.classList.add("hidden");
    currentPage.classList.remove("page-leaving");
  }
}

async function isServerHealthy() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);
    const res = await fetch("/health", { signal: controller.signal, cache: "no-store" });
    clearTimeout(timeout);
    return res.ok;
  } catch {
    return false;
  }
}

function initOfflineBanner() {
  if (!offlineBanner) return;

  async function refresh() {
    const ok = await isServerHealthy();
    offlineBanner.classList.toggle("hidden", ok);
  }

  if (offlineRetryBtn) offlineRetryBtn.addEventListener("click", refresh);
  refresh();
  setInterval(refresh, 30_000);
}

function initScrollProgress() {
  if (!scrollProgressBar) return;

  function update() {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    scrollProgressBar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  }

  const updateThrottled = rafThrottle(update);
  update();
  window.addEventListener("scroll", updateThrottled, { passive: true });
  window.addEventListener("resize", updateThrottled);
}

function initRevealAnimations() {
  const sections = Array.from(document.querySelectorAll(".reveal"));
  if (!sections.length) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    sections.forEach((section) => section.classList.add("is-visible"));
    document.querySelectorAll(".stagger").forEach((el) => el.classList.add("is-visible"));
    return;
  }

  sections.forEach((section, sectionIndex) => {
    const variant = sectionIndex % 3;
    if (variant === 0) section.classList.add("reveal-left");
    if (variant === 1) section.classList.add("reveal-right");
    if (variant === 2) section.classList.add("reveal-zoom");

    const staggerItems = Array.from(section.querySelectorAll(".stagger"));
    staggerItems.forEach((item, itemIndex) => {
      item.style.setProperty("--stagger-delay", `${Math.min(itemIndex * 80, 360)}ms`);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-visible");
        el.querySelectorAll(".stagger").forEach((child) => child.classList.add("is-visible"));
        observer.unobserve(el);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
  );

  sections.forEach((section) => observer.observe(section));
}

function initHeroParallax() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  if (DISABLE_POINTER_MOTION || PERF_LITE || !CAN_HOVER_POINTER) return;

  let rect = hero.getBoundingClientRect();
  const refreshRect = () => {
    rect = hero.getBoundingClientRect();
  };
  const onMove = rafThrottle((event) => {
    if (!rect.width || !rect.height) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty("--mx", `${x}%`);
    hero.style.setProperty("--my", `${y}%`);
  });

  hero.addEventListener("pointerenter", refreshRect, { passive: true });
  hero.addEventListener("pointermove", onMove, { passive: true });
  hero.addEventListener("pointerleave", () => {
    hero.style.setProperty("--mx", "50%");
    hero.style.setProperty("--my", "35%");
  });
  window.addEventListener("resize", refreshRect);
}

function initTiltCards() {
  if (DISABLE_POINTER_MOTION || PERF_LITE || !CAN_HOVER_POINTER) return;

  const cards = Array.from(
    document.querySelectorAll(".card-lift, .facility-card, .event-card, .news-card, .placement-card, .program-card, .stat-card"),
  );

  cards.forEach((card) => {
    card.setAttribute("data-tilt", "on");
    let rect = card.getBoundingClientRect();
    const refreshRect = () => {
      rect = card.getBoundingClientRect();
    };
    const onMove = rafThrottle((event) => {
      if (!rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 7;
      const rotateX = (0.5 - py) * 7;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerenter", refreshRect, { passive: true });
    card.addEventListener("pointermove", onMove, { passive: true });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function initMagneticButtons() {
  if (DISABLE_POINTER_MOTION || PERF_LITE || !CAN_HOVER_POINTER) return;

  const targets = Array.from(
    document.querySelectorAll(".btn-primary, .btn-outline, .btn-light, .btn-ghost, .dock-item, .nav-icon"),
  );

  targets.forEach((button) => {
    button.classList.add("magnetic");
    let rect = button.getBoundingClientRect();
    const refreshRect = () => {
      rect = button.getBoundingClientRect();
    };
    const onMove = rafThrottle((event) => {
      if (!rect.width || !rect.height) return;
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);
      const moveX = Math.max(-8, Math.min(8, offsetX * 0.16));
      const moveY = Math.max(-6, Math.min(6, offsetY * 0.16));
      button.style.transform = `translate(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px)`;
    });

    button.addEventListener("pointerenter", refreshRect, { passive: true });
    button.addEventListener("pointermove", onMove, { passive: true });

    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

function setLeftPanelMode(mode) {
  leftPanelMode = mode === "history" ? "history" : "campus";
  if (leftCampus) leftCampus.classList.toggle("hidden", leftPanelMode !== "campus");
  if (leftHistory) leftHistory.classList.toggle("hidden", leftPanelMode !== "history");
  renderHistory();
}

function openLightbox({ src, caption }) {
  if (!lightboxEl || !lightboxImg) return;
  storyItems = null;
  storyIndex = 0;
  if (storyTimer) clearInterval(storyTimer);
  storyTimer = null;
  if (storyTick) clearInterval(storyTick);
  storyTick = null;
  if (storyProgress) storyProgress.classList.add("hidden");
  if (lightboxPrev) lightboxPrev.classList.add("hidden");
  if (lightboxNext) lightboxNext.classList.add("hidden");

  lightboxImg.src = src;
  lightboxImg.alt = caption || "Gallery image";
  if (lightboxCaption) lightboxCaption.textContent = caption || "";
  lightboxEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightboxEl) return;
  lightboxEl.classList.add("hidden");
  if (lightboxImg) lightboxImg.src = "";
  storyItems = null;
  storyIndex = 0;
  if (storyTimer) clearInterval(storyTimer);
  storyTimer = null;
  if (storyTick) clearInterval(storyTick);
  storyTick = null;
  document.body.style.overflow = "";
}

function renderStoryProgress() {
  if (!storyProgress) return;
  if (!Array.isArray(storyItems) || !storyItems.length) return;

  storyProgress.innerHTML = "";
  storyItems.forEach((_, i) => {
    const seg = document.createElement("div");
    seg.className = `story-seg${i < storyIndex ? " done" : ""}`;
    const fill = document.createElement("div");
    fill.className = "story-fill";
    seg.appendChild(fill);
    storyProgress.appendChild(seg);
  });
}

function showStoryAt(index) {
  if (!Array.isArray(storyItems) || !storyItems.length) return;
  storyIndex = (index + storyItems.length) % storyItems.length;
  const cur = storyItems[storyIndex];
  if (!cur?.src) return;

  if (lightboxImg) {
    lightboxImg.src = cur.src;
    lightboxImg.alt = cur.caption || "Story image";
  }
  if (lightboxCaption) lightboxCaption.textContent = cur.caption || "";
  renderStoryProgress();
}

function startStoryAutoAdvance() {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;
  if (!storyProgress) return;

  const stepMs = 4200;
  const tickMs = 80;

  let elapsed = 0;
  if (storyTick) clearInterval(storyTick);
  storyTick = setInterval(() => {
    if (!Array.isArray(storyItems) || !storyItems.length) return;
    elapsed += tickMs;
    const segs = storyProgress.querySelectorAll(".story-seg");
    const active = segs[storyIndex];
    const fill = active && active.querySelector(".story-fill");
    if (fill) fill.style.width = `${Math.min(100, (elapsed / stepMs) * 100)}%`;
  }, tickMs);

  if (storyTimer) clearInterval(storyTimer);
  storyTimer = setInterval(() => {
    elapsed = 0;
    showStoryAt(storyIndex + 1);
  }, stepMs);
}

function openStory(items, startIndex = 0) {
  if (!lightboxEl || !lightboxImg) return;
  if (!Array.isArray(items) || !items.length) return;

  storyItems = items;
  storyIndex = Math.max(0, Math.min(items.length - 1, Number(startIndex) || 0));

  if (storyProgress) storyProgress.classList.remove("hidden");
  if (lightboxPrev) lightboxPrev.classList.remove("hidden");
  if (lightboxNext) lightboxNext.classList.remove("hidden");

  lightboxEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  renderStoryProgress();
  showStoryAt(storyIndex);
  startStoryAutoAdvance();
}

function initMarqueeGallery() {
  const marquee = document.querySelector("[data-marquee]");
  if (!marquee) return;

  const tracks = marquee.querySelectorAll("[data-track]");
  tracks.forEach((track) => {
    const children = Array.from(track.children);
    children.forEach((child) => {
      const clone = child.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  });

  marquee.addEventListener("click", (event) => {
    const btn = event.target.closest(".marquee-item");
    if (!btn) return;
    const src = btn.getAttribute("data-src");
    if (!src) return;
    const caption = btn.getAttribute("data-caption") || "";
    openLightbox({ src, caption });
  });
}

async function initStories() {
  if (!storyChips) return;
  const data = await safeJsonFetch("/data/stories.json");
  const list = Array.isArray(data) ? data : [];
  if (!list.length) return;

  storyChips.innerHTML = "";
  list.slice(0, 12).forEach((s) => {
    const title = String(s?.title || "").trim();
    const cover = String(s?.cover || "").trim();
    const items = Array.isArray(s?.items) ? s.items : [];
    const normalized = items
      .map((i) => ({ src: String(i?.src || "").trim(), caption: String(i?.caption || "").trim() }))
      .filter((i) => i.src);

    if (!title || !cover || !normalized.length) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "story-chip";

    const ring = document.createElement("div");
    ring.className = "story-ring";

    const thumb = document.createElement("div");
    thumb.className = "story-thumb";

    const img = document.createElement("img");
    img.src = cover;
    img.alt = "";
    img.loading = "lazy";

    thumb.appendChild(img);
    ring.appendChild(thumb);

    const label = document.createElement("div");
    label.className = "story-label";
    label.textContent = title;

    btn.appendChild(ring);
    btn.appendChild(label);

    btn.addEventListener("click", () => {
      track("story_open", { title });
      openStory(normalized, 0);
    });

    storyChips.appendChild(btn);
  });
}

function initHeroSlider() {
  const root = document.querySelector("[data-hero-slider]");
  if (!root) return;

  const slides = Array.from(root.querySelectorAll(".hero-slide"));
  if (!slides.length) return;

  const dotsWrap = root.querySelector(".hero-dots");
  const prevBtn = root.querySelector(".hero-prev");
  const nextBtn = root.querySelector(".hero-next");
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let index = Math.max(
    0,
    slides.findIndex((s) => s.classList.contains("is-active")),
  );

  function setActive(next) {
    const n = (next + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === n));
    if (dotsWrap) {
      const dots = dotsWrap.querySelectorAll(".hero-dot");
      dots.forEach((d, i) => d.classList.toggle("is-active", i === n));
    }
    index = n;
  }

  function step(dir) {
    setActive(index + dir);
  }

  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `hero-dot${i === index ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => setActive(i));
      dotsWrap.appendChild(dot);
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => step(1));

  let timer = null;
  function start() {
    if (prefersReduced) return;
    stop();
    timer = setInterval(() => step(1), 5200);
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  window.addEventListener("blur", stop);
  window.addEventListener("focus", start);

  start();
}

function initIntroSplash() {
  if (!introSplash || !introTitle) return;
  if (PERF_LITE) return;

  let closed = false;

  function close() {
    if (closed) return;
    closed = true;
    introSplash.classList.add("exit");
    setTimeout(() => {
      introSplash.classList.add("hidden");
      document.body.classList.remove("intro-lock");
    }, 1200);
  }

  introSplash.classList.remove("hidden");
  document.body.classList.add("intro-lock");

  requestAnimationFrame(() => {
    introTitle.classList.add("play");
  });

  const totalMs = 4800; // enough to finish the letter animations
  setTimeout(close, totalMs);
  if (introSkipBtn) introSkipBtn.addEventListener("click", close);
}

function saveChatState() {
  localStorage.setItem(STORAGE_KEYS.chats, JSON.stringify(chats));
  localStorage.setItem(STORAGE_KEYS.active, activeChatId || "");
  renderDashboard();
}

function loadChatState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.chats) || "[]");
    chats = Array.isArray(parsed) ? parsed : [];
    activeChatId = localStorage.getItem(STORAGE_KEYS.active);
  } catch {
    chats = [];
    activeChatId = null;
  }
  renderDashboard();
}

function createChat(title = "New conversation") {
  const id = `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
  const chat = { id, title, createdAt: Date.now(), messages: [] };
  chats.unshift(chat);
  activeChatId = id;
  saveChatState();
  renderMessages();
  renderHistory();
}

function getActiveChat() {
  if (!chats.length) return null;
  let chat = chats.find((item) => item.id === activeChatId);
  if (!chat) {
    chat = chats[0];
    activeChatId = chat.id;
  }
  return chat;
}

function setActiveChat(chatId) {
  activeChatId = chatId;
  saveChatState();
  renderMessages();
  renderHistory();
}

function formatTitle(text) {
  return text.length > 42 ? `${text.slice(0, 42)}...` : text;
}

function renderHistory() {
  if (!historyPanel) return;
  const query = String(historySearch?.value || "").trim().toLowerCase();
  historyPanel.innerHTML = "";
  if (!chats.length) {
    const empty = document.createElement("div");
    empty.className = "history-item";
    empty.textContent = "No conversations yet.";
    historyPanel.appendChild(empty);
    return;
  }

  const filtered = chats.filter((chat) => {
    if (!query) return true;
    const title = String(chat.title || "").toLowerCase();
    const last = chat.messages?.length ? String(chat.messages[chat.messages.length - 1]?.text || "").toLowerCase() : "";
    return title.includes(query) || last.includes(query);
  });

  const visible = leftPanelMode === "history" ? filtered.slice(0, 50) : filtered.slice(0, 8);

  visible.forEach((chat) => {
    const item = document.createElement("div");
    item.className = `history-item${chat.id === activeChatId ? " active" : ""}`;

    const title = document.createElement("div");
    title.className = "history-item-title";
    title.textContent = chat.title;

    const snippet = document.createElement("div");
    snippet.className = "history-item-snippet";
    const lastMsg = chat.messages?.length ? chat.messages[chat.messages.length - 1] : null;
    const lastText = lastMsg ? String(lastMsg.text || "").trim() : "";
    snippet.textContent = lastText ? (lastText.length > 70 ? `${lastText.slice(0, 70)}...` : lastText) : "No messages yet.";

    item.appendChild(title);
    item.appendChild(snippet);
    item.addEventListener("click", () => setActiveChat(chat.id));
    historyPanel.appendChild(item);
  });
}

function addRow(role, text, meta = "") {
  const row = document.createElement("div");
  row.className = `row ${role}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  if (text === "__typing__") {
    bubble.classList.add("typing-bubble");
    for (let i = 0; i < 3; i += 1) {
      const dot = document.createElement("span");
      dot.className = "typing-dot";
      bubble.appendChild(dot);
    }
  } else {
    bubble.textContent = text;
  }

  if (meta) {
    const metaEl = document.createElement("div");
    metaEl.className = "meta";
    metaEl.textContent = meta;
    bubble.appendChild(metaEl);
  }

  row.appendChild(bubble);
  messagesEl.appendChild(row);
}

function renderMessages() {
  messagesEl.innerHTML = "";
  const chat = getActiveChat();
  if (!chat) return;

  if (!chat.messages.length) {
    addRow(
      "assistant",
      "Hi! Welcome to the virtual campus of CMR College of Engineering & Technology. I am your AI assistant, ready to help with admissions, courses, facilities, and more. How can I assist you today?"
    );
    return;
  }

  chat.messages.forEach((message) => addRow(message.role, message.text, message.meta));
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function pushMessage(role, text, meta = "") {
  const chat = getActiveChat();
  if (!chat) return;

  chat.messages.push({ role, text, meta, at: Date.now() });
  if (role === "user" && chat.title === "New conversation") {
    chat.title = formatTitle(text);
  }

  saveChatState();
  renderMessages();
  renderHistory();
}

async function sendQuestion(question) {
  const before = getActiveChat();
  const isFirstTurn = !before || !before.messages.length;
  const userKey =
    localStorage.getItem(STORAGE_KEYS.userId) ||
    localStorage.getItem(STORAGE_KEYS.userEmail) ||
    localStorage.getItem(STORAGE_KEYS.userName) ||
    "";
  const chatId = activeChatId || "";

  pushMessage("user", question);
  pushMessage("assistant", "__typing__");
  sendBtn.disabled = true;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, isFirstTurn, userKey, chatId }),
    });

    const data = await response.json();
    const chat = getActiveChat();
    if (!chat) return;

    chat.messages.pop();

    if (!response.ok) {
      pushMessage("assistant", data.error || "Something went wrong.");
      return;
    }

    const meta = data.sources?.length
      ? `Sources: ${data.sources.map((source) => source.category).join(", ")} | Mode: ${data.mode}`
      : `Mode: ${data.mode}`;

    pushMessage("assistant", data.answer, meta);
  } catch {
    const chat = getActiveChat();
    if (chat && chat.messages.length) chat.messages.pop();
    pushMessage("assistant", "Unable to reach server right now. Please try again.");
  } finally {
    saveChatState();
    renderMessages();
    sendBtn.disabled = false;
  }
}

async function requestHumanHandoff() {
  if (!requestHumanBtn || !handoffStatus) return;
  const issue = window.prompt("Briefly describe your issue for human support:");
  if (issue === null) return;

  const issueText = String(issue || "").trim();
  if (!issueText) {
    handoffStatus.className = "form-status handoff-status err";
    handoffStatus.textContent = "Please enter a short issue description.";
    return;
  }

  const userKey =
    localStorage.getItem(STORAGE_KEYS.userId) ||
    localStorage.getItem(STORAGE_KEYS.userEmail) ||
    localStorage.getItem(STORAGE_KEYS.userName) ||
    "";
  const name = localStorage.getItem(STORAGE_KEYS.userName) || localStorage.getItem(STORAGE_KEYS.user) || "Student";
  const email = localStorage.getItem(STORAGE_KEYS.userEmail) || "";
  const chatId = activeChatId || "";

  handoffStatus.className = "form-status handoff-status";
  handoffStatus.textContent = "Submitting support request...";
  requestHumanBtn.disabled = true;

  try {
    const res = await fetch("/api/support/handoff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userKey, name, email, chatId, issue: issueText }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error || "Unable to create support request");

    const ticketId = String(data?.ticketId || "").trim();
    handoffStatus.className = "form-status handoff-status ok";
    handoffStatus.textContent = ticketId
      ? `Support request submitted. Ticket ID: ${ticketId}`
      : "Support request submitted successfully.";
    pushMessage(
      "assistant",
      ticketId
        ? `A human support request has been created. Ticket ID: ${ticketId}. Our team will contact you soon.`
        : "A human support request has been created. Our team will contact you soon.",
      "Mode: handoff",
    );
    track("human_handoff_request");
  } catch (err) {
    handoffStatus.className = "form-status handoff-status err";
    handoffStatus.textContent = err?.message || "Unable to submit support request right now.";
  } finally {
    requestHumanBtn.disabled = false;
  }
}

async function showPublic() {
  await transitionToPage(publicPage);
  stopScanner();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function showLoginPage() {
  await transitionToPage(loginPage);

  nameInput.value = localStorage.getItem(STORAGE_KEYS.userName) || "";
  emailInput.value = localStorage.getItem(STORAGE_KEYS.userEmail) || "";
  scanFallbackInput.value = "";
  scanStatus.textContent = "Allow camera access to scan student QR or barcode.";

  setActiveTab("email");
  setTimeout(() => nameInput.focus(), 20);
}

async function showChat(username) {
  await transitionToPage(chatPage);
  welcomeUser.textContent = `Welcome, ${username}`;

  loadChatState();
  if (!chats.length) {
    createChat();
  } else {
    renderMessages();
    renderHistory();
  }
  setLeftPanelMode("campus");
  setTimeout(() => void maybeSendPendingAsk(), 60);
}

function setActiveTab(mode) {
  const isEmail = mode === "email";
  emailTabBtn.classList.toggle("active", isEmail);
  scanTabBtn.classList.toggle("active", !isEmail);
  emailLoginForm.classList.toggle("hidden", !isEmail);
  scanLoginPanel.classList.toggle("hidden", isEmail);
  if (googleLogin) googleLogin.classList.toggle("hidden", !isEmail);
  if (!isEmail) startScanner();
  if (isEmail) stopScanner();
}

async function safeJsonFetch(url) {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function decodeJwtPayload(token) {
  try {
    const parts = String(token || "").split(".");
    if (parts.length < 2) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "===".slice((base64.length + 3) % 4);
    const json = atob(padded);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

async function initGoogleLogin() {
  if (!googleLogin || !googleBtn) return;

  const config = await safeJsonFetch("/api/config");
  const clientId = String(config?.googleClientId || "").trim();
  if (!clientId) {
    if (googleFallbackBtn) googleFallbackBtn.disabled = true;
    if (googleBtn) googleBtn.classList.add("hidden");
    if (googleNote) {
      googleNote.textContent = "Set GOOGLE_CLIENT_ID in .env to enable Google login, then restart the server.";
    }
    return;
  }

  if (googleFallbackBtn) googleFallbackBtn.classList.add("hidden");
  if (googleBtn) googleBtn.classList.remove("hidden");

  async function handleCredentialResponse(response) {
    const credential = String(response?.credential || "").trim();
    if (!credential) return;

    // Prefer backend verification (secure). Fallback to local decode if backend is offline.
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Google login failed");

      const name = String(data?.user?.name || "Student").trim() || "Student";
      const email = String(data?.user?.email || "").trim();
      const sub = String(data?.user?.sub || "").trim();

      localStorage.setItem(STORAGE_KEYS.user, name);
      localStorage.setItem(STORAGE_KEYS.userName, name);
      if (email) localStorage.setItem(STORAGE_KEYS.userEmail, email);
      if (sub) localStorage.setItem(STORAGE_KEYS.userId, sub);
      track("google_login");

      showChat(name);
      return;
    } catch (err) {
      if (googleNote) googleNote.textContent = err?.message || "Google login failed. Try again.";
    }

    const payload = decodeJwtPayload(credential);
    const name = String(payload?.name || payload?.given_name || "Student").trim() || "Student";
    const email = String(payload?.email || "").trim();
    const sub = String(payload?.sub || "").trim();

    localStorage.setItem(STORAGE_KEYS.user, name);
    localStorage.setItem(STORAGE_KEYS.userName, name);
    if (email) localStorage.setItem(STORAGE_KEYS.userEmail, email);
    if (sub) localStorage.setItem(STORAGE_KEYS.userId, sub);
    track("google_login_unverified");

    showChat(name);
  }

  const script = document.createElement("script");
  script.src = "https://accounts.google.com/gsi/client";
  script.async = true;
  script.defer = true;
  script.onload = () => {
    if (!window.google?.accounts?.id) return;
    window.google.accounts.id.initialize({ client_id: clientId, callback: handleCredentialResponse });
    window.google.accounts.id.renderButton(googleBtn, {
      theme: "outline",
      size: "large",
      shape: "pill",
      width: 280,
      text: "continue_with",
    });
    if (googleNote) googleNote.textContent = "Use Google to continue (recommended).";
  };
  document.head.appendChild(script);
}

function setPendingAsk(text) {
  const value = String(text || "").trim();
  if (!value) return;
  localStorage.setItem(STORAGE_KEYS.pendingAsk, value);
}

async function maybeSendPendingAsk() {
  const value = localStorage.getItem(STORAGE_KEYS.pendingAsk);
  if (!value) return;
  localStorage.removeItem(STORAGE_KEYS.pendingAsk);
  if (chatPage.classList.contains("hidden")) return;
  await sendQuestion(value);
}

async function initNoticeTicker() {
  if (!tickerTrack) return;
  const payload = await safeJsonFetch("/api/notices/live");
  const items = Array.isArray(payload?.notices) ? payload.notices : [];

  const list = items
    .filter((n) => n && n.title)
    .slice(0, 8)
    .map((n) => {
      const date = n.date ? String(n.date) : "";
      const title = String(n.title);
      const link = n.link ? String(n.link) : "";
      return { date, title, link };
    });

  if (!list.length) {
    tickerTrack.textContent = "No notices available right now.";
    return;
  }

  const move = document.createElement("div");
  move.className = "ticker-move";

  const fragment = document.createDocumentFragment();
  list.forEach((n) => {
    const item = document.createElement(n.link ? "a" : "span");
    item.className = "ticker-item";
    if (n.link) {
      item.href = n.link;
      item.target = "_blank";
      item.rel = "noopener noreferrer";
    }

    const dot = document.createElement("span");
    dot.className = "ticker-dot";
    const text = document.createElement("span");
    const prefix = n.date ? `${n.date} - ` : "";
    text.textContent = `${prefix}${n.title}`;

    item.appendChild(dot);
    item.appendChild(text);
    fragment.appendChild(item);
  });

  move.appendChild(fragment);
  tickerTrack.innerHTML = "";
  tickerTrack.appendChild(move);
}

function initTourButton() {
  if (!tourOpenBtn) return;
  tourOpenBtn.addEventListener("click", () => {
    track("tour_watch_button");
    const url = exploreCampusBtn?.getAttribute("data-youtube") || "https://www.youtube.com/";
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

function initProgramAskButtons() {
  const grid = document.querySelector("#programs .program-grid");
  if (!grid) return;
  grid.addEventListener("click", (event) => {
    const btn = event.target.closest(".program-card");
    if (!btn) return;
    const ask = btn.getAttribute("data-ask") || "";
    if (!ask) return;

    track("program_click", { ask: ask.slice(0, 80) });
    setPendingAsk(ask);
    handleStartChat();
  });
}

async function initFaqs() {
  if (!faqAccordion) return;
  const payload = await safeJsonFetch("/api/faqs");
  const faqs = Array.isArray(payload?.faqs) ? payload.faqs : [];
  const top = faqs.slice(0, 8);

  if (!top.length) {
    faqAccordion.innerHTML = `<div class="muted-note">No FAQs found yet. Ask the assistant using the chat.</div>`;
    return;
  }

  faqAccordion.innerHTML = "";
  top.forEach((faq, idx) => {
    const q = String(faq.question || "").trim();
    const a = String(faq.answer || "").trim();
    if (!q || !a) return;

    const item = document.createElement("div");
    item.className = "faq-item";

    const button = document.createElement("button");
    button.className = "faq-q";
    button.type = "button";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", `faq-a-${idx}`);
    button.textContent = q;

    const plus = document.createElement("span");
    plus.textContent = "+";
    button.appendChild(plus);

    const ans = document.createElement("div");
    ans.className = "faq-a hidden";
    ans.id = `faq-a-${idx}`;
    ans.textContent = a;

    item.appendChild(button);
    item.appendChild(ans);
    faqAccordion.appendChild(item);
  });

  faqAccordion.addEventListener("click", (event) => {
    const btn = event.target.closest(".faq-q");
    if (!btn) return;
    const id = btn.getAttribute("aria-controls");
    if (!id) return;
    const panel = document.getElementById(id);
    if (!panel) return;

    const isOpen = !panel.classList.contains("hidden");
    panel.classList.toggle("hidden", isOpen);
    btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
    const icon = btn.querySelector("span");
    if (icon) icon.textContent = isOpen ? "+" : "–";
  });
}

async function initDownloads() {
  if (!downloadGrid) return;
  const items = await safeJsonFetch("/data/downloads.json");
  const list = Array.isArray(items) ? items : [];

  downloadGrid.innerHTML = "";
  list.forEach((d) => {
    const title = String(d?.title || "").trim();
    const description = String(d?.description || "").trim();
    const file = String(d?.file || "").trim();
    const url = String(d?.url || "").trim();
    if (!title || (!file && !url)) return;

    const card = document.createElement("div");
    card.className = "download-card card-lift";

    const h = document.createElement("h4");
    h.textContent = title;
    const p = document.createElement("p");
    p.textContent = description || "Document";

    card.appendChild(h);
    card.appendChild(p);

    const a = document.createElement("a");
    a.className = "btn-outline";
    a.href = url || `/downloads/${file}`;
    if (url) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } else {
      a.setAttribute("download", "");
    }
    a.textContent = "Download";
    a.addEventListener("click", () => track("download_click", { title }));
    const actions = document.createElement("div");
    actions.className = "download-actions";
    actions.appendChild(a);

    const bookmarkBtn = document.createElement("button");
    bookmarkBtn.type = "button";
    bookmarkBtn.className = "btn-light bookmark-btn";
    bookmarkBtn.textContent = isBookmarked(file || url) ? "Saved" : "Save";
    bookmarkBtn.addEventListener("click", () => {
      toggleBookmark({
        key: file || url,
        title,
        description: p.textContent,
        url: url || `/downloads/${file}`,
      });
      bookmarkBtn.textContent = isBookmarked(file || url) ? "Saved" : "Save";
      renderDashboard();
    });
    actions.appendChild(bookmarkBtn);

    card.appendChild(actions);

    downloadGrid.appendChild(card);
  });

  if (!downloadGrid.children.length) {
    downloadGrid.innerHTML = `<div class="muted-note">No downloads available right now.</div>`;
  }
  renderDashboard();
}

async function initScholarships() {
  if (!scholarshipGrid || !scholarshipSearch || !scholarshipCategory || !scholarshipYear || !scholarshipType || !scholarshipStatusNote) return;

  const items = await safeJsonFetch("/data/scholarships.json");
  const source = (Array.isArray(items) ? items : [])
    .map((item) => {
      const title = String(item?.title || "").trim();
      const category = String(item?.category || "").trim().toUpperCase();
      const year = String(item?.year || "").trim().toUpperCase();
      const type = String(item?.type || "").trim().toUpperCase();
      const deadline = String(item?.deadline || "").trim();
      const eligibility = String(item?.eligibility || "").trim();
      const amount = String(item?.amount || "").trim();
      const link = String(item?.link || "").trim();
      const documents = Array.isArray(item?.documents) ? item.documents.map((doc) => String(doc || "").trim()).filter(Boolean) : [];
      if (!title) return null;
      return {
        title,
        category,
        year,
        type,
        deadline,
        eligibility,
        amount,
        link,
        documents,
        haystack: `${title} ${category} ${year} ${type} ${eligibility} ${documents.join(" ")}`.toUpperCase(),
      };
    })
    .filter(Boolean);

  function render() {
    const q = String(scholarshipSearch.value || "").trim().toUpperCase();
    const category = String(scholarshipCategory.value || "").trim().toUpperCase();
    const year = String(scholarshipYear.value || "").trim().toUpperCase();
    const type = String(scholarshipType.value || "").trim().toUpperCase();

    const filtered = source.filter((item) => {
      if (category && item.category !== category) return false;
      if (year && item.year !== year) return false;
      if (type && item.type !== type) return false;
      if (q && !item.haystack.includes(q)) return false;
      return true;
    });

    scholarshipGrid.innerHTML = "";
    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "scholarship-card card-lift";

      const top = document.createElement("div");
      top.className = "scholarship-top";
      const title = document.createElement("h4");
      title.textContent = item.title;
      const badge = document.createElement("span");
      badge.className = "scholarship-badge";
      badge.textContent = item.category || "SCHEME";
      top.appendChild(title);
      top.appendChild(badge);

      const info = document.createElement("p");
      info.className = "scholarship-sub";
      info.textContent = `${item.type || "Scholarship"} • ${item.year || "All Years"}`;

      const meta = document.createElement("div");
      meta.className = "scholarship-meta";
      [
        `Amount: ${item.amount || "As per scheme"}`,
        `Deadline: ${formatOpportunityDate(item.deadline)}`,
        `Eligibility: ${item.eligibility || "See details"}`,
      ].forEach((text) => {
        const span = document.createElement("span");
        span.textContent = text;
        meta.appendChild(span);
      });

      const docs = document.createElement("ul");
      docs.className = "scholarship-docs";
      (item.documents.slice(0, 5)).forEach((doc) => {
        const li = document.createElement("li");
        li.textContent = doc;
        docs.appendChild(li);
      });

      const actions = document.createElement("div");
      actions.className = "scholarship-actions";
      const apply = document.createElement("a");
      apply.className = "btn-outline";
      apply.href = item.link || "#scholarships";
      apply.textContent = "Apply / View Details";
      if (item.link) {
        apply.target = "_blank";
        apply.rel = "noopener noreferrer";
      } else {
        apply.addEventListener("click", (event) => event.preventDefault());
      }
      apply.addEventListener("click", () => track("scholarship_open_click", { title: item.title.slice(0, 80) }));
      actions.appendChild(apply);

      card.appendChild(top);
      card.appendChild(info);
      card.appendChild(meta);
      if (docs.children.length) card.appendChild(docs);
      card.appendChild(actions);
      scholarshipGrid.appendChild(card);
    });

    scholarshipStatusNote.className = "form-status";
    scholarshipStatusNote.textContent = filtered.length
      ? `${filtered.length} scholarship or fee assistance option(s) found.`
      : "No scholarship schemes match the selected filters right now.";
  }

  scholarshipSearch.addEventListener("input", render);
  scholarshipCategory.addEventListener("change", render);
  scholarshipYear.addEventListener("change", render);
  scholarshipType.addEventListener("change", render);
  render();
}

async function initTransportHostelFinder() {
  const canRenderRoutes = transportSearch && transportArea && transportStatusNote && transportRouteGrid;
  const canRenderHostels = hostelGrid;
  if (!canRenderRoutes && !canRenderHostels) return;

  const data = await safeJsonFetch("/data/transport_hostel.json");
  const routes = Array.isArray(data?.routes) ? data.routes : [];
  const hostels = Array.isArray(data?.hostels) ? data.hostels : [];

  if (canRenderRoutes) {
    const routeSource = routes
      .map((item) => {
        const routeCode = String(item?.routeCode || "").trim();
        const area = String(item?.area || "").trim().toUpperCase();
        const boardingPoints = Array.isArray(item?.boardingPoints) ? item.boardingPoints.map((x) => String(x || "").trim()).filter(Boolean) : [];
        const startTime = String(item?.startTime || "").trim();
        const fee = String(item?.fee || "").trim();
        const contact = String(item?.contact || "").trim();
        if (!routeCode || !area) return null;
        return {
          routeCode,
          area,
          boardingPoints,
          startTime,
          fee,
          contact,
          haystack: `${routeCode} ${area} ${boardingPoints.join(" ")}`.toUpperCase(),
        };
      })
      .filter(Boolean);

    function renderRoutes() {
      const q = String(transportSearch.value || "").trim().toUpperCase();
      const area = String(transportArea.value || "").trim().toUpperCase();
      const filtered = routeSource.filter((item) => {
        if (area && item.area !== area) return false;
        if (q && !item.haystack.includes(q)) return false;
        return true;
      });

      transportRouteGrid.innerHTML = "";
      filtered.forEach((item) => {
        const card = document.createElement("article");
        card.className = "transport-card";

        const top = document.createElement("div");
        top.className = "transport-card-top";
        const h = document.createElement("h5");
        h.textContent = `${item.routeCode} • ${item.area}`;
        const fee = document.createElement("span");
        fee.className = "transport-chip";
        fee.textContent = item.fee || "Fee on request";
        top.appendChild(h);
        top.appendChild(fee);

        const meta = document.createElement("p");
        meta.className = "transport-card-sub";
        meta.textContent = `Departure: ${item.startTime || "TBA"} • Contact: ${item.contact || "Transport office"}`;

        const points = document.createElement("div");
        points.className = "transport-points";
        item.boardingPoints.forEach((point) => {
          const span = document.createElement("span");
          span.textContent = point;
          points.appendChild(span);
        });

        card.appendChild(top);
        card.appendChild(meta);
        card.appendChild(points);
        transportRouteGrid.appendChild(card);
      });

      transportStatusNote.className = "form-status";
      transportStatusNote.textContent = filtered.length
        ? `${filtered.length} transport route(s) available.`
        : "No transport routes match the selected filters.";
    }

    transportSearch.addEventListener("input", renderRoutes);
    transportArea.addEventListener("change", renderRoutes);
    renderRoutes();
  }

  if (canRenderHostels) {
    hostelGrid.innerHTML = "";
    hostels.forEach((item) => {
      const name = String(item?.name || "").trim();
      const type = String(item?.type || "").trim();
      const fee = String(item?.fee || "").trim();
      const contact = String(item?.contact || "").trim();
      const warden = String(item?.warden || "").trim();
      const facilities = Array.isArray(item?.facilities) ? item.facilities.map((x) => String(x || "").trim()).filter(Boolean) : [];
      if (!name) return;

      const card = document.createElement("article");
      card.className = "hostel-card";

      const top = document.createElement("div");
      top.className = "hostel-card-top";
      const h = document.createElement("h5");
      h.textContent = name;
      const badge = document.createElement("span");
      badge.className = "hostel-chip";
      badge.textContent = type || "Hostel";
      top.appendChild(h);
      top.appendChild(badge);

      const feeText = document.createElement("p");
      feeText.className = "hostel-card-sub";
      feeText.textContent = `Annual Fee: ${fee || "Contact office"} • Warden: ${warden || "Available at office"}`;

      const facilityList = document.createElement("div");
      facilityList.className = "hostel-points";
      facilities.forEach((value) => {
        const span = document.createElement("span");
        span.textContent = value;
        facilityList.appendChild(span);
      });

      const contactText = document.createElement("p");
      contactText.className = "hostel-contact";
      contactText.textContent = `Contact: ${contact || "Hostel office"}`;

      card.appendChild(top);
      card.appendChild(feeText);
      card.appendChild(facilityList);
      card.appendChild(contactText);
      hostelGrid.appendChild(card);
    });
  }
}

async function initFacultyDirectory() {
  if (!facultySearch || !facultyDepartment || !facultyRole || !facultyStatusNote || !facultyGrid) return;

  const items = await safeJsonFetch("/data/faculty.json");
  const source = (Array.isArray(items) ? items : [])
    .map((item) => {
      const name = String(item?.name || "").trim();
      const department = String(item?.department || "").trim().toUpperCase();
      const role = String(item?.role || "").trim().toUpperCase();
      const specialization = String(item?.specialization || "").trim();
      const email = String(item?.email || "").trim();
      const contact = String(item?.contact || "").trim();
      if (!name || !department) return null;
      return {
        name,
        department,
        role,
        specialization,
        email,
        contact,
        haystack: `${name} ${department} ${role} ${specialization} ${email} ${contact}`.toUpperCase(),
      };
    })
    .filter(Boolean);

  function render() {
    const q = String(facultySearch.value || "").trim().toUpperCase();
    const dept = String(facultyDepartment.value || "").trim().toUpperCase();
    const role = String(facultyRole.value || "").trim().toUpperCase();

    const filtered = source.filter((item) => {
      if (dept && item.department !== dept) return false;
      if (role && item.role !== role) return false;
      if (q && !item.haystack.includes(q)) return false;
      return true;
    });

    facultyGrid.innerHTML = "";
    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "faculty-card card-lift";

      const top = document.createElement("div");
      top.className = "faculty-card-top";

      const name = document.createElement("h4");
      name.textContent = item.name;
      const badge = document.createElement("span");
      badge.className = "faculty-badge";
      badge.textContent = item.department;
      top.appendChild(name);
      top.appendChild(badge);

      const roleEl = document.createElement("p");
      roleEl.className = "faculty-role";
      roleEl.textContent = item.role || "Faculty";

      const spec = document.createElement("p");
      spec.className = "faculty-spec";
      spec.textContent = `Specialization: ${item.specialization || "General academics"}`;

      const meta = document.createElement("div");
      meta.className = "faculty-meta";
      if (item.email) {
        const email = document.createElement("a");
        email.href = `mailto:${item.email}`;
        email.textContent = item.email;
        meta.appendChild(email);
      }
      if (item.contact) {
        const contact = document.createElement("span");
        contact.textContent = item.contact;
        meta.appendChild(contact);
      }

      card.appendChild(top);
      card.appendChild(roleEl);
      card.appendChild(spec);
      card.appendChild(meta);
      facultyGrid.appendChild(card);
    });

    facultyStatusNote.className = "form-status";
    facultyStatusNote.textContent = filtered.length
      ? `${filtered.length} faculty member(s) found.`
      : "No faculty entries match the selected filters.";
  }

  facultySearch.addEventListener("input", render);
  facultyDepartment.addEventListener("change", render);
  facultyRole.addEventListener("change", render);
  render();
}

async function initExamHub() {
  const canRenderSchedules = examTypeFilter && examYearFilter && examSemesterFilter && examStatusNote && examScheduleGrid;
  const canRenderCalendar = calendarGrid && hallTicketGuide;
  if (!canRenderSchedules && !canRenderCalendar) return;

  const data = await safeJsonFetch("/data/exam_hub.json");
  const schedules = Array.isArray(data?.schedules) ? data.schedules : [];
  const calendar = Array.isArray(data?.calendar) ? data.calendar : [];
  const hallTicket = Array.isArray(data?.hallTicketGuide) ? data.hallTicketGuide : [];

  if (canRenderSchedules) {
    const source = schedules
      .map((item) => {
        const title = String(item?.title || "").trim();
        const examType = String(item?.examType || "").trim().toUpperCase();
        const year = String(item?.year || "").trim().toUpperCase();
        const semester = String(item?.semester || "").trim().toUpperCase();
        const date = String(item?.date || "").trim();
        const time = String(item?.time || "").trim();
        const download = String(item?.download || "").trim();
        if (!title || !examType) return null;
        return { title, examType, year, semester, date, time, download };
      })
      .filter(Boolean);

    function renderSchedules() {
      const examType = String(examTypeFilter.value || "").trim().toUpperCase();
      const year = String(examYearFilter.value || "").trim().toUpperCase();
      const semester = String(examSemesterFilter.value || "").trim().toUpperCase();

      const filtered = source.filter((item) => {
        if (examType && item.examType !== examType) return false;
        if (year && item.year !== year) return false;
        if (semester && item.semester !== semester) return false;
        return true;
      });

      examScheduleGrid.innerHTML = "";
      filtered.forEach((item) => {
        const card = document.createElement("article");
        card.className = "exam-card";

        const h = document.createElement("h5");
        h.textContent = item.title;
        const meta = document.createElement("p");
        meta.className = "exam-card-sub";
        meta.textContent = `${item.examType} • ${item.year || "All Years"} • ${item.semester || "All Semesters"}`;

        const dateLine = document.createElement("p");
        dateLine.className = "exam-card-date";
        dateLine.textContent = `${formatOpportunityDate(item.date)} • ${item.time || "TBA"}`;

        card.appendChild(h);
        card.appendChild(meta);
        card.appendChild(dateLine);

        if (item.download) {
          const link = document.createElement("a");
          link.className = "btn-outline";
          link.href = item.download;
          link.setAttribute("download", "");
          link.textContent = "Download PDF";
          link.addEventListener("click", () => track("exam_download_click", { title: item.title.slice(0, 80) }));
          card.appendChild(link);
        }

        examScheduleGrid.appendChild(card);
      });

      examStatusNote.className = "form-status";
      examStatusNote.textContent = filtered.length
        ? `${filtered.length} exam schedule(s) found.`
        : "No exam schedules match the selected filters.";
    }

    examTypeFilter.addEventListener("change", renderSchedules);
    examYearFilter.addEventListener("change", renderSchedules);
    examSemesterFilter.addEventListener("change", renderSchedules);
    renderSchedules();
  }

  if (canRenderCalendar) {
    calendarGrid.innerHTML = "";
    calendar.forEach((item) => {
      const card = document.createElement("article");
      card.className = "calendar-card";
      const h = document.createElement("h5");
      h.textContent = String(item?.title || "Academic Activity");
      const p = document.createElement("p");
      p.textContent = `${formatOpportunityDate(item?.date)} • ${String(item?.note || "").trim()}`;
      card.appendChild(h);
      card.appendChild(p);
      calendarGrid.appendChild(card);
    });

    hallTicketGuide.innerHTML = "";
    const title = document.createElement("h5");
    title.textContent = "Hall Ticket Checklist";
    const list = document.createElement("ul");
    hallTicket.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = String(item || "").trim();
      list.appendChild(li);
    });
    hallTicketGuide.appendChild(title);
    hallTicketGuide.appendChild(list);
  }
}

async function initAlumniMentorship() {
  const canRenderStories = alumniStoriesGrid;
  const canRenderMentors = mentorDepartmentFilter && mentorFocusFilter && mentorStatusNote && mentorGrid;
  if (!canRenderStories && !canRenderMentors) return;

  const data = await safeJsonFetch("/data/alumni.json");
  const stories = Array.isArray(data?.stories) ? data.stories : [];
  const mentors = Array.isArray(data?.mentors) ? data.mentors : [];

  if (canRenderStories) {
    alumniStoriesGrid.innerHTML = "";
    stories.forEach((item) => {
      const card = document.createElement("article");
      card.className = "alumni-story-card";

      const name = document.createElement("h5");
      name.textContent = String(item?.name || "Alumni");
      const meta = document.createElement("p");
      meta.className = "alumni-story-meta";
      meta.textContent = [
        String(item?.department || "").trim(),
        String(item?.company || item?.institution || "").trim(),
        String(item?.role || "").trim(),
      ].filter(Boolean).join(" • ");
      const note = document.createElement("p");
      note.className = "alumni-story-note";
      note.textContent = String(item?.highlight || "").trim();

      card.appendChild(name);
      card.appendChild(meta);
      card.appendChild(note);
      alumniStoriesGrid.appendChild(card);
    });
  }

  if (canRenderMentors) {
    const source = mentors
      .map((item) => {
        const name = String(item?.name || "").trim();
        const department = String(item?.department || "").trim().toUpperCase();
        const focus = String(item?.focus || "").trim().toUpperCase();
        const company = String(item?.company || "").trim();
        const role = String(item?.role || "").trim();
        const contact = String(item?.contact || "").trim();
        const email = String(item?.email || "").trim();
        if (!name || !department) return null;
        return { name, department, focus, company, role, contact, email };
      })
      .filter(Boolean);

    function renderMentors() {
      const dept = String(mentorDepartmentFilter.value || "").trim().toUpperCase();
      const focus = String(mentorFocusFilter.value || "").trim().toUpperCase();
      const filtered = source.filter((item) => {
        if (dept && item.department !== dept) return false;
        if (focus && item.focus !== focus) return false;
        return true;
      });

      mentorGrid.innerHTML = "";
      filtered.forEach((item) => {
        const card = document.createElement("article");
        card.className = "mentor-card";

        const top = document.createElement("div");
        top.className = "mentor-card-top";
        const name = document.createElement("h5");
        name.textContent = item.name;
        const badge = document.createElement("span");
        badge.className = "mentor-badge";
        badge.textContent = item.department;
        top.appendChild(name);
        top.appendChild(badge);

        const meta = document.createElement("p");
        meta.className = "mentor-meta";
        meta.textContent = [item.focus, item.company, item.role].filter(Boolean).join(" • ");

        const contactWrap = document.createElement("div");
        contactWrap.className = "mentor-contact";
        if (item.email) {
          const email = document.createElement("a");
          email.href = `mailto:${item.email}`;
          email.textContent = item.email;
          contactWrap.appendChild(email);
        }
        if (item.contact) {
          const contact = document.createElement("span");
          contact.textContent = item.contact;
          contactWrap.appendChild(contact);
        }

        card.appendChild(top);
        card.appendChild(meta);
        card.appendChild(contactWrap);
        mentorGrid.appendChild(card);
      });

      mentorStatusNote.className = "form-status";
      mentorStatusNote.textContent = filtered.length
        ? `${filtered.length} mentor(s) available.`
        : "No mentors match the selected filters right now.";
    }

    mentorDepartmentFilter.addEventListener("change", renderMentors);
    mentorFocusFilter.addEventListener("change", renderMentors);
    renderMentors();
  }
}

async function initResearchInnovationHub() {
  const canRenderLabs = researchDepartmentFilter && researchStatusNote && researchLabGrid;
  const canRenderInnovation = innovationGrid;
  if (!canRenderLabs && !canRenderInnovation) return;

  const data = await safeJsonFetch("/data/research.json");
  const labs = Array.isArray(data?.labs) ? data.labs : [];
  const projects = Array.isArray(data?.projects) ? data.projects : [];

  if (canRenderLabs) {
    const source = labs
      .map((item) => {
        const name = String(item?.name || "").trim();
        const department = String(item?.department || "").trim().toUpperCase();
        const focus = String(item?.focus || "").trim();
        const equipment = Array.isArray(item?.equipment) ? item.equipment.map((x) => String(x || "").trim()).filter(Boolean) : [];
        if (!name || !department) return null;
        return { name, department, focus, equipment };
      })
      .filter(Boolean);

    function renderLabs() {
      const dept = String(researchDepartmentFilter.value || "").trim().toUpperCase();
      const filtered = source.filter((item) => !dept || item.department === dept);

      researchLabGrid.innerHTML = "";
      filtered.forEach((item) => {
        const card = document.createElement("article");
        card.className = "research-card";

        const top = document.createElement("div");
        top.className = "research-card-top";
        const h = document.createElement("h5");
        h.textContent = item.name;
        const badge = document.createElement("span");
        badge.className = "research-badge";
        badge.textContent = item.department;
        top.appendChild(h);
        top.appendChild(badge);

        const focus = document.createElement("p");
        focus.className = "research-focus";
        focus.textContent = item.focus || "Research focus area";

        const equipment = document.createElement("div");
        equipment.className = "research-equipment";
        item.equipment.forEach((value) => {
          const span = document.createElement("span");
          span.textContent = value;
          equipment.appendChild(span);
        });

        card.appendChild(top);
        card.appendChild(focus);
        card.appendChild(equipment);
        researchLabGrid.appendChild(card);
      });

      researchStatusNote.className = "form-status";
      researchStatusNote.textContent = filtered.length
        ? `${filtered.length} research lab(s) found.`
        : "No research labs match the selected department.";
    }

    researchDepartmentFilter.addEventListener("change", renderLabs);
    renderLabs();
  }

  if (canRenderInnovation) {
    innovationGrid.innerHTML = "";
    projects.forEach((item) => {
      const card = document.createElement("article");
      card.className = "innovation-card";

      const h = document.createElement("h5");
      h.textContent = String(item?.title || "Innovation Project");
      const meta = document.createElement("p");
      meta.className = "innovation-meta";
      meta.textContent = [
        String(item?.department || "").trim(),
        String(item?.type || "").trim(),
      ].filter(Boolean).join(" • ");
      const note = document.createElement("p");
      note.className = "innovation-note";
      note.textContent = String(item?.highlight || "").trim();

      card.appendChild(h);
      card.appendChild(meta);
      card.appendChild(note);
      innovationGrid.appendChild(card);
    });
  }
}

async function initClubsHub() {
  const canRenderClubs = clubCategoryFilter && clubStatusNote && clubGrid;
  const canRenderActivities = clubActivityGrid;
  if (!canRenderClubs && !canRenderActivities) return;

  const data = await safeJsonFetch("/data/clubs.json");
  const clubs = Array.isArray(data?.clubs) ? data.clubs : [];
  const activities = Array.isArray(data?.activities) ? data.activities : [];

  if (canRenderClubs) {
    const source = clubs
      .map((item) => {
        const name = String(item?.name || "").trim();
        const category = String(item?.category || "").trim().toUpperCase();
        const studentLead = String(item?.studentLead || "").trim();
        const faculty = String(item?.facultyInCharge || "").trim();
        const summary = String(item?.summary || "").trim();
        if (!name || !category) return null;
        return { name, category, studentLead, faculty, summary };
      })
      .filter(Boolean);

    function renderClubs() {
      const category = String(clubCategoryFilter.value || "").trim().toUpperCase();
      const filtered = source.filter((item) => !category || item.category === category);

      clubGrid.innerHTML = "";
      filtered.forEach((item) => {
        const card = document.createElement("article");
        card.className = "club-card";

        const top = document.createElement("div");
        top.className = "club-card-top";
        const h = document.createElement("h5");
        h.textContent = item.name;
        const badge = document.createElement("span");
        badge.className = "club-badge";
        badge.textContent = item.category;
        top.appendChild(h);
        top.appendChild(badge);

        const summary = document.createElement("p");
        summary.className = "club-summary";
        summary.textContent = item.summary || "Active campus club";

        const meta = document.createElement("div");
        meta.className = "club-meta";
        [item.studentLead ? `Student Lead: ${item.studentLead}` : "", item.faculty ? `Faculty: ${item.faculty}` : ""]
          .filter(Boolean)
          .forEach((text) => {
            const span = document.createElement("span");
            span.textContent = text;
            meta.appendChild(span);
          });

        card.appendChild(top);
        card.appendChild(summary);
        card.appendChild(meta);
        clubGrid.appendChild(card);
      });

      clubStatusNote.className = "form-status";
      clubStatusNote.textContent = filtered.length
        ? `${filtered.length} club(s) found.`
        : "No clubs match the selected category.";
    }

    clubCategoryFilter.addEventListener("change", renderClubs);
    renderClubs();
  }

  if (canRenderActivities) {
    clubActivityGrid.innerHTML = "";
    activities.forEach((item) => {
      const card = document.createElement("article");
      card.className = "club-activity-card";

      const h = document.createElement("h5");
      h.textContent = String(item?.title || "Club Activity");
      const meta = document.createElement("p");
      meta.className = "club-activity-meta";
      meta.textContent = [
        String(item?.club || "").trim(),
        formatOpportunityDate(item?.date),
      ].filter(Boolean).join(" • ");
      const note = document.createElement("p");
      note.className = "club-activity-note";
      note.textContent = String(item?.highlight || "").trim();

      card.appendChild(h);
      card.appendChild(meta);
      card.appendChild(note);
      clubActivityGrid.appendChild(card);
    });
  }
}

async function initSocialImpactHub() {
  if (!impactUnitGrid && !impactActivityGrid) return;

  const data = await safeJsonFetch("/data/social_impact.json");
  const units = Array.isArray(data?.units) ? data.units : [];
  const activities = Array.isArray(data?.activities) ? data.activities : [];

  if (impactUnitGrid) {
    impactUnitGrid.innerHTML = "";
    units.forEach((item) => {
      const card = document.createElement("article");
      card.className = "impact-card";

      const h = document.createElement("h5");
      h.textContent = String(item?.name || "Student Unit");
      const meta = document.createElement("p");
      meta.className = "impact-meta";
      meta.textContent = [
        String(item?.coordinator || "").trim(),
        String(item?.focus || "").trim(),
      ].filter(Boolean).join(" • ");
      const note = document.createElement("p");
      note.className = "impact-note";
      note.textContent = String(item?.summary || "").trim();

      card.appendChild(h);
      card.appendChild(meta);
      card.appendChild(note);
      impactUnitGrid.appendChild(card);
    });
  }

  if (impactActivityGrid) {
    impactActivityGrid.innerHTML = "";
    activities.forEach((item) => {
      const card = document.createElement("article");
      card.className = "impact-activity-card";

      const h = document.createElement("h5");
      h.textContent = String(item?.title || "Activity");
      const meta = document.createElement("p");
      meta.className = "impact-activity-meta";
      meta.textContent = [
        String(item?.unit || "").trim(),
        formatOpportunityDate(item?.date),
      ].filter(Boolean).join(" • ");
      const note = document.createElement("p");
      note.className = "impact-activity-note";
      note.textContent = String(item?.highlight || "").trim();

      card.appendChild(h);
      card.appendChild(meta);
      card.appendChild(note);
      impactActivityGrid.appendChild(card);
    });
  }
}

async function initParentHelpdesk() {
  if (!parentInfoGrid && !parentFaqGrid) return;

  const data = await safeJsonFetch("/data/parent_helpdesk.json");
  const info = Array.isArray(data?.info) ? data.info : [];
  const faqs = Array.isArray(data?.faqs) ? data.faqs : [];

  if (parentInfoGrid) {
    parentInfoGrid.innerHTML = "";
    info.forEach((item) => {
      const card = document.createElement("article");
      card.className = "parent-info-card";

      const h = document.createElement("h5");
      h.textContent = String(item?.title || "Visitor Info");
      const p = document.createElement("p");
      p.className = "parent-info-note";
      p.textContent = String(item?.detail || "").trim();

      card.appendChild(h);
      card.appendChild(p);
      parentInfoGrid.appendChild(card);
    });
  }

  if (parentFaqGrid) {
    parentFaqGrid.innerHTML = "";
    faqs.forEach((item) => {
      const card = document.createElement("article");
      card.className = "parent-faq-card";

      const q = document.createElement("h5");
      q.textContent = String(item?.question || "Question");
      const a = document.createElement("p");
      a.className = "parent-faq-answer";
      a.textContent = String(item?.answer || "").trim();

      card.appendChild(q);
      card.appendChild(a);
      parentFaqGrid.appendChild(card);
    });
  }
}

function detectDepartment(text) {
  const t = String(text || "").toUpperCase();
  if (/\bCEER\b/.test(t)) return "CEER";
  if (/\bCSD\b/.test(t)) return "CSD";
  if (/\bCSM\b/.test(t)) return "CSM";
  if (/\bCSE\b/.test(t)) return "CSE";
  if (/\bAIM\b|\bAI\b/.test(t)) return "AIM";
  if (/\bMECH\b|\bMECHANICAL\b/.test(t)) return "MECH";
  if (/\bCIVIL\b/.test(t)) return "CIVIL";
  if (/\bIT\b/.test(t)) return "IT";
  if (/\bECE\b/.test(t)) return "ECE";
  if (/\bEEE\b/.test(t)) return "EEE";
  return "GENERAL";
}

function detectRegulation(text) {
  const t = String(text || "").toUpperCase();
  if (/\bR25\b/.test(t)) return "R25";
  if (/\bR22\b/.test(t)) return "R22";
  return "";
}

function formatOpportunityDate(value) {
  const raw = String(value || "").trim();
  if (!raw) return "TBA";
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function normalizeList(values) {
  return Array.isArray(values)
    ? values.map((item) => String(item || "").trim().toUpperCase()).filter(Boolean)
    : [];
}

async function initPlacementTracker() {
  if (!placementTrackerGrid || !placementSearch || !placementBranch || !placementType || !placementStatusFilter || !placementStatusNote) return;

  const items = await safeJsonFetch("/data/opportunities.json");
  const source = (Array.isArray(items) ? items : [])
    .map((item) => {
      const company = String(item?.company || "").trim();
      const role = String(item?.role || "").trim();
      const kind = String(item?.type || "PLACEMENT").trim().toUpperCase();
      const status = String(item?.status || "OPEN").trim().toUpperCase();
      const branches = normalizeList(item?.branches);
      const minCgpa = String(item?.minCgpa ?? "").trim();
      const batch = String(item?.batch || "").trim();
      const deadline = String(item?.deadline || "").trim();
      const location = String(item?.location || "").trim();
      const applyUrl = String(item?.applyUrl || "").trim();
      const stipend = String(item?.stipend || "").trim();
      const packageLpa = String(item?.packageLpa || "").trim();
      if (!company || !role) return null;
      return {
        company,
        role,
        type: kind,
        status,
        branches,
        minCgpa,
        batch,
        deadline,
        location,
        applyUrl,
        stipend,
        packageLpa,
        haystack: `${company} ${role} ${kind} ${status} ${branches.join(" ")} ${location}`.toUpperCase(),
      };
    })
    .filter(Boolean);

  function render() {
    const q = String(placementSearch.value || "").trim().toUpperCase();
    const branch = String(placementBranch.value || "").trim().toUpperCase();
    const type = String(placementType.value || "").trim().toUpperCase();
    const status = String(placementStatusFilter.value || "").trim().toUpperCase();

    const filtered = source.filter((item) => {
      if (branch && !item.branches.includes(branch)) return false;
      if (type && item.type !== type) return false;
      if (status && item.status !== status) return false;
      if (q && !item.haystack.includes(q)) return false;
      return true;
    });

    placementTrackerGrid.innerHTML = "";
    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "placement-opportunity card-lift";

      const top = document.createElement("div");
      top.className = "placement-opportunity-top";

      const company = document.createElement("h4");
      company.textContent = item.company;
      const badge = document.createElement("span");
      badge.className = `placement-badge is-${item.status.toLowerCase()}`;
      badge.textContent = item.status;
      top.appendChild(company);
      top.appendChild(badge);

      const role = document.createElement("p");
      role.className = "placement-role";
      role.textContent = `${item.role} • ${item.type === "INTERNSHIP" ? "Internship" : "Placement"}`;

      const meta = document.createElement("div");
      meta.className = "placement-meta";
      [
        `Branches: ${item.branches.join(", ") || "All"}`,
        `Batch: ${item.batch || "Current"}`,
        `CGPA: ${item.minCgpa || "As per drive"}`,
        `Deadline: ${formatOpportunityDate(item.deadline)}`,
        `Location: ${item.location || "TBA"}`,
        item.type === "INTERNSHIP" ? `Stipend: ${item.stipend || "TBA"}` : `Package: ${item.packageLpa || "TBA"}`,
      ].forEach((text) => {
        const span = document.createElement("span");
        span.textContent = text;
        meta.appendChild(span);
      });

      const actions = document.createElement("div");
      actions.className = "placement-actions";
      const apply = document.createElement("a");
      apply.className = item.status === "CLOSED" ? "btn-light" : "btn-outline";
      apply.href = item.applyUrl || "#placements";
      apply.textContent = item.status === "CLOSED" ? "Closed" : item.status === "UPCOMING" ? "View Details" : "Apply Now";
      if (item.applyUrl) {
        apply.target = "_blank";
        apply.rel = "noopener noreferrer";
      }
      if (item.status === "CLOSED" || !item.applyUrl) {
        apply.addEventListener("click", (event) => {
          if (!item.applyUrl) event.preventDefault();
        });
      }
      apply.addEventListener("click", () => track("placement_apply_click", { company: item.company.slice(0, 80), role: item.role.slice(0, 80) }));

      actions.appendChild(apply);
      card.appendChild(top);
      card.appendChild(role);
      card.appendChild(meta);
      card.appendChild(actions);
      placementTrackerGrid.appendChild(card);
    });

    placementStatusNote.className = "form-status";
    placementStatusNote.textContent = filtered.length
      ? `${filtered.length} placement or internship opportunity(s) found.`
      : "No opportunities match the selected filters right now.";
  }

  placementSearch.addEventListener("input", render);
  placementBranch.addEventListener("change", render);
  placementType.addEventListener("change", render);
  placementStatusFilter.addEventListener("change", render);
  render();
}

async function initSyllabusFinder() {
  if (!syllabusGrid || !syllabusSearch || !syllabusDept || !syllabusRegulation || !syllabusStatus) return;

  const items = await safeJsonFetch("/data/downloads.json");
  const list = Array.isArray(items) ? items : [];
  const source = list
    .map((d) => {
      const title = String(d?.title || "").trim();
      const description = String(d?.description || "").trim();
      const file = String(d?.file || "").trim();
      const url = String(d?.url || "").trim();
      if (!title || (!file && !url)) return null;
      const joined = `${title} ${description} ${file}`.toUpperCase();
      const looksLikeSyllabus =
        /\bSYLLABUS\b|\bREGULATION\b|\bCOURSE STRUCTURE\b|\bCURRICULUM\b|\bR22\b|\bR25\b/.test(joined);
      if (!looksLikeSyllabus) return null;
      return {
        title,
        description: description || "Document",
        file,
        url,
        department: detectDepartment(joined),
        regulation: detectRegulation(joined),
        haystack: joined,
      };
    })
    .filter(Boolean);

  function render() {
    const q = String(syllabusSearch.value || "").trim().toUpperCase();
    const dept = String(syllabusDept.value || "").trim().toUpperCase();
    const reg = String(syllabusRegulation.value || "").trim().toUpperCase();

    const filtered = source.filter((x) => {
      if (dept && x.department !== dept) return false;
      if (reg && x.regulation !== reg) return false;
      if (q && !x.haystack.includes(q)) return false;
      return true;
    });

    syllabusGrid.innerHTML = "";
    filtered.forEach((d) => {
      const card = document.createElement("div");
      card.className = "download-card card-lift";

      const h = document.createElement("h4");
      h.textContent = d.title;
      const p = document.createElement("p");
      p.textContent = d.description;
      const a = document.createElement("a");
      a.className = "btn-outline";
      a.href = d.url || `/downloads/${d.file}`;
      if (d.url) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      } else {
        a.setAttribute("download", "");
      }
      a.textContent = "Download";
      a.addEventListener("click", () => track("syllabus_download_click", { title: d.title.slice(0, 80) }));

      card.appendChild(h);
      card.appendChild(p);
      card.appendChild(a);
      syllabusGrid.appendChild(card);
    });

    syllabusStatus.className = "form-status";
    syllabusStatus.textContent = filtered.length
      ? `${filtered.length} syllabus document(s) found.`
      : "No syllabus documents match your filters.";
  }

  syllabusSearch.addEventListener("input", render);
  syllabusDept.addEventListener("change", render);
  syllabusRegulation.addEventListener("change", render);
  render();
}

function initCampusMap() {
  const actions = Array.from(document.querySelectorAll(".campus-marker, .campus-link"));
  if (!actions.length) return;

  actions.forEach((item) => {
    item.addEventListener("click", () => {
      const label = String(item.getAttribute("data-label") || "Campus location").trim();
      const url = String(item.getAttribute("data-map") || "").trim();
      if (campusMapStatus) {
        campusMapStatus.textContent = `Opening ${label} in Google Maps...`;
        campusMapStatus.dataset.activeLabel = label;
      }
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      }
      track("campus_map_open", { label });
    });
  });
}

async function initResultsChecker() {
  if (!resultsForm || !resultsHallTicket || !resultsStatus || !resultsOutput) return;

  function renderResult(payload) {
    const studentName = String(payload?.studentName || "").trim() || "Student";
    const hallTicket = String(payload?.hallTicket || "").trim() || "";
    const semester = String(payload?.semester || "").trim() || "Latest Semester";
    const cgpa = String(payload?.cgpa || "").trim() || "-";
    const status = String(payload?.status || "").trim() || "-";
    const publishedAt = String(payload?.publishedAt || "").trim() || "-";
    const subjects = Array.isArray(payload?.subjects) ? payload.subjects : [];

    const items = [
      `<li><strong>Name:</strong> ${studentName}</li>`,
      `<li><strong>Hall Ticket:</strong> ${hallTicket}</li>`,
      `<li><strong>Semester:</strong> ${semester}</li>`,
      `<li><strong>CGPA:</strong> ${cgpa}</li>`,
      `<li><strong>Status:</strong> ${status}</li>`,
      `<li><strong>Published:</strong> ${publishedAt}</li>`,
    ];

    subjects.slice(0, 12).forEach((s) => {
      const code = String(s?.code || "").trim();
      const grade = String(s?.grade || "").trim();
      if (!code || !grade) return;
      items.push(`<li><strong>${code}:</strong> ${grade}</li>`);
    });

    resultsOutput.innerHTML = `<h4>Result Found</h4><ul>${items.join("")}</ul>`;
    resultsOutput.classList.remove("hidden");
  }

  resultsForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const hallTicket = String(resultsHallTicket.value || "").trim();
    if (!hallTicket) return;

    resultsStatus.className = "form-status";
    resultsStatus.textContent = "Checking result...";
    resultsOutput.classList.add("hidden");
    resultsOutput.innerHTML = "";

    try {
      const query = encodeURIComponent(hallTicket);
      const res = await fetch(`/api/results?hallTicket=${query}`, { cache: "no-store" });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data?.error || "Result not found");
      renderResult(data?.result || {});
      resultsStatus.classList.add("ok");
      resultsStatus.textContent = "Result loaded successfully.";
      track("result_lookup", { hallTicket: hallTicket.slice(0, 16) });
    } catch (err) {
      resultsStatus.classList.add("err");
      resultsStatus.textContent = err?.message || "Unable to fetch result right now.";
      resultsOutput.classList.add("hidden");
    }
  });
}

async function initAdmissions() {
  if (admissionForm && admissionStatus) {
    admissionForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      admissionStatus.className = "form-status";
      admissionStatus.textContent = "Submitting application...";

      const payload = {
        name: String(document.getElementById("admissionName")?.value || "").trim(),
        email: String(document.getElementById("admissionEmail")?.value || "").trim(),
        phone: String(document.getElementById("admissionPhone")?.value || "").trim(),
        program: String(document.getElementById("admissionProgram")?.value || "").trim(),
      };

      try {
        const res = await fetch("/api/admissions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.error || "Failed to submit application");

        const appId = String(data?.applicationId || "").trim();
        admissionStatus.classList.add("ok");
        admissionStatus.textContent = appId
          ? `Submitted successfully. Your Application ID: ${appId}`
          : "Submitted successfully.";
        if (admissionTrackId && appId) admissionTrackId.value = appId;
        admissionForm.reset();
        track("admission_submit");
      } catch (err) {
        admissionStatus.classList.add("err");
        admissionStatus.textContent = err?.message || "Unable to submit application right now.";
      }
    });
  }

  if (admissionTrackForm && admissionTrackId && admissionTrackStatus && admissionTrackOutput) {
    admissionTrackForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const applicationId = String(admissionTrackId.value || "").trim();
      if (!applicationId) return;

      admissionTrackStatus.className = "form-status";
      admissionTrackStatus.textContent = "Checking application status...";
      admissionTrackOutput.classList.add("hidden");
      admissionTrackOutput.innerHTML = "";

      try {
        const query = encodeURIComponent(applicationId);
        const res = await fetch(`/api/admissions/status?applicationId=${query}`, { cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.error || "Application not found");

        const app = data?.application || {};
        const rows = [
          `<li><strong>Application ID:</strong> ${String(app.applicationId || "")}</li>`,
          `<li><strong>Name:</strong> ${String(app.name || "")}</li>`,
          `<li><strong>Program:</strong> ${String(app.program || "")}</li>`,
          `<li><strong>Status:</strong> ${String(app.status || "")}</li>`,
          `<li><strong>Submitted At:</strong> ${String(app.at || "")}</li>`,
          `<li><strong>Note:</strong> ${String(app.note || "")}</li>`,
        ];
        admissionTrackOutput.innerHTML = `<h4>Application Status</h4><ul>${rows.join("")}</ul>`;
        admissionTrackOutput.classList.remove("hidden");
        admissionTrackStatus.classList.add("ok");
        admissionTrackStatus.textContent = "Status loaded successfully.";
        track("admission_track");
      } catch (err) {
        admissionTrackStatus.classList.add("err");
        admissionTrackStatus.textContent = err?.message || "Unable to fetch status right now.";
      }
    });
  }
}

async function initRecruiters() {
  if (!recruiterStrip) return;
  const items = await safeJsonFetch("/data/recruiters.json");
  const list = Array.isArray(items) ? items : [];
  const entries = list
    .map((x) => ({
      name: String(x?.name || "").trim(),
      logo: String(x?.logo || "").trim(),
    }))
    .filter((x) => x.name);
  if (!entries.length) return;

  function pill({ name, logo, ariaHidden }) {
    const span = document.createElement("span");
    span.className = "logo-pill";
    if (ariaHidden) span.setAttribute("aria-hidden", "true");
    if (logo) {
      const img = document.createElement("img");
      img.src = logo;
      img.alt = name;
      img.loading = "lazy";
      span.appendChild(img);
    } else {
      span.textContent = name;
    }
    return span;
  }

  recruiterStrip.innerHTML = "";
  const frag = document.createDocumentFragment();
  entries.forEach((e) => frag.appendChild(pill({ ...e, ariaHidden: false })));
  entries.forEach((e) => frag.appendChild(pill({ ...e, ariaHidden: true })));
  recruiterStrip.appendChild(frag);
}

async function initFacilities() {
  if (!facilityGrid) return;
  const items = await safeJsonFetch("/data/facilities.json");
  const list = Array.isArray(items) ? items : [];
  facilityGrid.innerHTML = "";

  list.slice(0, 9).forEach((f) => {
    const title = String(f?.title || "").trim();
    const desc = String(f?.desc || "").trim();
    const icon = String(f?.icon || "★");
    if (!title) return;

    const card = document.createElement("div");
    card.className = "facility-card card-lift";

    const iconEl = document.createElement("div");
    iconEl.className = "facility-icon";
    iconEl.textContent = icon;

    const h = document.createElement("h4");
    h.textContent = title;
    const p = document.createElement("p");
    p.textContent = desc;

    card.appendChild(iconEl);
    card.appendChild(h);
    card.appendChild(p);
    facilityGrid.appendChild(card);
  });
}

async function initEvents() {
  if (!eventsGrid) return;
  const items = await safeJsonFetch("/data/events.json");
  const list = Array.isArray(items) ? items : [];
  eventsGrid.innerHTML = "";

  list.slice(0, 6).forEach((e) => {
    const date = String(e?.date || "").trim();
    const title = String(e?.title || "").trim();
    const desc = String(e?.desc || "").trim();
    if (!title) return;

    const card = document.createElement("div");
    card.className = "event-card card-lift";

    const d = document.createElement("div");
    d.className = "event-date";
    d.textContent = date || "Upcoming";

    const h = document.createElement("h4");
    h.textContent = title;
    const p = document.createElement("p");
    p.textContent = desc;

    card.appendChild(d);
    card.appendChild(h);
    card.appendChild(p);
    eventsGrid.appendChild(card);
  });
}

async function initEventAccess() {
  const hasRegister =
    eventRegisterForm && eventRegisterSelect && eventRegisterStatus && eventRegisterOutput;
  const hasAttendance =
    eventAttendanceForm && eventAttendanceCode && eventAttendanceStatus && eventAttendanceOutput;
  if (!hasRegister && !hasAttendance) return;

  const items = await safeJsonFetch("/data/events.json");
  const events = Array.isArray(items) ? items : [];

  if (hasRegister) {
    eventRegisterSelect.innerHTML = '<option value="">Select Event</option>';
    events.forEach((eventItem) => {
      const title = String(eventItem?.title || "").trim();
      if (!title) return;
      const option = document.createElement("option");
      option.value = title;
      option.textContent = title;
      eventRegisterSelect.appendChild(option);
    });

    eventRegisterForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      eventRegisterStatus.className = "form-status";
      eventRegisterStatus.textContent = "Registering for event...";
      eventRegisterOutput.classList.add("hidden");
      eventRegisterOutput.innerHTML = "";

      const payload = {
        name: String(document.getElementById("eventRegisterName")?.value || "").trim(),
        email: String(document.getElementById("eventRegisterEmail")?.value || "").trim(),
        eventTitle: String(eventRegisterSelect.value || "").trim(),
      };

      try {
        const res = await fetch("/api/events/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.error || "Unable to register for event");

        const registrationId = String(data?.registrationId || "").trim();
        eventRegisterStatus.classList.add("ok");
        eventRegisterStatus.textContent = "Registration successful.";
        eventRegisterOutput.innerHTML =
          `<h4>Registration Confirmed</h4><ul>` +
          `<li><strong>Event:</strong> ${payload.eventTitle}</li>` +
          `<li><strong>Pass Code:</strong> ${registrationId}</li>` +
          `<li><strong>Note:</strong> Show this code during attendance.</li>` +
          `</ul>`;
        eventRegisterOutput.classList.remove("hidden");
        if (eventAttendanceCode) eventAttendanceCode.value = registrationId;
        eventRegisterForm.reset();
        track("event_register", { eventTitle: payload.eventTitle.slice(0, 80) });
      } catch (err) {
        eventRegisterStatus.classList.add("err");
        eventRegisterStatus.textContent = err?.message || "Unable to register right now.";
      }
    });
  }

  if (hasAttendance) {
    eventAttendanceForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const registrationId = String(eventAttendanceCode.value || "").trim();
      if (!registrationId) return;

      eventAttendanceStatus.className = "form-status";
      eventAttendanceStatus.textContent = "Marking attendance...";
      eventAttendanceOutput.classList.add("hidden");
      eventAttendanceOutput.innerHTML = "";

      try {
        const res = await fetch("/api/events/attendance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ registrationId }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.error || "Unable to mark attendance");

        const record = data?.attendance || {};
        eventAttendanceStatus.classList.add("ok");
        eventAttendanceStatus.textContent = "Attendance marked successfully.";
        eventAttendanceOutput.innerHTML =
          `<h4>Attendance Marked</h4><ul>` +
          `<li><strong>Pass Code:</strong> ${String(record.registrationId || registrationId)}</li>` +
          `<li><strong>Event:</strong> ${String(record.eventTitle || "")}</li>` +
          `<li><strong>Student:</strong> ${String(record.name || "")}</li>` +
          `<li><strong>Time:</strong> ${String(record.attendedAt || "")}</li>` +
          `</ul>`;
        eventAttendanceOutput.classList.remove("hidden");
        track("event_attendance_mark");
      } catch (err) {
        eventAttendanceStatus.classList.add("err");
        eventAttendanceStatus.textContent = err?.message || "Unable to mark attendance right now.";
      }
    });
  }
}

async function initNews() {
  if (!newsGrid) return;
  const items = await safeJsonFetch("/data/news.json");
  const list = Array.isArray(items) ? items : [];
  newsGrid.innerHTML = "";

  list.slice(0, 6).forEach((n) => {
    const title = String(n?.title || "").trim();
    const desc = String(n?.desc || "").trim();
    const link = String(n?.link || "").trim();
    if (!title) return;

    const card = document.createElement("div");
    card.className = "news-card card-lift";

    const h = document.createElement("h4");
    h.textContent = title;
    const p = document.createElement("p");
    p.textContent = desc;

    card.appendChild(h);
    card.appendChild(p);

    if (link) {
      const a = document.createElement("a");
      a.className = "btn-outline";
      a.textContent = "Open";
      a.href = link;
      if (!link.startsWith("#")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.addEventListener("click", () => track("news_click", { title }));
      card.appendChild(a);
    }

    newsGrid.appendChild(card);
  });
}

function initStatsCounter() {
  const nodes = Array.from(document.querySelectorAll(".stat-number[data-count]"));
  if (!nodes.length) return;

  function animate(el) {
    const target = Number(el.getAttribute("data-count") || "0");
    if (!Number.isFinite(target) || target <= 0) return;
    const start = performance.now();
    const duration = 900;

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        if (el.getAttribute("data-animated") === "1") return;
        el.setAttribute("data-animated", "1");
        animate(el);
      });
    },
    { threshold: 0.35 },
  );

  nodes.forEach((n) => io.observe(n));
}

async function initTestimonials() {
  if (!testimonialViewport || !testimonialDots) return;
  const items = await safeJsonFetch("/data/testimonials.json");
  const list = Array.isArray(items) ? items : [];
  const data = list
    .map((t) => ({
      name: String(t?.name || "").trim(),
      role: String(t?.role || "").trim(),
      quote: String(t?.quote || "").trim(),
    }))
    .filter((t) => t.quote);

  if (!data.length) return;

  const prev = document.querySelector(".t-prev");
  const next = document.querySelector(".t-next");
  let index = 0;

  function render() {
    const cur = data[index];
    testimonialViewport.innerHTML = "";

    const quote = document.createElement("p");
    quote.className = "t-quote";
    quote.textContent = `“${cur.quote}”`;

    const meta = document.createElement("p");
    meta.className = "t-meta";
    meta.textContent = [cur.name, cur.role].filter(Boolean).join(" • ");

    testimonialViewport.appendChild(quote);
    testimonialViewport.appendChild(meta);

    const dots = testimonialDots.querySelectorAll(".t-dot");
    dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
  }

  function set(i) {
    index = (i + data.length) % data.length;
    render();
  }

  testimonialDots.innerHTML = "";
  data.forEach((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `t-dot${i === 0 ? " is-active" : ""}`;
    b.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
    b.addEventListener("click", () => set(i));
    testimonialDots.appendChild(b);
  });

  if (prev) prev.addEventListener("click", () => set(index - 1));
  if (next) next.addEventListener("click", () => set(index + 1));

  let timer = null;
  function start() {
    stop();
    timer = setInterval(() => set(index + 1), 7000);
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  testimonialViewport.addEventListener("mouseenter", stop);
  testimonialViewport.addEventListener("mouseleave", start);

  render();
  start();
}

async function initSocialLinks() {
  if (!socialRow && !headerSocial && !mobileSocial) return;
  const data = await safeJsonFetch("/data/social.json");
  if (!data || typeof data !== "object") return;

  const entries = [
    ["website", "Website", "/icons/globe.svg"],
    ["youtube", "YouTube", "/icons/youtube.svg"],
    ["instagram", "Instagram", "/icons/instagram.svg"],
    ["linkedin", "LinkedIn", "/icons/linkedin.svg"],
    ["facebook", "Facebook", "/icons/facebook.svg"],
  ];

  function render(container) {
    if (!container) return;
    container.innerHTML = "";
    entries.forEach(([key, label, icon]) => {
      const url = String(data[key] || "").trim();
      if (!url) return;

      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", label);
      a.title = label;

      const img = document.createElement("img");
      img.src = icon;
      img.alt = "";
      img.loading = "lazy";
      a.appendChild(img);

      container.appendChild(a);
    });
  }

  render(socialRow);
  render(headerSocial);
  render(mobileSocial);
}

function initContactForm() {
  if (!contactForm) return;
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactStatus) return;

    const formData = new FormData(contactForm);
    const payload = Object.fromEntries(formData.entries());

    contactStatus.className = "form-status";
    contactStatus.textContent = "Sending...";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Failed to submit");

      contactStatus.classList.add("ok");
      contactStatus.textContent = "Submitted successfully. Thank you!";
      contactForm.reset();
      track("enquiry_submit");
    } catch (err) {
      contactStatus.classList.add("err");
      contactStatus.textContent = err?.message || "Something went wrong. Please try again.";
    }
  });
}

function initQuickActions() {
  if (qaMapBtn) {
    qaMapBtn.addEventListener("click", () => {
      const url = openMapBtn?.getAttribute("data-map") || "https://maps.google.com/";
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const syncBackToTop = () => {
      if (publicPage.classList.contains("hidden")) {
        backToTopBtn.classList.add("hidden");
        return;
      }
      backToTopBtn.classList.toggle("hidden", window.scrollY < 700);
    };

    const syncBackToTopThrottled = rafThrottle(syncBackToTop);
    syncBackToTop();
    window.addEventListener("scroll", syncBackToTopThrottled, { passive: true });
  }
}

function initMobileMenu() {
  if (!mobileMenu || !mobileMenuBtn) return;

  function open() {
    mobileMenu.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function close() {
    mobileMenu.classList.add("hidden");
    document.body.style.overflow = "";
  }

  mobileMenuBtn.addEventListener("click", open);
  if (mobileMenuClose) mobileMenuClose.addEventListener("click", close);

  mobileMenu.addEventListener("click", (event) => {
    const card = event.target.closest(".mobile-menu-card");
    if (!card) close();
  });

  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });

  if (mobileMapBtn) {
    mobileMapBtn.addEventListener("click", () => {
      const url = openMapBtn?.getAttribute("data-map") || "https://maps.google.com/";
      window.open(url, "_blank", "noopener,noreferrer");
      close();
    });
  }

  if (mobileLoginBtn) {
    mobileLoginBtn.addEventListener("click", () => {
      close();
      handleStartChat();
    });
  }
}

async function startScanner() {
  if (!window.isSecureContext) {
    scanStatus.textContent = "Camera scanning needs HTTPS or localhost. Open this site on https:// or http://localhost.";
    return;
  }

  if (scanning) return;

  try {
    scanning = true;

    // Prefer ZXing for 1D barcodes (laptop cameras usually struggle with BarcodeDetector for barcodes).
    if (window.ZXingBrowser) {
      const { BarcodeFormat, DecodeHintType } = window.ZXingBrowser;
      const hints = new Map();
      if (DecodeHintType && BarcodeFormat) {
        hints.set(DecodeHintType.POSSIBLE_FORMATS, [
          BarcodeFormat.CODE_128,
          BarcodeFormat.CODE_39,
          BarcodeFormat.CODE_93,
          BarcodeFormat.EAN_13,
          BarcodeFormat.EAN_8,
          BarcodeFormat.ITF,
          BarcodeFormat.CODABAR,
        ]);
        hints.set(DecodeHintType.TRY_HARDER, true);
      }

      const constraints = {
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
          advanced: [{ focusMode: "continuous" }],
        },
      };

      const ReaderCtor =
        window.ZXingBrowser.BrowserMultiFormatOneDReader || window.ZXingBrowser.BrowserMultiFormatReader;
      if (typeof ReaderCtor !== "function") throw new Error("ZXing reader not available");

      const reader = new ReaderCtor(hints, 120);
      scanStatus.textContent =
        "Scanning barcode... Move closer until lines are sharp. Keep it straight and avoid glare.";

      zxingControls = await reader.decodeFromConstraints(constraints, scannerVideo, (result, err) => {
        if (result) {
          const format = typeof result.getBarcodeFormat === "function" ? String(result.getBarcodeFormat()) : "";
          if (format) scanStatus.textContent = `Detected: ${format}`;
          handleScanResult(result.getText());
          return;
        }

        const name = err && (err.name || err.constructor?.name);
        if (name && name !== "NotFoundException") {
          scanStatus.textContent = `Scanning... (${name})`;
        }
      });

      return;
    }

    if (!("BarcodeDetector" in window)) {
      scanning = false;
      scanStatus.textContent =
        "Barcode scanning not supported in this browser. Use Chrome/Edge (recommended) or use manual entry.";
      return;
    }

    const desiredFormats = ["code_128", "ean_13", "ean_8", "code_39", "qr_code"];
    let formats = desiredFormats;
    if (typeof BarcodeDetector.getSupportedFormats === "function") {
      try {
        const supported = await BarcodeDetector.getSupportedFormats();
        formats = desiredFormats.filter((f) => supported.includes(f));
      } catch {
        formats = desiredFormats;
      }
    }

    try {
      barcodeDetector = formats.length ? new BarcodeDetector({ formats }) : new BarcodeDetector();
    } catch {
      barcodeDetector = new BarcodeDetector();
    }

    mediaStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
    });
    scannerVideo.srcObject = mediaStream;
    await scannerVideo.play();
    const supportedText = formats.length ? formats.join(", ") : "auto";
    scanStatus.textContent = `Scanning... hold steady and well-lit. Supported: ${supportedText}`;
    scanLoop();
  } catch {
    scanning = false;
    scanStatus.textContent =
      "Unable to start barcode scanning. Please allow camera access, or use manual entry. (Tip: Chrome/Edge works best.)";
  }
}

function stopScanner() {
  scanning = false;
  barcodeDetector = null;
  if (zxingControls) {
    try {
      zxingControls.stop();
    } catch {
      // ignore
    }
    zxingControls = null;
  }
  if (scanTimer) {
    cancelAnimationFrame(scanTimer);
    scanTimer = null;
  }
  if (mediaStream) {
    mediaStream.getTracks().forEach((track) => track.stop());
    mediaStream = null;
  }
  const videoStream = scannerVideo?.srcObject;
  if (videoStream && typeof videoStream.getTracks === "function") {
    videoStream.getTracks().forEach((track) => track.stop());
  }
  scannerVideo.srcObject = null;
}

function buildZxingHints() {
  const zx = window.ZXingBrowser;
  if (!zx?.DecodeHintType || !zx?.BarcodeFormat) return null;
  const hints = new Map();
  hints.set(zx.DecodeHintType.POSSIBLE_FORMATS, [
    zx.BarcodeFormat.CODE_128,
    zx.BarcodeFormat.CODE_39,
    zx.BarcodeFormat.CODE_93,
    zx.BarcodeFormat.EAN_13,
    zx.BarcodeFormat.EAN_8,
    zx.BarcodeFormat.ITF,
    zx.BarcodeFormat.CODABAR,
  ]);
  hints.set(zx.DecodeHintType.TRY_HARDER, true);
  return hints;
}

async function captureAndDecodeBarcode() {
  if (!window.ZXingBrowser) {
    scanStatus.textContent = "Barcode library not loaded. Please refresh the page.";
    return;
  }
  if (!scannerVideo || !scannerVideo.srcObject) {
    scanStatus.textContent = "Camera is not running. Click Start Scan first.";
    return;
  }
  if (!scannerVideo.videoWidth || !scannerVideo.videoHeight) {
    scanStatus.textContent = "Camera not ready yet. Wait 1 second and try Capture again.";
    return;
  }

  const hints = buildZxingHints();
  const ReaderCtor =
    window.ZXingBrowser.BrowserMultiFormatOneDReader || window.ZXingBrowser.BrowserMultiFormatReader;
  const reader = new ReaderCtor(hints, 0);

  const vw = scannerVideo.videoWidth;
  const vh = scannerVideo.videoHeight;

  const rois = [
    { name: "top", x: 0, y: Math.floor(vh * 0.05), w: vw, h: Math.floor(vh * 0.45) },
    { name: "center", x: 0, y: Math.floor(vh * 0.25), w: vw, h: Math.floor(vh * 0.5) },
    { name: "full", x: 0, y: 0, w: vw, h: vh },
  ];

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    scanStatus.textContent = "Canvas not available in this browser.";
    return;
  }

  scanStatus.textContent = "Capturing frame...";

  const variants = [
    { name: "normal", filter: "none", rotate: 0 },
    { name: "contrast", filter: "grayscale(1) contrast(1.6)", rotate: 0 },
    { name: "rot90", filter: "grayscale(1) contrast(1.6)", rotate: 90 },
    { name: "rot-90", filter: "grayscale(1) contrast(1.6)", rotate: -90 },
  ];

  async function tryDecode(label) {
    try {
      const result = await reader.decodeFromCanvas(canvas);
      const format = typeof result.getBarcodeFormat === "function" ? String(result.getBarcodeFormat()) : "";
      scanStatus.textContent = format ? `Captured: ${format}` : `Captured (${label})`;
      handleScanResult(result.getText());
      return true;
    } catch (err) {
      const name = err && (err.name || err.constructor?.name);
      if (name && name !== "NotFoundException") {
        scanStatus.textContent = `Capture failed: ${name}`;
      }
      return false;
    }
  }

  for (const roi of rois) {
    for (const v of variants) {
      ctx.save();
      ctx.filter = v.filter;

      if (v.rotate === 0) {
        canvas.width = roi.w;
        canvas.height = roi.h;
        ctx.drawImage(scannerVideo, roi.x, roi.y, roi.w, roi.h, 0, 0, roi.w, roi.h);
      } else {
        const rad = (v.rotate * Math.PI) / 180;
        canvas.width = roi.h;
        canvas.height = roi.w;
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(rad);
        ctx.drawImage(scannerVideo, roi.x, roi.y, roi.w, roi.h, -roi.w / 2, -roi.h / 2, roi.w, roi.h);
      }

      ctx.restore();

      const ok = await tryDecode(`${roi.name}/${v.name}`);
      if (ok) return;
    }
  }

  scanStatus.textContent =
    "No barcode found in capture. Move closer, reduce glare, and try again (barcode should look sharp).";
}

async function scanLoop() {
  if (!scanning) return;
  if (!barcodeDetector) {
    scanStatus.textContent = "Scanner not ready. Please try again.";
    return;
  }

  try {
    const barcodes = await barcodeDetector.detect(scannerVideo);
    if (barcodes.length) {
      const value = barcodes[0].rawValue || "";
      handleScanResult(value);
      return;
    }
  } catch {
    scanStatus.textContent = "Scanning... (If not detecting, try moving closer and improving lighting.)";
  }

  scanTimer = requestAnimationFrame(scanLoop);
}

function handleScanResult(value) {
  if (!value) return;
  stopScanner();

  let username = "Student";
  let email = "";
  let studentId = "";

  if (value.includes("@")) {
    email = value;
    username = value.split("@")[0] || "Student";
  } else {
    studentId = value;
    username = `Student ${value}`;
  }

  localStorage.setItem(STORAGE_KEYS.user, username);
  localStorage.setItem(STORAGE_KEYS.userName, username);
  if (email) localStorage.setItem(STORAGE_KEYS.userEmail, email);
  if (studentId) localStorage.setItem(STORAGE_KEYS.userId, studentId);

  showChat(username);
}

// Theme toggle
(function initThemeToggle() {
  const t1 = document.getElementById("themeToggle");
  const t2 = document.getElementById("themeToggleChat");

  function apply(mode) {
    const isDark = mode === "dark";
    document.body.classList.toggle("dark", isDark);
    if (t1) t1.setAttribute("aria-pressed", isDark ? "true" : "false");
    if (t2) t2.setAttribute("aria-pressed", isDark ? "true" : "false");
  }

  function toggle() {
    const isDark = document.body.classList.contains("dark");
    const next = isDark ? "light" : "dark";
    localStorage.setItem(STORAGE_KEYS.theme, next);
    apply(next);
  }

  const saved = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  apply(saved);

  if (t1) t1.addEventListener("click", toggle);
  if (t2) t2.addEventListener("click", toggle);
})();

initMarqueeGallery();
initHeroSlider();
initIntroSplash();
initLanguageToggle();
initNoticeTicker();
initTourButton();
initProgramAskButtons();
initFaqs();
initDownloads();
initScholarships();
initTransportHostelFinder();
initFacultyDirectory();
initExamHub();
initAlumniMentorship();
initResearchInnovationHub();
initClubsHub();
initSocialImpactHub();
initParentHelpdesk();
initSyllabusFinder();
initPlacementTracker();
initCampusMap();
initResultsChecker();
initEventAccess();
initAdmissions();
initStories();
initRecruiters();
initStatsCounter();
initTestimonials();
initFacilities();
initEvents();
initNews();
initSocialLinks();
initContactForm();
initQuickActions();
initGoogleLogin();
initMobileMenu();
initOfflineBanner();
initScrollProgress();
initRevealAnimations();
initHeroParallax();
initTiltCards();
initMagneticButtons();

(function initPwa() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js").catch(() => {});
  });
})();

function handleStartChat() {
  track("start_chat_click");
  const existingUser = localStorage.getItem(STORAGE_KEYS.user);
  if (existingUser) return showChat(existingUser);
  return showLoginPage();
}

if (loginBtn) loginBtn.addEventListener("click", handleStartChat);
if (heroChatBtn) heroChatBtn.addEventListener("click", handleStartChat);
if (startChatBtn) startChatBtn.addEventListener("click", handleStartChat);
if (backToHomeBtn) backToHomeBtn.addEventListener("click", showPublic);

if (openMapBtn) {
  openMapBtn.addEventListener("click", () => {
    track("open_map");
    const url = openMapBtn.getAttribute("data-map") || "https://maps.google.com/";
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

if (dockChatBtn) dockChatBtn.addEventListener("click", handleStartChat);
if (dockMapBtn) {
  dockMapBtn.addEventListener("click", () => {
    track("open_map_dock");
    const url = openMapBtn?.getAttribute("data-map") || "https://maps.google.com/";
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

if (exploreCampusBtn) {
  exploreCampusBtn.addEventListener("click", () => {
    track("open_youtube_tour");
    const url = exploreCampusBtn.getAttribute("data-youtube") || "https://www.youtube.com/";
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxPrev) {
  lightboxPrev.addEventListener("click", () => {
    if (!storyItems) return;
    showStoryAt(storyIndex - 1);
    startStoryAutoAdvance();
  });
}

if (lightboxNext) {
  lightboxNext.addEventListener("click", () => {
    if (!storyItems) return;
    showStoryAt(storyIndex + 1);
    startStoryAutoAdvance();
  });
}
if (lightboxEl) {
  lightboxEl.addEventListener("click", (event) => {
    if (event.target === lightboxEl) closeLightbox();
  });
}

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
  if (storyItems && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
    event.preventDefault();
    if (event.key === "ArrowLeft") showStoryAt(storyIndex - 1);
    if (event.key === "ArrowRight") showStoryAt(storyIndex + 1);
    startStoryAutoAdvance();
  }
});

if (emailTabBtn) emailTabBtn.addEventListener("click", () => setActiveTab("email"));
if (scanTabBtn) scanTabBtn.addEventListener("click", () => setActiveTab("scan"));

if (emailLoginForm) {
  emailLoginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = nameInput.value.trim() || "Student";
    const email = emailInput.value.trim();

    localStorage.setItem(STORAGE_KEYS.user, username);
    localStorage.setItem(STORAGE_KEYS.userName, username);
    localStorage.setItem(STORAGE_KEYS.userEmail, email);

    showChat(username);
  });
}

if (startScanBtn) startScanBtn.addEventListener("click", startScanner);
if (captureScanBtn) captureScanBtn.addEventListener("click", captureAndDecodeBarcode);
if (stopScanBtn) stopScanBtn.addEventListener("click", stopScanner);

if (scanFallbackBtn) {
  scanFallbackBtn.addEventListener("click", () => {
    const value = scanFallbackInput.value.trim();
    if (!value) {
      if (scanStatus) scanStatus.textContent = "Enter student ID or email to continue.";
      return;
    }
    handleScanResult(value);
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.user);
    showPublic();
  });
}

if (chatHomeBtn) chatHomeBtn.addEventListener("click", showPublic);

if (historyBtn) {
  historyBtn.addEventListener("click", () => {
    setLeftPanelMode("history");
  });
}

if (openHistoryBtn) openHistoryBtn.addEventListener("click", () => setLeftPanelMode("history"));
if (closeHistoryBtn) closeHistoryBtn.addEventListener("click", () => setLeftPanelMode("campus"));
if (historySearch) historySearch.addEventListener("input", renderHistory);

if (newChatBtn) {
  newChatBtn.addEventListener("click", () => {
    createChat();
    setLeftPanelMode("history");
    questionInput.focus();
  });
}

if (chatForm) {
  chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const question = questionInput.value.trim();
    if (!question) return;
    questionInput.value = "";
    await sendQuestion(question);
  });
}

if (requestHumanBtn) {
  requestHumanBtn.addEventListener("click", requestHumanHandoff);
}

showPublic();
