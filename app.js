const STORAGE_KEY = "study-blossom-state-v2";
const DAY_MS = 24 * 60 * 60 * 1000;

const themes = [
  { id: "sakura", name: "Pink Sakura", swatches: ["#e85d95", "#88d3b0", "#f0b95d"] },
  { id: "matcha", name: "Matcha", swatches: ["#69a65b", "#8fcfb7", "#d59b45"] },
  { id: "ocean", name: "Ocean", swatches: ["#2f9fb0", "#f0a35a", "#598bdd"] },
  { id: "academia", name: "Dark Academia", swatches: ["#b85c63", "#9fae82", "#d6ad63"] },
  { id: "lavender", name: "Lavender", swatches: ["#9b73e6", "#86d0c1", "#e4b44f"] },
  { id: "cozy-cat", name: "Cozy Cat", swatches: ["#e88975", "#f4c16d", "#6ab5a8"] },
  { id: "minimal", name: "Minimal", swatches: ["#3d4451", "#94a3b8", "#f8fafc"] }
];

const petNames = {
  cat: "Mochi",
  bunny: "Clover",
  panda: "Bento",
  axolotl: "Bubbles",
  fox: "Maple",
  plant: "Sprout"
};

const subjectOrder = ["Math", "Science", "English", "History", "Art", "Life"];

const motivationMessages = [
  "You're doing amazing today.",
  "One task at a time.",
  "Future you will thank you.",
  "Keep the streak alive.",
  "Tiny progress still counts.",
  "Your focus is quietly stacking up."
];

const appIcons = [
  { id: "sakura", name: "Sakura", color: "#e85d95", unlock: "starter" },
  { id: "matcha", name: "Matcha", color: "#69a65b", unlock: "starter" },
  { id: "cat", name: "Cat", color: "#f0b95d", unlock: "starter" },
  { id: "lavender", name: "Lavender", color: "#9b73e6", unlock: "starter" },
  { id: "ocean", name: "Ocean", color: "#2f9fb0", unlock: "starter" },
  { id: "academia", name: "Dark Academia", color: "#5f4742", unlock: "level3" },
  { id: "minimal", name: "Minimal", color: "#3d4451", unlock: "level4" }
];

const petCustomOptions = {
  hat: ["Flower Crown", "Strawberry Hat", "Wizard Hat", "Graduation Cap"],
  accessory: ["Glasses", "Bow Tie", "Ribbon", "Backpack"],
  clothing: ["Hoodie", "Sweater", "Pajamas", "School Uniform"],
  background: ["Sakura Garden", "Cozy Bedroom", "Cloud Kingdom", "Library", "Beach"]
};

const stickerCategories = [
  { name: "Floral", items: ["Bloom", "Petal", "Daisy", "Sakura"] },
  { name: "Cat", items: ["Paw", "Nap", "Meow", "Whisker"] },
  { name: "Clouds", items: ["Cloud", "Dream", "Soft", "Rain"] },
  { name: "Stars", items: ["Star", "Moon", "Spark", "Glow"] },
  { name: "Teddy", items: ["Bear", "Cozy", "Hug", "Plush"] },
  { name: "Study", items: ["Focus", "Quiz", "A+", "Read"] }
];

const stickerArtwork = {
  Bloom: "floral", Petal: "floral", Daisy: "floral", Sakura: "floral",
  Paw: "cat", Nap: "cat", Meow: "cat", Whisker: "cat",
  Cloud: "cloud", Dream: "cloud", Soft: "cloud", Rain: "cloud",
  Star: "star", Moon: "star", Spark: "star", Glow: "star",
  Bear: "teddy", Cozy: "teddy", Hug: "teddy", Plush: "teddy",
  Focus: "study", Quiz: "study", "A+": "study", Read: "study"
};

const roomTypes = ["Library", "Cafe", "Cozy Bedroom", "Dorm Room", "Sakura Garden"];

const roomItems = [
  { type: "desk", label: "Study Desk", rarity: "Common" },
  { type: "plant", label: "Bloom Plant", rarity: "Common" },
  { type: "lamp", label: "Warm Lamp", rarity: "Rare" },
  { type: "bookshelf", label: "Library Shelf", rarity: "Epic" },
  { type: "cloud", label: "Cloud Rug", rarity: "Legendary" },
  { type: "moon", label: "Moon Window", rarity: "Mythic" }
];

const marketplaceThemes = [
  { id: "strawberry-milk", name: "Strawberry Milk", creator: "Mina", downloads: 18400, colors: ["#ffcfe1", "#fff8fb", "#d94f86"] },
  { id: "matcha-dream", name: "Matcha Dream", creator: "Kai", downloads: 13200, colors: ["#cde7be", "#f7fff3", "#4f8a55"] },
  { id: "cloudcore", name: "Cloudcore", creator: "Ari", downloads: 9800, colors: ["#dff4ff", "#ffffff", "#7aa9cf"] },
  { id: "ocean-breeze", name: "Ocean Breeze", creator: "Noor", downloads: 8700, colors: ["#bdefff", "#f2fbfc", "#17798e"] }
];

const onboardingGoals = ["Better grades", "Stay organized", "Reduce stress", "Build habits", "Prepare for exams"];

const rarityOrder = ["Common", "Rare", "Epic", "Legendary", "Mythic"];

const achievementDefinitions = [
  { id: "first-task", title: "Complete First Task", reward: "+25 XP +5 petals", test: (s) => s.stats.completedTasks >= 1 },
  { id: "streak-7", title: "7-Day Streak", reward: "+75 XP +10 stars", test: (s) => s.stats.streak >= 7 },
  { id: "flower", title: "Grow First Flower", reward: "+8 petals", test: (s) => getPetStage(s.pet.xp) !== "Baby" },
  { id: "accessory", title: "Unlock First Accessory", reward: "+1 cosmetic", test: (s) => s.pet.inventory.accessories.length > 0 },
  { id: "theme", title: "Create First Theme", reward: "+10 petals", test: (s) => s.customThemes.length > 0 },
  { id: "tasks-100", title: "Complete 100 Tasks", reward: "Legend badge", test: (s) => s.stats.completedTasks >= 100 }
];

const launchItems = [
  { label: "Calendar", status: "polished" },
  { label: "Planner", status: "polished" },
  { label: "Notes", status: "polished" },
  { label: "Reminders", status: "polished" },
  { label: "Flashcards", status: "polished" },
  { label: "Focus Timer", status: "polished" },
  { label: "Grade Calculator", status: "polished" },
  { label: "XP System", status: "polished" },
  { label: "Streaks", status: "polished" },
  { label: "Theme Creator", status: "polished" },
  { label: "Widget Gallery", status: "polished" },
  { label: "Virtual Pet", status: "polished" },
  { label: "Pet Room", status: "polished" },
  { label: "Currency System", status: "polished" },
  { label: "Achievements", status: "polished" },
  { label: "Daily Rewards", status: "polished" },
  { label: "Onboarding", status: "polished" },
  { label: "Analytics UI", status: "polished" },
  { label: "Cloud Sync", status: "native" },
  { label: "Premium Billing", status: "native" },
  { label: "Store Screenshots", status: "asset" },
  { label: "Privacy Policy", status: "asset" }
];

const noteTemplates = {
  lecture:
    "<h2>Lecture notes</h2><p><strong>Main idea:</strong></p><ul><li></li></ul><p><strong>Questions:</strong></p><ul><li></li></ul>",
  study:
    "<h2>Study guide</h2><p><strong>Need to know:</strong></p><ul><li></li></ul><p><strong>Practice:</strong></p><ul><li></li></ul>",
  journal:
    "<h2>Planner spread</h2><p><span class=\"note-sticker\">Bloom</span> Top three priorities</p><ul><li></li><li></li><li></li></ul>"
};

let state = loadState();
let calendarCursor = parseIsoLocal(todayIso());
let activeNoteId = state.notes[0]?.id;
let toastTimer = null;
let timer = {
  total: 25 * 60,
  remaining: 25 * 60,
  running: false,
  intervalId: null
};

const els = {
  body: document.body,
  brandTitle: document.querySelector("#brandTitle"),
  mobileBrandTitle: document.querySelector("#mobileBrandTitle"),
  todayDate: document.querySelector("#todayDate"),
  viewTitle: document.querySelector("#viewTitle"),
  topStreak: document.querySelector("#topStreak"),
  topXp: document.querySelector("#topXp"),
  topPetals: document.querySelector("#topPetals"),
  globalSearch: document.querySelector("#globalSearch"),
  motivationPill: document.querySelector("#motivationPill"),
  dailyMotivation: document.querySelector("#dailyMotivation"),
  dailyGiftBtn: document.querySelector("#dailyGiftBtn"),
  currencyStack: document.querySelector("#currencyStack"),
  todayTasks: document.querySelector("#todayTasks"),
  todayTimeline: document.querySelector("#todayTimeline"),
  todayProgressLabel: document.querySelector("#todayProgressLabel"),
  todayProgressPercent: document.querySelector("#todayProgressPercent"),
  todayProgressBar: document.querySelector("#todayProgressBar"),
  widgetGrid: document.querySelector("#widgetGrid"),
  shareBrand: document.querySelector("#shareBrand"),
  shareNumber: document.querySelector("#shareNumber"),
  shareCopy: document.querySelector("#shareCopy"),
  copyShareBtn: document.querySelector("#copyShareBtn"),
  petSelect: document.querySelector("#petSelect"),
  petNameInput: document.querySelector("#petNameInput"),
  petGreeting: document.querySelector("#petGreeting"),
  petPortrait: document.querySelector("#petPortrait"),
  petCareBar: document.querySelector("#petCareBar"),
  petCareText: document.querySelector("#petCareText"),
  petStageText: document.querySelector("#petStageText"),
  sidePetName: document.querySelector("#sidePetName"),
  sidePetMood: document.querySelector("#sidePetMood"),
  logStudyBtn: document.querySelector("#logStudyBtn"),
  calendarTitle: document.querySelector("#calendarTitle"),
  calendarGrid: document.querySelector("#calendarGrid"),
  weekStrip: document.querySelector("#weekStrip"),
  calendarBacklog: document.querySelector("#calendarBacklog"),
  prevMonthBtn: document.querySelector("#prevMonthBtn"),
  nextMonthBtn: document.querySelector("#nextMonthBtn"),
  taskForm: document.querySelector("#taskForm"),
  plannerColumns: document.querySelector("#plannerColumns"),
  noteList: document.querySelector("#noteList"),
  newNoteBtn: document.querySelector("#newNoteBtn"),
  noteTitleInput: document.querySelector("#noteTitleInput"),
  noteTemplateSelect: document.querySelector("#noteTemplateSelect"),
  noteEditor: document.querySelector("#noteEditor"),
  noteImageInput: document.querySelector("#noteImageInput"),
  doodlePad: document.querySelector("#doodlePad"),
  clearDoodleBtn: document.querySelector("#clearDoodleBtn"),
  insertDoodleBtn: document.querySelector("#insertDoodleBtn"),
  timerFace: document.querySelector("#timerFace"),
  timerMode: document.querySelector("#timerMode"),
  timerToggleBtn: document.querySelector("#timerToggleBtn"),
  timerResetBtn: document.querySelector("#timerResetBtn"),
  deepFocusToggle: document.querySelector("#deepFocusToggle"),
  focusStats: document.querySelector("#focusStats"),
  smartReminders: document.querySelector("#smartReminders"),
  reminderForm: document.querySelector("#reminderForm"),
  customReminders: document.querySelector("#customReminders"),
  flashcardForm: document.querySelector("#flashcardForm"),
  flashcardStage: document.querySelector("#flashcardStage"),
  reviewFlashcardBtn: document.querySelector("#reviewFlashcardBtn"),
  knowCardBtn: document.querySelector("#knowCardBtn"),
  missCardBtn: document.querySelector("#missCardBtn"),
  quizBox: document.querySelector("#quizBox"),
  nextQuizBtn: document.querySelector("#nextQuizBtn"),
  guideList: document.querySelector("#guideList"),
  generateGuideBtn: document.querySelector("#generateGuideBtn"),
  gradeForm: document.querySelector("#gradeForm"),
  gradeSummary: document.querySelector("#gradeSummary"),
  gradeBars: document.querySelector("#gradeBars"),
  aiInput: document.querySelector("#aiInput"),
  aiOutput: document.querySelector("#aiOutput"),
  scannerImageInput: document.querySelector("#scannerImageInput"),
  scannerPdfInput: document.querySelector("#scannerPdfInput"),
  scannerReview: document.querySelector("#scannerReview"),
  saveScanBtn: document.querySelector("#saveScanBtn"),
  syllabusInput: document.querySelector("#syllabusInput"),
  parseSyllabusBtn: document.querySelector("#parseSyllabusBtn"),
  saveSyllabusBtn: document.querySelector("#saveSyllabusBtn"),
  syllabusReview: document.querySelector("#syllabusReview"),
  roomPetPortrait: document.querySelector("#roomPetPortrait"),
  roomPetTitle: document.querySelector("#roomPetTitle"),
  petNeedsGrid: document.querySelector("#petNeedsGrid"),
  petCustomizer: document.querySelector("#petCustomizer"),
  giftTrack: document.querySelector("#giftTrack"),
  roomToolbar: document.querySelector("#roomToolbar"),
  roomBoard: document.querySelector("#roomBoard"),
  rewardsAchievementGrid: document.querySelector("#rewardsAchievementGrid"),
  challengeList: document.querySelector("#challengeList"),
  stickerGrid: document.querySelector("#stickerGrid"),
  seasonTitle: document.querySelector("#seasonTitle"),
  eventCard: document.querySelector("#eventCard"),
  publishThemeBtn: document.querySelector("#publishThemeBtn"),
  marketplaceGrid: document.querySelector("#marketplaceGrid"),
  shareFormatSelect: document.querySelector("#shareFormatSelect"),
  shareStudio: document.querySelector("#shareStudio"),
  downloadShareBtn: document.querySelector("#downloadShareBtn"),
  profileLevel: document.querySelector("#profileLevel"),
  profileName: document.querySelector("#profileName"),
  levelProgressBar: document.querySelector("#levelProgressBar"),
  levelProgressText: document.querySelector("#levelProgressText"),
  achievementGrid: document.querySelector("#achievementGrid"),
  brandSelect: document.querySelector("#brandSelect"),
  themeGrid: document.querySelector("#themeGrid"),
  themeForm: document.querySelector("#themeForm"),
  iconPicker: document.querySelector("#iconPicker"),
  soundToggle: document.querySelector("#soundToggle"),
  hapticToggle: document.querySelector("#hapticToggle"),
  syncToggle: document.querySelector("#syncToggle"),
  motionToggle: document.querySelector("#motionToggle"),
  contrastToggle: document.querySelector("#contrastToggle"),
  dyslexiaToggle: document.querySelector("#dyslexiaToggle"),
  textSizeRange: document.querySelector("#textSizeRange"),
  syncStatus: document.querySelector("#syncStatus"),
  launchChecklist: document.querySelector("#launchChecklist"),
  analyticsDashboard: document.querySelector("#analyticsDashboard"),
  onboardingModal: document.querySelector("#onboardingModal"),
  onboardingStepLabel: document.querySelector("#onboardingStepLabel"),
  onboardingTitle: document.querySelector("#onboardingTitle"),
  onboardingStep: document.querySelector("#onboardingStep"),
  skipOnboardingBtn: document.querySelector("#skipOnboardingBtn"),
  backOnboardingBtn: document.querySelector("#backOnboardingBtn"),
  finishOnboardingBtn: document.querySelector("#finishOnboardingBtn"),
  effectsLayer: document.querySelector("#effectsLayer"),
  toast: document.querySelector("#toast")
};

init();

function init() {
  applyTheme();
  bindNavigation();
  bindTaskControls();
  bindCalendarControls();
  bindNotes();
  bindFocus();
  bindStudy();
  bindPetRoom();
  bindRewards();
  bindProfile();
  bindOnboarding();
  setupDoodlePad();
  applyDailyLogin();
  rotateMotivation();
  renderAll();
  populateActiveNote();
  setView(getInitialView());

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("study-blossom-state-v1");
  if (stored) {
    try {
      return normalizeState(JSON.parse(stored));
    } catch (error) {
      console.warn("Study Blossom state reset", error);
    }
  }
  return createDefaultState();
}

function normalizeState(value) {
  const defaults = createDefaultState();
  return {
    ...defaults,
    ...value,
    tasks: Array.isArray(value.tasks) ? value.tasks : defaults.tasks,
    events: Array.isArray(value.events) ? value.events : defaults.events,
    notes: Array.isArray(value.notes) && value.notes.length ? value.notes : defaults.notes,
    reminders: Array.isArray(value.reminders) ? value.reminders : defaults.reminders,
    flashcards: Array.isArray(value.flashcards) && value.flashcards.length ? value.flashcards : defaults.flashcards,
    studyGuides: Array.isArray(value.studyGuides) && value.studyGuides.length ? value.studyGuides : defaults.studyGuides,
    grades: Array.isArray(value.grades) && value.grades.length ? value.grades : defaults.grades,
    customThemes: Array.isArray(value.customThemes) ? value.customThemes : defaults.customThemes,
    claimedAchievements: Array.isArray(value.claimedAchievements) ? value.claimedAchievements : defaults.claimedAchievements,
    analytics: { ...defaults.analytics, ...(value.analytics || {}) },
    settings: { ...defaults.settings, ...(value.settings || {}) },
    currencies: { ...defaults.currencies, ...(value.currencies || {}) },
    sync: { ...defaults.sync, ...(value.sync || {}) },
    scannerDraft: value.scannerDraft || defaults.scannerDraft,
    syllabusDraft: Array.isArray(value.syllabusDraft) ? value.syllabusDraft : defaults.syllabusDraft,
    room: { ...defaults.room, ...(value.room || {}) },
    marketplace: { ...defaults.marketplace, ...(value.marketplace || {}) },
    onboardingDraft: { ...defaults.onboardingDraft, ...(value.onboardingDraft || {}) },
    stats: { ...defaults.stats, ...(value.stats || {}) },
    pet: {
      ...defaults.pet,
      ...(value.pet || {}),
      needs: { ...defaults.pet.needs, ...((value.pet || {}).needs || {}) },
      inventory: { ...defaults.pet.inventory, ...((value.pet || {}).inventory || {}) },
      customization: { ...defaults.pet.customization, ...((value.pet || {}).customization || {}) }
    }
  };
}

function createDefaultState() {
  const now = parseIsoLocal(todayIso());
  const yesterday = addDays(now, -1);
  return {
    brand: "Study Blossom",
    theme: "sakura",
    appIcon: "sakura",
    onboardingComplete: false,
    premium: false,
    settings: { sounds: true, haptics: true, reduceMotion: false, highContrast: false, dyslexiaFont: false, textScale: 100, deepFocus: false },
    currencies: { drops: 40, petals: 24, stars: 6 },
    sync: { enabled: true, status: "Synced", lastSync: Date.now() },
    analytics: { opens: 1, completionsThisWeek: 5, studyMinutesToday: 40, sessions: 1, premiumViews: 0, marketplaceDownloads: 0, sharedCards: 0 },
    scannerDraft: null,
    syllabusDraft: [],
    room: {
      type: "Sakura Garden",
      placed: [
        { id: uid(), type: "desk", label: "Study Desk", rarity: "Common", x: 18, y: 58 },
        { id: uid(), type: "lamp", label: "Warm Lamp", rarity: "Rare", x: 62, y: 40 }
      ]
    },
    marketplace: {
      favorites: [],
      downloaded: ["strawberry-milk"],
      published: []
    },
    onboardingStep: 0,
    onboardingDraft: {
      pet: "cat",
      petName: "Mochi",
      theme: "sakura",
      goal: "Stay organized",
      taskTitle: "Finish homework review"
    },
    claimedAchievements: ["first-task"],
    customThemes: [],
    pet: {
      type: "cat",
      customName: "Mochi",
      xp: 120,
      careBonus: 18,
      needs: { happiness: 72, energy: 64, friendship: 58 },
      inventory: {
        hats: ["Flower Crown"],
        accessories: ["Glasses"],
        clothing: ["Hoodie"],
        backgrounds: ["Sakura Garden", "Library"]
      },
      customization: {
        hat: "Flower Crown",
        accessory: "Glasses",
        clothing: "Hoodie",
        background: "Sakura Garden"
      },
      lastGiftDate: ""
    },
    stats: {
      xp: 145,
      streak: 3,
      lastStudyDate: toIso(yesterday),
      completedTasks: 5,
      focusSessions: 2
    },
    tasks: [
      {
        id: uid(),
        title: "Finish algebra practice set",
        subject: "Math",
        dueDate: toIso(now),
        priority: "high",
        recurring: "none",
        completed: false,
        rewarded: false,
        estimate: 45
      },
      {
        id: uid(),
        title: "Annotate chapter 8",
        subject: "English",
        dueDate: toIso(now),
        priority: "medium",
        recurring: "none",
        completed: true,
        rewarded: true,
        estimate: 30
      },
      {
        id: uid(),
        title: "Review biology cell diagram",
        subject: "Science",
        dueDate: toIso(addDays(now, 1)),
        priority: "high",
        recurring: "none",
        completed: false,
        rewarded: false,
        estimate: 35
      },
      {
        id: uid(),
        title: "Sketch art history moodboard",
        subject: "Art",
        dueDate: toIso(addDays(now, 3)),
        priority: "low",
        recurring: "weekly",
        completed: false,
        rewarded: false,
        estimate: 25
      },
      {
        id: uid(),
        title: "Pack sports form",
        subject: "Life",
        dueDate: toIso(addDays(now, 4)),
        priority: "medium",
        recurring: "none",
        completed: false,
        rewarded: false,
        estimate: 10
      }
    ],
    events: [
      { id: uid(), title: "Biology quiz", subject: "Science", date: toIso(addDays(now, 2)), time: "10:00", type: "test" },
      { id: uid(), title: "Group project check-in", subject: "History", date: toIso(addDays(now, 5)), time: "15:30", type: "school" },
      { id: uid(), title: "Club meeting", subject: "Life", date: toIso(addDays(now, 7)), time: "16:00", type: "event" }
    ],
    notes: [
      {
        id: uid(),
        title: "Biology study guide",
        folder: "Science",
        updatedAt: Date.now(),
        html:
          "<h2>Cell structure</h2><p><span class=\"note-sticker\">Focus</span> Compare plant and animal cells.</p><ul><li>Nucleus controls cell activity.</li><li>Mitochondria releases energy.</li><li>Chloroplasts appear in plant cells.</li></ul>"
      },
      {
        id: uid(),
        title: "Weekly goals",
        folder: "Planner",
        updatedAt: Date.now() - 620000,
        html:
          "<h2>This week</h2><ul><li>Finish math packet.</li><li>Study 20 minutes after school.</li><li>Clean backpack before Friday.</li></ul>"
      }
    ],
    reminders: [
      { id: uid(), title: "Charge laptop", date: toIso(addDays(now, 1)), time: "20:00" }
    ],
    flashcards: [
      { id: uid(), front: "Mitochondria", back: "Releases usable energy for the cell.", subject: "Science", box: 2, correct: 3, reviewed: 3 },
      { id: uid(), front: "Theme", back: "The central message or insight in a text.", subject: "English", box: 1, correct: 1, reviewed: 2 },
      { id: uid(), front: "Slope formula", back: "(y2 - y1) / (x2 - x1)", subject: "Math", box: 1, correct: 0, reviewed: 1 }
    ],
    activeFlashcardId: "",
    quizIndex: 0,
    studyGuides: [
      { id: uid(), subject: "Science", title: "Cell Biology Sprint", summary: "Know the organelles, compare plant and animal cells, then practice diagram labeling.", progress: 62 },
      { id: uid(), subject: "History", title: "Project Check-In", summary: "Finish source notes, build the timeline, and assign presentation roles.", progress: 45 }
    ],
    grades: [
      { id: uid(), name: "Algebra Packet", score: 92, weight: 25 },
      { id: uid(), name: "Bio Lab", score: 87, weight: 20 },
      { id: uid(), name: "English Essay", score: 95, weight: 30 }
    ]
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderAll() {
  applyTheme();
  applyAccessibilitySettings();
  renderHeader();
  renderPet();
  renderToday();
  renderCalendar();
  renderPlanner();
  renderNoteList();
  renderFocus();
  renderStudy();
  renderPetRoom();
  renderRewards();
  renderProfile();
}

function applyAccessibilitySettings() {
  els.body.classList.toggle("is-high-contrast", state.settings.highContrast);
  els.body.classList.toggle("is-dyslexia-font", state.settings.dyslexiaFont);
  els.body.classList.toggle("is-reduced-motion", state.settings.reduceMotion);
  els.body.style.setProperty("--text-scale", `${state.settings.textScale}%`);
}

function applyTheme() {
  const customTheme = state.customThemes.find((theme) => theme.id === state.theme);
  if (customTheme) {
    els.body.dataset.theme = "custom";
    Object.entries(customTheme.vars).forEach(([key, value]) => {
      els.body.style.setProperty(key, value);
    });
  } else {
    els.body.removeAttribute("style");
    els.body.dataset.theme = themes.some((theme) => theme.id === state.theme) ? state.theme : "sakura";
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeMetaColor(state.theme));
}

function themeMetaColor(themeId) {
  return {
    sakura: "#f7a7c4",
    matcha: "#9fcb7a",
    ocean: "#73c5d0",
    academia: "#302b27",
    lavender: "#c2a8ef",
    "cozy-cat": "#e88975",
    minimal: "#3d4451"
  }[themeId] || state.customThemes.find((theme) => theme.id === themeId)?.vars["--accent"] || "#f7a7c4";
}

function renderHeader() {
  els.brandTitle.textContent = state.brand;
  els.mobileBrandTitle.textContent = state.brand;
  document.title = state.brand;
  els.todayDate.textContent = formatLongDate(parseIsoLocal(todayIso()));
  els.topStreak.textContent = `${state.stats.streak}d`;
  els.topXp.textContent = String(state.stats.xp);
  els.topPetals.textContent = String(state.currencies.petals);
  const motivation = currentMotivation();
  els.motivationPill.textContent = motivation;
  els.dailyMotivation.textContent = motivation;
  els.shareBrand.textContent = state.brand;
  els.shareNumber.textContent = `${state.stats.streak} day streak`;
  els.shareCopy.textContent = state.stats.streak >= 7 ? "A whole week of pretty progress." : "Tiny wins, pretty progress.";
  renderCurrencyStack();
  if (els.syncStatus) {
    els.syncStatus.textContent = state.sync.status;
  }
}

function renderPet() {
  const petType = state.pet.type;
  const petName = getPetName();
  const overdue = getOverdueTasks().length;
  const care = Math.min(100, Math.round(completionPercent(tasksForToday()) * 0.65 + state.pet.careBonus));
  const mood = overdue ? "Needs a reset" : care >= 80 ? "Glowing up" : care >= 45 ? "Ready to study" : "Wants attention";
  const stage = getPetStage(state.pet.xp);

  els.petSelect.value = petType;
  els.petNameInput.value = petName;
  els.petGreeting.textContent = `${petName} is ${mood.toLowerCase()}`;
  els.sidePetName.textContent = petName;
  els.sidePetMood.textContent = mood;
  els.petCareBar.style.width = `${care}%`;
  els.petCareText.textContent = `${care}%`;
  els.petStageText.textContent = `${stage} stage`;
  els.petPortrait.dataset.pet = petType;
  els.petPortrait.dataset.stage = stage.toLowerCase();
  els.petPortrait.innerHTML = petDecorHtml();
}

function renderToday() {
  const todayTasks = tasksForToday();
  const filteredTasks = filterTasks(todayTasks);
  const percent = completionPercent(todayTasks);
  const completeCount = todayTasks.filter((task) => task.completed).length;

  els.todayProgressLabel.textContent = `${completeCount} of ${todayTasks.length} complete`;
  els.todayProgressPercent.textContent = `${percent}%`;
  els.todayProgressBar.style.width = `${percent}%`;
  renderTaskList(els.todayTasks, filteredTasks, { compact: false });
  renderTimeline();
  renderWidgets();
}

function renderTimeline() {
  const today = todayIso();
  const upcoming = [
    ...state.events
      .filter((event) => event.date >= today)
      .map((event) => ({
        id: event.id,
        title: event.title,
        date: event.date,
        time: event.time,
        subject: event.subject
      })),
    ...state.tasks
      .filter((task) => !task.completed && task.dueDate >= today)
      .map((task) => ({
        id: task.id,
        title: task.title,
        date: task.dueDate,
        time: "Due",
        subject: task.subject
      }))
  ]
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .slice(0, 4);

  els.todayTimeline.innerHTML = "";
  if (!upcoming.length) {
    els.todayTimeline.append(emptyState("Clear schedule"));
    return;
  }

  upcoming.forEach((item) => {
    const row = document.createElement("article");
    row.className = "timeline-item";
    row.innerHTML = `
      <span class="timeline-dot subject-${safeSubject(item.subject)}"></span>
      <div>
        <strong>${escapeHtml(item.title)}</strong>
        <time>${formatShortDate(item.date)} ${escapeHtml(item.time)}</time>
      </div>
    `;
    els.todayTimeline.append(row);
  });
}

function renderWidgets() {
  const todayTasks = tasksForToday();
  const nextEvent = state.events
    .filter((event) => event.date >= todayIso())
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  const petName = getPetName();
  const weeklyPercent = Math.min(100, Math.round((state.analytics.completionsThisWeek / 20) * 100));
  const data = [
    { size: "small", kind: "streak", label: "Study streak", value: `${state.stats.streak} days`, meta: "Small widget" },
    { size: "small", kind: "pet", label: "Pet status", value: petMood(), meta: petName },
    { size: "small", kind: "countdown", label: "Countdown", value: nextEvent ? formatShortDate(nextEvent.date) : "Clear", meta: "Next event" },
    { size: "medium", kind: "tasks", label: "Today's tasks", value: `${todayTasks.filter((task) => !task.completed).length} left`, meta: `${completionPercent(todayTasks)}% done` },
    { size: "medium", kind: "assignment", label: "Next assignment", value: nextAssignmentTitle(), meta: nextEvent ? nextEvent.subject : "Planner" },
    { size: "medium", kind: "focus", label: "Study time", value: `${state.analytics.studyMinutesToday} min`, meta: "Today" },
    { size: "large", kind: "pet-dash", label: "Virtual pet dashboard", value: `${petName} - ${getPetStage(state.pet.xp)}`, meta: `Happy ${state.pet.needs.happiness}%` },
    { size: "large", kind: "progress", label: "Weekly progress", value: `${weeklyPercent}%`, meta: `${state.analytics.completionsThisWeek}/20 challenge` },
    { size: "large", kind: "overview", label: "Task overview", value: `${state.tasks.filter((task) => !task.completed).length} open`, meta: `${state.stats.completedTasks} lifetime complete` }
  ];

  els.widgetGrid.innerHTML = "";
  data.forEach((item) => {
    const card = document.createElement("article");
    card.className = `widget-card ${item.size} widget-${item.kind}`;
    const art = document.createElement("span");
    art.className = "widget-art";
    art.innerHTML = '<svg><use href="#icon-spark"></use></svg>';
    const label = document.createElement("span");
    label.textContent = item.label;
    const value = document.createElement("strong");
    value.textContent = item.value;
    const meta = document.createElement("em");
    meta.textContent = item.meta;
    card.append(art, label, value, meta);
    els.widgetGrid.append(card);
  });
}

function renderCalendar() {
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  const first = new Date(year, month, 1);
  const start = addDays(first, -first.getDay());
  els.calendarTitle.textContent = first.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  els.calendarGrid.innerHTML = "";

  for (let index = 0; index < 42; index += 1) {
    const day = addDays(start, index);
    const iso = toIso(day);
    const cell = document.createElement("div");
    cell.className = "day-cell";
    if (day.getMonth() !== month) cell.classList.add("is-muted");
    if (iso === todayIso()) cell.classList.add("is-today");
    cell.dataset.date = iso;

    const dayItems = itemsForDate(iso).slice(0, 4);
    const number = document.createElement("div");
    number.className = "day-number";
    number.innerHTML = `<span>${day.getDate()}</span>${dayItems.length ? '<i class="date-dot"></i>' : ""}`;
    cell.append(number);

    dayItems.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = `calendar-chip subject-${safeSubject(item.subject)}`;
      chip.textContent = item.title;
      cell.append(chip);
    });

    cell.addEventListener("dragover", (event) => {
      event.preventDefault();
      cell.classList.add("is-drop");
    });
    cell.addEventListener("dragleave", () => cell.classList.remove("is-drop"));
    cell.addEventListener("drop", (event) => {
      event.preventDefault();
      cell.classList.remove("is-drop");
      const taskId = event.dataTransfer.getData("text/task-id");
      if (taskId) moveTaskToDate(taskId, iso);
    });
    els.calendarGrid.append(cell);
  }

  renderWeekStrip();
  renderTaskList(els.calendarBacklog, filterTasks(state.tasks.filter((task) => !task.completed)), { compact: true });
}

function renderWeekStrip() {
  const today = parseIsoLocal(todayIso());
  const start = addDays(today, -today.getDay());
  els.weekStrip.innerHTML = "";

  for (let index = 0; index < 7; index += 1) {
    const day = addDays(start, index);
    const iso = toIso(day);
    const count = itemsForDate(iso).length;
    const card = document.createElement("article");
    card.className = "week-day";
    card.innerHTML = `
      <span>${day.toLocaleDateString(undefined, { weekday: "short" })}</span>
      <strong>${day.getDate()}</strong>
      <span>${count} item${count === 1 ? "" : "s"}</span>
    `;
    els.weekStrip.append(card);
  }
}

function renderPlanner() {
  const groups = [
    { id: "today", title: "Today", tasks: state.tasks.filter((task) => task.dueDate <= todayIso()) },
    { id: "soon", title: "Soon", tasks: state.tasks.filter((task) => daysFromToday(task.dueDate) > 0 && daysFromToday(task.dueDate) <= 3) },
    { id: "later", title: "Later", tasks: state.tasks.filter((task) => daysFromToday(task.dueDate) > 3) }
  ];

  els.plannerColumns.innerHTML = "";
  groups.forEach((group) => {
    const column = document.createElement("section");
    column.className = "planner-column";
    column.innerHTML = `
      <div class="column-heading">
        <h3>${group.title}</h3>
        <span>${group.tasks.length}</span>
      </div>
      <div class="task-stack"></div>
    `;
    renderTaskList(column.querySelector(".task-stack"), filterTasks(group.tasks), { compact: false });
    els.plannerColumns.append(column);
  });
}

function renderTaskList(container, tasks, options = {}) {
  container.innerHTML = "";
  const list = tasks.slice().sort(sortTasks);
  if (!list.length) {
    container.append(emptyState(options.compact ? "No open tasks" : "All caught up"));
    return;
  }

  list.forEach((task) => {
    container.append(createTaskCard(task, options));
  });
}

function createTaskCard(task, options = {}) {
  const card = document.createElement("article");
  card.className = "task-card";
  if (task.completed) card.classList.add("is-complete");
  card.draggable = true;
  card.dataset.taskId = task.id;
  card.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/task-id", task.id);
  });

  const check = document.createElement("button");
  check.className = "task-check";
  check.type = "button";
  check.setAttribute("aria-label", task.completed ? "Mark incomplete" : "Mark complete");
  check.innerHTML = '<svg><use href="#icon-check"></use></svg>';
  check.addEventListener("click", () => toggleTask(task.id));

  const main = document.createElement("div");
  main.className = "task-main";
  const title = document.createElement("strong");
  title.className = "task-title";
  title.textContent = task.title;
  const meta = document.createElement("div");
  meta.className = "task-meta";
  meta.append(chip(task.subject), chip(formatShortDate(task.dueDate)), chip(task.priority, task.priority));
  if (task.recurring !== "none") meta.append(chip(task.recurring));
  if (!options.compact) meta.append(chip(`${task.estimate || 25} min`));
  main.append(title, meta);

  const remove = document.createElement("button");
  remove.className = "icon-button";
  remove.type = "button";
  remove.setAttribute("aria-label", "Delete task");
  remove.innerHTML = '<svg><use href="#icon-trash"></use></svg>';
  remove.addEventListener("click", () => deleteTask(task.id));

  card.append(check, main, remove);
  return card;
}

function renderFocus() {
  renderTimer();
  renderSmartReminders();
  renderCustomReminders();
  els.deepFocusToggle.checked = state.settings.deepFocus;
  els.focusStats.innerHTML = `
    <article><span>Today</span><strong>${state.analytics.studyMinutesToday} min</strong></article>
    <article><span>Sessions</span><strong>${state.stats.focusSessions}</strong></article>
    <article><span>Mode</span><strong>${state.settings.deepFocus ? "Deep" : "Pomodoro"}</strong></article>
  `;
}

function renderSmartReminders() {
  const reminders = [];
  const tomorrow = toIso(addDays(parseIsoLocal(todayIso()), 1));
  state.tasks
    .filter((task) => !task.completed && task.dueDate === tomorrow)
    .forEach((task) => reminders.push({ title: `${task.title} is due tomorrow`, time: task.subject }));
  state.events
    .filter((event) => event.type === "test" && daysFromToday(event.date) >= 0 && daysFromToday(event.date) <= 7)
    .forEach((event) => reminders.push({ title: `${event.title} is coming up`, time: formatShortDate(event.date) }));
  getOverdueTasks().forEach((task) => reminders.push({ title: `${task.title} needs a new plan`, time: "Overdue" }));

  if (!reminders.length) reminders.push({ title: "No urgent alerts", time: "Calm day" });
  els.smartReminders.innerHTML = "";
  reminders.slice(0, 5).forEach((reminder) => els.smartReminders.append(reminderRow(reminder)));
}

function renderCustomReminders() {
  els.customReminders.innerHTML = "";
  const reminders = state.reminders.slice().sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  if (!reminders.length) {
    els.customReminders.append(emptyState("No custom alerts"));
    return;
  }
  reminders.forEach((reminder) => {
    const row = reminderRow({ title: reminder.title, time: `${formatShortDate(reminder.date)} ${reminder.time}` });
    const remove = document.createElement("button");
    remove.className = "icon-button";
    remove.type = "button";
    remove.setAttribute("aria-label", "Delete reminder");
    remove.innerHTML = '<svg><use href="#icon-trash"></use></svg>';
    remove.addEventListener("click", () => {
      state.reminders = state.reminders.filter((item) => item.id !== reminder.id);
      saveState();
      renderFocus();
    });
    row.append(remove);
    els.customReminders.append(row);
  });
}

function reminderRow(reminder) {
  const row = document.createElement("article");
  row.className = "reminder-item";
  const content = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = reminder.title;
  const time = document.createElement("time");
  time.textContent = reminder.time;
  content.append(title, time);
  row.append(content);
  return row;
}

function renderStudy() {
  renderFlashcard();
  renderQuiz();
  renderGuides();
  renderGrades();
  renderScannerReview();
  renderSyllabusReview();
}

function renderFlashcard() {
  if (!state.activeFlashcardId || !state.flashcards.some((card) => card.id === state.activeFlashcardId)) {
    state.activeFlashcardId = state.flashcards[0]?.id || "";
  }
  const card = state.flashcards.find((item) => item.id === state.activeFlashcardId);
  els.flashcardStage.innerHTML = "";
  if (!card) {
    els.flashcardStage.append(emptyState("Add a card to begin"));
    return;
  }
  const article = document.createElement("article");
  article.className = "flashcard";
  article.tabIndex = 0;
  article.innerHTML = `
    <span>${escapeHtml(card.subject)} - Box ${card.box}</span>
    <strong>${escapeHtml(card.front)}</strong>
    <p>${escapeHtml(card.back)}</p>
    <em>${card.correct}/${card.reviewed || 1} correct</em>
  `;
  article.addEventListener("click", () => article.classList.toggle("is-flipped"));
  els.flashcardStage.append(article);
}

function renderQuiz() {
  const questions = quizQuestions();
  const question = questions[state.quizIndex % questions.length];
  els.quizBox.innerHTML = `
    <span class="chip">${escapeHtml(question.type)}</span>
    <strong>${escapeHtml(question.prompt)}</strong>
    <div class="quiz-options">
      ${question.options.map((option) => `<button class="secondary-action" type="button" data-answer="${escapeHtml(option)}">${escapeHtml(option)}</button>`).join("")}
    </div>
    <p>${escapeHtml(question.feedback)}</p>
  `;
  els.quizBox.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      const correct = button.dataset.answer === question.answer;
      button.classList.toggle("is-correct", correct);
      button.classList.toggle("is-wrong", !correct);
      if (correct) {
        rewardAction({ xp: 12, drops: 2, petals: 1, stars: 0, reason: "quiz answer", burst: false });
        saveState();
        renderHeader();
        renderProfile();
      } else {
        showToast("Added to review");
      }
    });
  });
}

function renderGuides() {
  els.guideList.innerHTML = "";
  state.studyGuides.forEach((guide) => {
    const item = document.createElement("article");
    item.className = "guide-card";
    item.innerHTML = `
      <span class="chip">${escapeHtml(guide.subject)}</span>
      <strong>${escapeHtml(guide.title)}</strong>
      <p>${escapeHtml(guide.summary)}</p>
      <div class="meter"><i style="width:${Number(guide.progress) || 0}%"></i></div>
    `;
    els.guideList.append(item);
  });
}

function renderGrades() {
  const totalWeight = state.grades.reduce((sum, item) => sum + Number(item.weight), 0);
  const weighted = state.grades.reduce((sum, item) => sum + Number(item.score) * Number(item.weight), 0);
  const average = totalWeight ? Math.round(weighted / totalWeight) : 0;
  els.gradeSummary.innerHTML = `
    <strong>${average}% predicted</strong>
    <span>${gradeTrend(average)} trend</span>
  `;
  els.gradeBars.innerHTML = "";
  state.grades.forEach((item) => {
    const row = document.createElement("article");
    row.className = "grade-row";
    row.innerHTML = `
      <div><strong>${escapeHtml(item.name)}</strong><span>${item.score}% - ${item.weight}% weight</span></div>
      <div class="meter"><i style="width:${item.score}%"></i></div>
    `;
    els.gradeBars.append(row);
  });
}

function renderScannerReview() {
  els.scannerReview.innerHTML = "";
  if (!state.scannerDraft) {
    els.scannerReview.append(emptyState("Upload a photo or PDF to detect assignment details"));
    els.saveScanBtn.disabled = true;
    return;
  }
  els.saveScanBtn.disabled = false;
  els.scannerReview.append(reviewCard(state.scannerDraft));
}

function renderSyllabusReview() {
  els.syllabusReview.innerHTML = "";
  if (!state.syllabusDraft.length) {
    els.syllabusReview.append(emptyState("Paste a syllabus to preview detected tasks"));
    els.saveSyllabusBtn.disabled = true;
    return;
  }
  els.saveSyllabusBtn.disabled = false;
  state.syllabusDraft.forEach((item) => els.syllabusReview.append(reviewCard(item)));
}

function reviewCard(item) {
  const card = document.createElement("article");
  card.className = "review-card";
  card.innerHTML = `
    <strong>${escapeHtml(item.title)}</strong>
    <span>${escapeHtml(item.subject)} - ${formatShortDate(item.dueDate)}</span>
    <p>${escapeHtml(item.instructions || "Planner task and reminder will be created.")}</p>
  `;
  return card;
}

function renderPetRoom() {
  const petName = getPetName();
  els.roomPetTitle.textContent = `${petName} - ${getPetStage(state.pet.xp)}`;
  els.roomPetPortrait.dataset.pet = state.pet.type;
  els.roomPetPortrait.dataset.stage = getPetStage(state.pet.xp).toLowerCase();
  els.roomPetPortrait.innerHTML = petDecorHtml();
  els.petNeedsGrid.innerHTML = "";
  Object.entries(state.pet.needs).forEach(([name, value]) => {
    const item = document.createElement("article");
    item.className = "need-card";
    item.innerHTML = `
      <span>${name}</span>
      <strong>${value}%</strong>
      <div class="meter"><i style="width:${value}%"></i></div>
    `;
    els.petNeedsGrid.append(item);
  });
  renderPetCustomizer();
  renderGiftTrack();
  renderRoomBuilder();
}

function renderPetCustomizer() {
  els.petCustomizer.innerHTML = "";
  Object.entries(petCustomOptions).forEach(([type, options]) => {
    const wrap = document.createElement("label");
    wrap.className = "customizer-item";
    wrap.innerHTML = `<span>${type}</span>`;
    const select = document.createElement("select");
    select.dataset.petCustom = type;
    const inventoryKey = type === "hat" ? "hats" : type === "accessory" ? "accessories" : type === "clothing" ? "clothing" : "backgrounds";
    const owned = new Set([...(state.pet.inventory[inventoryKey] || []), state.pet.customization[type]]);
    options.forEach((option) => {
      const opt = document.createElement("option");
      opt.value = option;
      opt.textContent = owned.has(option) ? option : `${option} (locked)`;
      opt.disabled = !owned.has(option);
      select.append(opt);
    });
    select.value = state.pet.customization[type];
    wrap.append(select);
    els.petCustomizer.append(wrap);
  });
}

function renderGiftTrack() {
  const gifts = [
    { label: "Today", value: "XP + petals", claimed: state.pet.lastGiftDate === todayIso() },
    { label: "Day 2", value: "Sticker", claimed: false },
    { label: "Day 3", value: "Accessory", claimed: false },
    { label: "Day 4", value: "Stars", claimed: false }
  ];
  els.giftTrack.innerHTML = "";
  gifts.forEach((gift) => {
    const item = document.createElement("article");
    item.className = `gift-card ${gift.claimed ? "is-claimed" : ""}`;
    item.innerHTML = `<strong>${gift.label}</strong><span>${gift.claimed ? "Claimed" : gift.value}</span>`;
    els.giftTrack.append(item);
  });
}

function renderRoomBuilder() {
  els.roomToolbar.innerHTML = "";
  roomTypes.forEach((type) => {
    const button = document.createElement("button");
    button.className = `room-type-button ${state.room.type === type ? "is-active" : ""}`;
    button.type = "button";
    button.textContent = type;
    button.addEventListener("click", () => {
      state.room.type = type;
      saveState();
      renderPetRoom();
    });
    els.roomToolbar.append(button);
  });
  roomItems.forEach((item) => {
    const button = document.createElement("button");
    button.className = `room-item-button rarity-${item.rarity.toLowerCase()}`;
    button.type = "button";
    button.innerHTML = `<span class="room-item-art" aria-hidden="true"></span><strong>${item.label}</strong><em>${item.rarity}</em>`;
    button.addEventListener("click", () => placeRoomItem(item));
    els.roomToolbar.append(button);
  });

  els.roomBoard.dataset.room = state.room.type.toLowerCase().replaceAll(" ", "-");
  els.roomBoard.innerHTML = "";
  state.room.placed.forEach((item) => {
    const piece = document.createElement("button");
    piece.className = `room-piece rarity-${item.rarity.toLowerCase()}`;
    piece.type = "button";
    piece.style.left = `${item.x}%`;
    piece.style.top = `${item.y}%`;
    piece.innerHTML = `<span class="room-piece-art" aria-hidden="true"></span><strong>${escapeHtml(item.label)}</strong>`;
    piece.title = `${item.label} - ${item.rarity}`;
    piece.setAttribute("aria-label", `Remove ${item.label}`);
    piece.addEventListener("click", () => removeRoomItem(item.id));
    els.roomBoard.append(piece);
  });
}

function renderRewards() {
  renderAchievementsInto(els.rewardsAchievementGrid, true);
  renderChallenges();
  renderStickerGrid();
  renderSeasonalEvent();
  renderMarketplace();
  renderShareStudio();
}

function renderChallenges() {
  const challenges = [
    { title: "Complete 20 Tasks", current: state.analytics.completionsThisWeek, target: 20 },
    { title: "Study 5 Hours", current: Math.round(state.stats.focusSessions * 25 / 60), target: 5 },
    { title: "Maintain a 7-Day Streak", current: state.stats.streak, target: 7 }
  ];
  els.challengeList.innerHTML = "";
  challenges.forEach((challenge) => {
    const percent = Math.min(100, Math.round((challenge.current / challenge.target) * 100));
    const item = document.createElement("article");
    item.className = "challenge-card";
    item.innerHTML = `
      <div><strong>${challenge.title}</strong><span>${challenge.current}/${challenge.target}</span></div>
      <div class="meter"><i style="width:${percent}%"></i></div>
    `;
    els.challengeList.append(item);
  });
}

function renderStickerGrid() {
  els.stickerGrid.innerHTML = "";
  stickerCategories.forEach((category) => {
    category.items.forEach((item) => {
      const button = document.createElement("button");
      const art = stickerArtwork[item] || "study";
      button.className = `sticker-chip sticker-${art}`;
      button.type = "button";
      button.innerHTML = `<span class="sticker-art" aria-hidden="true"></span><strong>${escapeHtml(item)}</strong><em>${category.name}</em>`;
      button.addEventListener("click", () => insertSticker(item));
      els.stickerGrid.append(button);
    });
  });
}

function renderSeasonalEvent() {
  els.seasonTitle.textContent = "Spring Blossom Event";
  els.eventCard.innerHTML = `
    <strong>Limited rewards active</strong>
    <p>Finish study sessions to earn event petals, garden decorations, and exclusive room backgrounds.</p>
    <div class="meter"><i style="width:${Math.min(100, state.analytics.completionsThisWeek * 5)}%"></i></div>
  `;
}

function renderMarketplace() {
  els.marketplaceGrid.innerHTML = "";
  marketplaceThemes.forEach((theme) => {
    const downloaded = state.marketplace.downloaded.includes(theme.id);
    const favorite = state.marketplace.favorites.includes(theme.id);
    const card = document.createElement("article");
    card.className = "market-card";
    card.innerHTML = `
      <div class="theme-preview" style="--preview-a:${theme.colors[0]};--preview-b:${theme.colors[1]};--preview-c:${theme.colors[2]}">
        <i></i><i></i><i></i>
      </div>
      <span class="swatches">${theme.colors.map((color) => `<i style="background:${color}"></i>`).join("")}</span>
      <strong>${theme.name}</strong>
      <span>by ${theme.creator} - ${theme.downloads.toLocaleString()} downloads</span>
      <div class="market-actions">
        <button class="secondary-action" type="button" data-market-fav="${theme.id}">${favorite ? "Favorited" : "Favorite"}</button>
        <button class="primary-action" type="button" data-market-download="${theme.id}">${downloaded ? "Downloaded" : "Download"}</button>
      </div>
    `;
    els.marketplaceGrid.append(card);
  });
}

function renderShareStudio() {
  const format = els.shareFormatSelect.value || "story";
  const copy = {
    story: `${state.stats.streak} Day Streak`,
    tiktok: `Level ${getLevel()} Study Glow`,
    snap: `${getPetName()} evolved to ${getPetStage(state.pet.xp)}`,
    image: `${state.analytics.completionsThisWeek} goals completed`
  }[format];
  els.shareStudio.innerHTML = `
    <div class="share-preview ${format}">
      <span>${escapeHtml(state.brand)}</span>
      <strong>${escapeHtml(copy)}</strong>
      <p>${escapeHtml(currentMotivation())}</p>
    </div>
  `;
}

function renderAnalyticsDashboard() {
  const metrics = [
    { label: "Daily opens", value: state.analytics.opens },
    { label: "Retention proxy", value: `${Math.min(100, state.stats.streak * 8)}%` },
    { label: "Theme downloads", value: state.analytics.marketplaceDownloads },
    { label: "Pet popularity", value: getPetName() },
    { label: "Feature usage", value: `${state.stats.focusSessions} focus` },
    { label: "Premium views", value: state.analytics.premiumViews },
    { label: "Session length", value: `${state.analytics.studyMinutesToday} min` },
    { label: "Shared cards", value: state.analytics.sharedCards }
  ];
  els.analyticsDashboard.innerHTML = "";
  metrics.forEach((metric) => {
    const card = document.createElement("article");
    card.className = "analytics-card";
    card.innerHTML = `<span>${metric.label}</span><strong>${metric.value}</strong>`;
    els.analyticsDashboard.append(card);
  });
}

function renderProfile() {
  const level = getLevel();
  const next = getNextLevelXp();
  els.profileLevel.textContent = String(level);
  els.profileName.textContent = level >= 5 ? "Bloom Legend" : level >= 3 ? "Focus Florist" : "Blossom Scholar";
  els.levelProgressBar.style.width = `${getLevelProgress()}%`;
  els.levelProgressText.textContent = `${next} XP to next level`;
  els.brandSelect.value = state.brand;
  renderAchievements();
  renderThemes();
  renderIconPicker();
  renderLaunchChecklist();
  renderAnalyticsDashboard();
  els.soundToggle.checked = state.settings.sounds;
  els.hapticToggle.checked = state.settings.haptics;
  els.syncToggle.checked = state.sync.enabled;
  els.motionToggle.checked = state.settings.reduceMotion;
  els.contrastToggle.checked = state.settings.highContrast;
  els.dyslexiaToggle.checked = state.settings.dyslexiaFont;
  els.textSizeRange.value = String(state.settings.textScale);
}

function renderAchievements() {
  renderAchievementsInto(els.achievementGrid, false);
}

function renderThemes() {
  els.themeGrid.innerHTML = "";
  [...themes, ...state.customThemes.map((theme) => ({ id: theme.id, name: theme.name, swatches: theme.swatches }))].forEach((theme) => {
    const button = document.createElement("button");
    button.className = "theme-card";
    if (state.theme === theme.id) button.classList.add("is-active");
    button.type = "button";
    button.innerHTML = `
      <span class="swatches">${theme.swatches.map((color) => `<i style="background:${color}"></i>`).join("")}</span>
      <strong>${theme.name}</strong>
    `;
    button.addEventListener("click", () => {
      state.theme = theme.id;
      saveState();
      renderAll();
      showToast(`${theme.name} applied`);
    });
    els.themeGrid.append(button);
  });
}

function renderIconPicker() {
  els.iconPicker.innerHTML = "";
  appIcons.forEach((icon) => {
    const unlocked = icon.unlock === "starter" || (icon.unlock === "level3" && getLevel() >= 3) || (icon.unlock === "level4" && getLevel() >= 4);
    const button = document.createElement("button");
    button.className = `icon-card ${state.appIcon === icon.id ? "is-active" : ""}`;
    button.type = "button";
    button.disabled = !unlocked;
    button.innerHTML = `<i class="app-icon-mini icon-${icon.id}" style="--icon-color:${icon.color}"><svg><use href="#icon-flower"></use></svg></i><strong>${icon.name}</strong><span>${unlocked ? "Ready" : "Locked"}</span>`;
    button.addEventListener("click", () => {
      state.appIcon = icon.id;
      saveState();
      renderProfile();
      showToast(`${icon.name} icon selected`);
    });
    els.iconPicker.append(button);
  });
}

function renderLaunchChecklist() {
  els.launchChecklist.innerHTML = "";
  launchItems.forEach((item) => {
    const row = document.createElement("span");
    row.innerHTML = `<strong>${escapeHtml(item.label)}</strong><em>${launchStatusLabel(item.status)}</em>`;
    row.className = `launch-item is-${item.status}`;
    els.launchChecklist.append(row);
  });
}

function launchStatusLabel(status) {
  return {
    polished: "Polished",
    native: "Needs native",
    asset: "Store kit"
  }[status] || "Review";
}

function renderNoteList() {
  const search = searchTerm();
  const notes = state.notes
    .filter((note) => !search || `${note.title} ${stripHtml(note.html)} ${note.folder}`.toLowerCase().includes(search))
    .sort((a, b) => b.updatedAt - a.updatedAt);

  els.noteList.innerHTML = "";
  notes.forEach((note) => {
    const row = document.createElement("button");
    row.className = "note-row";
    if (note.id === activeNoteId) row.classList.add("is-active");
    row.type = "button";
    row.innerHTML = `
      <i></i>
      <div>
        <strong>${escapeHtml(note.title)}</strong>
        <span>${escapeHtml(note.folder)} - ${relativeTime(note.updatedAt)}</span>
      </div>
    `;
    row.addEventListener("click", () => {
      saveActiveNote();
      activeNoteId = note.id;
      renderNoteList();
      populateActiveNote();
    });
    els.noteList.append(row);
  });
}

function populateActiveNote() {
  const note = getActiveNote();
  if (!note) return;
  els.noteTitleInput.value = note.title;
  els.noteEditor.innerHTML = note.html;
}

function saveActiveNote() {
  const note = getActiveNote();
  if (!note) return;
  note.title = els.noteTitleInput.value.trim() || "Untitled note";
  note.html = els.noteEditor.innerHTML;
  note.updatedAt = Date.now();
  saveState();
}

function getActiveNote() {
  if (!state.notes.some((note) => note.id === activeNoteId)) {
    activeNoteId = state.notes[0]?.id;
  }
  return state.notes.find((note) => note.id === activeNoteId);
}

function bindNavigation() {
  document.querySelectorAll("[data-view], [data-view-shortcut]").forEach((button) => {
    button.addEventListener("click", () => {
      const view = button.dataset.view || button.dataset.viewShortcut;
      setView(view);
    });
  });

  window.addEventListener("hashchange", () => {
    setView(getInitialView(), { updateHash: false });
  });

  els.globalSearch.addEventListener("input", () => {
    renderToday();
    renderCalendar();
    renderPlanner();
    renderNoteList();
  });
}

function setView(view, options = {}) {
  const nextView = isKnownView(view) ? view : "today";
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("is-active", item.dataset.view === nextView);
  });
  document.querySelectorAll(".view").forEach((section) => {
    section.classList.toggle("is-active", section.id === `${nextView}-view`);
  });
  const active = document.querySelector(`#${nextView}-view`);
  if (active) els.viewTitle.textContent = active.dataset.title;
  if (options.updateHash !== false && location.hash !== `#${nextView}`) {
    history.replaceState(null, "", `#${nextView}`);
  }
  if (nextView === "notes") {
    requestAnimationFrame(refreshDoodleCanvas);
  }
}

function getInitialView() {
  return location.hash.replace("#", "") || "today";
}

function isKnownView(view) {
  return ["today", "calendar", "planner", "notes", "study", "focus", "pet", "rewards", "profile"].includes(view);
}

function bindTaskControls() {
  els.taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(els.taskForm);
    state.tasks.push({
      id: uid(),
      title: String(data.get("title")).trim(),
      subject: String(data.get("subject")),
      dueDate: String(data.get("dueDate")),
      priority: String(data.get("priority")),
      recurring: String(data.get("recurring")),
      completed: false,
      rewarded: false,
      estimate: estimateFromPriority(String(data.get("priority")))
    });
    els.taskForm.reset();
    els.taskForm.elements.dueDate.value = todayIso();
    saveState();
    renderAll();
    showToast("Task added");
  });

  els.taskForm.elements.dueDate.value = todayIso();
  els.petSelect.addEventListener("change", () => {
    state.pet.type = els.petSelect.value;
    saveState();
    renderAll();
  });
  els.petNameInput.addEventListener("input", () => {
    state.pet.customName = els.petNameInput.value.trim() || petNames[state.pet.type] || "Mochi";
    saveState();
    renderAll();
  });
  els.dailyGiftBtn.addEventListener("click", claimDailyGift);
  els.logStudyBtn.addEventListener("click", () => {
    rewardAction({ xp: 20, drops: 4, petals: 3, stars: 1, reason: "study session", burst: true });
    state.stats.focusSessions += 1;
    state.analytics.studyMinutesToday += 25;
    markStudyActivity();
    feedPet(12);
    saveState();
    renderAll();
  });
  els.copyShareBtn.addEventListener("click", copyShareText);
}

function bindCalendarControls() {
  els.prevMonthBtn.addEventListener("click", () => {
    calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
    renderCalendar();
  });
  els.nextMonthBtn.addEventListener("click", () => {
    calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
    renderCalendar();
  });
}

function bindNotes() {
  els.newNoteBtn.addEventListener("click", () => {
    const note = {
      id: uid(),
      title: "Untitled note",
      folder: "Planner",
      updatedAt: Date.now(),
      html: "<h2>New note</h2><p></p>"
    };
    state.notes.unshift(note);
    activeNoteId = note.id;
    saveState();
    renderNoteList();
    populateActiveNote();
    els.noteTitleInput.focus();
  });

  els.noteTitleInput.addEventListener("input", () => {
    saveActiveNote();
    renderNoteList();
  });
  els.noteEditor.addEventListener("input", saveActiveNote);

  document.querySelectorAll("[data-format]").forEach((button) => {
    button.addEventListener("click", () => {
      document.execCommand(button.dataset.format, false, null);
      els.noteEditor.focus();
      saveActiveNote();
    });
  });

  document.querySelectorAll("[data-highlight]").forEach((button) => {
    button.addEventListener("click", () => {
      document.execCommand("hiliteColor", false, button.dataset.highlight);
      els.noteEditor.focus();
      saveActiveNote();
    });
  });

  document.querySelectorAll("[data-sticker]").forEach((button) => {
    button.addEventListener("click", () => {
      document.execCommand("insertHTML", false, `<span class="note-sticker">${button.dataset.sticker}</span>&nbsp;`);
      els.noteEditor.focus();
      saveActiveNote();
    });
  });

  els.noteTemplateSelect.addEventListener("change", () => {
    const html = noteTemplates[els.noteTemplateSelect.value];
    if (!html) return;
    els.noteEditor.innerHTML = html;
    saveActiveNote();
    els.noteTemplateSelect.value = "";
  });

  els.noteImageInput.addEventListener("change", () => {
    const file = els.noteImageInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      document.execCommand("insertImage", false, reader.result);
      saveActiveNote();
      els.noteImageInput.value = "";
    });
    reader.readAsDataURL(file);
  });

  els.clearDoodleBtn.addEventListener("click", clearDoodle);
  els.insertDoodleBtn.addEventListener("click", insertDoodle);
}

function bindFocus() {
  els.timerMode.addEventListener("change", () => {
    const minutes = Number(els.timerMode.value);
    timer.total = minutes * 60;
    timer.remaining = timer.total;
    stopTimer();
    renderTimer();
  });

  els.timerToggleBtn.addEventListener("click", () => {
    if (timer.running) {
      stopTimer();
    } else {
      startTimer();
    }
    renderTimer();
  });

  els.timerResetBtn.addEventListener("click", () => {
    stopTimer();
    timer.remaining = timer.total;
    renderTimer();
  });
  els.deepFocusToggle.addEventListener("change", () => {
    state.settings.deepFocus = els.deepFocusToggle.checked;
    if (state.settings.deepFocus) {
      timer.total = 45 * 60;
      timer.remaining = timer.total;
      els.timerMode.value = "45";
      stopTimer();
    }
    saveState();
    renderFocus();
    showToast(state.settings.deepFocus ? "Deep focus on" : "Deep focus off");
  });

  els.reminderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(els.reminderForm);
    state.reminders.push({
      id: uid(),
      title: String(data.get("title")).trim(),
      date: String(data.get("date")),
      time: String(data.get("time"))
    });
    els.reminderForm.reset();
    els.reminderForm.elements.date.value = todayIso();
    els.reminderForm.elements.time.value = "08:00";
    saveState();
    renderFocus();
    showToast("Reminder added");
  });

  els.reminderForm.elements.date.value = todayIso();
}

function bindStudy() {
  els.flashcardForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(els.flashcardForm);
    const card = {
      id: uid(),
      front: String(data.get("front")).trim(),
      back: String(data.get("back")).trim(),
      subject: "Custom",
      box: 1,
      correct: 0,
      reviewed: 0
    };
    state.flashcards.unshift(card);
    state.activeFlashcardId = card.id;
    els.flashcardForm.reset();
    rewardAction({ xp: 8, drops: 1, petals: 1, stars: 0, reason: "flashcard created", burst: false });
    saveState();
    renderStudy();
    renderHeader();
  });

  els.reviewFlashcardBtn.addEventListener("click", () => {
    const cards = state.flashcards;
    if (!cards.length) return;
    const currentIndex = cards.findIndex((card) => card.id === state.activeFlashcardId);
    state.activeFlashcardId = cards[(currentIndex + 1 + cards.length) % cards.length].id;
    renderFlashcard();
  });

  els.knowCardBtn.addEventListener("click", () => updateFlashcard(true));
  els.missCardBtn.addEventListener("click", () => updateFlashcard(false));
  els.nextQuizBtn.addEventListener("click", () => {
    state.quizIndex += 1;
    saveState();
    renderQuiz();
  });
  els.generateGuideBtn.addEventListener("click", generateStudyGuideFromNotes);
  els.gradeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(els.gradeForm);
    state.grades.push({
      id: uid(),
      name: String(data.get("name")).trim(),
      score: Number(data.get("score")),
      weight: Number(data.get("weight"))
    });
    els.gradeForm.reset();
    saveState();
    renderGrades();
    showToast("Grade added");
  });

  document.querySelectorAll("[data-ai]").forEach((button) => {
    button.addEventListener("click", () => runAiAssistant(button.dataset.ai));
  });
  [els.scannerImageInput, els.scannerPdfInput].forEach((input) => {
    input.addEventListener("change", () => {
      const file = input.files[0];
      if (!file) return;
      state.scannerDraft = detectAssignmentFromFile(file);
      saveState();
      renderScannerReview();
      showToast("Assignment detected");
    });
  });
  els.saveScanBtn.addEventListener("click", saveScannerDraft);
  els.parseSyllabusBtn.addEventListener("click", () => {
    state.syllabusDraft = parseSyllabusText(els.syllabusInput.value);
    saveState();
    renderSyllabusReview();
    showToast(`${state.syllabusDraft.length} entries detected`);
  });
  els.saveSyllabusBtn.addEventListener("click", saveSyllabusDraft);
}

function bindPetRoom() {
  els.petCustomizer.addEventListener("change", (event) => {
    if (!event.target.matches("[data-pet-custom]")) return;
    state.pet.customization[event.target.dataset.petCustom] = event.target.value;
    rewardAction({ xp: 5, drops: 0, petals: 0, stars: 0, reason: "room styled", burst: false });
    saveState();
    renderAll();
  });
}

function bindRewards() {
  els.effectsLayer.addEventListener("animationend", (event) => {
    event.target.remove();
  });
  els.marketplaceGrid.addEventListener("click", (event) => {
    const favoriteId = event.target.dataset.marketFav;
    const downloadId = event.target.dataset.marketDownload;
    if (favoriteId) toggleMarketplaceFavorite(favoriteId);
    if (downloadId) downloadMarketplaceTheme(downloadId);
  });
  els.publishThemeBtn.addEventListener("click", publishCurrentTheme);
  els.shareFormatSelect.addEventListener("change", renderShareStudio);
  els.downloadShareBtn.addEventListener("click", exportShareCard);
}

function bindProfile() {
  els.brandSelect.addEventListener("change", () => {
    state.brand = els.brandSelect.value;
    saveState();
    renderAll();
    showToast(`${state.brand} applied`);
  });
  els.themeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(els.themeForm);
    const name = String(data.get("name")).trim();
    const theme = {
      id: `custom-${uid()}`,
      name,
      swatches: [String(data.get("primary")), String(data.get("secondary")), String(data.get("accent"))],
      vars: createThemeVars(data)
    };
    state.customThemes.push(theme);
    state.theme = theme.id;
    rewardAction({ xp: 20, drops: 0, petals: 10, stars: 1, reason: "theme created", burst: true });
    saveState();
    renderAll();
    showToast(`${name} saved`);
  });
  [
    [els.soundToggle, "sounds"],
    [els.hapticToggle, "haptics"],
    [els.motionToggle, "reduceMotion"],
    [els.contrastToggle, "highContrast"],
    [els.dyslexiaToggle, "dyslexiaFont"]
  ].forEach(([input, key]) => {
    input.addEventListener("change", () => {
      state.settings[key] = input.checked;
      saveState();
      applyAccessibilitySettings();
      showToast(`${input.nextElementSibling.textContent} ${input.checked ? "on" : "off"}`);
    });
  });
  els.textSizeRange.addEventListener("input", () => {
    state.settings.textScale = Number(els.textSizeRange.value);
    saveState();
    applyAccessibilitySettings();
  });
  els.syncToggle.addEventListener("change", () => {
    state.sync.enabled = els.syncToggle.checked;
    state.sync.status = state.sync.enabled ? "Synced" : "Offline";
    saveState();
    renderHeader();
    showToast(state.sync.status);
  });
}

function bindOnboarding() {
  const close = () => {
    state.onboardingComplete = true;
    saveState();
    els.onboardingModal.classList.add("is-hidden");
  };
  els.skipOnboardingBtn.addEventListener("click", close);
  els.backOnboardingBtn.addEventListener("click", () => {
    state.onboardingStep = Math.max(0, state.onboardingStep - 1);
    saveState();
    renderOnboardingStep();
  });
  els.finishOnboardingBtn.addEventListener("click", () => {
    if (state.onboardingStep < 5) {
      state.onboardingStep += 1;
      saveState();
      renderOnboardingStep();
      return;
    }
    completeOnboarding(close);
  });
  els.onboardingStep.addEventListener("click", (event) => {
    const pet = event.target.dataset.onboardPet;
    const theme = event.target.dataset.onboardTheme;
    const goal = event.target.dataset.onboardGoal;
    if (pet) state.onboardingDraft.pet = pet;
    if (theme) state.onboardingDraft.theme = theme;
    if (goal) state.onboardingDraft.goal = goal;
    saveState();
    renderOnboardingStep();
  });
  els.onboardingStep.addEventListener("input", (event) => {
    if (event.target.id === "onboardPetName") state.onboardingDraft.petName = event.target.value;
    if (event.target.id === "onboardTaskTitle") state.onboardingDraft.taskTitle = event.target.value;
    saveState();
  });
  els.onboardingModal.classList.toggle("is-hidden", state.onboardingComplete);
  renderOnboardingStep();
}

function renderOnboardingStep() {
  const step = Math.min(5, Math.max(0, state.onboardingStep || 0));
  const titles = [
    "Welcome to Study Blossom",
    "Choose your pet",
    "Name your pet",
    "Choose your first theme",
    "Select your goal",
    "Create your first task"
  ];
  els.onboardingStepLabel.textContent = `Step ${step + 1} of 6`;
  els.onboardingTitle.textContent = titles[step];
  els.backOnboardingBtn.disabled = step === 0;
  els.finishOnboardingBtn.querySelector("span").textContent = step === 5 ? "Start blooming" : "Next";
  els.onboardingStep.innerHTML = onboardingStepHtml(step);
}

function onboardingStepHtml(step) {
  if (step === 0) {
    return `<p>Plan homework, study smarter, and grow a cozy companion with every useful win.</p>`;
  }
  if (step === 1) {
    return `<div class="choice-grid">${Object.keys(petNames).map((pet) => `<button class="choice-card ${state.onboardingDraft.pet === pet ? "is-active" : ""}" type="button" data-onboard-pet="${pet}">${petNames[pet]}</button>`).join("")}</div>`;
  }
  if (step === 2) {
    return `<label class="onboard-field"><span>Pet name</span><input id="onboardPetName" type="text" value="${escapeHtml(state.onboardingDraft.petName)}" maxlength="18" /></label>`;
  }
  if (step === 3) {
    return `<div class="choice-grid">${themes.slice(0, 6).map((theme) => `<button class="choice-card ${state.onboardingDraft.theme === theme.id ? "is-active" : ""}" type="button" data-onboard-theme="${theme.id}"><span class="swatches">${theme.swatches.map((color) => `<i style="background:${color}"></i>`).join("")}</span>${theme.name}</button>`).join("")}</div>`;
  }
  if (step === 4) {
    return `<div class="choice-grid">${onboardingGoals.map((goal) => `<button class="choice-card ${state.onboardingDraft.goal === goal ? "is-active" : ""}" type="button" data-onboard-goal="${goal}">${goal}</button>`).join("")}</div>`;
  }
  return `<label class="onboard-field"><span>First task</span><input id="onboardTaskTitle" type="text" value="${escapeHtml(state.onboardingDraft.taskTitle)}" maxlength="70" /></label>`;
}

function completeOnboarding(close) {
  state.pet.type = state.onboardingDraft.pet;
  state.pet.customName = state.onboardingDraft.petName || petNames[state.pet.type] || "Mochi";
  state.theme = state.onboardingDraft.theme;
  const taskTitle = state.onboardingDraft.taskTitle.trim();
  if (taskTitle) {
    state.tasks.unshift({
      id: uid(),
      title: taskTitle,
      subject: "Life",
      dueDate: todayIso(),
      priority: "medium",
      recurring: "none",
      completed: false,
      rewarded: false,
      estimate: 20
    });
  }
  state.analytics.sessions += 1;
  rewardAction({ xp: 15, drops: 5, petals: 5, stars: 1, reason: "onboarding complete", burst: true });
  close();
  renderAll();
}

function startTimer() {
  if (timer.running) return;
  timer.running = true;
  timer.intervalId = window.setInterval(() => {
    timer.remaining -= 1;
    if (timer.remaining <= 0) {
      stopTimer();
      timer.remaining = timer.total;
      rewardAction({ xp: 40, drops: 8, petals: 5, stars: 2, reason: "focus complete", burst: true });
      state.stats.focusSessions += 1;
      state.analytics.studyMinutesToday += Math.round(timer.total / 60);
      markStudyActivity();
      feedPet(20);
      saveState();
      renderAll();
      return;
    }
    renderTimer();
  }, 1000);
}

function stopTimer() {
  timer.running = false;
  if (timer.intervalId) {
    window.clearInterval(timer.intervalId);
    timer.intervalId = null;
  }
}

function renderTimer() {
  const minutes = Math.floor(timer.remaining / 60);
  const seconds = timer.remaining % 60;
  els.timerFace.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  els.timerToggleBtn.innerHTML = timer.running
    ? '<svg><use href="#icon-pause"></use></svg><span>Pause</span>'
    : '<svg><use href="#icon-play"></use></svg><span>Start</span>';
}

function toggleTask(id) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) return;
  task.completed = !task.completed;
  if (task.completed && !task.rewarded) {
    task.rewarded = true;
    state.stats.completedTasks += 1;
    state.analytics.completionsThisWeek += 1;
    const points = task.priority === "high" ? 35 : 25;
    rewardAction({ xp: points, drops: 5, petals: task.priority === "high" ? 4 : 2, stars: task.priority === "high" ? 1 : 0, reason: "task complete", burst: true });
    feedPet(8);
    markStudyActivity();
  }
  saveState();
  renderAll();
}

function deleteTask(id) {
  state.tasks = state.tasks.filter((task) => task.id !== id);
  saveState();
  renderAll();
  showToast("Task removed");
}

function moveTaskToDate(id, iso) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) return;
  task.dueDate = iso;
  task.completed = false;
  saveState();
  renderAll();
  showToast(`Moved to ${formatShortDate(iso)}`);
}

function rewardAction({ xp = 0, drops = 0, petals = 0, stars = 0, reason = "reward", burst = false }) {
  rewardXp(xp);
  state.currencies.drops += drops;
  state.currencies.petals += petals;
  state.currencies.stars += stars;
  state.pet.xp += Math.round(xp * 0.8);
  if (state.sync.enabled) {
    state.sync.status = "Syncing";
    window.setTimeout(() => {
      state.sync.status = "Synced";
      state.sync.lastSync = Date.now();
      saveState();
      renderHeader();
    }, 700);
  } else {
    state.sync.status = "Offline";
  }
  checkAchievements();
  if (burst) {
    triggerRewardEffects(xp, reason);
  } else if (xp) {
    floatReward(`+${xp} XP`);
  }
  if (xp || drops || petals || stars) {
    showToast(rewardText({ xp, drops, petals, stars, reason }));
  }
}

function rewardXp(points) {
  state.stats.xp += points;
}

function feedPet(amount) {
  state.pet.careBonus = Math.min(100, state.pet.careBonus + amount);
  state.pet.needs.happiness = Math.min(100, state.pet.needs.happiness + Math.round(amount * 0.8));
  state.pet.needs.energy = Math.min(100, state.pet.needs.energy + Math.round(amount * 0.5));
  state.pet.needs.friendship = Math.min(100, state.pet.needs.friendship + Math.round(amount * 0.7));
}

function checkAchievements() {
  achievementDefinitions.forEach((achievement) => {
    if (state.claimedAchievements.includes(achievement.id) || !achievement.test(state)) return;
    state.claimedAchievements.push(achievement.id);
    if (achievement.id === "accessory") {
      unlockCosmetic("accessories", "Ribbon");
    }
    state.currencies.petals += 3;
    state.stats.xp += 15;
    floatReward("Achievement unlocked");
  });
}

function claimDailyGift() {
  if (state.pet.lastGiftDate === todayIso()) {
    showToast("Daily gift already claimed");
    return;
  }
  state.pet.lastGiftDate = todayIso();
  unlockCosmetic("backgrounds", "Cozy Bedroom");
  rewardAction({ xp: 30, drops: 10, petals: 8, stars: 1, reason: "daily gift", burst: true });
  saveState();
  renderAll();
}

function applyDailyLogin() {
  state.analytics.opens += 1;
  if (state.pet.lastGiftDate !== todayIso()) {
    state.sync.status = "Synced";
  }
  saveState();
}

function triggerRewardEffects(xp, reason) {
  if (state.settings.haptics && navigator.vibrate) navigator.vibrate(18);
  if (state.settings.sounds) playRewardSound();
  floatReward(`+${xp} XP ${reason}`);
  for (let index = 0; index < 24; index += 1) {
    const particle = document.createElement("i");
    particle.className = "confetti";
    particle.style.setProperty("--x", `${Math.random() * 180 - 90}px`);
    particle.style.setProperty("--delay", `${Math.random() * 0.18}s`);
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.background = ["var(--accent)", "var(--mint)", "var(--gold)", "var(--blue)"][index % 4];
    els.effectsLayer.append(particle);
  }
}

function floatReward(text) {
  const reward = document.createElement("strong");
  reward.className = "floating-reward";
  reward.textContent = text;
  els.effectsLayer.append(reward);
}

function playRewardSound() {
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(660, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(980, context.currentTime + 0.12);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.22);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.24);
  } catch (error) {
    state.settings.sounds = false;
  }
}

function rewardText({ xp, drops, petals, stars, reason }) {
  const parts = [];
  if (xp) parts.push(`+${xp} XP`);
  if (drops) parts.push(`+${drops} drops`);
  if (petals) parts.push(`+${petals} petals`);
  if (stars) parts.push(`+${stars} stars`);
  return `${parts.join(" ")} for ${reason}`;
}

function markStudyActivity() {
  const today = todayIso();
  const last = state.stats.lastStudyDate;
  if (last === today) return;
  if (last && daysBetween(last, today) === 1) {
    state.stats.streak += 1;
  } else {
    state.stats.streak = 1;
  }
  state.stats.lastStudyDate = today;
}

function setupDoodlePad() {
  const canvas = els.doodlePad;
  const ctx = canvas.getContext("2d");
  let drawing = false;

  resizeCanvasToDisplay(canvas, ctx);
  window.addEventListener("resize", refreshDoodleCanvas);

  canvas.addEventListener("pointerdown", (event) => {
    drawing = true;
    canvas.setPointerCapture(event.pointerId);
    const point = canvasPoint(canvas, event);
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!drawing) return;
    const point = canvasPoint(canvas, event);
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue("--accent-strong").trim();
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
  });

  canvas.addEventListener("pointerup", () => {
    drawing = false;
  });
  canvas.addEventListener("pointercancel", () => {
    drawing = false;
  });
}

function refreshDoodleCanvas() {
  resizeCanvasToDisplay(els.doodlePad, els.doodlePad.getContext("2d"));
}

function resizeCanvasToDisplay(canvas, ctx) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  canvas.width = Math.max(1, Math.round(rect.width * window.devicePixelRatio));
  canvas.height = Math.max(1, Math.round(rect.height * window.devicePixelRatio));
  ctx.putImageData(image, 0, 0);
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

function clearDoodle() {
  const canvas = els.doodlePad;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function insertDoodle() {
  const dataUrl = els.doodlePad.toDataURL("image/png");
  document.execCommand("insertHTML", false, `<img src="${dataUrl}" alt="Handwritten note" />`);
  saveActiveNote();
  clearDoodle();
}

function copyShareText() {
  const text = `${state.brand}: ${state.stats.streak} day study streak. ${state.stats.xp} XP and still blooming.`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(
      () => showToast("Share text copied"),
      () => fallbackCopy(text)
    );
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const input = document.createElement("textarea");
  input.value = text;
  input.setAttribute("readonly", "true");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.append(input);
  input.select();
  document.execCommand("copy");
  input.remove();
  showToast("Share text copied");
}

function renderCurrencyStack() {
  els.currencyStack.innerHTML = "";
  [
    { label: "Water Drops", value: state.currencies.drops },
    { label: "Petals", value: state.currencies.petals },
    { label: "Stars", value: state.currencies.stars }
  ].forEach((currency) => {
    const item = document.createElement("article");
    item.className = "currency-card";
    item.innerHTML = `<span>${currency.label}</span><strong>${currency.value}</strong>`;
    els.currencyStack.append(item);
  });
}

function currentMotivation() {
  const index = Math.floor(Date.now() / 7000) % motivationMessages.length;
  return motivationMessages[index];
}

function rotateMotivation() {
  window.setInterval(() => {
    const message = currentMotivation();
    els.motivationPill.textContent = message;
    els.dailyMotivation.textContent = message;
  }, 7000);
}

function getPetName() {
  return state.pet.customName || petNames[state.pet.type] || "Mochi";
}

function getPetStage(xp) {
  if (xp >= 900) return "Legendary";
  if (xp >= 450) return "Adult";
  if (xp >= 150) return "Young";
  return "Baby";
}

function petMood() {
  const average = Math.round((state.pet.needs.happiness + state.pet.needs.energy + state.pet.needs.friendship) / 3);
  if (average >= 80) return "Thriving";
  if (average >= 55) return "Cozy";
  return "Needs care";
}

function petDecorHtml() {
  return `
    <span class="pet-ear left"></span>
    <span class="pet-ear right"></span>
    <span class="pet-hat">${escapeHtml(shortCosmetic(state.pet.customization.hat))}</span>
    <span class="pet-accessory">${escapeHtml(shortCosmetic(state.pet.customization.accessory))}</span>
  `;
}

function shortCosmetic(value) {
  return String(value || "").split(" ").map((word) => word[0]).join("").slice(0, 2);
}

function nextAssignmentTitle() {
  const task = state.tasks
    .filter((item) => !item.completed)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
  return task ? task.title : "Clear";
}

function updateFlashcard(correct) {
  const card = state.flashcards.find((item) => item.id === state.activeFlashcardId);
  if (!card) return;
  card.reviewed += 1;
  if (correct) {
    card.correct += 1;
    card.box = Math.min(5, card.box + 1);
    rewardAction({ xp: 10, drops: 2, petals: 1, stars: 0, reason: "flashcard review", burst: false });
  } else {
    card.box = 1;
    showToast("Card moved to box 1");
  }
  saveState();
  renderStudy();
  renderHeader();
}

function quizQuestions() {
  return [
    {
      type: "Multiple choice",
      prompt: "Which study method schedules harder cards sooner?",
      options: ["Spaced repetition", "Cramming", "Copying notes"],
      answer: "Spaced repetition",
      feedback: "Great for long-term memory."
    },
    {
      type: "True/false",
      prompt: "Breaking a large assignment into steps reduces planning friction.",
      options: ["True", "False"],
      answer: "True",
      feedback: "Small steps make tasks easier to start."
    },
    {
      type: "Fill blank",
      prompt: "A weighted grade multiplies each score by its ____.",
      options: ["category weight", "color", "due date"],
      answer: "category weight",
      feedback: "Weight controls the impact on the final grade."
    }
  ];
}

function generateStudyGuideFromNotes() {
  const note = getActiveNote();
  const text = stripHtml(note?.html || "Review the current unit and practice weak spots.");
  const title = note?.title || "Generated Study Guide";
  state.studyGuides.unshift({
    id: uid(),
    subject: note?.folder || "General",
    title: `${title} Guide`,
    summary: summarizeText(text),
    progress: 10
  });
  rewardAction({ xp: 15, drops: 2, petals: 2, stars: 0, reason: "study guide", burst: false });
  saveState();
  renderStudy();
}

function summarizeText(text) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "Add notes, identify key concepts, then practice retrieval questions.";
  return `${clean.slice(0, 135)}${clean.length > 135 ? "..." : ""}`;
}

function runAiAssistant(mode) {
  const input = els.aiInput.value.trim() || stripHtml(getActiveNote()?.html || "");
  const clean = summarizeText(input);
  const outputs = {
    summary: `<strong>Clean summary</strong><p>${escapeHtml(clean)}</p><ul><li>Key concept: active recall</li><li>Important term: review cycle</li></ul>`,
    cards: `<strong>Generated flashcards</strong><p>1. What is the main idea? 2. Which term should be memorized? 3. What example proves it?</p>`,
    quiz: `<strong>Practice test</strong><p>Multiple choice, true/false, and fill-in prompts generated from your notes.</p>`,
    plan: `<strong>Personalized plan</strong><p>Split the material across 3 short sessions, then do a mixed review the night before the test.</p>`
  };
  els.aiOutput.innerHTML = outputs[mode] || outputs.summary;
  rewardAction({ xp: 8, drops: 0, petals: 1, stars: 0, reason: "study assist", burst: false });
  saveState();
  renderHeader();
}

function detectAssignmentFromFile(file) {
  const name = file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ").trim();
  const subject = subjectOrder.find((subject) => name.toLowerCase().includes(subject.toLowerCase())) || "Life";
  const dueDate = toIso(addDays(parseIsoLocal(todayIso()), 3));
  return {
    title: titleCase(name || "Scanned Assignment"),
    subject,
    dueDate,
    instructions: file.type === "application/pdf" ? "PDF uploaded. Review pages for instructions before saving." : "Image uploaded. Check detected title, subject, and due date."
  };
}

function saveScannerDraft() {
  if (!state.scannerDraft) return;
  addDetectedEntry(state.scannerDraft);
  state.scannerDraft = null;
  rewardAction({ xp: 12, drops: 2, petals: 1, stars: 0, reason: "homework scanned", burst: false });
  saveState();
  renderAll();
}

function parseSyllabusText(text) {
  const lines = text.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const results = [];
  const datePattern = /\b(?:\d{4}[\/-]\d{1,2}[\/-]\d{1,2}|\d{1,2}[\/-]\d{1,2}(?:[\/-]\d{2,4})?)\b/;
  lines.forEach((line, index) => {
    const match = line.match(datePattern);
    const dueDate = match ? normalizeDetectedDate(match) : toIso(addDays(parseIsoLocal(todayIso()), index + 7));
    const subject = subjectOrder.find((item) => line.toLowerCase().includes(item.toLowerCase())) || "Life";
    results.push({
      title: titleCase(line.replace(datePattern, "").slice(0, 58).trim() || `Syllabus item ${index + 1}`),
      subject,
      dueDate,
      instructions: "Detected from syllabus import. Review before saving."
    });
  });
  return results.slice(0, 8);
}

function saveSyllabusDraft() {
  if (!state.syllabusDraft.length) return;
  state.syllabusDraft.forEach(addDetectedEntry);
  rewardAction({ xp: 20, drops: 4, petals: 3, stars: 1, reason: "syllabus imported", burst: true });
  state.syllabusDraft = [];
  els.syllabusInput.value = "";
  saveState();
  renderAll();
}

function addDetectedEntry(entry) {
  const id = uid();
  state.tasks.push({
    id,
    title: entry.title,
    subject: entry.subject,
    dueDate: entry.dueDate,
    priority: "medium",
    recurring: "none",
    completed: false,
    rewarded: false,
    estimate: 30
  });
  state.events.push({ id: uid(), title: entry.title, subject: entry.subject, date: entry.dueDate, time: "09:00", type: "assignment" });
  state.reminders.push({ id: uid(), title: `${entry.title} due soon`, date: entry.dueDate, time: "08:00" });
}

function placeRoomItem(item) {
  state.room.placed.push({
    id: uid(),
    ...item,
    x: 12 + Math.round(Math.random() * 70),
    y: 18 + Math.round(Math.random() * 62)
  });
  rewardAction({ xp: 4, drops: 0, petals: 0, stars: 0, reason: "room decorated", burst: false });
  saveState();
  renderPetRoom();
}

function removeRoomItem(id) {
  state.room.placed = state.room.placed.filter((item) => item.id !== id);
  saveState();
  renderPetRoom();
}

function toggleMarketplaceFavorite(id) {
  const set = new Set(state.marketplace.favorites);
  if (set.has(id)) set.delete(id);
  else set.add(id);
  state.marketplace.favorites = [...set];
  saveState();
  renderMarketplace();
}

function downloadMarketplaceTheme(id) {
  const theme = marketplaceThemes.find((item) => item.id === id);
  if (!theme) return;
  if (!state.marketplace.downloaded.includes(id)) {
    state.marketplace.downloaded.push(id);
    state.analytics.marketplaceDownloads += 1;
  }
  if (!state.customThemes.some((item) => item.id === `market-${id}`)) {
    state.customThemes.push({
      id: `market-${id}`,
      name: theme.name,
      swatches: theme.colors,
      vars: createThemeVarsFromColors(theme.colors)
    });
  }
  state.theme = `market-${id}`;
  rewardAction({ xp: 6, drops: 0, petals: 1, stars: 0, reason: "theme downloaded", burst: false });
  saveState();
  renderAll();
}

function publishCurrentTheme() {
  state.analytics.premiumViews += 1;
  const theme = [...themes, ...state.customThemes].find((item) => item.id === state.theme);
  if (theme && !state.marketplace.published.includes(theme.id)) {
    state.marketplace.published.push(theme.id);
  }
  rewardAction({ xp: 10, drops: 0, petals: 2, stars: 1, reason: "theme published", burst: false });
  saveState();
  renderRewards();
  renderProfile();
}

function exportShareCard() {
  const text = els.shareStudio.textContent.trim().replace(/\s+/g, " ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920"><rect width="1080" height="1920" rx="80" fill="${themeMetaColor(state.theme)}"/><text x="90" y="260" fill="white" font-size="58" font-family="Avenir Next">${escapeSvg(state.brand)}</text><text x="90" y="520" fill="white" font-size="104" font-family="Avenir Next" font-weight="800">${escapeSvg(text.slice(0, 42))}</text><text x="90" y="1700" fill="white" font-size="46" font-family="Avenir Next">Made with Study Blossom</text></svg>`;
  const blob = new Blob([svg], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `study-blossom-${els.shareFormatSelect.value}.svg`;
  link.click();
  URL.revokeObjectURL(url);
  state.analytics.sharedCards += 1;
  rewardAction({ xp: 8, drops: 0, petals: 2, stars: 0, reason: "share card", burst: false });
  saveState();
  renderRewards();
  renderProfile();
}

function createThemeVarsFromColors(colors) {
  const [primary, background, accent] = colors;
  return {
    "--bg": background,
    "--bg-band": mixHex(background, primary, 0.22),
    "--surface": "#ffffff",
    "--surface-strong": mixHex(background, primary, 0.12),
    "--text": "#2f2732",
    "--muted": "#75606c",
    "--line": mixHex(background, "#2f2732", 0.14),
    "--accent": primary,
    "--accent-strong": accent,
    "--accent-soft": mixHex(background, primary, 0.3),
    "--mint": "#8fcfb7",
    "--gold": "#e6b85c",
    "--blue": "#6ca6d9",
    "--danger": "#d95656"
  };
}

function gradeTrend(average) {
  if (average >= 90) return "Excellent";
  if (average >= 80) return "Healthy";
  if (average >= 70) return "Watch";
  return "Needs focus";
}

function renderAchievementsInto(container, detailed) {
  container.innerHTML = "";
  achievementDefinitions.forEach((achievement) => {
    const unlocked = achievement.test(state);
    const card = document.createElement("article");
    card.className = `achievement ${unlocked ? "is-unlocked" : ""}`;
    card.innerHTML = `
      <strong>${achievement.title}</strong>
      <span>${unlocked ? achievement.reward : "Locked"}</span>
      ${detailed ? `<em>${state.claimedAchievements.includes(achievement.id) ? "Claimed" : "In progress"}</em>` : ""}
    `;
    container.append(card);
  });
}

function insertSticker(sticker) {
  if (document.querySelector("#notes-view").classList.contains("is-active")) {
    document.execCommand("insertHTML", false, `<span class="note-sticker">${escapeHtml(sticker)}</span>&nbsp;`);
    saveActiveNote();
  }
  rewardAction({ xp: 3, drops: 0, petals: 0, stars: 0, reason: "sticker placed", burst: false });
  showToast(`${sticker} sticker ready`);
}

function unlockCosmetic(type, item) {
  if (!state.pet.inventory[type]) return;
  if (!state.pet.inventory[type].includes(item)) state.pet.inventory[type].push(item);
}

function createThemeVars(data) {
  const primary = String(data.get("primary"));
  const secondary = String(data.get("secondary"));
  const accent = String(data.get("accent"));
  const bg = String(data.get("background"));
  const text = String(data.get("text"));
  return {
    "--bg": bg,
    "--bg-band": mixHex(bg, secondary, 0.35),
    "--surface": "#ffffff",
    "--surface-strong": mixHex(bg, primary, 0.12),
    "--text": text,
    "--muted": mixHex(text, bg, 0.45),
    "--line": mixHex(bg, text, 0.16),
    "--accent": primary,
    "--accent-strong": accent,
    "--accent-soft": mixHex(bg, primary, 0.28),
    "--mint": secondary,
    "--gold": "#e6b85c",
    "--blue": "#6ca6d9",
    "--danger": "#d95656"
  };
}

function mixHex(a, b, amount) {
  const ac = hexToRgb(a);
  const bc = hexToRgb(b);
  const mix = ac.map((value, index) => Math.round(value * (1 - amount) + bc[index] * amount));
  return `#${mix.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [0, 2, 4].map((index) => parseInt(clean.slice(index, index + 2), 16));
}

function chip(text, variant = "") {
  const span = document.createElement("span");
  span.className = `chip ${variant}`;
  span.textContent = text;
  return span;
}

function emptyState(text) {
  const div = document.createElement("div");
  div.className = "empty-state";
  div.innerHTML = `
    <span class="empty-art" aria-hidden="true"><svg><use href="#icon-flower"></use></svg></span>
    <strong>${escapeHtml(text)}</strong>
    <em>Ready when you are.</em>
  `;
  return div;
}

function tasksForToday() {
  const today = todayIso();
  return state.tasks.filter((task) => task.dueDate <= today);
}

function getOverdueTasks() {
  const today = todayIso();
  return state.tasks.filter((task) => !task.completed && task.dueDate < today);
}

function itemsForDate(iso) {
  return [
    ...state.tasks.filter((task) => task.dueDate === iso).map((task) => ({ title: task.title, subject: task.subject })),
    ...state.events.filter((event) => event.date === iso).map((event) => ({ title: event.title, subject: event.subject }))
  ];
}

function filterTasks(tasks) {
  const term = searchTerm();
  if (!term) return tasks;
  return tasks.filter((task) => `${task.title} ${task.subject} ${task.priority}`.toLowerCase().includes(term));
}

function searchTerm() {
  return els.globalSearch.value.trim().toLowerCase();
}

function completionPercent(tasks) {
  if (!tasks.length) return 0;
  return Math.round((tasks.filter((task) => task.completed).length / tasks.length) * 100);
}

function sortTasks(a, b) {
  const priorityWeight = { high: 0, medium: 1, low: 2 };
  if (a.completed !== b.completed) return a.completed ? 1 : -1;
  if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
  return (priorityWeight[a.priority] ?? 9) - (priorityWeight[b.priority] ?? 9);
}

function estimateFromPriority(priority) {
  return { high: 45, medium: 30, low: 20 }[priority] || 25;
}

function getLevel() {
  return getLevelInfo().level;
}

function getNextLevelXp() {
  return getLevelInfo().next - state.stats.xp;
}

function getLevelProgress() {
  const info = getLevelInfo();
  return Math.round(((state.stats.xp - info.current) / (info.next - info.current)) * 100);
}

function getLevelInfo() {
  let level = 1;
  let current = 0;
  let next = 100;
  while (state.stats.xp >= next) {
    level += 1;
    current = next;
    next += Math.round(100 * Math.pow(1.5, level - 1));
  }
  return { level, current, next };
}

function safeSubject(subject) {
  return subjectOrder.includes(subject) ? subject : "Life";
}

function formatLongDate(date) {
  return date.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
}

function formatShortDate(iso) {
  const diff = daysFromToday(iso);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  return parseIsoLocal(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function normalizeDetectedDate(match) {
  const currentYear = new Date().getFullYear();
  const parts = match[0].split(/[\/-]/).map(Number);
  const yearFirst = String(parts[0]).length === 4;
  const month = yearFirst ? parts[1] : parts[0];
  const day = yearFirst ? parts[2] : parts[1];
  const rawYear = yearFirst ? parts[0] : parts[2];
  const year = rawYear ? Number(String(rawYear).padStart(4, "20")) : currentYear;
  return toIso(new Date(year, month - 1, day));
}

function titleCase(value) {
  return String(value)
    .toLowerCase()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function relativeTime(timestamp) {
  const minutes = Math.max(0, Math.round((Date.now() - timestamp) / 60000));
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

function daysFromToday(iso) {
  return daysBetween(todayIso(), iso);
}

function daysBetween(aIso, bIso) {
  const a = parseIsoLocal(aIso);
  const b = parseIsoLocal(bIso);
  return Math.round((stripTime(b) - stripTime(a)) / DAY_MS);
}

function stripTime(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function parseIsoLocal(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function todayIso() {
  return toIso(new Date());
}

function toIso(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function uid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeSvg(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

function stripHtml(value) {
  const div = document.createElement("div");
  div.innerHTML = value;
  return div.textContent || div.innerText || "";
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    els.toast.classList.remove("is-visible");
  }, 1800);
}
