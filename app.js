/* -------------------------------------------------------------
 * app.js - GATE DA Study Calendar & Tracker Engine
 * ------------------------------------------------------------- */

// Study Plan Configuration
const SUBJECT_BLOCKS = [
  {
    id: "la",
    name: "Linear Algebra",
    start: "2026-06-01", // Represented in calendar starting early June
    end: "2026-06-30",
    color: "#10b981", // Emerald
    colorRgb: "16, 185, 129",
    desc: "Matrices, Linear Systems, Eigenvalues & Eigenvectors",
    syllabus: [
      "Systems of linear equations",
      "Matrices, determinants, and matrix rank",
      "Vector spaces, linear independence, basis",
      "Eigenvalues and eigenvectors",
      "LU decomposition, Singular Value Decomposition (SVD)"
    ]
  },
  {
    id: "mock-analysis",
    name: "Mock Analysis",
    start: "2026-07-02",
    end: "2026-07-02",
    color: "#3b82f6", // Blue
    colorRgb: "59, 130, 246",
    desc: "Analysis of diagnostic mock test & preparation baseline",
    syllabus: [
      "Analyze strengths and weaknesses",
      "Identify target score card and baseline metrics",
      "Log diagnostic mistakes and error log structure"
    ]
  },
  {
    id: "pdsa",
    name: "PDSA",
    start: "2026-07-03",
    end: "2026-07-25",
    color: "#06b6d4", // Cyan
    colorRgb: "6, 182, 212",
    desc: "Programming in Python, Data Structures & Algorithms",
    syllabus: [
      "Programming in Python (syntax, basics)",
      "Basic data structures: stacks, queues, linked lists, trees, hash tables",
      "Search and sorting algorithms",
      "Algorithm design: Divide & conquer, greedy, dynamic programming",
      "Time and space complexity analysis"
    ]
  },
  {
    id: "dbms",
    name: "DBMS + Data Warehousing",
    start: "2026-07-27",
    end: "2026-08-13",
    color: "#f59e0b", // Amber
    colorRgb: "245, 158, 11",
    desc: "ER Model, Relational Algebra, SQL, Normalization, DWH Basics",
    syllabus: [
      "ER-model and Relational model mapping",
      "Relational algebra and tuple calculus",
      "SQL queries and integrity constraints",
      "Normalization and Functional Dependencies (1NF, 2NF, 3NF, BCNF)",
      "Data warehousing: schemas, dimensions, OLAP operations"
    ]
  },
  {
    id: "calc",
    name: "Calculus & Optimization",
    start: "2026-08-15",
    end: "2026-09-04",
    color: "#ec4899", // Pink
    colorRgb: "236, 72, 153",
    desc: "Limits, Continuity, Derivatives, Maxima/Minima, Optimization",
    syllabus: [
      "Single-variable functions, limits, continuity, differentiability",
      "Mean value theorems, evaluation of definite/improper integrals",
      "Partial derivatives, total derivative, maxima and minima",
      "Vector calculus: gradient, directional derivative",
      "Matrix calculus, optimization of single/multi-variable functions"
    ]
  },
  {
    id: "ai",
    name: "AI + Aptitude",
    start: "2026-09-06",
    end: "2026-09-16",
    color: "#e11d48", // Rose
    colorRgb: "225, 29, 72",
    desc: "Search algorithms (Heuristic, Adversarial), General Aptitude",
    syllabus: [
      "Informed & Uninformed search algorithms",
      "Adversarial search: minimax, alpha-beta pruning",
      "Quantitative Aptitude & numerical estimation",
      "Logical reasoning and verbal ability practice"
    ]
  },
  {
    id: "stats",
    name: "Probability & Statistics",
    start: "2026-09-18",
    end: "2026-10-18",
    color: "#8b5cf6", // Purple/Violet
    colorRgb: "139, 92, 246",
    desc: "Conditional Prob, Random Variables, Distributions, Estimation & Testing",
    syllabus: [
      "Permutations & combinations, conditional probability, Bayes' theorem",
      "Discrete & continuous random variables, CDF, PDF, mean, variance",
      "Standard distributions: Binomial, Poisson, Normal, Exponential, Chi-squared, t-distribution",
      "Correlation, regression, joint & conditional distributions",
      "Estimation: unbiased estimators, MLE, confidence intervals, hypothesis testing"
    ]
  },
  {
    id: "ml",
    name: "Machine Learning",
    start: "2026-10-20",
    end: "2026-11-15",
    color: "#14b8a6", // Teal
    colorRgb: "20, 184, 166",
    desc: "Linear/Logistic Regression, SVM, Decision Trees, Clustering, PCA, Neural Networks",
    syllabus: [
      "Supervised learning: Linear and Logistic regression, SVMs",
      "Decision Trees, Random Forests, Naive Bayes",
      "Unsupervised learning: K-means and Hierarchical clustering",
      "Dimensionality reduction: Principal Component Analysis (PCA)",
      "Neural networks: Multi-layer Perceptrons (MLP) basics"
    ]
  },
  {
    id: "revision",
    name: "Revision Phase",
    start: "2026-11-17",
    end: "2026-12-28",
    color: "#6366f1", // Indigo
    colorRgb: "99, 102, 241",
    desc: "Formula revision, PYQs, Mock analysis & Full length exams",
    syllabus: [
      "Solve standard PYQs (GATE DA 2024 onwards)",
      "Take weekly full-length mock tests (minimum 10 mocks)",
      "Revise formula notebooks & cheat sheets",
      "Focus review of weak/danger-zone subjects using error log"
    ]
  }
];

// Leave Blocks Configuration
const LEAVES = [
  {
    start: "2026-07-01",
    end: "2026-07-01",
    name: "Linear Algebra: Rest Day",
    subjectId: "la",
    subjectName: "Linear Algebra"
  },
  {
    start: "2026-07-26",
    end: "2026-07-26",
    name: "PDSA: Rest Day",
    subjectId: "pdsa",
    subjectName: "PDSA"
  },
  {
    start: "2026-08-14",
    end: "2026-08-14",
    name: "DBMS: Rest Day",
    subjectId: "dbms",
    subjectName: "DBMS + Data Warehousing"
  },
  {
    start: "2026-09-05",
    end: "2026-09-05",
    name: "Calculus: Rest Day",
    subjectId: "calc",
    subjectName: "Calculus & Optimization"
  },
  {
    start: "2026-09-17",
    end: "2026-09-17",
    name: "AI: Rest Day",
    subjectId: "ai",
    subjectName: "AI + Aptitude"
  },
  {
    start: "2026-09-04",
    end: "2026-09-08",
    name: "Krishna Janmashtami / Family Function",
    subjectId: "calc",
    subjectName: "Calculus & Optimization"
  },
  {
    start: "2026-10-19",
    end: "2026-10-19",
    name: "Probability & Statistics: Rest Day",
    subjectId: "stats",
    subjectName: "Probability & Statistics"
  },
  {
    start: "2026-11-16",
    end: "2026-11-16",
    name: "Machine Learning: Rest Day",
    subjectId: "ml",
    subjectName: "Machine Learning"
  }
];

// Target GATE exam date (Standard Sunday morning of Feb 2027)
const GATE_EXAM_DATE = new Date("2027-02-07T09:00:00");

// LocalStorage key
const STORAGE_KEY = "gate_da_tracker_data";

// Initial Tracker State
let state = {
  notes: {}, // Key: YYYY-MM-DD -> { notes: "", topics: "", focus: 5, status: "not-started" }
  mockCompleted: 0,
  revisionChecklist: {
    "rev-pyq": false,
    "rev-mock": false,
    "rev-weak": false,
    "rev-formula": false,
    "rev-fulllength": false,
    "rev-errorlog": false
  },
  subjectRevisionStatus: {
    la: "not-started",
    pdsa: "not-started",
    dbms: "not-started",
    calc: "not-started",
    ai: "not-started",
    stats: "not-started",
    ml: "not-started"
  }
};

// Global variables
let activeModalDate = null;

// Initialize app on load
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  initCountdown();
  setupEventListeners();
  renderDashboard();
});

// PWA Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('[PWA] Service Worker registered scope:', reg.scope))
      .catch(err => console.error('[PWA] Service Worker registration failed:', err));
  });
}

// PWA Install Prompt Controller
let deferredPrompt = null;
const installBtn = document.getElementById("btn-install-app");

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent mobile browsers from triggering automatic prompts
  e.preventDefault();
  // Cache the install prompt event
  deferredPrompt = e;
  // Make the install button visible
  if (installBtn) {
    installBtn.classList.remove('hidden');
  }
});

if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    // Trigger standard browser install overlay
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`[PWA] Install user choice outcome: ${outcome}`);
    // Clear prompt state and hide button
    deferredPrompt = null;
    installBtn.classList.add('hidden');
  });
}

window.addEventListener('appinstalled', (e) => {
  console.log('[PWA] Application successfully installed.');
  if (installBtn) {
    installBtn.classList.add('hidden');
  }
  deferredPrompt = null;
});

// Load state from local storage
function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
      
      // Sync DOM revision checkboxes
      Object.keys(state.revisionChecklist).forEach(id => {
        const cb = document.getElementById(id);
        if (cb) cb.checked = state.revisionChecklist[id];
      });

      // Sync DOM revision dropdowns
      Object.keys(state.subjectRevisionStatus).forEach(sub => {
        const select = document.querySelector(`.status-select[data-subject="${sub}"]`);
        if (select) select.value = state.subjectRevisionStatus[sub];
      });

      // Sync mock counter text
      const mockVal = document.getElementById("val-mock-completed");
      if (mockVal) mockVal.textContent = state.mockCompleted;

    } catch (e) {
      console.error("Failed to parse saved state", e);
    }
  }
}

// Save state to local storage
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Set up UI Event Listeners
function setupEventListeners() {
  // Tab view switching
  const btnCalendar = document.getElementById("btn-calendar-view");
  const btnTimeline = document.getElementById("btn-timeline-view");
  const viewCalendar = document.getElementById("calendar-view-container");
  const viewTimeline = document.getElementById("timeline-view-container");

  btnCalendar.addEventListener("click", () => {
    btnCalendar.classList.add("active");
    btnTimeline.classList.remove("active");
    viewCalendar.classList.add("active");
    viewTimeline.classList.remove("active");
  });

  btnTimeline.addEventListener("click", () => {
    btnTimeline.classList.add("active");
    btnCalendar.classList.remove("active");
    viewTimeline.classList.add("active");
    viewCalendar.classList.remove("active");
  });

  // Mock Counter Events
  document.getElementById("btn-mock-minus").addEventListener("click", () => {
    if (state.mockCompleted > 0) {
      state.mockCompleted--;
      document.getElementById("val-mock-completed").textContent = state.mockCompleted;
      saveState();
    }
  });

  document.getElementById("btn-mock-plus").addEventListener("click", () => {
    state.mockCompleted++;
    document.getElementById("val-mock-completed").textContent = state.mockCompleted;
    saveState();
  });

  // Revision Checkboxes
  Object.keys(state.revisionChecklist).forEach(id => {
    const cb = document.getElementById(id);
    if (cb) {
      cb.addEventListener("change", (e) => {
        state.revisionChecklist[id] = e.target.checked;
        saveState();
      });
    }
  });

  // Subject Revision Status Dropdowns
  document.querySelectorAll(".status-select").forEach(select => {
    select.addEventListener("change", (e) => {
      const sub = e.target.dataset.subject;
      state.subjectRevisionStatus[sub] = e.target.value;
      saveState();
    });
  });

  // Notes Modal actions
  document.getElementById("btn-close-modal").addEventListener("click", closeModal);
  document.getElementById("btn-cancel-modal").addEventListener("click", closeModal);
  document.getElementById("btn-save-modal").addEventListener("click", saveModalData);

  // Close modal when clicking backdrop
  document.getElementById("day-modal").addEventListener("click", (e) => {
    if (e.target.id === "day-modal") closeModal();
  });
}

// Countdown timer to Active Subject End Date
function initCountdown() {
  const labelEl = document.querySelector(".countdown-label");

  function updateTimer() {
    const now = new Date();
    const todayStr = formatDateStr(now);

    // Find active subject block whose end date hasn't passed
    let activeBlock = null;
    for (const sub of SUBJECT_BLOCKS) {
      if (todayStr <= sub.end) {
        activeBlock = sub;
        break;
      }
    }

    let targetDate = GATE_EXAM_DATE;
    let targetLabel = "COUNTDOWN TO GATE EXAM";

    if (activeBlock) {
      // Target is the end of the last day of the active block (23:59:59)
      const parts = activeBlock.end.split("-");
      targetDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 23, 59, 59);
      targetLabel = `COUNTDOWN TO ${activeBlock.name.toUpperCase()} END`;
    } else {
      targetLabel = "COUNTDOWN TO GATE EXAM";
    }

    if (labelEl && labelEl.textContent !== targetLabel) {
      labelEl.textContent = targetLabel;
    }

    const diff = targetDate - now;

    if (diff <= 0) {
      document.getElementById("cd-days").textContent = "00";
      document.getElementById("cd-hours").textContent = "00";
      document.getElementById("cd-mins").textContent = "00";
      document.getElementById("cd-secs").textContent = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("cd-days").textContent = String(days).padStart(2, '0');
    document.getElementById("cd-hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("cd-mins").textContent = String(mins).padStart(2, '0');
    document.getElementById("cd-secs").textContent = String(secs).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// Determine info and colors of a specific date
function getDayDetails(date) {
  const dateStr = formatDateStr(date);
  
  // 1. Check leave blocks first
  for (const leave of LEAVES) {
    if (dateStr >= leave.start && dateStr <= leave.end) {
      return {
        type: "leave",
        subjectId: leave.subjectId || null,
        subjectName: leave.subjectName || "Leave/Rest",
        label: leave.name,
        colorClass: "day-purple",
        borderColor: "#a855f7", // Purple accent
        colorRgb: "168, 85, 247",
        isStart: false
      };
    }
  }

  // 2. Check subject blocks
  for (const sub of SUBJECT_BLOCKS) {
    if (dateStr >= sub.start && dateStr <= sub.end) {
      const isStart = (dateStr === sub.start);
      // If it is the revision block, handle revision properties
      if (sub.id === "revision") {
        return {
          type: "revision",
          subjectId: sub.id,
          subjectName: sub.name,
          label: "Revision Phase",
          colorClass: "day-purple",
          borderColor: sub.color,
          colorRgb: sub.colorRgb,
          isStart: isStart
        };
      }

      // Calculate relative placement for Danger Zone (last 2 days) & Test Day (last 1 day)
      const startDate = parseDate(sub.start);
      const endDate = parseDate(sub.end);
      
      const totalDays = Math.round((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      const currentDayDiff = Math.round((date - startDate) / (1000 * 60 * 60 * 24));

      // Subject Test Day = Last 1 day
      if (currentDayDiff === totalDays - 1) {
        return {
          type: "test",
          subjectId: sub.id,
          subjectName: sub.name,
          label: `${sub.name}: Subject Test`,
          colorClass: "day-blue",
          borderColor: sub.color,
          colorRgb: sub.colorRgb,
          isStart: isStart
        };
      }
      
      // Danger / Buffer Zone = Last 2 days before test
      if (currentDayDiff === totalDays - 2 || currentDayDiff === totalDays - 3) {
        return {
          type: "danger",
          subjectId: sub.id,
          subjectName: sub.name,
          label: `${sub.name}: Danger Zone`,
          colorClass: "day-orange",
          borderColor: sub.color,
          colorRgb: sub.colorRgb,
          isStart: isStart
        };
      }

      // Normal study days
      return {
        type: "study",
        subjectId: sub.id,
        subjectName: sub.name,
        label: `${sub.name}: Study Day`,
        colorClass: "day-green",
        borderColor: sub.color,
        colorRgb: sub.colorRgb,
        isStart: isStart
      };
    }
  }

  // Default empty day
  return {
    type: "empty",
    subjectId: null,
    subjectName: "",
    label: "",
    colorClass: "day-empty",
    borderColor: "transparent",
    colorRgb: "100, 116, 139",
    isStart: false
  };
}

// Check if a day is completed (passed today or manually checked as completed)
function isDayCompleted(date, dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // If it's in the past (before today), mark as completed automatically
  if (date < today) {
    return true;
  }

  // If there is manual input marked as completed, use that
  if (state.notes[dateStr] && state.notes[dateStr].status === "completed") {
    return true;
  }

  return false;
}

// Generate complete metrics and update widgets
function updateMetrics() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Get dynamic dates from SUBJECT_BLOCKS config
  const firstBlock = SUBJECT_BLOCKS[0];
  const lastStudyBlock = SUBJECT_BLOCKS.find(sub => sub.id === "ml");
  const revisionBlock = SUBJECT_BLOCKS.find(sub => sub.id === "revision");

  const startTracker = parseDate(firstBlock.start);
  const endTracker = parseDate(revisionBlock.end);
  const endSyllabus = parseDate(lastStudyBlock.end);
  const startRevision = parseDate(revisionBlock.start);
  const endRevision = parseDate(revisionBlock.end);

  const totalSyllabusDays = Math.round((endSyllabus - startTracker) / (1000 * 60 * 60 * 24)) + 1;

  let syllabusDaysPassed = 0;
  let totalDaysPassed = 0;
  let totalDaysRemaining = 0;

  // Iterate from dynamic start to end of schedule
  let current = new Date(startTracker);
  while (current <= endTracker) {
    const currentStr = formatDateStr(current);
    const completed = isDayCompleted(current, currentStr);

    if (current <= endSyllabus) {
      if (completed) {
        syllabusDaysPassed++;
      }
    }

    if (completed) {
      totalDaysPassed++;
    } else {
      totalDaysRemaining++;
    }

    current.setDate(current.getDate() + 1);
  }

  // Syllabus Completion Percentage
  const syllabusPercent = Math.min(Math.round((syllabusDaysPassed / totalSyllabusDays) * 100), 100);
  document.getElementById("val-completion-percentage").textContent = `${syllabusPercent}%`;
  document.getElementById("fill-completion-percentage").style.width = `${syllabusPercent}%`;

  // Subjects Completed & Remaining
  let completedSubjects = 0;
  let remainingSubjects = 0;
  SUBJECT_BLOCKS.forEach(sub => {
    if (sub.id === "revision") return; // exclude revision phase from subject count
    const endD = parseDate(sub.end);
    if (endD < today) {
      completedSubjects++;
    } else {
      remainingSubjects++;
    }
  });

  document.getElementById("val-subjects-status").textContent = `${completedSubjects} Completed / ${remainingSubjects} Remaining`;
  document.getElementById("val-subjects-subtext").textContent = `Linear Algebra + 7 main syllabus blocks`;

  // Study Days status
  document.getElementById("val-days-status").textContent = `${totalDaysPassed} Completed / ${totalDaysRemaining} Remaining`;
  document.getElementById("val-days-subtext").textContent = `Days completed: automatically logs past days & manual checkmarks`;

  // Update total revision days in UI
  const totalRevisionDays = Math.round((endRevision - startRevision) / (1000 * 60 * 60 * 24)) + 1;
  const totalRevDaysEl = document.getElementById("val-total-revision-days");
  if (totalRevDaysEl) {
    totalRevDaysEl.textContent = totalRevisionDays;
  }

  // Dynamically update completion dates and revision phase in sidebar card
  const syllabusDateEl = document.getElementById("sidebar-syllabus-completion-date");
  if (syllabusDateEl) {
    syllabusDateEl.textContent = formatTimelineDate(endSyllabus);
  }

  const revisionDatesEl = document.getElementById("sidebar-revision-phase-dates");
  if (revisionDatesEl) {
    revisionDatesEl.textContent = `${formatSummaryDate(startRevision)} – ${formatTimelineDate(endRevision)}`;
  }

  let revisionDaysRemaining = 0;
  if (today < startRevision) {
    revisionDaysRemaining = totalRevisionDays;
  } else if (today > endRevision) {
    revisionDaysRemaining = 0;
  } else {
    revisionDaysRemaining = Math.round((endRevision - today) / (1000 * 60 * 60 * 24)) + 1;
  }

  document.getElementById("val-remaining-revision-days").textContent = revisionDaysRemaining;
}

// Render Calendar Month grids
function renderCalendar() {
  const container = document.getElementById("calendar-view-container");
  container.innerHTML = ""; // Clear existing grid

  const gridWrapper = document.createElement("div");
  gridWrapper.className = "calendar-month-grid";

  // List of months to render (June 2026 to December 2026)
  const months = [
    { year: 2026, month: 5, name: "June 2026" },
    { year: 2026, month: 6, name: "July 2026" },
    { year: 2026, month: 7, name: "August 2026" },
    { year: 2026, month: 8, name: "September 2026" },
    { year: 2026, month: 9, name: "October 2026" },
    { year: 2026, month: 10, name: "November 2026" },
    { year: 2026, month: 11, name: "December 2026" }
  ];

  months.forEach(m => {
    const card = document.createElement("div");
    card.className = "month-card";

    const title = document.createElement("div");
    title.className = "month-title";
    title.textContent = m.name;
    card.appendChild(title);

    // Weekdays headers
    const wkHeader = document.createElement("div");
    wkHeader.className = "weekday-header";
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach(day => {
      const el = document.createElement("div");
      el.textContent = day;
      wkHeader.appendChild(el);
    });
    card.appendChild(wkHeader);

    // Days grid
    const daysGrid = document.createElement("div");
    daysGrid.className = "days-grid";

    const firstDay = new Date(m.year, m.month, 1);
    const startOffset = firstDay.getDay();
    const daysInMonth = new Date(m.year, m.month + 1, 0).getDate();

    // Empty offset days
    for (let i = 0; i < startOffset; i++) {
      const emptyCell = document.createElement("div");
      emptyCell.className = "day-cell empty";
      daysGrid.appendChild(emptyCell);
    }

    // Populate calendar cells
    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(m.year, m.month, day);
      const cellDateStr = formatDateStr(cellDate);
      const details = getDayDetails(cellDate);
      const completed = isDayCompleted(cellDate, cellDateStr);

      const dayCell = document.createElement("div");
      dayCell.className = `day-cell ${details.colorClass}`;
      dayCell.style.borderLeft = `3px solid ${details.borderColor}`;

      // Set custom subject color properties for dynamic CSS gradients
      if (details.colorRgb) {
        dayCell.style.setProperty('--subject-color', details.borderColor);
        dayCell.style.setProperty('--subject-color-rgb', details.colorRgb);
      }

      // Highlight subject starting day
      if (details.isStart) {
        dayCell.classList.add("day-start");
        const startBadge = document.createElement("span");
        startBadge.className = "day-start-badge";
        startBadge.textContent = "🚀 START";
        dayCell.appendChild(startBadge);
      }

      // Highlight today's date
      const systemTodayStr = formatDateStr(new Date());
      if (cellDateStr === systemTodayStr) {
        dayCell.classList.add("day-today");
      }

      // Mark as completed
      if (completed) {
        dayCell.classList.add("day-completed");
      }

      // Note Indicator
      if (state.notes[cellDateStr] && (state.notes[cellDateStr].notes || state.notes[cellDateStr].topics)) {
        dayCell.classList.add("has-note");
      }

      // Day Number
      const numSpan = document.createElement("span");
      numSpan.className = "day-num";
      numSpan.textContent = day;
      dayCell.appendChild(numSpan);

      // Short Label (e.g. subject initial or leave label)
      const labelSpan = document.createElement("span");
      labelSpan.className = "day-label";
      
      if (details.type === "leave") {
        labelSpan.textContent = details.label.includes("Rest") ? "Rest" : "Leave";
      } else if (details.type === "test") {
        labelSpan.textContent = "Test";
      } else if (details.type === "danger") {
        labelSpan.textContent = "Danger";
      } else if (details.subjectName) {
        labelSpan.textContent = details.subjectName.split(" ")[0]; // First word of subject
      }

      dayCell.appendChild(labelSpan);

      // Click event
      dayCell.addEventListener("click", () => openModal(cellDate, details));

      daysGrid.appendChild(dayCell);
    }

    card.appendChild(daysGrid);
    gridWrapper.appendChild(card);
  });

  container.appendChild(gridWrapper);
}

// Render timeline view
function renderTimeline() {
  const track = document.getElementById("timeline-track-content");
  track.innerHTML = ""; // Clear existing timeline

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  SUBJECT_BLOCKS.forEach(sub => {
    const startDate = parseDate(sub.start);
    const endDate = parseDate(sub.end);
    const totalDays = Math.round((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

    const timelineItem = document.createElement("div");
    timelineItem.className = "timeline-item";

    // Set active or completed class based on current date
    if (today >= startDate && today <= endDate) {
      timelineItem.classList.add("active");
    } else if (today > endDate) {
      timelineItem.classList.add("completed");
    }

    // Header Info
    const header = document.createElement("div");
    header.className = "timeline-item-header";

    const subjectTitle = document.createElement("div");
    subjectTitle.className = "timeline-subject";
    subjectTitle.textContent = sub.name;
    header.appendChild(subjectTitle);

    const datesSpan = document.createElement("div");
    datesSpan.className = "timeline-dates";
    datesSpan.textContent = `${formatTimelineDate(startDate)} – ${formatTimelineDate(endDate)} (${totalDays} Days)`;
    header.appendChild(datesSpan);

    timelineItem.appendChild(header);

    // Subject description
    const desc = document.createElement("div");
    desc.className = "timeline-desc";
    desc.textContent = sub.desc;
    timelineItem.appendChild(desc);

    // Visual segment distribution bar
    const barFlow = document.createElement("div");
    barFlow.className = "timeline-bar-flow";

    if (sub.id === "revision" || sub.id === "mock-analysis") {
      // Revision Phase and Mock analysis are uniformly colored
      const segment = document.createElement("div");
      segment.className = "flow-section leave";
      segment.style.width = "100%";
      barFlow.appendChild(segment);
    } else {
      // standard subjects have Study, Danger, and Test zones
      const testDays = 1;
      const dangerDays = 2; // Every subject has a 2-day buffer/danger zone before the test
      const studyDays = totalDays - testDays - dangerDays;

      // Study days segment (Green)
      if (studyDays > 0) {
        const segStudy = document.createElement("div");
        segStudy.className = "flow-section normal";
        segStudy.style.width = `${(studyDays / totalDays) * 100}%`;
        barFlow.appendChild(segStudy);
      }

      // Danger days segment (Orange)
      if (dangerDays > 0) {
        const segDanger = document.createElement("div");
        segDanger.className = "flow-section danger";
        segDanger.style.width = `${(dangerDays / totalDays) * 100}%`;
        barFlow.appendChild(segDanger);
      }

      // Test day segment (Blue)
      const segTest = document.createElement("div");
      segTest.className = "flow-section test";
      segTest.style.width = `${(testDays / totalDays) * 100}%`;
      barFlow.appendChild(segTest);
    }

    timelineItem.appendChild(barFlow);

    // Timeline labels detail row
    const detailsRow = document.createElement("div");
    detailsRow.className = "timeline-details";

    if (sub.id !== "revision" && sub.id !== "mock-analysis") {
      const dangerDays = 2;
      detailsRow.innerHTML = `
        <div class="timeline-detail-item">
          <span class="color-dot bg-green"></span>
          <span>Study Phase: ${totalDays - 1 - dangerDays} days</span>
        </div>
        <div class="timeline-detail-item">
          <span class="color-dot bg-orange"></span>
          <span>Danger Zone: Last 2 days</span>
        </div>
        <div class="timeline-detail-item">
          <span class="color-dot bg-blue"></span>
          <span>Subject Test: Last 1 day</span>
        </div>
      `;
    } else if (sub.id === "revision") {
      detailsRow.innerHTML = `
        <div class="timeline-detail-item">
          <span class="color-dot bg-purple"></span>
          <span>Comprehensive mock testing, PYQ solving, & focus revisions</span>
        </div>
      `;
    } else {
      detailsRow.innerHTML = `
        <div class="timeline-detail-item">
          <span class="color-dot bg-blue"></span>
          <span>Diagnostic Mock & analysis buffer day</span>
        </div>
      `;
    }

    timelineItem.appendChild(detailsRow);
    track.appendChild(timelineItem);
  });
}

// Generate weekly progress summaries list
function renderWeeklySummaries() {
  const container = document.getElementById("weekly-summaries-list");
  container.innerHTML = ""; // Clear existing list

  const firstBlock = SUBJECT_BLOCKS[0];
  const revisionBlock = SUBJECT_BLOCKS.find(sub => sub.id === "revision");

  const startTracker = parseDate(firstBlock.start);
  const endTracker = parseDate(revisionBlock.end);
  
  let current = new Date(startTracker);
  let weekNum = 1;

  while (current <= endTracker) {
    const weekStart = new Date(current);
    const weekEnd = new Date(current);
    weekEnd.setDate(weekEnd.getDate() + 6);

    // bound end date to 11 Dec 2026
    if (weekEnd > endTracker) {
      weekEnd.setTime(endTracker.getTime());
    }

    // Calculate details for this week
    let completedDays = 0;
    let daysInWeek = 0;
    let weekNotes = [];
    let weekTopics = [];

    let tempDate = new Date(weekStart);
    while (tempDate <= weekEnd) {
      daysInWeek++;
      const dateStr = formatDateStr(tempDate);
      const completed = isDayCompleted(tempDate, dateStr);

      if (completed) completedDays++;

      if (state.notes[dateStr]) {
        if (state.notes[dateStr].notes) weekNotes.push(state.notes[dateStr].notes);
        if (state.notes[dateStr].topics) weekTopics.push(state.notes[dateStr].topics);
      }

      tempDate.setDate(tempDate.getDate() + 1);
    }

    // Only render the week if it has started, or render all weeks as placeholders
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const weekItem = document.createElement("div");
    weekItem.className = "weekly-summary-item";

    const header = document.createElement("div");
    header.className = "weekly-header-row";
    header.innerHTML = `
      <span>Week ${weekNum}</span>
      <span>${formatSummaryDate(weekStart)} - ${formatSummaryDate(weekEnd)}</span>
    `;
    weekItem.appendChild(header);

    const stats = document.createElement("div");
    stats.className = "weekly-stats-row";
    stats.innerHTML = `
      <span>Completed: <strong>${completedDays}/${daysInWeek} Days</strong></span>
      <span>Progress: <strong>${Math.round((completedDays / daysInWeek) * 100)}%</strong></span>
    `;
    weekItem.appendChild(stats);

    const notesRow = document.createElement("div");
    notesRow.className = "weekly-notes-row";
    if (weekTopics.length > 0) {
      notesRow.textContent = `Covered: ${weekTopics.join(", ")}`;
    } else if (weekStart > today) {
      notesRow.textContent = "Schedules upcoming...";
    } else {
      notesRow.textContent = "No logs written for this week yet.";
    }
    weekItem.appendChild(notesRow);

    container.appendChild(weekItem);

    // increment by a full week
    current.setDate(current.getDate() + 7);
    weekNum++;
  }
}

// Render whole application dashboards
function renderDashboard() {
  updateMetrics();
  renderCalendar();
  renderTimeline();
  renderWeeklySummaries();
}

// Open date logs input modal
function openModal(date, details) {
  activeModalDate = formatDateStr(date);
  
  const modal = document.getElementById("day-modal");
  const modalTitle = document.getElementById("modal-date-title");
  const modalBadge = document.getElementById("modal-subject-badge");
  
  const notesInput = document.getElementById("modal-notes-input");
  const topicsInput = document.getElementById("modal-topics-input");
  const focusSelect = document.getElementById("modal-focus-select");
  const statusSelect = document.getElementById("modal-status-select");

  // Format title
  modalTitle.textContent = formatModalDate(date);
  
  // Set badge name and background
  modalBadge.textContent = details.label || "No Subject Assigned";
  modalBadge.style.backgroundColor = details.borderColor;

  // Render syllabus checklist if this is the start day of a subject block
  const syllabusSection = document.getElementById("modal-syllabus-section");
  const syllabusList = document.getElementById("modal-syllabus-list");
  if (details.isStart && details.subjectId) {
    const sub = SUBJECT_BLOCKS.find(s => s.id === details.subjectId);
    if (sub && sub.syllabus && sub.syllabus.length > 0) {
      syllabusList.innerHTML = "";
      sub.syllabus.forEach(topic => {
        const li = document.createElement("li");
        li.textContent = topic;
        syllabusList.appendChild(li);
      });
      syllabusSection.classList.remove("hidden");
      syllabusSection.style.borderColor = details.borderColor;
      syllabusSection.style.setProperty('--color-cyan', details.borderColor);
    } else {
      syllabusSection.classList.add("hidden");
    }
  } else {
    syllabusSection.classList.add("hidden");
  }

  // Retrieve saved data for this day
  const dayData = state.notes[activeModalDate] || {
    notes: "",
    topics: "",
    focus: 5,
    status: isDayCompleted(date, activeModalDate) ? "completed" : "not-started"
  };

  notesInput.value = dayData.notes || "";
  topicsInput.value = dayData.topics || "";
  focusSelect.value = dayData.focus || 5;
  statusSelect.value = dayData.status || "not-started";

  modal.classList.add("active");
}

// Close date logs input modal
function closeModal() {
  const modal = document.getElementById("day-modal");
  modal.classList.remove("active");
  activeModalDate = null;
}

// Save modal input data to LocalStorage
function saveModalData() {
  if (!activeModalDate) return;

  const notesInput = document.getElementById("modal-notes-input");
  const topicsInput = document.getElementById("modal-topics-input");
  const focusSelect = document.getElementById("modal-focus-select");
  const statusSelect = document.getElementById("modal-status-select");

  state.notes[activeModalDate] = {
    notes: notesInput.value.trim(),
    topics: topicsInput.value.trim(),
    focus: parseInt(focusSelect.value),
    status: statusSelect.value
  };

  saveState();
  closeModal();
  renderDashboard();
}

/* -------------------------------------------------------------
 * Utility Date Formatting and Calculations Helper Methods
 * ------------------------------------------------------------- */

// Parse date from YYYY-MM-DD
function parseDate(dateStr) {
  const parts = dateStr.split("-");
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

// Format Date object to YYYY-MM-DD string
function formatDateStr(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Format date for timeline label (e.g. 22 Jun 2026)
function formatTimelineDate(date) {
  const months = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];
  const d = date.getDate();
  const m = date.getMonth(); // 0 is January, 5 is June
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${monthNames[m]} ${date.getFullYear()}`;
}

// Format date for weekly summary card (e.g. 22 Jun)
function formatSummaryDate(date) {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${date.getDate()} ${monthNames[date.getMonth()]}`;
}

// Format date for modal header (e.g. Monday, 22 June 2026)
function formatModalDate(date) {
  const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  return `${weekdays[date.getDay()]}, ${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
}
