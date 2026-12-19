/*
 * Software Engineer · Modern Learning App Layer
 * - Home Hub: Continue Learning Hero, Daily Goal, Popular Lessons, 5 Career Tracks, Course Library
 * - Topbar HUD: Daily Goal, Streak, XP
 * - Learn Classroom: Interactive Note Tabs, Bookmarks, Personal Notes Scratchpad, Focus Mode, Sidebar Filter
 */
(function () {
  const A = window.SEApp;
  if (!A) return;
  const { state, DATA, LESSON_MAP, KEYS, escapeHtml: esc, readJson, writeJson, toast } = A;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const LK = {
    bookmarks: "se-bookmarks",
    dailyGoal: "se-daily-goal",
    dailyDone: "se-daily-done",
    userNotes: "se-user-notes"
  };

  const bookmarks = new Set(readJson(LK.bookmarks, []));
  const userNotes = readJson(LK.userNotes, {});

  const TRACKS = [
    {
      id: "backend",
      title: "Backend Engineer (Java & Spring)",
      desc: "Java 21, Spring Boot, Hibernate, SQL/NoSQL, Redis, Kafka, API Design & Production Patterns.",
      icon: "☕",
      bg: "var(--brand-soft)",
      modules: ["java", "spring-boot", "jpa-hibernate", "spring-cloud", "maven", "gradle", "testing", "dbms", "nosql", "api-design", "redis", "kafka", "rabbitmq", "elasticsearch", "rate-limiting", "security", "performance", "backend-patterns"]
    },
    {
      id: "devops",
      title: "DevOps, Cloud & SRE",
      desc: "Linux, Docker, Kubernetes Day-2, Terraform, Ansible, AWS/Azure/GCP, DevSecOps, Observability & SRE.",
      icon: "☁️",
      bg: "var(--sky)",
      modules: ["linux", "git", "cicd", "docker", "kubernetes", "terraform", "ansible", "aws", "azure", "gcp", "tomcat", "nginx", "devsecops", "logging", "prometheus", "grafana", "sre", "python", "devops-setup"]
    },
    {
      id: "dsa",
      title: "DSA & Coding Interviews",
      desc: "All 20 patterns & Blind 75 (~170 problems) with brute force vs optimal Java and animated dry runs.",
      icon: "🧩",
      bg: "var(--lavender)",
      modules: DATA.modules.filter((m) => m.category === "dsa").map((m) => m.id)
    },
    {
      id: "design",
      title: "System Design (LLD & HLD)",
      desc: "SOLID, all 23 GoF patterns, 28 machine-coding problems, and 6 full HLD case studies.",
      icon: "🏗️",
      bg: "var(--sage)",
      modules: ["lld", "lld-problems", "hld", "microservices", "api-design"]
    },
    {
      id: "projects",
      title: "Real-World Projects",
      desc: "Full Zepto clone architecture & interview defense plus 11 hands-on DevOps pipeline labs.",
      icon: "🚀",
      bg: "var(--peach)",
      modules: DATA.modules.filter((m) => m.category === "projects").map((m) => m.id)
    }
  ];

  const POPULAR_IDS = [
    { id: "hld/scalability", badge: "System Design", tone: "sage" },
    { id: "kubernetes/troubleshooting", badge: "DevOps", tone: "lavender" },
    { id: "dbms/zero-downtime-ddl", badge: "Databases", tone: "sky" },
    { id: "dsa-arrays-hashing/two-sum", badge: "DSA", tone: "peach" },
    { id: "zepto-flows/order-placement", badge: "Real Project", tone: "rose" },
    { id: "devsecops/oidc-keyless-cicd", badge: "DevSecOps", tone: "mint" }
  ];

  // ---------------------------------------------------------------------------
  // Helper: Streak, Daily Goal & XP
  // ---------------------------------------------------------------------------
  function pad(n) { return String(n).padStart(2, "0"); }
  function dayKey(d = new Date()) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }

  function getDailyGoal() {
    const n = Number(localStorage.getItem(LK.dailyGoal));
    return [1, 3, 5, 10].includes(n) ? n : 3;
  }

  function getTodayDoneCount() {
    const map = readJson(LK.dailyDone, {});
    return (map[dayKey()] || []).length;
  }

  function recordTodayCompletion(lessonId) {
    const map = readJson(LK.dailyDone, {});
    const k = dayKey();
    const list = new Set(map[k] || []);
    list.add(lessonId);
    map[k] = [...list];
    writeJson(LK.dailyDone, map);
  }

  function calcStats() {
    const act = readJson("se-activity", {});
    const d = new Date();
    if (!act[dayKey(d)]) d.setDate(d.getDate() - 1);
    let streak = 0;
    while (act[dayKey(d)]) { streak++; d.setDate(d.getDate() - 1); }

    const quizzes = readJson("se-quiz", {});
    const quizPassed = Object.values(quizzes).filter((q) => q && q.best >= 0.7).length;
    const lessonsDone = state.done.size;
    const practiced = state.practiced.size;
    const xp = lessonsDone * 50 + practiced * 15 + quizPassed * 30;
    const todayDone = getTodayDoneCount();
    const goal = getDailyGoal();
    return { streak, lessonsDone, practiced, quizPassed, xp, todayDone, goal };
  }

  // ---------------------------------------------------------------------------
  // 1. Topbar HUD: Daily Goal + Streak + XP
  // ---------------------------------------------------------------------------
  const topActions = $(".top-actions");
  const hud = document.createElement("div");
  hud.className = "lms-hud";
  hud.innerHTML = `
    <button class="lms-stat-pill is-goal" id="lms-goal-pill" title="Today's study goal">🎯 <span id="lms-goal-val">0/3</span></button>
    <button class="lms-stat-pill is-streak" id="lms-streak-pill" title="View your activity & streak">🔥 <span id="lms-streak-val">0d</span></button>
    <button class="lms-stat-pill is-xp" id="lms-xp-pill" title="XP earned from lessons, quizzes & practice">⚡ <span id="lms-xp-val">0 XP</span></button>
  `;
  if (topActions) topActions.parentElement.insertBefore(hud, topActions);

  function refreshHud() {
    const s = calcStats();
    const gv = $("#lms-goal-val");
    const sv = $("#lms-streak-val");
    const xv = $("#lms-xp-val");
    if (gv) gv.textContent = `${s.todayDone}/${s.goal}`;
    if (sv) sv.textContent = `${s.streak}d`;
    if (xv) xv.textContent = `${s.xp.toLocaleString()} XP`;
  }
  refreshHud();

  $("#lms-goal-pill")?.addEventListener("click", () => showHome(true));
  $("#lms-streak-pill")?.addEventListener("click", () => A.switchTab("progress"));
  $("#lms-xp-pill")?.addEventListener("click", () => A.switchTab("progress"));

  // ---------------------------------------------------------------------------
  // 2. Sidebar Course Library: Collapsible Category Cards + Filter + Pills
  // ---------------------------------------------------------------------------
  const sidebarPanel = $(".sidebar-panel");
  const courseTree = $("#course-tree");
  let sbFilterMode = "all";
  let sbQuery = "";
  const openCats = new Set();

  const SB_CAT_ORDER = [
    "programming",
    "fundamentals",
    "dsa",
    "design",
    "process",
    "cloud",
    "backend",
    "observability",
    "interview",
    "projects"
  ];

  const SB_CAT_ICONS = {
    programming: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
    fundamentals: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="13" y2="16"/></svg>`,
    dsa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/><line x1="11" y1="7" x2="7" y2="16"/><line x1="13" y1="7" x2="17" y2="16"/></svg>`,
    design: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4a2 2 0 0 1 2 2V14"/><path d="M6.5 10v4a2 2 0 0 0 2 2H14"/></svg>`,
    process: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-15.5-6.3L3 8"/><polyline points="3 3 3 8 8 8"/><path d="M3 12a9 9 0 0 0 15.5 6.3L21 16"/><polyline points="21 21 21 16 16 16"/></svg>`,
    cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a5 5 0 1 1 1.1-9.88A6 6 0 0 1 21 12.5a4.5 4.5 0 0 1-3.5 6.5Z"/></svg>`,
    backend: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><line x1="7" y1="7.5" x2="7.01" y2="7.5"/><line x1="7" y1="16.5" x2="7.01" y2="16.5"/></svg>`,
    observability: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 20 9 4 6 12 2 12"/></svg>`,
    interview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="3" y1="12" x2="21" y2="12"/></svg>`,
    projects: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
  };

  const CHEV_SVG = `<svg class="lms-cat-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;

  function buildSidebarCategoryCards() {
    if (!courseTree) return;
    // If already wrapped (no loose top-level .mod-group), just update active/filter states
    const topModGroups = Array.from(courseTree.children).filter((el) => el.classList.contains("mod-group"));
    if (topModGroups.length === 0 && courseTree.querySelector(".lms-cat-card")) {
      return;
    }

    const modMap = Object.fromEntries(DATA.modules.map((m) => [m.id, m]));
    const buckets = new Map();

    const addToBucket = (catId, title, node) => {
      if (!buckets.has(catId)) buckets.set(catId, { id: catId, title, nodes: [] });
      buckets.get(catId).nodes.push(node);
    };

    topModGroups.forEach((g) => {
      const mod = modMap[g.dataset.modId];
      if (mod) {
        addToBucket(mod.category, mod.categoryTitle || mod.category, g);
      } else if (g.classList.contains("mod-parent")) {
        // Parent folder like __dsa__ or __projects__ — unwrap its direct children into the category card
        const firstInner = g.querySelector(".mod-group:not(.mod-parent)");
        const innerMod = firstInner ? modMap[firstInner.dataset.modId] : null;
        const catId = innerMod ? innerMod.category : "projects";
        const catTitle = innerMod ? (innerMod.categoryTitle || catId) : "Projects";
        const kidsWrap = g.querySelector(":scope > .mod-children");
        if (kidsWrap) {
          Array.from(kidsWrap.children).forEach((child) => addToBucket(catId, catTitle, child));
        }
        g.remove();
      }
    });

    // Clear any stale cards and insert ordered category cards
    courseTree.querySelectorAll(".lms-cat-card, .lms-sb-cat").forEach((el) => el.remove());

    const orderedKeys = [
      ...SB_CAT_ORDER.filter((k) => buckets.has(k)),
      ...Array.from(buckets.keys()).filter((k) => !SB_CAT_ORDER.includes(k))
    ];

    const activeModId = state.lessonId && LESSON_MAP[state.lessonId] ? LESSON_MAP[state.lessonId].moduleId : null;
    const activeCat = activeModId && modMap[activeModId] ? modMap[activeModId].category : null;

    const frag = document.createDocumentFragment();
    orderedKeys.forEach((catId) => {
      const b = buckets.get(catId);
      const catMods = DATA.modules.filter((m) => m.category === catId);
      const totalLessons = catMods.reduce((s, m) => s + m.lessonIds.length, 0);
      const doneLessons = catMods.reduce((s, m) => s + m.lessonIds.filter((id) => state.done.has(id)).length, 0);
      const isOpen = openCats.has(catId);

      const card = document.createElement("div");
      card.className = "lms-cat-card" + (isOpen ? " open" : "") + (catId === activeCat ? " has-active" : "");
      card.dataset.cat = catId;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lms-cat-card-btn";
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.title = `${b.title} · ${doneLessons}/${totalLessons} completed`;
      btn.innerHTML = `
        <span class="lms-cat-icon">${SB_CAT_ICONS[catId] || SB_CAT_ICONS.fundamentals}</span>
        <span class="lms-cat-title">${esc(b.title)}</span>
        <span class="lms-cat-count">${totalLessons}</span>
        ${CHEV_SVG}
      `;
      btn.addEventListener("click", () => {
        const nowOpen = !card.classList.contains("open");
        card.classList.toggle("open", nowOpen);
        btn.setAttribute("aria-expanded", String(nowOpen));
        if (nowOpen) openCats.add(catId);
        else openCats.delete(catId);
      });

      const body = document.createElement("div");
      body.className = "lms-cat-body";
      b.nodes.forEach((node) => body.appendChild(node));

      card.appendChild(btn);
      card.appendChild(body);
      frag.appendChild(card);
    });

    courseTree.appendChild(frag);
  }

  function applySidebarFilter() {
    if (!courseTree) return;
    buildSidebarCategoryCards();
    const q = sbQuery.trim().toLowerCase();
    const modMap = Object.fromEntries(DATA.modules.map((m) => [m.id, m]));
    const activeModId = state.lessonId && LESSON_MAP[state.lessonId] ? LESSON_MAP[state.lessonId].moduleId : null;
    const activeCat = activeModId && modMap[activeModId] ? modMap[activeModId].category : null;

    $$("#course-tree .lms-cat-card").forEach((card) => {
      const catId = card.dataset.cat;
      card.classList.toggle("has-active", catId === activeCat);
      const catMatchesQuery = q && (card.querySelector(".lms-cat-title")?.textContent.toLowerCase().includes(q));
      let visibleCount = 0;

      card.querySelectorAll(".mod-group:not(.mod-parent)").forEach((g) => {
        const mod = modMap[g.dataset.modId];
        const textMatch = !q || catMatchesQuery || g.textContent.toLowerCase().includes(q);
        let modeMatch = true;
        if (mod && sbFilterMode === "saved") {
          modeMatch = mod.lessonIds.some((id) => bookmarks.has(id));
        } else if (mod && sbFilterMode === "todo") {
          modeMatch = mod.lessonIds.some((id) => !state.done.has(id));
        }
        const show = textMatch && modeMatch;
        g.style.display = show ? "" : "none";
        if (show) visibleCount++;
      });

      // Also show/hide nested group folders (e.g. Zepto inside Projects)
      card.querySelectorAll(".mod-group.mod-parent").forEach((pg) => {
        const hasVisibleChild = Array.from(pg.querySelectorAll(".mod-group:not(.mod-parent)")).some((c) => c.style.display !== "none");
        pg.style.display = hasVisibleChild ? "" : "none";
      });

      card.style.display = visibleCount > 0 ? "" : "none";
      const autoExpand = (q.length > 0 || sbFilterMode === "saved") && visibleCount > 0;
      const shouldOpen = autoExpand || openCats.has(catId);
      card.classList.toggle("open", shouldOpen);
      const btn = card.querySelector(".lms-cat-card-btn");
      if (btn) btn.setAttribute("aria-expanded", String(shouldOpen));
    });
  }

  if (sidebarPanel && courseTree) {
    const searchWrap = document.createElement("div");
    searchWrap.className = "lms-sb-search-wrap";
    searchWrap.innerHTML = `<svg class="lms-sb-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;

    const inp = document.createElement("input");
    inp.type = "search";
    inp.className = "lms-sidebar-filter";
    inp.placeholder = "Filter library...";
    inp.setAttribute("aria-label", "Filter library");
    searchWrap.appendChild(inp);
    sidebarPanel.insertBefore(searchWrap, courseTree);

    const pills = document.createElement("div");
    pills.className = "lms-sb-pills";
    pills.innerHTML = `
      <button class="lms-sb-pill active" data-sbm="all">All</button>
      <button class="lms-sb-pill" data-sbm="todo">To do</button>
      <button class="lms-sb-pill" data-sbm="saved">★ Saved</button>
    `;
    sidebarPanel.insertBefore(pills, courseTree);

    inp.addEventListener("input", () => { sbQuery = inp.value; applySidebarFilter(); });
    pills.querySelectorAll(".lms-sb-pill").forEach((b) => {
      b.addEventListener("click", () => {
        sbFilterMode = b.dataset.sbm;
        pills.querySelectorAll(".lms-sb-pill").forEach((x) => x.classList.toggle("active", x === b));
        applySidebarFilter();
      });
    });

    // Re-wrap & re-apply filter whenever app.js re-renders #course-tree
    let sbBusy = false;
    new MutationObserver(() => {
      if (sbBusy) return;
      sbBusy = true;
      applySidebarFilter();
      sbBusy = false;
    }).observe(courseTree, { childList: true });
    setTimeout(() => { sbBusy = true; applySidebarFilter(); sbBusy = false; }, 120);
  }

  // ---------------------------------------------------------------------------
  // 3. Lesson Header: Clean 2-tier layout (Meta inline + Bookmark/Complete/Focus)
  // ---------------------------------------------------------------------------
  const stageHeader = $(".stage-header");
  const badgeRow = $("#badge-row");
  let inlineMeta = null;
  if (stageHeader && badgeRow) {
    inlineMeta = document.createElement("div");
    inlineMeta.className = "lms-meta-inline";
    stageHeader.appendChild(inlineMeta);
    const syncBadges = () => { inlineMeta.innerHTML = badgeRow.innerHTML; };
    new MutationObserver(syncBadges).observe(badgeRow, { childList: true, subtree: true });
    setTimeout(syncBadges, 120);
  }

  const stageMeta = $(".stage-meta-row");
  if (stageMeta) {
    const actions = document.createElement("div");
    actions.className = "lms-lesson-actions";
    actions.innerHTML = `
      <button class="btn btn-sm" id="lms-save-btn" title="Bookmark this lesson for quick review">☆ Save</button>
      <button class="btn btn-sm" id="lms-mark-done" title="Mark this lesson complete (+50 XP)">○ Complete</button>
      <button class="btn btn-sm" id="lms-focus-btn" title="Toggle distraction-free focus mode">⤢ Focus</button>
    `;
    stageMeta.appendChild(actions);

    const syncButtons = () => {
      if (!state.lessonId) return;
      const doneBtn = $("#lms-mark-done");
      const saveBtn = $("#lms-save-btn");
      if (doneBtn) {
        const done = state.done.has(state.lessonId);
        doneBtn.textContent = done ? "✓ Completed" : "○ Complete";
        doneBtn.classList.toggle("btn-success", done);
      }
      if (saveBtn) {
        const saved = bookmarks.has(state.lessonId);
        saveBtn.textContent = saved ? "★ Saved" : "☆ Save";
        saveBtn.classList.toggle("is-saved", saved);
      }
      syncScratchpad();
    };

    $("#lms-save-btn").addEventListener("click", () => {
      if (!state.lessonId) return;
      if (bookmarks.has(state.lessonId)) {
        bookmarks.delete(state.lessonId);
        toast("Removed from Saved");
      } else {
        bookmarks.add(state.lessonId);
        toast("★ Saved to bookmarks");
      }
      writeJson(LK.bookmarks, [...bookmarks]);
      syncButtons();
      applySidebarFilter();
    });

    $("#lms-mark-done").addEventListener("click", () => {
      if (!state.lessonId) return;
      if (state.done.has(state.lessonId)) {
        state.done.delete(state.lessonId);
        toast("Marked as incomplete");
      } else {
        state.done.add(state.lessonId);
        recordTodayCompletion(state.lessonId);
        const s = calcStats();
        toast(s.todayDone === s.goal ? `🎉 Daily goal hit (${s.todayDone}/${s.goal})! +50 XP` : "Lesson completed! +50 XP");
      }
      writeJson(KEYS.done, [...state.done]);
      syncButtons();
      refreshHud();
      if ($("#view-home") && !$("#view-home").classList.contains("hidden")) renderHome();
    });

    $("#lms-focus-btn").addEventListener("click", () => {
      const on = document.body.classList.toggle("lms-focus");
      $("#lms-focus-btn").textContent = on ? "⤡ Exit Focus" : "⤢ Focus";
    });

    const titleEl = $("#lesson-title");
    if (titleEl) {
      new MutationObserver(() => { syncButtons(); refreshHud(); }).observe(titleEl, { childList: true, characterData: true, subtree: true });
    }
    setTimeout(syncButtons, 200);
  }

  // ---------------------------------------------------------------------------
  // 4. Interactive Section Tabs inside Notes Card + Personal Scratchpad
  // ---------------------------------------------------------------------------
  const notesCard = $(".notes-card");
  const mdEl = $("#md-content");

  function tabBucketForHeading(hText) {
    const t = (hText || "").toLowerCase();
    if (/small example|hands-on|real project|full command|code|dry run|java|brute force|optimal/.test(t)) return "code";
    if (/common mistake|quick revision|pitfall|watch out|recap|summary/.test(t)) return "revision";
    if (/interview|question/.test(t)) return "interview";
    return "concept";
  }

  function enhanceNotesWithTabs() {
    if (!mdEl || mdEl.dataset.tabbed === "1") return;
    const h2s = Array.from(mdEl.children).filter((el) => el.tagName === "H2");
    if (h2s.length < 3) return; // keep simple pages untouched

    mdEl.dataset.tabbed = "1";
    const buckets = { concept: [], code: [], revision: [], interview: [] };
    const topNodes = []; // anything before first H2 (e.g. rev-wrap checklist, h1, quote)
    let cur = null;

    Array.from(mdEl.childNodes).forEach((node) => {
      if (node.nodeType === 1 && node.tagName === "H2") {
        cur = tabBucketForHeading(node.textContent);
        buckets[cur].push(node);
      } else if (!cur) {
        topNodes.push(node);
      } else {
        buckets[cur].push(node);
      }
    });

    // Only build tabs if at least 2 distinct buckets have content
    const nonEmpty = Object.entries(buckets).filter(([, arr]) => arr.length > 0);
    if (nonEmpty.length < 2) return;

    const TAB_META = [
      { id: "concept", label: "📖 Concept & Analogy" },
      { id: "code", label: "💻 Code & Project" },
      { id: "revision", label: "⚠️ Pitfalls & Revision" },
      { id: "interview", label: "🎯 Interview Q&A" },
      { id: "all", label: "📄 Full Page" }
    ];

    const bar = document.createElement("div");
    bar.className = "lms-note-tabs";

    const panesWrap = document.createElement("div");
    const paneEls = {};

    TAB_META.forEach((tm) => {
      if (tm.id !== "all" && !buckets[tm.id].length) return;
      const btn = document.createElement("button");
      btn.className = "lms-note-tab";
      btn.dataset.ntab = tm.id;
      btn.textContent = tm.label;
      bar.appendChild(btn);

      if (tm.id !== "all") {
        const pane = document.createElement("div");
        pane.className = "lms-note-pane";
        pane.dataset.npane = tm.id;
        buckets[tm.id].forEach((n) => pane.appendChild(n));
        panesWrap.appendChild(pane);
        paneEls[tm.id] = pane;
      }
    });

    mdEl.innerHTML = "";
    topNodes.forEach((n) => mdEl.appendChild(n));
    mdEl.appendChild(bar);
    mdEl.appendChild(panesWrap);

    const activate = (id) => {
      bar.querySelectorAll(".lms-note-tab").forEach((b) => b.classList.toggle("active", b.dataset.ntab === id));
      Object.entries(paneEls).forEach(([pid, p]) => {
        p.classList.toggle("active", id === "all" || pid === id);
      });
    };

    bar.querySelectorAll(".lms-note-tab").forEach((b) => {
      b.addEventListener("click", () => activate(b.dataset.ntab));
    });
    activate(nonEmpty[0][0]);
  }

  if (mdEl) {
    new MutationObserver(() => {
      // app.js replaces #md-content for every lesson, so the flag must be
      // cleared once our tab bar is gone, or only the first lesson gets tabs.
      if (mdEl.querySelector(":scope > .lms-note-tabs")) return;
      delete mdEl.dataset.tabbed;
      if (mdEl.querySelector("h2")) enhanceNotesWithTabs();
    }).observe(mdEl, { childList: true });
  }

  // Personal Scratchpad card right under Notes Card
  let scratchTextarea = null;
  let scratchStatus = null;
  if (notesCard && notesCard.parentElement) {
    const padCard = document.createElement("section");
    padCard.className = "lms-scratchpad";
    padCard.innerHTML = `
      <div class="lms-scratchpad-head">
        <span>📝 My Personal Notes (saved for this lesson)</span>
        <span class="eyebrow" id="lms-note-status">Auto-saved</span>
      </div>
      <textarea id="lms-note-input" placeholder="Jot down your own shortcut, interview example, or question to revisit later…"></textarea>
    `;
    notesCard.parentElement.insertBefore(padCard, notesCard.nextSibling);
    scratchTextarea = $("#lms-note-input");
    scratchStatus = $("#lms-note-status");

    let saveTimer = null;
    scratchTextarea.addEventListener("input", () => {
      if (!state.lessonId) return;
      if (scratchStatus) scratchStatus.textContent = "Saving…";
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        const val = scratchTextarea.value.trim();
        if (val) userNotes[state.lessonId] = scratchTextarea.value;
        else delete userNotes[state.lessonId];
        writeJson(LK.userNotes, userNotes);
        if (scratchStatus) scratchStatus.textContent = "Saved ✓";
      }, 300);
    });
  }

  function syncScratchpad() {
    if (!scratchTextarea || !state.lessonId) return;
    scratchTextarea.value = userNotes[state.lessonId] || "";
    if (scratchStatus) scratchStatus.textContent = userNotes[state.lessonId] ? "Saved ✓" : "Auto-saved";
  }

  // ---------------------------------------------------------------------------
  // 5. Home Learning Hub Tab & View (#view-home)
  // ---------------------------------------------------------------------------
  const topNav = $(".top-nav");
  const homeBtn = document.createElement("button");
  homeBtn.className = "nav-tab";
  homeBtn.dataset.tab = "home";
  homeBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
    <span class="tab-label">Home</span>
  `;
  if (topNav) topNav.insertBefore(homeBtn, topNav.firstChild);

  const homeView = document.createElement("section");
  homeView.id = "view-home";
  homeView.className = "lms-home hidden";
  const learnView = $("#view-learn");
  if (learnView && learnView.parentElement) {
    learnView.parentElement.insertBefore(homeView, learnView);
  }

  let selectedCat = "all";
  let homeQuery = "";

  function renderHome() {
    const s = calcStats();
    const totalLessons = DATA.lessons.length;
    const pctAll = totalLessons ? Math.round((s.lessonsDone / totalLessons) * 100) : 0;
    const goalPct = Math.min(100, Math.round((s.todayDone / Math.max(1, s.goal)) * 100));
    const lastId = localStorage.getItem(KEYS.lastLesson) || state.lessonId || "hld/scalability";
    const lastMeta = LESSON_MAP[lastId] || DATA.lessons[0];

    const catMap = new Map();
    DATA.modules.forEach((m) => {
      if (!catMap.has(m.category)) catMap.set(m.category, m.categoryTitle || m.category);
    });

    const visibleMods = DATA.modules.filter((m) => {
      if (selectedCat === "saved") {
        if (!m.lessonIds.some((id) => bookmarks.has(id))) return false;
      } else if (selectedCat !== "all" && m.category !== selectedCat) {
        return false;
      }
      if (homeQuery && !`${m.title} ${m.categoryTitle}`.toLowerCase().includes(homeQuery.toLowerCase())) return false;
      return true;
    });

    homeView.innerHTML = `
      <!-- Hero Continue Learning + Daily Goal -->
      <div class="lms-hero">
        <div>
          <div class="lms-hero-eyebrow">Interactive Backend + DevOps Academy</div>
          <h1>${s.lessonsDone > 0 ? "Welcome back — keep your streak alive!" : "Master Backend, DevOps & DSA interactively"}</h1>
          <p class="lms-hero-sub">
            ${lastMeta ? `Pick up where you left off: <strong>${esc(lastMeta.title)}</strong> (${esc(lastMeta.moduleTitle)} · ${esc(lastMeta.duration)})` : "791 animated step-by-step lessons with live diagrams, runnable code, flashcards and quizzes."}
          </p>
          <div class="lms-hero-actions">
            <button class="lms-btn-hero" id="lms-continue-btn">Continue Learning →</button>
            <button class="lms-btn-ghost" id="lms-review-btn">Review Flashcards</button>
            <button class="lms-btn-ghost" id="lms-practice-btn">Interview Practice</button>
          </div>
          <div class="lms-daily-goal">
            <span class="lms-daily-goal-text">${s.todayDone >= s.goal ? "🎉 Goal hit!" : "🎯 Today:"} ${s.todayDone} / ${s.goal}</span>
            <div class="lms-daily-bar"><i style="width:${goalPct}%"></i></div>
            <select class="lms-goal-select" id="lms-goal-select" title="Change daily lesson goal">
              ${[1, 3, 5, 10].map((g) => `<option value="${g}"${g === s.goal ? " selected" : ""}>${g}/day</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="lms-hero-stats">
          <div class="lms-kpi">
            <div class="lms-kpi-val">🔥 ${s.streak}d</div>
            <div class="lms-kpi-lbl">Current streak</div>
          </div>
          <div class="lms-kpi">
            <div class="lms-kpi-val">${s.lessonsDone} / ${totalLessons}</div>
            <div class="lms-kpi-lbl">Lessons completed (${pctAll}%)</div>
          </div>
          <div class="lms-kpi">
            <div class="lms-kpi-val">⚡ ${s.xp.toLocaleString()}</div>
            <div class="lms-kpi-lbl">Total XP earned</div>
          </div>
          <div class="lms-kpi">
            <div class="lms-kpi-val">★ ${bookmarks.size}</div>
            <div class="lms-kpi-lbl">Saved bookmarks</div>
          </div>
        </div>
      </div>

      <!-- Jump Right In: Popular Interactive Lessons -->
      <div>
        <div class="lms-sec-head">
          <div>
            <h2>Jump Right In</h2>
            <p>Six high-impact interactive lessons across System Design, DevOps, Databases, DSA &amp; Projects.</p>
          </div>
        </div>
        <div class="lms-popular-grid">
          ${POPULAR_IDS.map((p) => {
            const m = LESSON_MAP[p.id];
            if (!m) return "";
            const isDone = state.done.has(m.id);
            return `
              <button class="lms-pop-card" data-open-lesson="${esc(m.id)}">
                <span class="pill pill-${p.tone}">${esc(p.badge)}</span>
                <h4>${isDone ? "✓ " : ""}${esc(m.title)}</h4>
                <div class="lms-pop-meta">
                  <span>${esc(m.duration)} · ${m.stepCount} steps</span>
                  <span>Start →</span>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Structured Career Learning Tracks -->
      <div>
        <div class="lms-sec-head">
          <div>
            <h2>Learning Tracks</h2>
            <p>Follow a curated role path from fundamentals to production readiness.</p>
          </div>
        </div>
        <div class="lms-tracks">
          ${TRACKS.map((tr) => {
            const modSet = new Set(tr.modules);
            const tLessons = DATA.lessons.filter((l) => modSet.has(l.moduleId));
            const tDone = tLessons.filter((l) => state.done.has(l.id)).length;
            const tPct = tLessons.length ? Math.round((tDone / tLessons.length) * 100) : 0;
            const firstUnread = tLessons.find((l) => !state.done.has(l.id)) || tLessons[0];
            return `
              <button class="lms-track-card" data-open-lesson="${esc(firstUnread ? firstUnread.id : "java")}">
                <div class="lms-track-top">
                  <span class="lms-track-icon" style="background:${tr.bg}">${tr.icon}</span>
                  <span class="pill pill-lavender">${tr.modules.length} courses</span>
                </div>
                <h3>${esc(tr.title)}</h3>
                <p>${esc(tr.desc)}</p>
                <div class="lms-track-bar"><i style="width:${tPct}%"></i></div>
                <div class="lms-track-meta">
                  <span>${tDone} / ${tLessons.length} lessons (${tPct}%)</span>
                  <span>${tDone > 0 ? "Resume →" : "Start →"}</span>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Course Library -->
      <div>
        <div class="lms-sec-head">
          <div>
            <h2>Course Library (${DATA.modules.length} courses · ${totalLessons} lessons)</h2>
            <p>Jump straight into any topic — every lesson includes an animated workflow, tabbed notes, code, and interview Q&amp;As.</p>
          </div>
          <input type="search" class="filter-input" id="lms-home-search" placeholder="Filter courses (e.g. Kubernetes, Kafka, DP)…" value="${esc(homeQuery)}">
        </div>

        <div class="lms-cat-pills">
          <button class="lms-cat-pill${selectedCat === "all" ? " active" : ""}" data-cat="all">All (${DATA.modules.length})</button>
          <button class="lms-cat-pill${selectedCat === "saved" ? " active" : ""}" data-cat="saved">★ Saved (${bookmarks.size})</button>
          ${[...catMap.entries()].map(([cid, cname]) => `
            <button class="lms-cat-pill${selectedCat === cid ? " active" : ""}" data-cat="${esc(cid)}">${esc(cname)}</button>
          `).join("")}
        </div>

        <div class="lms-courses-grid">
          ${visibleMods.length ? visibleMods.map((m) => {
            const done = m.lessonIds.filter((id) => state.done.has(id)).length;
            const pct = m.lessonCount ? Math.round((done / m.lessonCount) * 100) : 0;
            const first = LESSON_MAP[m.lessonIds[0]];
            const nextLesson = m.lessonIds.find((id) => !state.done.has(id)) || m.lessonIds[0];
            return `
              <button class="lms-course-card" data-open-lesson="${esc(nextLesson)}">
                <div class="lms-course-head">
                  <span class="pill pill-${m.accent || "sage"}">${esc(m.categoryTitle || m.category)}</span>
                  <span class="mod-ratio">${done}/${m.lessonCount}</span>
                </div>
                <h3><span class="lms-course-dot" style="background:${m.color}"></span>${esc(m.title)}</h3>
                <p>${esc(first ? first.hook : "")}</p>
                <div class="lms-track-bar"><i style="width:${pct}%;background:${m.color}"></i></div>
              </button>
            `;
          }).join("") : `<div class="search-empty" style="grid-column:1/-1">No courses match this filter yet. Bookmark any lesson with <strong>☆ Save</strong> to see it here!</div>`}
        </div>
      </div>
    `;

    $("#lms-continue-btn")?.addEventListener("click", () => A.openLesson(lastId, 0, true));
    $("#lms-review-btn")?.addEventListener("click", () => A.switchTab("review"));
    $("#lms-practice-btn")?.addEventListener("click", () => A.switchTab("practice"));
    $("#lms-goal-select")?.addEventListener("change", (e) => {
      try { localStorage.setItem(LK.dailyGoal, e.target.value); } catch {}
      refreshHud();
      renderHome();
      toast(`Daily goal set to ${e.target.value} lessons/day`);
    });

    $$("#view-home [data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => A.openLesson(btn.dataset.openLesson, 0, true));
    });
    $$("#view-home [data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCat = btn.dataset.cat;
        renderHome();
      });
    });
    const searchInp = $("#lms-home-search");
    if (searchInp) {
      searchInp.addEventListener("input", (e) => {
        homeQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderHome();
        const nextInp = $("#lms-home-search");
        if (nextInp) { nextInp.focus(); nextInp.setSelectionRange(pos, pos); }
      });
    }
  }

  function showHome(updateHash = true) {
    state.tab = "home";
    $$(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === "home"));
    ["#view-learn", "#view-practice", "#view-blueprints", "#view-cheatsheets", "#view-review", "#view-progress"].forEach((sel) => {
      const el = $(sel);
      if (el) el.classList.add("hidden");
    });
    homeView.classList.remove("hidden");
    renderHome();
    if (updateHash) history.replaceState(null, "", "#tab=home");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest(".nav-tab");
    if (!tabBtn) return;
    if (tabBtn.dataset.tab === "home") {
      e.preventDefault();
      showHome(true);
    } else {
      homeView.classList.add("hidden");
    }
  });

  const origOpenLesson = A.openLesson;
  A.openLesson = function (...args) {
    homeView.classList.add("hidden");
    if (mdEl) delete mdEl.dataset.tabbed;
    return origOpenLesson.apply(this, args);
  };

  $("#brand-link")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    showHome(true);
  }, true);

  window.addEventListener("hashchange", () => {
    const raw = (location.hash || "").replace(/^#/, "");
    const p = new URLSearchParams(raw);
    if (p.get("tab") === "home") showHome(false);
    else homeView.classList.add("hidden");
  });

  // app.js runs first and replaces an empty hash with the default lesson, so
  // look at the URL the page was actually opened with.
  let startHash = location.hash;
  try {
    const nav = performance.getEntriesByType("navigation")[0];
    if (nav && nav.name) startHash = new URL(nav.name).hash;
  } catch {}
  if (!startHash || startHash === "#" || startHash === "#tab=home") {
    setTimeout(() => showHome(true), 30);
  }
})();
