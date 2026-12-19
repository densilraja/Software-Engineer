/*
 * Software Engineer · Interactive Course App
 * Handles routing, localStorage persistence, sidebar tree, lesson player,
 * Ctrl+K search, Practice/Blueprints/Cheatsheets tabs, and keyboard controls.
 */
(function () {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const KEYS = {
    theme: "se-theme",
    done: "se-done",
    lastLesson: "se-last-lesson",
    stepProgress: "se-step-progress",
    practiced: "se-practiced",
    revised: "se-revised"
  };

  const DEFAULT_LESSON = "hld/scalability";
  const DATA = window.COURSE_DATA || { modules: [], lessons: [] };
  const LESSON_MAP = Object.fromEntries(DATA.lessons.map((l) => [l.id, l]));
  window.LESSONS = window.LESSONS || {};

  // Persistent state helpers
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  const state = {
    tab: "learn",
    lessonId: null,
    lesson: null,
    stepIdx: 0,
    paused: false,
    done: new Set(readJson(KEYS.done, [])),
    stepProgress: readJson(KEYS.stepProgress, {}),
    practiced: new Set(readJson(KEYS.practiced, [])),
    revised: new Set(readJson(KEYS.revised, [])),
    openModules: new Set(),
    searchIndex: 0,
    searchMatches: [],
    practiceLoaded: false,
    notesExpanded: true,
    transitioning: false,
    pendingStep: null,
    stepTimer: null,
    stepRaf: null
  };

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  const iso = new window.IsoEngine($("#iso-stage"));

  // Toast helper
  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  // Inline markdown formatting for step explanation (bold & inline code)
  function escapeHtml(s) {
    return (s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  }
  function renderExplanation(text) {
    const paras = (text || "").split(/\n{2,}/).filter(Boolean);
    return paras.map((p) => {
      let h = escapeHtml(p);
      h = h.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      h = h.replace(/`([^`]+)`/g, "<code>$1</code>");
      h = h.replace(/\n/g, "<br>");
      return `<p>${h}</p>`;
    }).join("");
  }

  // Icons for metric cards & sidebar
  const METRIC_ICONS = {
    users: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    activity: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    clock: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    alert: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    dollar: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>',
    cpu: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>',
    layers: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    server: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/></svg>',
    check: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  // =========================================================================
  // Theme & Language
  // =========================================================================
  function syncThemeIcon() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    $("#theme-icon").innerHTML = isDark
      ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
      : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }
  syncThemeIcon();

  $("#btn-theme").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(KEYS.theme, next); } catch {}
    syncThemeIcon();
  });

  $("#btn-lang").addEventListener("click", () => {
    toast("Language: English (EN)");
  });

  // =========================================================================
  // Mobile Sidebar Drawer
  // =========================================================================
  function setDrawer(open) {
    $("#sidebar").classList.toggle("open", open);
    $("#drawer-backdrop").classList.toggle("open", open);
  }
  $("#btn-menu").addEventListener("click", () => setDrawer(!$("#sidebar").classList.contains("open")));
  $("#drawer-backdrop").addEventListener("click", () => setDrawer(false));

  // =========================================================================
  // Sidebar Course Tree & Progress
  // =========================================================================
  // Categories whose modules sit inside one parent folder in the sidebar.
  // A module with a "group" gets one more folder level inside its parent.
  const PARENT_FOLDERS = { dsa: { id: "dsa-root", title: "DSA", strip: /^DSA:\s*/ }, projects: { id: "projects-root", title: "Projects" } };
  const groupFolderId = (group) => "group:" + group;
  function renderSidebar() {
    $("#sidebar-total").textContent = `${DATA.lessons.length} lessons`;
    const tree = $("#course-tree");
    const frag = document.createDocumentFragment();

    let topNum = 0;
    const folderSvg = (color) => `<svg class="mod-folder" viewBox="0 0 24 24" fill="${color}"><path d="M3 5a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"/></svg>`;
    const caretSvg = `<svg class="mod-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;
    const containers = {}; // folder id -> { children, count }
    const makeFolder = (folderId, title, color, lessonIds, into) => {
      const doneAll = lessonIds.filter((id) => state.done.has(id)).length;
      const pOpen = state.openModules.has(folderId);
      const parent = document.createElement("div");
      parent.className = "mod-group mod-parent" + (pOpen ? " open" : "");
      parent.dataset.modId = folderId;
      const pbtn = document.createElement("button");
      pbtn.className = "mod-toggle";
      pbtn.setAttribute("aria-expanded", String(pOpen));
      pbtn.innerHTML = `${caretSvg}${folderSvg(color)}<span class="mod-name">${escapeHtml(title)}</span><span class="mod-ratio">${doneAll}/${lessonIds.length}</span>`;
      pbtn.addEventListener("click", () => {
        if (state.openModules.has(folderId)) state.openModules.delete(folderId);
        else state.openModules.add(folderId);
        parent.classList.toggle("open");
        pbtn.setAttribute("aria-expanded", String(parent.classList.contains("open")));
      });
      parent.appendChild(pbtn);
      const children = document.createElement("div");
      children.className = "mod-children";
      parent.appendChild(children);
      into.appendChild(parent);
      containers[folderId] = { children, count: 0 };
      return containers[folderId];
    };

    DATA.modules.forEach((mod) => {
      const pf = PARENT_FOLDERS[mod.category];
      let target = frag;
      let shownNum;
      let shownTitle = mod.title;
      if (pf) {
        let box = containers[pf.id];
        if (!box) {
          const mods = DATA.modules.filter((m) => m.category === mod.category);
          box = makeFolder(pf.id, `${++topNum}. ${pf.title}`, mod.color, mods.flatMap((m) => m.lessonIds), frag);
        }
        if (pf.strip) shownTitle = shownTitle.replace(pf.strip, "");
        if (mod.group) {
          const gid = groupFolderId(mod.group);
          let gbox = containers[gid];
          if (!gbox) {
            const gm = DATA.modules.filter((m) => m.group === mod.group);
            gbox = makeFolder(gid, `${++box.count}. ${mod.group}`, mod.color, gm.flatMap((m) => m.lessonIds), box.children);
          }
          if (shownTitle.startsWith(mod.group + ":")) shownTitle = shownTitle.slice(mod.group.length + 1).trim();
          box = gbox;
        }
        shownNum = ++box.count;
        target = box.children;
      } else {
        shownNum = ++topNum;
      }
      const inParent = !!pf;
      const doneInMod = mod.lessonIds.filter((id) => state.done.has(id)).length;
      const isOpen = state.openModules.has(mod.id);

      const group = document.createElement("div");
      group.className = "mod-group" + (isOpen ? " open" : "");
      group.dataset.modId = mod.id;

      const btn = document.createElement("button");
      btn.className = "mod-toggle";
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.innerHTML = `
        ${caretSvg}${folderSvg(mod.color)}
        <span class="mod-name">${shownNum}. ${escapeHtml(shownTitle)}</span>
        <span class="mod-ratio">${doneInMod}/${mod.lessonCount}</span>
      `;
      btn.addEventListener("click", () => {
        if (state.openModules.has(mod.id)) state.openModules.delete(mod.id);
        else state.openModules.add(mod.id);
        group.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(group.classList.contains("open")));
      });
      group.appendChild(btn);

      const list = document.createElement("div");
      list.className = "mod-lessons";
      mod.lessonIds.forEach((lid) => {
        const meta = LESSON_MAP[lid];
        if (!meta) return;
        const isDone = state.done.has(lid);
        const isActive = lid === state.lessonId;
        const item = document.createElement("button");
        item.className = "lesson-link" + (isActive ? " active" : "") + (isDone ? " done" : "");
        item.dataset.lessonId = lid;
        const label = meta.lessonNum === 1 ? `${inParent ? shownTitle : meta.moduleTitle} Overview` : meta.title;
        item.innerHTML = isDone
          ? `<svg class="lesson-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><polyline points="8.5 12.5 11 15 16 9.5"/></svg><span class="lesson-link-text">${escapeHtml(label)}</span>`
          : `<svg class="lesson-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg><span class="lesson-link-text">${escapeHtml(label)}</span>`;
        item.addEventListener("click", () => {
          setDrawer(false);
          openLesson(lid, 0, true);
        });
        list.appendChild(item);
      });
      group.appendChild(list);
      target.appendChild(group);
    });

    tree.innerHTML = "";
    tree.appendChild(frag);
    updateProgressBar();
  }

  function updateProgressBar() {
    const total = DATA.lessons.length;
    const doneCount = DATA.lessons.filter((l) => state.done.has(l.id)).length;
    $("#progress-nums").textContent = `${doneCount} / ${total}`;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    $("#progress-fill").style.width = `${pct}%`;
  }

  // =========================================================================
  // Tab Navigation (Learn / Practice / Blueprints / Cheatsheets)
  // =========================================================================
  function switchTab(tab, updateHash = true) {
    state.tab = tab;
    $$(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    $("#view-learn").classList.toggle("hidden", tab !== "learn");
    $$(".alt-view").forEach((v) => v.classList.toggle("hidden", v.id !== `view-${tab}`));
    document.dispatchEvent(new CustomEvent("se:tab", { detail: { tab } }));

    if (tab === "practice") ensurePracticeView();
    if (tab === "blueprints") renderBlueprints();
    if (tab === "cheatsheets") renderCheatsheets();

    if (updateHash) {
      if (tab === "learn" && state.lessonId) {
        history.replaceState(null, "", `#lesson=${encodeURIComponent(state.lessonId)}${state.stepIdx ? `&step=${state.stepIdx + 1}` : ""}`);
      } else {
        history.replaceState(null, "", `#tab=${tab}`);
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  $$(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  $("#brand-link").addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("learn");
  });

  // =========================================================================
  // Load & Render Lesson
  // =========================================================================
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(s);
    });
  }

  async function openLesson(lessonId, stepIdx = 0, scrollSidebar = false) {
    const meta = LESSON_MAP[lessonId] || LESSON_MAP[DEFAULT_LESSON] || DATA.lessons[0];
    if (!meta) return;

    state.lessonId = meta.id;
    state.openModules.add(meta.moduleId);
    if (PARENT_FOLDERS[meta.category]) state.openModules.add(PARENT_FOLDERS[meta.category].id);
    const modOfLesson = DATA.modules.find((m) => m.id === meta.moduleId);
    if (modOfLesson && modOfLesson.group) state.openModules.add(groupFolderId(modOfLesson.group));
    try { localStorage.setItem(KEYS.lastLesson, meta.id); } catch {}

    if (state.tab !== "learn") switchTab("learn", false);
    renderSidebar();
    if (scrollSidebar) {
      setTimeout(() => {
        const activeEl = $("#course-tree .lesson-link.active");
        if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
      }, 20);
    }

    // Header chrome
    document.title = `${meta.title} · Software Engineer`;
    $("#breadcrumb").textContent = `${meta.moduleNum}. ${meta.moduleTitle}  /  Lesson ${meta.lessonNum} of ${meta.lessonTotal}`;
    $("#lesson-title").textContent = meta.title;
    $("#lesson-hook").textContent = meta.hook;
    const levelTone = meta.level === "Advanced" ? "rose" : meta.level === "Intermediate" ? "peach" : "sage";
    $("#badge-row").innerHTML = `
      <span class="pill pill-peach">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        ${escapeHtml(meta.duration)}
      </span>
      <span class="pill pill-${levelTone}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
        ${escapeHtml(meta.level)}
      </span>
      <span class="pill pill-lavender">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
        ${meta.stepCount} steps
      </span>
    `;

    // Lazy-load lesson JS object
    if (!window.LESSONS[meta.id]) {
      try {
        await loadScript(`assets/js/lessons/${meta.id}.js`);
      } catch (err) {
        $("#step-explanation").innerHTML = `<p>Could not load lesson data (<code>${escapeHtml(meta.id)}</code>).</p>`;
        return;
      }
    }

    const lesson = window.LESSONS[meta.id];
    if (!lesson) return;
    state.lesson = lesson;
    state.paused = false;
    iso.setPaused(false);
    syncPauseButton();

    const clamped = Math.max(0, Math.min(lesson.steps.length - 1, stepIdx));
    // Cancel any in-flight step transition from the previous lesson
    clearTimeout(state.stepTimer);
    cancelAnimationFrame(state.stepRaf);
    state.transitioning = false;
    state.pendingStep = null;
    $("#inspector-body").classList.remove("is-fading");
    $("#step-title").classList.remove("is-fading");

    iso.load(lesson, clamped);
    renderStepper();
    renderObjectives(lesson);
    // Reset metrics cache when switching lessons
    $("#metrics-row").dataset.sig = "";
    goToStep(clamped, false, true);

    // Load original markdown notes asynchronously
    loadMarkdownNotes(meta.notePath, meta.id);

    history.replaceState(null, "", `#lesson=${encodeURIComponent(meta.id)}${clamped ? `&step=${clamped + 1}` : ""}`);
  }

  async function loadMarkdownNotes(notePath, lessonId) {
    const target = $("#md-content");
    target.innerHTML = "<p>Loading full reference notes…</p>";
    try {
      const res = await fetch(notePath);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const md = await res.text();
      state.noteMd = md;
      state.noteLessonId = lessonId;
      document.dispatchEvent(new CustomEvent("se:notes", { detail: { lessonId, md } }));
      target.innerHTML = window.marked ? window.marked.parse(md, { gfm: true }) : `<pre>${escapeHtml(md)}</pre>`;
      target.querySelectorAll("pre code").forEach((block) => {
        try { if (window.hljs) window.hljs.highlightElement(block); } catch {}
        const pre = block.parentElement;
        if (pre && !pre.querySelector(".copy-code-btn")) {
          const btn = document.createElement("button");
          btn.className = "copy-code-btn";
          btn.textContent = "Copy";
          btn.addEventListener("click", () => copyText(block.textContent, btn));
          pre.appendChild(btn);
        }
      });
      if (lessonId === "interview-prep/revision-checklist") {
        mountRevisionChecklist(target);
      }
    } catch (e) {
      target.innerHTML = `<p>Could not load notes (<code>${escapeHtml(notePath)}</code>). If viewing from disk, run a local server such as <code>python -m http.server</code>.</p>`;
    }
  }

  function mountRevisionChecklist(container) {
    const wrap = document.createElement("div");
    wrap.className = "rev-wrap";
    let filterMode = "all";
    let searchQ = "";

    const render = () => {
      const trackable = DATA.lessons.filter((l) => l.id !== "interview-prep/revision-checklist");
      const total = trackable.length;
      const done = trackable.filter((l) => state.revised.has(l.id)).length;
      const pct = total ? Math.round((done / total) * 100) : 0;

      wrap.innerHTML = `
        <div class="rev-head">
          <div>
            <div class="eyebrow">SAVED IN LOCALSTORAGE</div>
            <strong>${done} / ${total} lessons revised (${pct}%)</strong>
          </div>
          <div class="rev-controls">
            <input type="search" class="filter-input rev-search" placeholder="Filter topics..." value="${escapeHtml(searchQ)}">
            <select class="filter-select rev-filter">
              <option value="all"${filterMode === "all" ? " selected" : ""}>All</option>
              <option value="todo"${filterMode === "todo" ? " selected" : ""}>Remaining</option>
              <option value="done"${filterMode === "done" ? " selected" : ""}>Revised</option>
            </select>
            <button class="btn btn-sm" data-rev-reset>Reset</button>
          </div>
        </div>
        <div class="progress-track" style="margin-bottom:14px"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="rev-groups">
          ${DATA.modules.map((mod) => {
            const items = mod.lessonIds
              .map((id) => LESSON_MAP[id])
              .filter((l) => l && l.id !== "interview-prep/revision-checklist")
              .filter((l) => {
                const isR = state.revised.has(l.id);
                if (filterMode === "done" && !isR) return false;
                if (filterMode === "todo" && isR) return false;
                if (searchQ && !`${l.title} ${mod.title}`.toLowerCase().includes(searchQ.toLowerCase())) return false;
                return true;
              });
            if (!items.length) return "";
            const modDone = mod.lessonIds.filter((id) => state.revised.has(id)).length;
            return `
              <details class="rev-group" ${searchQ || modDone > 0 ? "open" : ""}>
                <summary>
                  <span>${mod.num}. ${escapeHtml(mod.title)}</span>
                  <span class="pill pill-${mod.accent || "sage"}">${modDone} / ${mod.lessonCount}</span>
                </summary>
                <div class="rev-items">
                  ${items.map((l) => {
                    const checked = state.revised.has(l.id);
                    return `
                      <label class="rev-item${checked ? " is-done" : ""}">
                        <input type="checkbox" data-rev-id="${escapeHtml(l.id)}" ${checked ? "checked" : ""}>
                        <span class="rev-title">${escapeHtml(l.title)}</span>
                        <a href="#lesson=${encodeURIComponent(l.id)}" class="rev-open">Open →</a>
                      </label>
                    `;
                  }).join("")}
                </div>
              </details>
            `;
          }).join("") || `<p class="eyebrow" style="text-align:center;padding:16px">No lessons match this filter.</p>`}
        </div>
      `;

      wrap.querySelector(".rev-search").addEventListener("input", (e) => {
        searchQ = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const inp = wrap.querySelector(".rev-search");
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      });
      wrap.querySelector(".rev-filter").addEventListener("change", (e) => {
        filterMode = e.target.value;
        render();
      });
      wrap.querySelector("[data-rev-reset]").addEventListener("click", () => {
        if (!confirm("Clear all revised checkmarks?")) return;
        state.revised.clear();
        writeJson(KEYS.revised, []);
        render();
        toast("Revision checklist reset");
      });
      wrap.querySelectorAll("input[data-rev-id]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const id = cb.dataset.revId;
          if (cb.checked) state.revised.add(id);
          else state.revised.delete(id);
          writeJson(KEYS.revised, [...state.revised]);
          render();
        });
      });
    };

    render();
    container.prepend(wrap);
  }

  function renderStepper() {
    const track = $("#stepper-track");
    const steps = state.lesson ? state.lesson.steps : [];
    track.innerHTML = steps.map((s, i) => `
      <button class="step-node" data-step="${i}" title="${escapeHtml(s.title)}">
        <span class="step-circle">${i + 1}</span>
        <span class="step-label">${escapeHtml(s.shortTitle || `Step ${i + 1}`)}</span>
      </button>
    `).join("");

    $$("#stepper-track .step-node").forEach((btn) => {
      btn.addEventListener("click", () => goToStep(Number(btn.dataset.step)));
    });
  }

  function renderObjectives(lesson) {
    const learnList = $("#learn-list");
    learnList.innerHTML = "";
    const frag = document.createDocumentFragment();
    (lesson.objectives || []).forEach((obj, i) => {
      const li = document.createElement("li");
      li.className = "learn-item";
      li.dataset.objStep = String(obj.step);
      li.dataset.objIdx = String(i);
      const chk = document.createElement("span");
      chk.className = "learn-check";
      const txt = document.createElement("span");
      txt.textContent = obj.text;
      li.appendChild(chk);
      li.appendChild(txt);
      frag.appendChild(li);
    });
    learnList.appendChild(frag);
  }

  function syncObjectives(lesson, maxReached) {
    const isDone = state.done.has(lesson.id);
    $$("#learn-list .learn-item").forEach((li) => {
      const reqStep = Number(li.dataset.objStep);
      const ticked = maxReached >= reqStep || isDone;
      if (li.classList.contains("done") !== ticked) {
        li.classList.toggle("done", ticked);
        const chk = li.querySelector(".learn-check");
        if (chk) chk.textContent = ticked ? "✓" : "";
      }
    });
  }

  function updateMetricsInPlace(metrics) {
    const mRow = $("#metrics-row");
    const list = metrics || [];
    const sig = list.map((m) => `${m.icon || ""}:${m.label}`).join("|");
    if (mRow.dataset.sig !== sig) {
      mRow.dataset.sig = sig;
      mRow.innerHTML = "";
      const frag = document.createDocumentFragment();
      list.forEach((m) => {
        const card = document.createElement("div");
        card.className = `metric-card is-${m.status || "neutral"}`;
        const lbl = document.createElement("div");
        lbl.className = "metric-label";
        lbl.innerHTML = `${METRIC_ICONS[m.icon] || ""}<span>${escapeHtml(m.label)}</span>`;
        const val = document.createElement("div");
        val.className = "metric-value";
        val.textContent = m.value;
        card.appendChild(lbl);
        card.appendChild(val);
        frag.appendChild(card);
      });
      mRow.appendChild(frag);
      return;
    }
    const cards = mRow.children;
    for (let i = 0; i < list.length; i++) {
      const m = list[i];
      const card = cards[i];
      if (!card) continue;
      const cls = `metric-card is-${m.status || "neutral"}`;
      if (card.className !== cls) card.className = cls;
      const val = card.querySelector(".metric-value");
      if (val && val.textContent !== m.value) val.textContent = m.value;
    }
  }

  function updateInlineCodeText(container, text) {
    // Only touch DOM when source text changes
    if (container.dataset.raw === text) return;
    container.dataset.raw = text;
    container.innerHTML = escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function updateWhatChanged(items) {
    const wcWrap = $("#what-changed-wrap");
    const listEl = $("#what-changed-list");
    const arr = items || [];
    if (!arr.length) {
      wcWrap.hidden = true;
      return;
    }
    wcWrap.hidden = false;
    while (listEl.children.length > arr.length) listEl.lastElementChild.remove();
    arr.forEach((text, i) => {
      let li = listEl.children[i];
      if (!li) {
        li = document.createElement("li");
        listEl.appendChild(li);
      }
      updateInlineCodeText(li, text);
    });
  }

  function applyStepDom(clamped, updateHash) {
    const lesson = state.lesson;
    if (!lesson) return;
    const total = lesson.steps.length;
    const step = lesson.steps[clamped];
    if (!step) return;

    // 1. Diagram (reuses SVG nodes)
    iso.renderStep(clamped);

    // 2. Metrics (reuses card DOM nodes)
    const metricsHook = window.SEApp && window.SEApp.metricsOverride;
    updateMetricsInPlace((metricsHook && metricsHook(step, clamped)) || step.metrics);

    // 3. Stepper
    $("#stepper-counter").textContent = `Step ${clamped + 1} of ${total}`;
    const maxReached = state.stepProgress[lesson.id] ?? clamped;
    $$("#stepper-track .step-node").forEach((btn, i) => {
      btn.classList.toggle("current", i === clamped);
      btn.classList.toggle("done", i < clamped || (i <= maxReached && i !== clamped));
      btn.setAttribute("aria-current", i === clamped ? "step" : "false");
    });
    const curBtn = $(`#stepper-track .step-node[data-step="${clamped}"]`);
    // Centre the current node by scrolling ONLY the stepper's own horizontal
    // scroller. scrollIntoView() also scrolls the page vertically to reach the
    // stepper, which made the Back/Next buttons jump on every click.
    if (curBtn) {
      let sc = curBtn.parentElement;
      while (sc && sc !== document.body && !(sc.scrollWidth > sc.clientWidth && /(auto|scroll)/.test(getComputedStyle(sc).overflowX))) sc = sc.parentElement;
      if (sc && sc !== document.body) {
        const left = curBtn.getBoundingClientRect().left - sc.getBoundingClientRect().left + sc.scrollLeft - (sc.clientWidth - curBtn.offsetWidth) / 2;
        sc.scrollTo({ left: Math.max(0, left), behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    }

    // 4. Right inspector (update only changed fields)
    $("#step-counter").textContent = `STEP ${clamped + 1} / ${total}`;
    const tagEl = $("#step-tag");
    const tagText = step.tag || "CONCEPT";
    if (tagEl.textContent !== tagText) tagEl.textContent = tagText;
    const tagCls = `step-tag tag-${tagText}`;
    if (tagEl.className !== tagCls) tagEl.className = tagCls;

    const titleEl = $("#step-title");
    const titleText = step.title || `Step ${clamped + 1}`;
    if (titleEl.textContent !== titleText) titleEl.textContent = titleText;

    const scenEl = $("#step-scenario");
    if (step.scenario) {
      const stxt = `Scenario: ${step.scenario}`;
      if (scenEl.textContent !== stxt) scenEl.textContent = stxt;
      scenEl.hidden = false;
    } else {
      scenEl.hidden = true;
    }

    const expEl = $("#step-explanation");
    if (expEl.dataset.raw !== (step.explanation || "")) {
      expEl.dataset.raw = step.explanation || "";
      expEl.innerHTML = renderExplanation(step.explanation);
    }

    const wo = $("#watch-out");
    if (step.watchOut) {
      updateInlineCodeText($("#watch-out-text"), step.watchOut);
      wo.hidden = false;
    } else {
      wo.hidden = true;
    }

    updateWhatChanged(step.whatChanged);

    const codeBox = $("#code-box");
    // Keep the most recent code on screen so each step can highlight its line in it
    let stepCode = step.code;
    for (let k = clamped; !(stepCode && stepCode.text) && k >= 0; k--) stepCode = lesson.steps[k].code;
    if (stepCode && stepCode.text) {
      const langLabel = (stepCode.lang || "code").toUpperCase();
      $("#code-lang").textContent = langLabel;
      const codeEl = $("#code-text");
      if (codeEl.dataset.raw !== stepCode.text) {
        codeEl.dataset.raw = stepCode.text;
        codeEl.textContent = stepCode.text;
        codeEl.className = stepCode.lang ? `language-${stepCode.lang}` : "";
        delete codeEl.dataset.highlighted;
        try { if (window.hljs) window.hljs.highlightElement(codeEl); } catch {}
      }
      codeBox.hidden = false;
    } else {
      codeBox.hidden = true;
    }

    // Reset scrollable body to top of the new step
    const bodyEl = $("#inspector-body");
    if (bodyEl) bodyEl.scrollTop = 0;

    // 5. Back / Next buttons (fixed width; ellipsis truncation + full title tooltip)
    const backBtn = $("#btn-back");
    backBtn.disabled = clamped === 0;

    const nextBtn = $("#btn-next");
    let nextText;
    if (clamped < total - 1) {
      const nextStep = lesson.steps[clamped + 1];
      const nextLabel = nextStep.shortTitle || `Step ${clamped + 2}`;
      nextText = `Next: ${nextLabel} →`;
    } else {
      const curIdx = DATA.lessons.findIndex((l) => l.id === lesson.id);
      const nextLesson = DATA.lessons[curIdx + 1];
      nextText = nextLesson ? `Next lesson →` : `Course complete ✓`;
    }
    if (nextBtn.textContent !== nextText) nextBtn.textContent = nextText;
    nextBtn.title = nextText;

    // 6. You'll learn checklist (toggles classes only)
    syncObjectives(lesson, maxReached);

    if (updateHash && state.tab === "learn") {
      history.replaceState(null, "", `#lesson=${encodeURIComponent(lesson.id)}${clamped ? `&step=${clamped + 1}` : ""}`);
    }
    document.dispatchEvent(new CustomEvent("se:step", { detail: { lesson, stepIdx: clamped, total } }));
  }

  function goToStep(idx, updateHash = true, immediate = false) {
    const lesson = state.lesson;
    if (!lesson) return;
    const total = lesson.steps.length;
    const clamped = Math.max(0, Math.min(total - 1, idx));

    // Debounce / wait for current transition on rapid clicks or arrow keys
    if (!immediate && state.transitioning) {
      state.pendingStep = { idx: clamped, updateHash };
      return;
    }
    if (!immediate && clamped === state.stepIdx && $("#inspector-body").dataset.loaded === lesson.id) {
      return;
    }

    state.stepIdx = clamped;
    $("#inspector-body").dataset.loaded = lesson.id;

    // Record max step reached
    const prevMax = state.stepProgress[lesson.id] ?? -1;
    if (clamped > prevMax) {
      state.stepProgress[lesson.id] = clamped;
      writeJson(KEYS.stepProgress, state.stepProgress);
    }

    // Mark lesson done when reaching the final step
    if (clamped === total - 1 && !state.done.has(lesson.id)) {
      state.done.add(lesson.id);
      writeJson(KEYS.done, [...state.done]);
      renderSidebar();
    }

    if (immediate || prefersReducedMotion()) {
      cancelAnimationFrame(state.stepRaf);
      state.stepRaf = requestAnimationFrame(() => applyStepDom(clamped, updateHash));
      return;
    }

    // Opacity-only crossfade (85ms out, swap in one rAF, 85ms in = ~170ms total)
    const bodyEl = $("#inspector-body");
    const titleEl = $("#step-title");
    state.transitioning = true;
    bodyEl.classList.add("is-fading");
    titleEl.classList.add("is-fading");

    clearTimeout(state.stepTimer);
    state.stepTimer = setTimeout(() => {
      cancelAnimationFrame(state.stepRaf);
      state.stepRaf = requestAnimationFrame(() => {
        applyStepDom(clamped, updateHash);
        requestAnimationFrame(() => {
          bodyEl.classList.remove("is-fading");
          titleEl.classList.remove("is-fading");
          state.stepTimer = setTimeout(() => {
            state.transitioning = false;
            if (state.pendingStep !== null) {
              const next = state.pendingStep;
              state.pendingStep = null;
              if (next.idx !== state.stepIdx) goToStep(next.idx, next.updateHash, false);
            }
          }, 95);
        });
      });
    }, 85);
  }

  // Controls
  function syncPauseButton() {
    $("#pause-label").textContent = state.paused ? "Play" : "Pause";
    $("#pause-icon").innerHTML = state.paused
      ? '<polygon points="5 3 19 12 5 21 5 3"/>'
      : '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
  }

  $("#btn-replay").addEventListener("click", () => {
    state.paused = false;
    iso.replay();
    syncPauseButton();
  });

  $("#btn-pause").addEventListener("click", () => {
    state.paused = !state.paused;
    iso.setPaused(state.paused);
    syncPauseButton();
  });

  $("#btn-back").addEventListener("click", () => {
    if (state.stepIdx > 0) goToStep(state.stepIdx - 1);
  });

  function nextIntercepted() {
    const hook = window.SEApp && window.SEApp.beforeNext;
    return !!(hook && hook(state.stepIdx));
  }

  $("#btn-next").addEventListener("click", () => {
    const lesson = state.lesson;
    if (!lesson) return;
    if (state.stepIdx < lesson.steps.length - 1) {
      if (nextIntercepted()) return;
      goToStep(state.stepIdx + 1);
    } else {
      const curIdx = DATA.lessons.findIndex((l) => l.id === lesson.id);
      const nextLesson = DATA.lessons[curIdx + 1];
      if (nextLesson) openLesson(nextLesson.id, 0, true);
      else toast("All lessons completed!");
    }
  });

  $("#btn-copy-code").addEventListener("click", (e) => {
    copyText($("#code-text").textContent, e.currentTarget);
  });

  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const old = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => (btn.textContent = old), 1400);
  }

  $("#notes-toggle").addEventListener("click", () => {
    state.notesExpanded = !state.notesExpanded;
    $("#notes-body").classList.toggle("collapsed", !state.notesExpanded);
    $("#notes-toggle").setAttribute("aria-expanded", String(state.notesExpanded));
    $("#notes-toggle-label").textContent = state.notesExpanded ? "Hide ▲" : "Show ▼";
  });

  // =========================================================================
  // Ctrl+K Search Modal
  // =========================================================================
  function openSearch() {
    $("#search-modal").classList.remove("hidden");
    const inp = $("#search-modal-input");
    inp.value = "";
    inp.focus();
    updateSearchResults("");
  }

  function closeSearch() {
    $("#search-modal").classList.add("hidden");
  }

  function updateSearchResults(query) {
    const q = query.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    let matches = DATA.lessons;
    if (tokens.length) {
      matches = DATA.lessons.filter((l) => {
        const hay = `${l.title} ${l.moduleTitle} ${l.hook} ${(l.tags || []).join(" ")} ${(l.keywords || []).join(" ")}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      });
    } else {
      // Show handcrafted flagship lessons & recent first
      matches = [
        ...DATA.lessons.filter((l) => l.handcrafted),
        ...DATA.lessons.filter((l) => !l.handcrafted).slice(0, 14)
      ];
    }
    state.searchMatches = matches.slice(0, 28);
    state.searchIndex = 0;

    const container = $("#search-results");
    if (!state.searchMatches.length) {
      container.innerHTML = `<div class="search-empty">No lessons matching "${escapeHtml(query)}"</div>`;
      return;
    }

    container.innerHTML = state.searchMatches.map((l, i) => `
      <button class="search-item${i === 0 ? " selected" : ""}" data-idx="${i}">
        <div>
          <div class="search-item-title">${state.done.has(l.id) ? "✓ " : ""}${escapeHtml(l.title)}</div>
          <div class="search-item-sub">${l.moduleNum}. ${escapeHtml(l.moduleTitle)} · ${escapeHtml(l.duration)} · ${l.stepCount} steps</div>
        </div>
        <span class="pill pill-${l.accent || "sage"}">${escapeHtml(l.level)}</span>
      </button>
    `).join("");

    $$("#search-results .search-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.searchMatches[Number(btn.dataset.idx)];
        closeSearch();
        if (item) openLesson(item.id, 0, true);
      });
    });
  }

  function highlightSearchItem() {
    $$("#search-results .search-item").forEach((btn, i) => {
      const sel = i === state.searchIndex;
      btn.classList.toggle("selected", sel);
      if (sel) btn.scrollIntoView({ block: "nearest" });
    });
  }

  $("#btn-search").addEventListener("click", openSearch);
  $("#search-modal").addEventListener("click", (e) => {
    if (e.target === $("#search-modal")) closeSearch();
  });
  $("#search-modal-input").addEventListener("input", (e) => updateSearchResults(e.target.value));

  // =========================================================================
  // Keyboard Shortcuts
  // =========================================================================
  document.addEventListener("keydown", (e) => {
    const key = e.key;
    const isMod = e.ctrlKey || e.metaKey;

    if (isMod && key.toLowerCase() === "k") {
      e.preventDefault();
      if ($("#search-modal").classList.contains("hidden")) openSearch();
      else closeSearch();
      return;
    }

    if (!$("#search-modal").classList.contains("hidden")) {
      if (key === "Escape") { e.preventDefault(); closeSearch(); }
      else if (key === "ArrowDown") {
        e.preventDefault();
        if (state.searchMatches.length) {
          state.searchIndex = (state.searchIndex + 1) % state.searchMatches.length;
          highlightSearchItem();
        }
      } else if (key === "ArrowUp") {
        e.preventDefault();
        if (state.searchMatches.length) {
          state.searchIndex = (state.searchIndex - 1 + state.searchMatches.length) % state.searchMatches.length;
          highlightSearchItem();
        }
      } else if (key === "Enter") {
        e.preventDefault();
        const item = state.searchMatches[state.searchIndex];
        closeSearch();
        if (item) openLesson(item.id, 0, true);
      }
      return;
    }

    if (key === "Escape") {
      setDrawer(false);
      return;
    }

    // Ignore when typing in inputs
    const tag = (e.target && e.target.tagName) || "";
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || (e.target && e.target.isContentEditable)) return;

    if (state.tab !== "learn") return;
    if (document.querySelector(".fx-modal:not(.hidden)")) return;

    if (key === "ArrowRight") {
      e.preventDefault();
      if (state.lesson && state.stepIdx < state.lesson.steps.length - 1 && !nextIntercepted()) goToStep(state.stepIdx + 1);
    } else if (key === "ArrowLeft") {
      e.preventDefault();
      if (state.stepIdx > 0) goToStep(state.stepIdx - 1);
    } else if (key.toLowerCase() === "r" && !isMod) {
      e.preventDefault();
      state.paused = false;
      iso.replay();
      syncPauseButton();
    } else if (key === " ") {
      e.preventDefault();
      state.paused = !state.paused;
      iso.setPaused(state.paused);
      syncPauseButton();
    }
  });

  // =========================================================================
  // Secondary Views: Practice, Blueprints, Cheatsheets
  // =========================================================================
  let practiceInitDone = false;
  async function ensurePracticeView() {
    if (!state.practiceLoaded) {
      $("#practice-list").innerHTML = `<div class="search-empty">Loading interview questions…</div>`;
      try {
        await loadScript("assets/js/practice-data.js");
        state.practiceLoaded = true;
      } catch {
        $("#practice-list").innerHTML = `<div class="search-empty">Could not load practice questions.</div>`;
        return;
      }
    }
    if (!practiceInitDone) {
      practiceInitDone = true;
      const sel = $("#practice-topic");
      sel.innerHTML = `<option value="">All topics (${DATA.modules.length})</option>` +
        DATA.modules.map((m) => `<option value="${m.id}">${m.num}. ${escapeHtml(m.title)}</option>`).join("");
      sel.addEventListener("change", renderPracticeList);
      $("#practice-search").addEventListener("input", renderPracticeList);
    }
    renderPracticeList();
  }

  function renderPracticeList() {
    const all = window.PRACTICE_DATA || [];
    const q = ($("#practice-search").value || "").trim().toLowerCase();
    const topic = $("#practice-topic").value;
    $("#practice-stats").textContent = `${state.practiced.size} / ${all.length} practiced`;

    const filtered = all.filter((item) => {
      if (topic && item.topicId !== topic) return false;
      if (q && !`${item.q} ${item.lessonTitle} ${item.moduleTitle}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const shown = filtered.slice(0, 60);
    const list = $("#practice-list");
    if (!shown.length) {
      list.innerHTML = `<div class="search-empty">No questions match your filter.</div>`;
      return;
    }

    list.innerHTML = shown.map((item) => {
      const done = state.practiced.has(item.id);
      const ansHtml = window.marked ? window.marked.parseInline(item.a) : escapeHtml(item.a);
      return `
        <article class="qa-card" data-qid="${escapeHtml(item.id)}">
          <div class="qa-head">
            <div>
              <span class="pill pill-${item.accent || "sage"}">${escapeHtml(item.moduleTitle)}</span>
              <div class="qa-q">${done ? "✓ " : ""}${escapeHtml(item.q)}</div>
            </div>
            <span class="eyebrow">Reveal ▼</span>
          </div>
          <div class="qa-a">
            <div>${ansHtml}</div>
            <div class="qa-actions">
              <button class="btn btn-sm ${done ? "btn-primary" : ""}" data-action="toggle">${done ? "✓ Practiced" : "Mark practiced"}</button>
              <button class="btn btn-sm" data-action="open" data-lesson="${escapeHtml(item.lessonId)}">Open lesson →</button>
            </div>
          </div>
        </article>
      `;
    }).join("") + (filtered.length > 60 ? `<div class="search-empty">Showing first 60 of ${filtered.length} questions — filter by topic or keyword to narrow down.</div>` : "");

    $$("#practice-list .qa-card").forEach((card) => {
      const qid = card.dataset.qid;
      card.querySelector(".qa-head").addEventListener("click", () => card.classList.toggle("open"));
      card.querySelector('[data-action="toggle"]').addEventListener("click", (e) => {
        e.stopPropagation();
        if (state.practiced.has(qid)) state.practiced.delete(qid);
        else state.practiced.add(qid);
        writeJson(KEYS.practiced, [...state.practiced]);
        renderPracticeList();
      });
      card.querySelector('[data-action="open"]').addEventListener("click", (e) => {
        e.stopPropagation();
        openLesson(e.currentTarget.dataset.lesson, 0, true);
      });
    });
  }

  let blueprintsRendered = false;
  function renderBlueprints() {
    if (blueprintsRendered) return;
    blueprintsRendered = true;
    const items = DATA.lessons.filter((l) => l.isBlueprint);
    $("#blueprints-count").textContent = `${items.length} blueprints`;
    $("#blueprints-grid").innerHTML = items.map((l) => `
      <button class="catalog-card" data-lesson="${escapeHtml(l.id)}">
        <div class="badge-row">
          <span class="pill pill-${l.accent || "sage"}">${l.moduleNum}. ${escapeHtml(l.moduleTitle)}</span>
          ${l.handcrafted ? `<span class="pill pill-peach">Featured</span>` : ""}
        </div>
        <h3>${escapeHtml(l.title)}</h3>
        <p>${escapeHtml(l.hook)}</p>
        <div class="catalog-card-foot">
          <span>${escapeHtml(l.duration)} · ${l.stepCount} steps</span>
          <span>Launch →</span>
        </div>
      </button>
    `).join("");
    $$("#blueprints-grid .catalog-card").forEach((c) => {
      c.addEventListener("click", () => openLesson(c.dataset.lesson, 0, true));
    });
  }

  let cheatsheetsRendered = false;
  function renderCheatsheets() {
    if (cheatsheetsRendered) return;
    cheatsheetsRendered = true;
    const items = DATA.lessons.filter((l) => l.isCheatsheet);
    $("#cheatsheets-count").textContent = `${items.length} cheatsheets`;
    $("#cheatsheets-grid").innerHTML = items.map((l) => `
      <button class="catalog-card" data-lesson="${escapeHtml(l.id)}">
        <div class="badge-row">
          <span class="pill pill-${l.accent || "peach"}">${l.moduleNum}. ${escapeHtml(l.moduleTitle)}</span>
          <span class="pill pill-lavender">Reference</span>
        </div>
        <h3>${escapeHtml(l.title)}</h3>
        <p>${escapeHtml(l.hook)}</p>
        <div class="catalog-card-foot">
          <span>${escapeHtml(l.duration)} · Copyable commands</span>
          <span>Open →</span>
        </div>
      </button>
    `).join("");
    $$("#cheatsheets-grid .catalog-card").forEach((c) => {
      c.addEventListener("click", () => openLesson(c.dataset.lesson, 0, true));
    });
  }

  // =========================================================================
  // Start Here: Recommended Study Path
  // =========================================================================
  const STUDY_STAGES = [
    { label: "1. Core Java & Testing", ids: ["java", "spring-boot", "jpa-hibernate", "maven", "gradle", "testing", "python"] },
    { label: "2. CS & Databases", ids: ["dbms", "nosql", "os", "cn"] },
    { label: "3. Daily Tools & Process", ids: ["git", "linux", "tomcat", "nginx", "devops-setup", "sdlc", "cicd", "devsecops"] },
    { label: "4. Design & APIs", ids: ["lld", "lld-problems", "api-design", "hld", "microservices", "spring-cloud"] },
    { label: "5. Cloud, Scale & Security", ids: ["docker", "aws", "azure", "redis", "kafka", "rabbitmq", "elasticsearch", "rate-limiting", "security", "performance", "backend-patterns", "kubernetes", "terraform", "ansible", "gcp"] },
    { label: "6. Observe & Interview", ids: ["logging", "prometheus", "grafana", "sre", "interview-prep"] },
    { label: "7. DSA Patterns", ids: ["dsa-roadmap", "dsa-arrays-hashing", "dsa-strings", "dsa-two-pointers", "dsa-sliding-window", "dsa-prefix-kadane", "dsa-stack", "dsa-binary-search", "dsa-linked-list", "dsa-trees", "dsa-tries", "dsa-heap", "dsa-backtracking", "dsa-graphs", "dsa-advanced-graphs", "dsa-dp-1d", "dsa-dp-2d", "dsa-greedy", "dsa-intervals", "dsa-math-matrix", "dsa-bit-manipulation", "dsa-sorting"] },
    { label: "8. Projects", ids: ["zepto-architecture", "zepto-flows", "zepto-platform", "zepto-devops", "zepto-interview", "devops-projects"] }
  ];

  function renderStartPath() {
    const body = $("#start-path-body");
    if (!body) return;
    const modMap = Object.fromEntries(DATA.modules.map((m) => [m.id, m]));
    let num = 1;
    body.innerHTML = STUDY_STAGES.map((st) => `
      <div class="path-stage">
        <div class="path-stage-label">${escapeHtml(st.label)}</div>
        <div class="path-pills">
          ${st.ids.map((id) => {
            const mod = modMap[id];
            if (!mod) return "";
            const isCur = state.lessonId && (state.lessonId === id || state.lessonId.startsWith(id + "/"));
            const isDone = mod.lessonIds.every((lid) => state.done.has(lid));
            return `<button class="path-pill${isDone ? " is-done" : ""}${isCur ? " is-current" : ""}" data-path-topic="${id}">${isDone ? "✓" : num++ + "."} ${escapeHtml(mod.title)}</button>`;
          }).join("")}
        </div>
      </div>
    `).join("");
    body.querySelectorAll("[data-path-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLesson(btn.dataset.pathTopic, 0, true);
        renderStartPath();
      });
    });
  }

  let pathOpen = localStorage.getItem("se-path-open") === "true";
  function syncStartPathToggle() {
    const body = $("#start-path-body");
    const btn = $("#start-path-toggle");
    const lbl = $("#start-path-label");
    if (!body || !btn || !lbl) return;
    body.classList.toggle("collapsed", !pathOpen);
    btn.setAttribute("aria-expanded", String(pathOpen));
    lbl.textContent = pathOpen ? "Hide ▲" : "Show path ▼";
  }
  const spToggle = $("#start-path-toggle");
  if (spToggle) {
    spToggle.addEventListener("click", () => {
      pathOpen = !pathOpen;
      try { localStorage.setItem("se-path-open", String(pathOpen)); } catch {}
      if (pathOpen) renderStartPath();
      syncStartPathToggle();
    });
    if (pathOpen) renderStartPath();
    syncStartPathToggle();
  }

  // =========================================================================
  // Initial Route Boot
  // =========================================================================
  const ALT_TABS = ["practice", "blueprints", "cheatsheets", "review", "progress"];
  function parseHash() {
    const raw = (location.hash || "").replace(/^#/, "");
    const p = new URLSearchParams(raw);
    return {
      tab: p.get("tab"),
      lesson: p.get("lesson"),
      step: p.get("step") ? Math.max(0, Number(p.get("step")) - 1) : 0
    };
  }

  function boot() {
    const route = parseHash();
    if (route.tab && ALT_TABS.includes(route.tab)) {
      const last = localStorage.getItem(KEYS.lastLesson) || DEFAULT_LESSON;
      openLesson(last, 0, false).then(() => switchTab(route.tab, false));
    } else if (route.lesson && LESSON_MAP[route.lesson]) {
      openLesson(route.lesson, route.step, true);
    } else {
      let last = null;
      try { last = localStorage.getItem(KEYS.lastLesson); } catch {}
      const startId = last && LESSON_MAP[last] ? last : DEFAULT_LESSON;
      openLesson(startId, 0, true);
    }
  }

  window.addEventListener("hashchange", () => {
    const route = parseHash();
    if (route.tab && ALT_TABS.includes(route.tab)) {
      switchTab(route.tab, false);
    } else if (route.lesson && LESSON_MAP[route.lesson] && route.lesson !== state.lessonId) {
      openLesson(route.lesson, route.step, true);
    }
  });

  window.SEApp = Object.assign(window.SEApp || {}, {
    state, iso, DATA, LESSON_MAP, KEYS,
    goToStep, openLesson, switchTab, readJson, writeJson, escapeHtml, loadScript, toast, copyText,
    refreshStep() { if (state.lesson) applyStepDom(state.stepIdx, false); },
    setPaused(p) { state.paused = !!p; iso.setPaused(state.paused); syncPauseButton(); }
  });
  document.dispatchEvent(new CustomEvent("se:ready"));

  boot();
})();
