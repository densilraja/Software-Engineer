/*
 * Software Engineer · learning features
 *  - Canvas: speed (0.5x-2x), step scrubber, auto-play steps, "What if?" controls
 *    (users slider, cache toggle, click a box to kill it), request tracing (click a dot)
 *  - Code box: highlights the line that matches the current step
 *  - "Predict the next step" prompts mid-lesson + a quiz after each lesson
 *  - Review tab: flashcards with spaced repetition + timed interview mode
 *  - Progress tab: streak, activity, topics done, weak areas
 * Everything is stored in localStorage on this device.
 */
(function () {
  const A = window.SEApp;
  if (!A) return;
  const { state, iso, DATA, LESSON_MAP, escapeHtml: esc, readJson, writeJson, toast } = A;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const FK = {
    activity: "se-activity",
    quiz: "se-quiz",
    predict: "se-predict-stats",
    predictOff: "se-predict-off",
    cards: "se-cards",
    cardsNew: "se-cards-new",
    interview: "se-interview",
    speed: "se-speed"
  };

  // ---------------------------------------------------------------------------
  // Small helpers
  // ---------------------------------------------------------------------------
  const pad = (n) => String(n).padStart(2, "0");
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const plain = (s) => (s || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const firstSentences = (s, max = 170) => {
    const t = plain(s);
    const parts = t.match(/[^.!?]+[.!?]?/g) || [t];
    let out = "";
    for (const p of parts) {
      if ((out + p).length > max && out) break;
      out += p;
    }
    out = out.trim();
    return out.length > max ? out.slice(0, max - 1).trimEnd() + "…" : out;
  };
  const md = (text) => (window.marked ? window.marked.parse(text || "", { gfm: true }) : `<p>${esc(text)}</p>`);
  const moduleTitle = (id) => (DATA.modules.find((m) => m.id === id) || {}).title || id;

  function logActivity() {
    const a = readJson(FK.activity, {});
    const k = dayKey();
    a[k] = (a[k] || 0) + 1;
    writeJson(FK.activity, a);
  }

  function streaks() {
    const a = readJson(FK.activity, {});
    const d = new Date();
    if (!a[dayKey(d)]) d.setDate(d.getDate() - 1);
    let cur = 0;
    while (a[dayKey(d)]) { cur++; d.setDate(d.getDate() - 1); }
    const days = Object.keys(a).sort();
    let best = 0, run = 0, prev = null;
    for (const k of days) {
      const t = new Date(k + "T00:00:00");
      run = prev && (t - prev) / 86400000 === 1 ? run + 1 : 1;
      best = Math.max(best, run);
      prev = t;
    }
    return { cur, best: Math.max(best, cur) };
  }

  // Modal (centred dialog). Returns { root, box, close }.
  function openModal(html, opts = {}) {
    const root = document.createElement("div");
    root.className = "modal-backdrop fx-modal";
    root.innerHTML = `<div class="fx-dialog${opts.wide ? " wide" : ""}" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(root);
    const box = $(".fx-dialog", root);
    let closed = false;
    const onKey = (e) => { if (e.key === "Escape") { e.preventDefault(); close(); } };
    function close() {
      if (closed) return;
      closed = true;
      document.removeEventListener("keydown", onKey, true);
      root.remove();
      if (opts.onClose) opts.onClose();
    }
    root.addEventListener("click", (e) => { if (e.target === root && !opts.sticky) close(); });
    document.addEventListener("keydown", onKey, true);
    $$("[data-close]", root).forEach((b) => b.addEventListener("click", close));
    return { root, box, close };
  }

  async function ensureScript(globalName, src) {
    if (window[globalName]) return window[globalName];
    await A.loadScript(src);
    return window[globalName];
  }

  // ---------------------------------------------------------------------------
  // 1. Canvas toolbar: speed, auto steps, what-if, quiz; scrubber under canvas
  // ---------------------------------------------------------------------------
  const controls = $(".canvas-controls");
  const speedWrap = document.createElement("label");
  speedWrap.className = "fx-speed";
  speedWrap.title = "Animation speed";
  speedWrap.innerHTML = `<span>Speed</span><select id="fx-speed">
      <option value="0.5">0.5x</option><option value="0.75">0.75x</option><option value="1">1x</option>
      <option value="1.5">1.5x</option><option value="2">2x</option></select>`;
  controls.prepend(speedWrap);
  const speedSel = $("#fx-speed");
  speedSel.value = String(readJson(FK.speed, 1));
  if (!speedSel.value) speedSel.value = "1";
  iso.setSpeed(Number(speedSel.value));
  speedSel.addEventListener("change", () => {
    iso.setSpeed(Number(speedSel.value));
    writeJson(FK.speed, Number(speedSel.value));
    if (auto.on) scheduleAuto();
  });

  const extraBtns = document.createElement("div");
  extraBtns.className = "fx-extra-controls";
  extraBtns.innerHTML = `
    <button class="btn" id="fx-whatif" title="Change load, kill boxes, turn the cache off">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
      <span>What if?</span></button>
    <button class="btn" id="fx-quiz-btn" title="Quick quiz on this lesson">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      <span>Quiz</span></button>`;
  controls.appendChild(extraBtns);

  const stage = $("#iso-stage");
  const scrub = document.createElement("div");
  scrub.className = "fx-scrub";
  scrub.innerHTML = `
    <button class="btn btn-sm" id="fx-auto" title="Play through the steps automatically">
      <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg><span>Auto-play steps</span></button>
    <input type="range" id="fx-scrub" min="1" max="1" value="1" step="1" aria-label="Scrub through steps">
    <span class="fx-scrub-label" id="fx-scrub-label">1 / 1</span>`;
  stage.after(scrub);
  const scrubInput = $("#fx-scrub");
  scrubInput.addEventListener("input", () => {
    stopAuto();
    A.goToStep(Number(scrubInput.value) - 1);
  });

  // Auto-play through steps
  const auto = { on: false, timer: null };
  function scheduleAuto() {
    clearTimeout(auto.timer);
    if (!auto.on || !state.lesson) return;
    auto.timer = setTimeout(() => {
      if (!auto.on || !state.lesson) return;
      if (state.paused) { scheduleAuto(); return; }
      if (state.stepIdx >= state.lesson.steps.length - 1) { stopAuto(); return; }
      A.goToStep(state.stepIdx + 1);
    }, 4200 / iso.speed);
  }
  function stopAuto() {
    auto.on = false;
    clearTimeout(auto.timer);
    const b = $("#fx-auto");
    b.classList.remove("btn-primary");
    $("span", b).textContent = "Auto-play steps";
  }
  $("#fx-auto").addEventListener("click", () => {
    if (auto.on) { stopAuto(); return; }
    auto.on = true;
    const b = $("#fx-auto");
    b.classList.add("btn-primary");
    $("span", b).textContent = "Stop auto-play";
    if (state.lesson && state.stepIdx >= state.lesson.steps.length - 1) A.goToStep(0);
    scheduleAuto();
  });

  // ---------------------------------------------------------------------------
  // 2. What if? simulation
  // ---------------------------------------------------------------------------
  const wiPanel = document.createElement("div");
  wiPanel.className = "fx-whatif hidden";
  wiPanel.innerHTML = `
    <div class="fx-wi-row">
      <label class="fx-wi-field"><span>Users <b id="fx-wi-users-val">1x</b></span>
        <input type="range" id="fx-wi-users" min="0.5" max="10" step="0.5" value="1"></label>
      <label class="fx-wi-toggle" id="fx-wi-cache-wrap"><input type="checkbox" id="fx-wi-cache" checked> <span>Cache on</span></label>
      <button class="btn btn-sm" id="fx-wi-kill">Kill a random server</button>
      <button class="btn btn-sm" id="fx-wi-reset">Reset</button>
      <button class="btn btn-sm" id="fx-wi-close">Close</button>
    </div>
    <div class="fx-wi-hint">Tip: click any box in the diagram to take it down, click again to bring it back.</div>
    <div class="fx-wi-summary" id="fx-wi-summary"></div>`;
  $(".canvas-toolbar").after(wiPanel);

  const wi = { on: false, users: 1, cacheOff: false, down: new Set(), lessonId: null };

  const HOP_MS = { users: 0, lb: 1, server: 4, cache: 1, db: 9, queue: 3, bucket: 14, cloud: 20, box: 2 };

  function saturation(util) {
    if (!(util >= 0)) return 1;
    if (util < 70) return 1;
    if (util < 100) return 1 + (util - 70) / 12;
    return 3.5 + (util - 100) / 8;
  }

  function computeWhatIf(lesson) {
    const nodes = lesson.nodes || [];
    const servers = nodes.filter((n) => n.kind === "server");
    const caches = nodes.filter((n) => n.kind === "cache");
    const hasLb = nodes.some((n) => n.kind === "lb");
    const down = new Set(wi.down);
    const offBadge = {};
    if (wi.cacheOff) caches.forEach((c) => { down.add(c.id); offBadge[c.id] = "CACHE OFF"; });
    const alive = servers.filter((n) => !down.has(n.id));
    const u = wi.users;
    const loadByNode = {};
    const perServer = servers.length && alive.length
      ? (hasLb || servers.length === 1 ? (30 * u * servers.length) / alive.length : 30 * u)
      : 0;
    alive.forEach((n) => { loadByNode[n.id] = perServer; });
    const cacheUp = caches.some((c) => !down.has(c.id));
    nodes.filter((n) => n.kind === "db" && !down.has(n.id)).forEach((n) => {
      loadByNode[n.id] = 22 * u * (caches.length && !cacheUp ? 3 : 1);
    });
    caches.filter((c) => !down.has(c.id)).forEach((c) => { loadByNode[c.id] = 15 * u; });
    nodes.filter((n) => (n.kind === "lb" || n.kind === "queue") && !down.has(n.id)).forEach((n) => { loadByNode[n.id] = 12 * u; });
    return {
      down, offBadge, loadByNode, servers, alive, caches, cacheUp, hasLb,
      dotsPer: Math.max(1, Math.min(6, Math.round(2 * Math.sqrt(u))))
    };
  }

  function whatIfMetrics(step) {
    const lesson = state.lesson;
    if (!wi.on || !lesson || wi.lessonId !== lesson.id) return null;
    const c = computeWhatIf(lesson);
    const utils = Object.values(c.loadByNode).filter((x) => isFinite(x));
    const maxUtil = utils.length ? Math.max(...utils) : 0;
    const rps = Math.round(1200 * wi.users);
    let lat = (25 + (c.caches.length && !c.cacheUp ? 60 : 0)) * saturation(maxUtil);
    let err = 0;
    if (c.servers.length && !c.alive.length) err = 100;
    else if (c.servers.length > 1 && !c.hasLb) err = (100 * (c.servers.length - c.alive.length)) / c.servers.length;
    if (maxUtil > 100) err = Math.max(err, Math.min(100, ((maxUtil - 100) / maxUtil) * 100));
    const pk = (step.diagram && step.diagram.packets) || [];
    const realDown = new Set(wi.down);
    if (pk.length) {
      const broken = pk.filter((p) => realDown.has(p.from) || realDown.has(p.to)).length;
      const reroutable = pk.filter((p) => c.hasLb && c.alive.length && c.servers.some((s) => s.id === p.to) && realDown.has(p.to)).length;
      err = Math.max(err, ((broken - reroutable) / pk.length) * 100);
    }
    if (c.servers.length === 0 && wi.down.size && !pk.length) err = Math.max(err, 50);
    lat = Math.round(lat);
    const st = (bad, warn) => (bad ? "bad" : warn ? "warn" : "neutral");
    renderWhatIfSummary(c, maxUtil, lat, err);
    return [
      { label: "USERS", value: `${wi.users}x`, status: wi.users > 1 ? "warn" : "neutral", icon: "users" },
      { label: "REQUESTS / S", value: rps.toLocaleString("en-US"), status: "neutral", icon: "activity" },
      { label: "P95 LATENCY", value: `${lat.toLocaleString("en-US")} ms`, status: st(lat > 400, lat > 120), icon: "clock" },
      { label: "ERRORS", value: `${err.toFixed(err > 0 && err < 10 ? 1 : 0)}%`, status: st(err >= 5, err > 0), icon: "alert" },
      { label: "BUSIEST BOX", value: `${Math.round(maxUtil)}%`, status: st(maxUtil >= 100, maxUtil >= 80), icon: "cpu" }
    ];
  }

  function renderWhatIfSummary(c, maxUtil, lat, err) {
    const parts = [];
    if (c.servers.length) parts.push(`${c.alive.length} of ${c.servers.length} server${c.servers.length > 1 ? "s" : ""} up`);
    if (wi.down.size) {
      const names = [...wi.down].map((id) => (state.lesson.nodes.find((n) => n.id === id) || {}).label || id);
      parts.push(`down: ${names.join(", ")}`);
    }
    if (c.caches.length) parts.push(c.cacheUp ? "cache serving hits" : "cache off, every read goes to the database");
    let why;
    if (err >= 99) why = "Nothing is left to handle these requests, so they all fail.";
    else if (maxUtil >= 100) why = "At least one box is past 100% of its capacity. Requests queue up, latency explodes and some time out.";
    else if (wi.down.size && c.hasLb && c.alive.length && c.alive.length < c.servers.length) why = "The load balancer sends traffic to the servers that are still up, so they each carry more load.";
    else if (wi.down.size && err > 0) why = "Requests that need the dead box fail. Add a replica or a fallback to survive this.";
    else if (maxUtil >= 80) why = "Running hot. One more traffic spike and this tips over: time to scale out.";
    else if (c.caches.length && !c.cacheUp) why = "Without the cache the database does all the work, so reads are slower and it fills up faster.";
    else why = "Healthy. Push the users slider or kill a box to see what breaks first.";
    $("#fx-wi-summary").innerHTML = `<b>${esc(parts.join(" · ") || "Normal load")}</b><span>${esc(why)}</span>`;
  }

  function applyWhatIf() {
    const lesson = state.lesson;
    if (!lesson) return;
    if (wi.on && wi.lessonId === lesson.id) {
      const c = computeWhatIf(lesson);
      iso.whatIf = { down: c.down, loadByNode: c.loadByNode, offBadge: c.offBadge, dotsPer: c.dotsPer };
      A.metricsOverride = whatIfMetrics;
    } else {
      iso.whatIf = null;
      A.metricsOverride = null;
    }
    $("#metrics-row").dataset.sig = "";
    A.refreshStep();
  }

  function setWhatIf(on) {
    const lesson = state.lesson;
    if (!lesson) return;
    if (on && lesson.sceneType === "isometric-stage") {
      toast("This lesson has its own live controls in the steps");
      return;
    }
    wi.on = on;
    if (on && wi.lessonId !== lesson.id) resetWhatIf(false);
    wi.lessonId = lesson.id;
    wiPanel.classList.toggle("hidden", !on);
    $("#fx-whatif").classList.toggle("btn-primary", on);
    $("#fx-wi-cache-wrap").hidden = !(lesson.nodes || []).some((n) => n.kind === "cache");
    $("#fx-wi-kill").hidden = !(lesson.nodes || []).some((n) => n.kind === "server");
    stage.classList.toggle("fx-wi-on", on);
    applyWhatIf();
    if (on) logActivity();
  }

  function resetWhatIf(apply = true) {
    wi.users = 1;
    wi.cacheOff = false;
    wi.down = new Set();
    $("#fx-wi-users").value = "1";
    $("#fx-wi-users-val").textContent = "1x";
    $("#fx-wi-cache").checked = true;
    if (apply) applyWhatIf();
  }

  $("#fx-whatif").addEventListener("click", () => setWhatIf(!wi.on));
  $("#fx-wi-close").addEventListener("click", () => setWhatIf(false));
  $("#fx-wi-reset").addEventListener("click", () => resetWhatIf(true));
  $("#fx-wi-users").addEventListener("input", (e) => {
    wi.users = Number(e.target.value);
    $("#fx-wi-users-val").textContent = `${wi.users}x`;
    applyWhatIf();
  });
  $("#fx-wi-cache").addEventListener("change", (e) => {
    wi.cacheOff = !e.target.checked;
    $("span", $("#fx-wi-cache-wrap")).textContent = e.target.checked ? "Cache on" : "Cache off";
    applyWhatIf();
  });
  $("#fx-wi-kill").addEventListener("click", () => {
    const up = (state.lesson.nodes || []).filter((n) => n.kind === "server" && !wi.down.has(n.id));
    if (!up.length) { toast("Every server is already down"); return; }
    wi.down.add(up[Math.floor(Math.random() * up.length)].id);
    applyWhatIf();
  });

  iso.onNodeClick = (id) => {
    if (!state.lesson || state.lesson.sceneType === "isometric-stage") return;
    if (!wi.on) setWhatIf(true);
    if (wi.down.has(id)) wi.down.delete(id);
    else wi.down.add(id);
    applyWhatIf();
  };

  // ---------------------------------------------------------------------------
  // 3. Request tracing: click a moving dot
  // ---------------------------------------------------------------------------
  const tracePop = document.createElement("div");
  tracePop.className = "fx-trace hidden";
  $(".canvas-wrap").appendChild(tracePop);
  let tracePausedByUs = false;

  function closeTrace() {
    tracePop.classList.add("hidden");
    if (tracePausedByUs) { A.setPaused(false); tracePausedByUs = false; }
  }

  iso.onDotClick = (info, cx, cy) => {
    const lesson = state.lesson;
    if (!lesson) return;
    const nodeById = Object.fromEntries((lesson.nodes || []).map((n) => [n.id, n]));
    const steps = lesson.steps;
    const cur = info.stepIdx;
    let start = cur;
    while (start > 0 && steps[start - 1].scenario === steps[cur].scenario) start--;
    const hops = [];
    for (let j = start; j < cur; j++) {
      (steps[j].diagram.packets || []).slice(0, 1).forEach((p) => hops.push([p.from, p.to]));
    }
    hops.push([info.from, info.to]);
    // keep a connected chain ending at this request
    const chain = [];
    for (let i = hops.length - 1; i >= 0; i--) {
      if (!chain.length || hops[i][1] === chain[0][0]) chain.unshift(hops[i]);
    }
    const c = wi.on && wi.lessonId === lesson.id ? computeWhatIf(lesson) : null;
    let total = 0;
    const rows = chain.map(([f, t]) => {
      const tn = nodeById[t] || { kind: "box", label: t };
      const util = c ? c.loadByNode[t] : undefined;
      const ms = Math.round(((HOP_MS[tn.kind] ?? 2) || 0.5) * saturation(util) * 10) / 10;
      total += ms;
      return `<tr><td>${esc((nodeById[f] || {}).label || f)} → ${esc(tn.label)}</td><td>${ms} ms</td></tr>`;
    }).join("");
    const target = nodeById[info.to] || { label: info.to, kind: "box" };
    const kindName = { users: "client", lb: "load balancer / gateway", server: "service", cache: "cache", db: "database / store", queue: "queue / log", bucket: "storage", cloud: "network / cloud", box: "component" }[target.kind] || "component";
    const status = info.kind === "fail" ? "Failed" : info.kind === "warn" ? "Slow / degraded" : info.kind === "ok" ? "OK" : "In flight";
    let reason = "";
    if (c && c.down.has(info.to)) reason = `${target.label} is down, so this request never gets an answer.`;
    else if (c && c.down.has(info.from)) reason = `${(nodeById[info.from] || {}).label} is down, so it cannot send this.`;
    else if (c && (c.loadByNode[info.to] || 0) >= 100) reason = `${target.label} is overloaded (${Math.round(c.loadByNode[info.to])}%), so the request waits in a queue or times out.`;
    else if (info.kind === "fail") reason = "This step shows a failure path.";
    tracePop.innerHTML = `
      <div class="fx-trace-head"><b>Request trace</b><button class="fx-x" aria-label="Close">×</button></div>
      ${info.label ? `<div class="fx-trace-label">${esc(info.label)}</div>` : ""}
      <div class="fx-trace-meta"><span class="fx-tag is-${info.kind}">${status}</span> handled by <b>${esc(target.label)}</b>${target.sub ? ` <i>(${esc(target.sub)})</i>` : ""}, a ${esc(kindName)}</div>
      <table class="fx-trace-table"><tbody>${rows}</tbody><tfoot><tr><td>Total so far</td><td>${Math.round(total * 10) / 10} ms</td></tr></tfoot></table>
      ${reason ? `<div class="fx-trace-reason">${esc(reason)}</div>` : ""}
      <div class="fx-trace-note">Latencies are typical teaching values, not measurements.</div>`;
    const wrap = $(".canvas-wrap").getBoundingClientRect();
    tracePop.classList.remove("hidden");
    const pw = tracePop.offsetWidth, ph = tracePop.offsetHeight;
    let left = cx - wrap.left + 14, top = cy - wrap.top + 14;
    if (left + pw > wrap.width - 8) left = Math.max(8, cx - wrap.left - pw - 14);
    if (top + ph > wrap.height - 8) top = Math.max(8, cy - wrap.top - ph - 14);
    tracePop.style.left = `${left}px`;
    tracePop.style.top = `${top}px`;
    $(".fx-x", tracePop).addEventListener("click", closeTrace);
    if (!state.paused) { A.setPaused(true); tracePausedByUs = true; }
  };
  document.addEventListener("click", (e) => {
    if (!tracePop.classList.contains("hidden") && !tracePop.contains(e.target) && !e.target.closest(".iso-dot")) closeTrace();
  });

  // ---------------------------------------------------------------------------
  // 4. Code synced to the animation
  // ---------------------------------------------------------------------------
  const STOP = new Set("the and for with from into that this then than your you are was were has have not but all any can its via per out one two use uses using step next when what where which who how why does did done set get put new".split(" "));
  function tokens(text) {
    return (text || "").toLowerCase().split(/[^a-z0-9_@./-]+/).filter((t) => t.length >= 3 && !STOP.has(t));
  }
  function syncCode(lesson, idx) {
    const codeEl = $("#code-text");
    const pre = codeEl && codeEl.parentElement;
    if (!pre) return;
    let hl = $(".fx-code-hl", pre);
    if (!hl) {
      hl = document.createElement("div");
      hl.className = "fx-code-hl";
      pre.appendChild(hl);
    }
    const step = lesson.steps[idx];
    const lines = codeEl.textContent.split("\n");
    if ($("#code-box").hidden || lines.length < 2) { hl.hidden = true; return; }
    const pk = (step.diagram && step.diagram.packets) || [];
    const phrases = [step.title, step.shortTitle, ...pk.map((p) => p.label)].filter(Boolean);
    const codeSpans = ((step.explanation || "").match(/`([^`]+)`/g) || []).map((x) => x.slice(1, -1));
    const toks = new Set([...tokens(phrases.join(" ")), ...tokens(codeSpans.join(" "))]);
    let best = -1, bestScore = 0;
    lines.forEach((line, i) => {
      const l = line.toLowerCase();
      if (!l.trim() || /^\s*(\/\/|#|--)/.test(line) && lines.length > 3) { /* comments still count a little */ }
      let score = 0;
      toks.forEach((t) => { if (l.includes(t)) score += Math.min(8, t.length); });
      phrases.forEach((p) => {
        const pl = String(p).toLowerCase().replace(/[()"']/g, "").trim();
        if (pl.length >= 4 && l.includes(pl)) score += 12;
      });
      codeSpans.forEach((cs) => { if (cs.length >= 3 && line.includes(cs)) score += 10; });
      if (score > bestScore) { bestScore = score; best = i; }
    });
    if (best < 0 || bestScore < 4) { hl.hidden = true; pre.removeAttribute("data-line"); return; }
    const cs = getComputedStyle(codeEl);
    let lh = parseFloat(cs.lineHeight);
    if (!lh) lh = codeEl.getBoundingClientRect().height / lines.length;
    const top = codeEl.offsetTop + best * lh;
    hl.hidden = false;
    hl.style.top = `${top}px`;
    hl.style.height = `${lh}px`;
    hl.title = `Line ${best + 1} matches this step`;
    pre.setAttribute("data-line", `▶ line ${best + 1}`);
    if (top < pre.scrollTop || top + lh > pre.scrollTop + pre.clientHeight) {
      pre.scrollTop = Math.max(0, top - pre.clientHeight / 2);
    }
  }

  // ---------------------------------------------------------------------------
  // 5. Predict the next step (mid-lesson) + lesson quiz
  // ---------------------------------------------------------------------------
  const askedPredict = new Set();

  function stepOptions(lesson, correctIdx, count = 3) {
    const correct = lesson.steps[correctIdx].title;
    const pool = shuffle(lesson.steps.map((s) => s.title).filter((t, i) => t && t !== correct && i !== correctIdx - 1));
    const distract = [...new Set(pool)].slice(0, count - 1);
    return shuffle([correct, ...distract]);
  }

  function recordPredict(lessonId, right) {
    const p = readJson(FK.predict, {});
    const r = p[lessonId] || { right: 0, total: 0 };
    r.total++;
    if (right) r.right++;
    p[lessonId] = r;
    writeJson(FK.predict, p);
    logActivity();
  }

  A.beforeNext = (idx) => {
    const lesson = state.lesson;
    if (!lesson || auto.on || readJson(FK.predictOff, false)) return false;
    const n = lesson.steps.length;
    if (n < 6) return false;
    const checkpoints = [Math.floor(n * 0.4), Math.floor(n * 0.7)];
    if (!checkpoints.includes(idx)) return false;
    const key = `${lesson.id}:${idx}`;
    if (askedPredict.has(key)) return false;
    askedPredict.add(key);
    const opts = stepOptions(lesson, idx + 1);
    if (opts.length < 2) return false;
    const correct = lesson.steps[idx + 1].title;
    const m = openModal(`
      <div class="fx-modal-head"><span class="eyebrow">PREDICT THE NEXT STEP</span><button class="fx-x" data-close aria-label="Close">×</button></div>
      <p class="fx-q">You just saw <b>${esc(lesson.steps[idx].title)}</b>. What happens next?</p>
      <div class="fx-opts">${opts.map((o, i) => `<button class="fx-opt" data-i="${i}">${esc(o)}</button>`).join("")}</div>
      <div class="fx-feedback" hidden></div>
      <div class="fx-modal-foot">
        <label class="fx-check"><input type="checkbox" id="fx-predict-off"> Don't ask me during lessons</label>
        <button class="btn btn-primary" id="fx-predict-go">Skip →</button>
      </div>`, { onClose: () => A.goToStep(idx + 1) });
    let answered = false;
    $$(".fx-opt", m.box).forEach((b) => b.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      const right = opts[Number(b.dataset.i)] === correct;
      $$(".fx-opt", m.box).forEach((x) => {
        x.disabled = true;
        if (opts[Number(x.dataset.i)] === correct) x.classList.add("is-right");
      });
      if (!right) b.classList.add("is-wrong");
      const fb = $(".fx-feedback", m.box);
      fb.hidden = false;
      fb.className = `fx-feedback ${right ? "is-right" : "is-wrong"}`;
      fb.textContent = right ? "Nice, that's what happens next." : `Not quite. Next is "${correct}".`;
      $("#fx-predict-go").textContent = "Continue →";
      recordPredict(lesson.id, right);
    }));
    $("#fx-predict-off", m.box).addEventListener("change", (e) => writeJson(FK.predictOff, e.target.checked));
    $("#fx-predict-go", m.box).addEventListener("click", m.close);
    return true;
  };

  function parseQA(mdText) {
    const out = [];
    const re = /<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi;
    let mm;
    while ((mm = re.exec(mdText))) {
      const q = plain(mm[1]);
      const a = mm[2].trim();
      if (!q || !a || !/\?|^(explain|what|how|why|when|compare|describe|name|give|list|design|walk)/i.test(q)) continue;
      out.push({ q, a, short: firstSentences(a) });
    }
    return out;
  }

  async function buildQuiz(lesson) {
    const meta = LESSON_MAP[lesson.id];
    let mdText = state.noteLessonId === lesson.id ? state.noteMd : "";
    if (!mdText && meta) {
      try { mdText = await (await fetch(meta.notePath)).text(); } catch { mdText = ""; }
    }
    const qa = parseQA(mdText).filter((x) => x.short.length > 12);
    const questions = [];
    shuffle(qa).slice(0, 3).forEach((item) => {
      const others = shuffle(qa.filter((o) => o !== item && o.short !== item.short).map((o) => o.short));
      let distract = [...new Set(others)].slice(0, 3);
      if (distract.length < 2) {
        const extra = shuffle(lesson.steps.map((s) => firstSentences(s.explanation, 150)).filter((t) => t && t !== item.short));
        distract = [...new Set([...distract, ...extra])].slice(0, 3);
      }
      if (distract.length < 1) return;
      questions.push({ type: "qa", q: item.q, options: shuffle([item.short, ...distract]), answer: item.short, explain: item.a });
    });
    const n = lesson.steps.length;
    const predictCount = questions.length >= 3 ? 1 : 2;
    const idxs = shuffle([...Array(Math.max(0, n - 1)).keys()]).slice(0, predictCount);
    idxs.forEach((k) => {
      const opts = stepOptions(lesson, k + 1, 4);
      if (opts.length < 2) return;
      questions.push({
        type: "predict",
        q: `In the animation, what happens right after "${lesson.steps[k].title}"?`,
        options: opts,
        answer: lesson.steps[k + 1].title,
        explain: lesson.steps[k + 1].explanation || ""
      });
    });
    return questions.slice(0, 5);
  }

  async function openQuiz() {
    const lesson = state.lesson;
    if (!lesson) return;
    const qs = await buildQuiz(lesson);
    if (!qs.length) { toast("No quiz questions for this lesson yet"); return; }
    let i = 0, score = 0;
    const missed = [];
    const m = openModal(`
      <div class="fx-modal-head"><span class="eyebrow">LESSON QUIZ · ${esc(lesson.title)}</span><button class="fx-x" data-close aria-label="Close">×</button></div>
      <div class="fx-progress"><div class="fx-progress-fill"></div></div>
      <div class="fx-quiz-body"></div>`, { wide: true });
    const body = $(".fx-quiz-body", m.box);
    const bar = $(".fx-progress-fill", m.box);

    function show() {
      bar.style.width = `${(i / qs.length) * 100}%`;
      if (i >= qs.length) return finish();
      const q = qs[i];
      body.innerHTML = `
        <div class="fx-qnum">Question ${i + 1} of ${qs.length}${q.type === "predict" ? " · predict the step" : ""}</div>
        <p class="fx-q">${esc(q.q)}</p>
        <div class="fx-opts">${q.options.map((o, k) => `<button class="fx-opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>
        <div class="fx-feedback" hidden></div>
        <div class="fx-modal-foot"><span></span><button class="btn btn-primary" id="fx-quiz-next" hidden>${i === qs.length - 1 ? "See score" : "Next question →"}</button></div>`;
      $$(".fx-opt", body).forEach((b) => b.addEventListener("click", () => {
        const choice = q.options[Number(b.dataset.k)];
        const right = choice === q.answer;
        $$(".fx-opt", body).forEach((x) => {
          x.disabled = true;
          if (q.options[Number(x.dataset.k)] === q.answer) x.classList.add("is-right");
        });
        if (right) score++;
        else { b.classList.add("is-wrong"); missed.push(q); }
        const fb = $(".fx-feedback", body);
        fb.hidden = false;
        fb.className = `fx-feedback ${right ? "is-right" : "is-wrong"}`;
        fb.innerHTML = right ? "Correct." : "Not quite. The right answer is highlighted in green.";
        $("#fx-quiz-next").hidden = false;
        $("#fx-quiz-next").focus();
      }));
      $("#fx-quiz-next").addEventListener("click", () => { i++; show(); });
    }

    function finish() {
      const pct = Math.round((score / qs.length) * 100);
      const all = readJson(FK.quiz, {});
      const prev = all[lesson.id] || {};
      all[lesson.id] = {
        topicId: lesson.topicId, score, total: qs.length, pct,
        best: Math.max(prev.best || 0, pct), attempts: (prev.attempts || 0) + 1, at: Date.now()
      };
      writeJson(FK.quiz, all);
      logActivity();
      updateQuizBadge();
      body.innerHTML = `
        <div class="fx-score ${pct >= 80 ? "is-good" : pct >= 50 ? "is-mid" : "is-low"}"><b>${score} / ${qs.length}</b><span>${pct >= 80 ? "Solid. You've got this lesson." : pct >= 50 ? "Getting there. Review the ones you missed." : "Worth another pass through the animation and notes."}</span></div>
        ${missed.length ? `<div class="fx-missed"><div class="eyebrow">REVIEW WHAT YOU MISSED</div>${missed.map((q) => `
          <details class="fx-missed-item"><summary>${esc(q.q)}</summary><div class="md">${q.type === "qa" ? md(q.explain) : `<p><b>${esc(q.answer)}</b></p><p>${esc(q.explain)}</p>`}</div></details>`).join("")}</div>` : ""}
        <div class="fx-modal-foot"><button class="btn" id="fx-quiz-again">Try again</button><button class="btn btn-primary" data-close>Done</button></div>`;
      $("[data-close]", body).addEventListener("click", m.close);
      $("#fx-quiz-again").addEventListener("click", () => { m.close(); openQuiz(); });
    }
    show();
  }

  $("#fx-quiz-btn").addEventListener("click", openQuiz);

  // Quiz call-to-action under "You'll learn"
  const learnCard = $(".learn-card");
  if (learnCard) {
    const cta = document.createElement("div");
    cta.className = "fx-learn-cta";
    cta.innerHTML = `<button class="btn btn-primary btn-sm" id="fx-quiz-cta">Take the lesson quiz</button><span id="fx-quiz-best"></span>`;
    learnCard.appendChild(cta);
    $("#fx-quiz-cta").addEventListener("click", openQuiz);
  }
  function updateQuizBadge() {
    const lesson = state.lesson;
    const el = $("#fx-quiz-best");
    if (!lesson || !el) return;
    const r = readJson(FK.quiz, {})[lesson.id];
    el.textContent = r ? `Best: ${r.best}%` : "Not taken yet";
  }

  // ---------------------------------------------------------------------------
  // Step hook: scrubber, code sync, auto-play, end-of-lesson nudge
  // ---------------------------------------------------------------------------
  let lastLessonId = null;
  let lastActivityStep = "";
  document.addEventListener("se:step", (e) => {
    const { lesson, stepIdx, total } = e.detail;
    scrubInput.max = String(total);
    scrubInput.value = String(stepIdx + 1);
    $("#fx-scrub-label").textContent = `${stepIdx + 1} / ${total}`;
    if (lesson.id !== lastLessonId) {
      lastLessonId = lesson.id;
      closeTrace();
      if (wi.on && wi.lessonId !== lesson.id) setWhatIf(false);
      if (auto.on && stepIdx === 0) scheduleAuto(); else if (auto.on) stopAuto();
      $("#fx-whatif").hidden = lesson.sceneType === "isometric-stage" || String(lesson.topicId || lesson.id).startsWith("dsa-");
      updateQuizBadge();
    }
    requestAnimationFrame(() => syncCode(lesson, stepIdx));
    if (auto.on) scheduleAuto();
    const sig = `${lesson.id}:${stepIdx}`;
    if (sig !== lastActivityStep && stepIdx > 0) { lastActivityStep = sig; logActivity(); }
    const quizBtn = $("#fx-quiz-btn");
    const taken = !!readJson(FK.quiz, {})[lesson.id];
    quizBtn.classList.toggle("fx-pulse", stepIdx === total - 1 && !taken);
  });

  // ---------------------------------------------------------------------------
  // Navigation: Review + Progress tabs
  // ---------------------------------------------------------------------------
  const nav = $(".top-nav");
  const tabDefs = [
    { tab: "review", label: "Review", svg: '<path d="M4 4h16v12H4z"/><path d="M8 20h8"/><path d="M12 16v4"/><path d="M9 9l2 2 4-4"/>' },
    { tab: "progress", label: "Progress", svg: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>' }
  ];
  tabDefs.forEach((t) => {
    const b = document.createElement("button");
    b.className = "nav-tab";
    b.dataset.tab = t.tab;
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t.svg}</svg><span class="tab-label">${t.label}</span>`;
    b.addEventListener("click", () => A.switchTab(t.tab));
    nav.appendChild(b);
  });

  const anchor = $("#view-cheatsheets");
  anchor.insertAdjacentHTML("afterend", `
    <section class="alt-view hidden" id="view-review">
      <div class="alt-header">
        <div>
          <span class="eyebrow">SPACED REPETITION</span>
          <h1>Review</h1>
          <p>Flashcards come from each lesson's quick revision. Cards you get right come back later, and cards you miss come back soon. Or switch to interview mode for a timed question.</p>
        </div>
        <div class="fx-seg" role="tablist">
          <button class="fx-seg-btn active" data-mode="cards">Flashcards</button>
          <button class="fx-seg-btn" data-mode="interview">Interview mode</button>
        </div>
      </div>
      <div id="fx-review-cards"></div>
      <div id="fx-review-interview" hidden></div>
    </section>
    <section class="alt-view hidden" id="view-progress">
      <div class="alt-header">
        <div>
          <span class="eyebrow">YOUR STUDY</span>
          <h1>Progress</h1>
          <p>Streak, lessons finished, quiz scores and the topics that need more work. Saved in this browser only.</p>
        </div>
      </div>
      <div id="fx-progress"></div>
    </section>`);

  let reviewMode = "cards";
  $$("#view-review .fx-seg-btn").forEach((b) => b.addEventListener("click", () => {
    reviewMode = b.dataset.mode;
    $$("#view-review .fx-seg-btn").forEach((x) => x.classList.toggle("active", x === b));
    $("#fx-review-cards").hidden = reviewMode !== "cards";
    $("#fx-review-interview").hidden = reviewMode !== "interview";
    if (reviewMode === "cards") renderCards(); else renderInterview();
  }));

  document.addEventListener("se:tab", (e) => {
    const t = e.detail.tab;
    if (t !== "learn") { stopAuto(); closeTrace(); }
    if (t === "review") { if (reviewMode === "cards") renderCards(); else renderInterview(); }
    if (t === "progress") renderProgress();
  });

  // Practice tab: shortcut into interview mode
  const practiceHeader = $("#view-practice .alt-header");
  if (practiceHeader) {
    const b = document.createElement("button");
    b.className = "btn btn-primary";
    b.textContent = "Interview mode (timed)";
    b.addEventListener("click", () => {
      reviewMode = "interview";
      A.switchTab("review");
      $$("#view-review .fx-seg-btn").forEach((x) => x.classList.toggle("active", x.dataset.mode === "interview"));
      $("#fx-review-cards").hidden = true;
      $("#fx-review-interview").hidden = false;
      renderInterview();
      history.replaceState(null, "", "#tab=review");
    });
    practiceHeader.appendChild(b);
  }

  // ---------------------------------------------------------------------------
  // 6. Flashcards with spaced repetition
  // ---------------------------------------------------------------------------
  const DAY = 86400000;
  const INTERVALS = [0, 1, 2, 4, 8, 16, 35, 75]; // days per box
  const NEW_PER_DAY = 20;
  const deck = { filter: null, queue: [], current: null, revealed: false };

  function studiedTopics() {
    const ids = new Set();
    Object.keys(state.stepProgress || {}).forEach((id) => LESSON_MAP[id] && ids.add(LESSON_MAP[id].topicId));
    state.done.forEach((id) => LESSON_MAP[id] && ids.add(LESSON_MAP[id].topicId));
    return ids;
  }

  function newCountToday() {
    const n = readJson(FK.cardsNew, {});
    return n.day === dayKey() ? n.count : 0;
  }

  function buildQueue() {
    const all = window.FLASHCARDS || [];
    const st = readJson(FK.cards, {});
    const now = Date.now();
    let pool = all;
    if (deck.filter === "studied") {
      const t = studiedTopics();
      pool = t.size ? all.filter((c) => t.has(c.topicId)) : all;
    } else if (deck.filter) {
      pool = all.filter((c) => c.topicId === deck.filter);
    }
    const due = pool.filter((c) => st[c.id] && st[c.id].due <= now).sort((a, b) => st[a.id].due - st[b.id].due);
    const fresh = pool.filter((c) => !st[c.id]);
    const room = Math.max(0, NEW_PER_DAY - newCountToday());
    // new cards in course order, so easier lessons come first
    const order = Object.fromEntries(DATA.lessons.map((l, i) => [l.id, i]));
    fresh.sort((a, b) => (order[a.lessonId] ?? 0) - (order[b.lessonId] ?? 0));
    deck.queue = [...due, ...fresh.slice(0, room)];
    return { due: due.length, fresh: fresh.length, pool: pool.length, room, st };
  }

  async function renderCards() {
    const host = $("#fx-review-cards");
    if (!window.FLASHCARDS) {
      host.innerHTML = `<div class="search-empty">Loading flashcards…</div>`;
      try { await ensureScript("FLASHCARDS", "assets/js/flashcards-data.js"); } catch { host.innerHTML = `<div class="search-empty">Could not load flashcards.</div>`; return; }
    }
    if (deck.filter === null) deck.filter = studiedTopics().size ? "studied" : "";
    const info = buildQueue();
    const learned = Object.values(info.st).filter((s) => s.box >= 3).length;
    host.innerHTML = `
      <div class="filter-bar">
        <select class="filter-select" id="fx-deck">
          <option value="studied">Topics I've started</option>
          <option value="">All topics</option>
          ${DATA.modules.map((m) => `<option value="${m.id}">${m.num}. ${esc(m.title)}</option>`).join("")}
        </select>
        <span class="pill pill-peach">${info.due} due</span>
        <span class="pill pill-sky">${Math.min(info.room, info.fresh)} new today</span>
        <span class="pill pill-sage">${learned} learned</span>
      </div>
      <div id="fx-card-area"></div>`;
    $("#fx-deck").value = deck.filter;
    $("#fx-deck").addEventListener("change", (e) => { deck.filter = e.target.value; renderCards(); });
    nextCard();
  }

  function nextCard() {
    const area = $("#fx-card-area");
    if (!area) return;
    deck.current = deck.queue.shift() || null;
    deck.revealed = false;
    if (!deck.current) {
      area.innerHTML = `<div class="fx-card fx-card-empty"><b>All caught up.</b><span>No cards due right now. Come back tomorrow, pick another topic, or try interview mode.</span></div>`;
      return;
    }
    const c = deck.current;
    const st = readJson(FK.cards, {})[c.id];
    area.innerHTML = `
      <div class="fx-card">
        <div class="fx-card-top"><span class="eyebrow">${esc(moduleTitle(c.topicId))} · ${esc(c.lessonTitle)}</span><span class="fx-card-box">${st ? `box ${st.box}` : "new"}</span></div>
        <div class="fx-card-front">${esc(c.front)}</div>
        <div class="fx-card-back" hidden>${esc(c.back)}</div>
        <div class="fx-card-actions">
          <button class="btn btn-primary" id="fx-reveal">Show answer <kbd class="kbd">Space</kbd></button>
          <div class="fx-rate" hidden>
            <button class="btn" data-r="again">Again <kbd class="kbd">1</kbd></button>
            <button class="btn" data-r="hard">Hard <kbd class="kbd">2</kbd></button>
            <button class="btn btn-primary" data-r="good">Good <kbd class="kbd">3</kbd></button>
            <button class="btn" data-r="easy">Easy <kbd class="kbd">4</kbd></button>
          </div>
        </div>
        <div class="fx-card-foot"><span>${deck.queue.length} more in this session</span><a href="#lesson=${encodeURIComponent(c.lessonId)}" class="fx-link">Open lesson →</a></div>
      </div>`;
    $("#fx-reveal").addEventListener("click", reveal);
    $$(".fx-rate [data-r]").forEach((b) => b.addEventListener("click", () => rate(b.dataset.r)));
  }

  function reveal() {
    if (!deck.current || deck.revealed) return;
    deck.revealed = true;
    $(".fx-card-back").hidden = false;
    $("#fx-reveal").hidden = true;
    $(".fx-rate").hidden = false;
  }

  function rate(r) {
    const c = deck.current;
    if (!c || !deck.revealed) return;
    const all = readJson(FK.cards, {});
    const now = Date.now();
    const s = all[c.id] || { box: 0, lapses: 0, reviews: 0 };
    if (!all[c.id]) {
      const n = readJson(FK.cardsNew, {});
      writeJson(FK.cardsNew, { day: dayKey(), count: (n.day === dayKey() ? n.count : 0) + 1 });
    }
    s.reviews++;
    if (r === "again") { s.box = 0; s.lapses++; s.due = now + 60 * 1000; deck.queue.splice(Math.min(3, deck.queue.length), 0, c); }
    else if (r === "hard") { s.box = Math.max(1, s.box); s.due = now + Math.max(10 * 60 * 1000, INTERVALS[s.box] * DAY * 0.5); }
    else if (r === "good") { s.box = Math.min(7, s.box + 1); s.due = now + INTERVALS[s.box] * DAY; }
    else { s.box = Math.min(7, s.box + 2); s.due = now + INTERVALS[s.box] * DAY * 1.3; }
    s.topicId = c.topicId;
    all[c.id] = s;
    writeJson(FK.cards, all);
    logActivity();
    nextCard();
  }

  document.addEventListener("keydown", (e) => {
    if (state.tab !== "review" || reviewMode !== "cards" || document.querySelector(".fx-modal")) return;
    const tag = (e.target && e.target.tagName) || "";
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
    if (e.key === " " && !deck.revealed) { e.preventDefault(); reveal(); }
    else if (deck.revealed && ["1", "2", "3", "4"].includes(e.key)) {
      e.preventDefault();
      rate(["again", "hard", "good", "easy"][Number(e.key) - 1]);
    }
  });

  // ---------------------------------------------------------------------------
  // 7. Interview mode: random question, timer, model answer, self-rating
  // ---------------------------------------------------------------------------
  const iv = { topic: "", minutes: 2, timer: null, endAt: 0, item: null, seen: new Set() };

  function weakTopics() {
    return computeTopicScores().filter((t) => t.samples > 0).sort((a, b) => a.score - b.score).slice(0, 5).map((t) => t.id);
  }

  async function renderInterview() {
    const host = $("#fx-review-interview");
    if (!window.PRACTICE_DATA) {
      host.innerHTML = `<div class="search-empty">Loading interview questions…</div>`;
      try { await ensureScript("PRACTICE_DATA", "assets/js/practice-data.js"); } catch { host.innerHTML = `<div class="search-empty">Could not load questions.</div>`; return; }
    }
    const ivStats = readJson(FK.interview, {});
    const answered = Object.values(ivStats).reduce((s, t) => s + (t.n || 0), 0);
    host.innerHTML = `
      <div class="filter-bar">
        <select class="filter-select" id="fx-iv-topic">
          <option value="">All topics</option>
          <option value="weak">My weak areas</option>
          ${DATA.modules.map((m) => `<option value="${m.id}">${m.num}. ${esc(m.title)}</option>`).join("")}
        </select>
        <select class="filter-select" id="fx-iv-min">
          <option value="1">1 minute</option><option value="2">2 minutes</option><option value="3">3 minutes</option><option value="5">5 minutes</option>
        </select>
        <button class="btn btn-primary" id="fx-iv-start">${iv.item ? "Next question" : "Start"}</button>
        <span class="pill pill-lavender">${answered} answered</span>
      </div>
      <div id="fx-iv-area"><div class="fx-card fx-card-empty"><b>How it works</b><span>You get a random interview question and a timer. Answer out loud or on paper, then reveal the model answer and rate yourself honestly. Your ratings feed the weak areas on the Progress tab.</span></div></div>`;
    $("#fx-iv-topic").value = iv.topic;
    $("#fx-iv-min").value = String(iv.minutes);
    $("#fx-iv-topic").addEventListener("change", (e) => { iv.topic = e.target.value; });
    $("#fx-iv-min").addEventListener("change", (e) => { iv.minutes = Number(e.target.value); });
    $("#fx-iv-start").addEventListener("click", nextInterview);
  }

  function nextInterview() {
    const all = window.PRACTICE_DATA || [];
    let pool = all;
    if (iv.topic === "weak") {
      const w = new Set(weakTopics());
      pool = w.size ? all.filter((q) => w.has(q.topicId)) : all;
      if (!w.size) toast("No weak areas yet, so picking from everything");
    } else if (iv.topic) {
      pool = all.filter((q) => q.topicId === iv.topic);
    }
    let fresh = pool.filter((q) => !iv.seen.has(q.id));
    if (!fresh.length) { iv.seen.clear(); fresh = pool; }
    if (!fresh.length) return;
    iv.item = fresh[Math.floor(Math.random() * fresh.length)];
    iv.seen.add(iv.item.id);
    $("#fx-iv-start").textContent = "Next question";
    const area = $("#fx-iv-area");
    area.innerHTML = `
      <div class="fx-card fx-iv-card">
        <div class="fx-card-top"><span class="eyebrow">${esc(iv.item.moduleTitle)} · ${esc(iv.item.lessonTitle)}</span><span class="fx-timer" id="fx-iv-timer">0:00</span></div>
        <div class="fx-timebar"><div class="fx-timebar-fill" id="fx-iv-bar"></div></div>
        <div class="fx-card-front">${esc(plain(iv.item.q))}</div>
        <div class="fx-iv-answer md" hidden></div>
        <div class="fx-card-actions">
          <button class="btn btn-primary" id="fx-iv-reveal">Reveal model answer</button>
          <div class="fx-rate" hidden>
            <button class="btn" data-s="0">Missed it</button>
            <button class="btn" data-s="0.5">Partly</button>
            <button class="btn btn-primary" data-s="1">Nailed it</button>
          </div>
        </div>
        <div class="fx-card-foot"><span>Answer out loud before you reveal.</span><a href="#lesson=${encodeURIComponent(iv.item.lessonId)}" class="fx-link">Open lesson →</a></div>
      </div>`;
    clearInterval(iv.timer);
    iv.endAt = Date.now() + iv.minutes * 60000;
    const tick = () => {
      const left = Math.max(0, iv.endAt - Date.now());
      const t = $("#fx-iv-timer");
      if (!t) { clearInterval(iv.timer); return; }
      t.textContent = `${Math.floor(left / 60000)}:${pad(Math.floor((left % 60000) / 1000))}`;
      $("#fx-iv-bar").style.width = `${(left / (iv.minutes * 60000)) * 100}%`;
      t.classList.toggle("is-low", left < 15000);
      if (left <= 0) {
        clearInterval(iv.timer);
        t.textContent = "Time's up";
        revealInterview();
      }
    };
    tick();
    iv.timer = setInterval(tick, 250);
    $("#fx-iv-reveal").addEventListener("click", revealInterview);
    $$("#fx-iv-area [data-s]").forEach((b) => b.addEventListener("click", () => rateInterview(Number(b.dataset.s))));
  }

  function revealInterview() {
    const box = $(".fx-iv-answer");
    if (!box || !box.hidden) return;
    clearInterval(iv.timer);
    box.innerHTML = md(iv.item.a);
    box.hidden = false;
    try { $$("pre code", box).forEach((c) => window.hljs && window.hljs.highlightElement(c)); } catch {}
    $("#fx-iv-reveal").hidden = true;
    $("#fx-iv-area .fx-rate").hidden = false;
  }

  function rateInterview(s) {
    const st = readJson(FK.interview, {});
    const t = st[iv.item.topicId] || { n: 0, sum: 0 };
    t.n++;
    t.sum += s;
    st[iv.item.topicId] = t;
    writeJson(FK.interview, st);
    logActivity();
    toast(s === 1 ? "Nice one" : s === 0.5 ? "Noted, it'll come back" : "Added to your weak areas");
    nextInterview();
  }

  // ---------------------------------------------------------------------------
  // 8. Progress dashboard
  // ---------------------------------------------------------------------------
  function computeTopicScores() {
    const quiz = readJson(FK.quiz, {});
    const pred = readJson(FK.predict, {});
    const ivs = readJson(FK.interview, {});
    const cards = readJson(FK.cards, {});
    return DATA.modules.map((m) => {
      let num = 0, den = 0, samples = 0;
      Object.entries(quiz).forEach(([id, r]) => { if (r.topicId === m.id) { num += r.pct / 100; den++; samples++; } });
      Object.entries(pred).forEach(([id, r]) => {
        if (LESSON_MAP[id] && LESSON_MAP[id].topicId === m.id && r.total) { num += (r.right / r.total) * 0.5; den += 0.5; samples++; }
      });
      const iv = ivs[m.id];
      if (iv && iv.n) { num += iv.sum / iv.n; den++; samples += iv.n; }
      const cs = Object.values(cards).filter((c) => c.topicId === m.id);
      if (cs.length) {
        const reviews = cs.reduce((s, c) => s + c.reviews, 0);
        const lapses = cs.reduce((s, c) => s + c.lapses, 0);
        num += 1 - Math.min(1, lapses / Math.max(1, reviews));
        den++;
        samples += reviews;
      }
      const done = m.lessonIds.filter((id) => state.done.has(id)).length;
      return { id: m.id, title: m.title, num: m.num, total: m.lessonIds.length, done, score: den ? num / den : 1, samples, quizCount: Object.values(quiz).filter((r) => r.topicId === m.id).length };
    });
  }

  // DSA tracker: Blind 75 + every DSA problem, grouped by pattern.
  // A problem counts as solved once its dry run reaches the last step (same rule as "lesson done").
  function renderDsaTracker() {
    const probs = DATA.lessons.filter((l) => l.category === "dsa" && l.lessonNum > 1 && l.topicId !== "dsa-roadmap");
    if (!probs.length) return "";
    const isDone = (l) => state.done.has(l.id);
    const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
    const blind = probs.filter((l) => l.blind75);
    const blindDone = blind.filter(isDone).length;
    const allDone = probs.filter(isDone).length;
    const LV = [["Beginner", "Easy"], ["Intermediate", "Medium"], ["Advanced", "Hard"]];
    const byLevel = LV.map(([k, label]) => {
      const ls = probs.filter((l) => l.level === k);
      return `${label} ${ls.filter(isDone).length}/${ls.length}`;
    }).join(" · ");
    const groups = DATA.modules.filter((m) => m.id.startsWith("dsa-") && m.id !== "dsa-roadmap").map((m) => {
      const ls = probs.filter((l) => l.topicId === m.id);
      return { m, ls, done: ls.filter(isDone).length, b: ls.filter((l) => l.blind75) };
    }).filter((g) => g.ls.length);
    const short = (t) => t.replace(/^DSA:\s*/, "");
    const chip = (l) => `<button class="fx-dsa-chip${isDone(l) ? " done" : ""}" data-open="${esc(l.id)}" title="${esc(l.title)}${l.lc ? " (LeetCode " + l.lc + ")" : ""}">
        <span class="fx-dsa-tick">${isDone(l) ? "✓" : ""}</span><span class="fx-dsa-title">${esc(l.title)}</span>${l.lc ? `<span class="fx-dsa-lc">#${l.lc}</span>` : ""}</button>`;
    return `
      <section class="fx-panel fx-dsa">
        <div class="fx-year-head"><div class="eyebrow">DSA TRACKER</div><span class="fx-muted">A problem counts as solved when you reach the last step of its dry run.</span></div>
        <div class="fx-dsa-stats">
          <div class="fx-dsa-stat"><b>${blindDone} / ${blind.length}</b><span>Blind 75 solved</span><span class="fx-topic-bar"><span style="width:${pct(blindDone, blind.length)}%"></span></span></div>
          <div class="fx-dsa-stat"><b>${allDone} / ${probs.length}</b><span>All DSA problems</span><span class="fx-topic-bar"><span style="width:${pct(allDone, probs.length)}%"></span></span></div>
          <div class="fx-dsa-stat"><b>${pct(allDone, probs.length)}%</b><span>${byLevel}</span></div>
        </div>
        <div class="fx-topics">${groups.map((g) => `
          <button class="fx-topic" data-open="${esc((g.ls.find((l) => !isDone(l)) || g.ls[0]).id)}">
            <span class="fx-topic-name">${esc(short(g.m.title))}</span>
            <span class="fx-topic-bar"><span style="width:${pct(g.done, g.ls.length)}%"></span></span>
            <span class="fx-topic-num">${g.done}/${g.ls.length}${g.b.length ? ` · Blind 75: ${g.b.filter(isDone).length}/${g.b.length}` : ""}</span>
          </button>`).join("")}</div>
        <details class="fx-dsa-list">
          <summary>Blind 75 checklist</summary>
          ${groups.filter((g) => g.b.length).map((g) => `<div class="fx-dsa-group"><div class="fx-dsa-gname">${esc(short(g.m.title))} <span class="fx-muted">${g.b.filter(isDone).length}/${g.b.length}</span></div><div class="fx-dsa-chips">${g.b.map(chip).join("")}</div></div>`).join("")}
        </details>
        <details class="fx-dsa-list">
          <summary>All ${probs.length} problems</summary>
          ${groups.map((g) => `<div class="fx-dsa-group"><div class="fx-dsa-gname">${esc(short(g.m.title))} <span class="fx-muted">${g.done}/${g.ls.length}</span></div><div class="fx-dsa-chips">${g.ls.map(chip).join("")}</div></div>`).join("")}
        </details>
      </section>`;
  }

  function renderProgress() {
    const host = $("#fx-progress");
    const { cur, best } = streaks();
    const activity = readJson(FK.activity, {});
    const quiz = Object.values(readJson(FK.quiz, {}));
    const quizAvg = quiz.length ? Math.round(quiz.reduce((s, r) => s + r.pct, 0) / quiz.length) : null;
    const cards = readJson(FK.cards, {});
    const now = Date.now();
    const learned = Object.values(cards).filter((c) => c.box >= 3).length;
    const due = Object.values(cards).filter((c) => c.due <= now).length;
    const ivs = Object.values(readJson(FK.interview, {})).reduce((s, t) => s + t.n, 0);
    const doneCount = state.done.size;
    const totalLessons = DATA.lessons.length;
    const topics = computeTopicScores();
    const weak = topics.filter((t) => t.samples > 0 && t.score < 0.75).sort((a, b) => a.score - b.score).slice(0, 5);

    // 365-day heatmap ending today, GitHub style: one column per week, rows Sun..Sat
    const end = new Date();
    end.setHours(0, 0, 0, 0);
    const first = new Date(end);
    first.setDate(first.getDate() - 364);
    const start = new Date(first);
    start.setDate(start.getDate() - start.getDay()); // back to Sunday so rows line up
    const daysHtml = [];
    const monthHtml = [];
    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let col = 0, lastMonth = -1, activeDays = 0, yearTotal = 0;
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      if (d.getDay() === 0) {
        col++;
        if (d.getMonth() !== lastMonth) {
          lastMonth = d.getMonth();
          monthHtml.push(`<span style="grid-column:${col}">${MONTHS[lastMonth]}</span>`);
        }
      }
      if (d < first) { daysHtml.push(`<span class="fx-day fx-day-pad"></span>`); continue; }
      const k = dayKey(d);
      const v = activity[k] || 0;
      if (v) { activeDays++; yearTotal += v; }
      const lvl = v === 0 ? 0 : v < 5 ? 1 : v < 15 ? 2 : v < 40 ? 3 : 4;
      daysHtml.push(`<span class="fx-day l${lvl}" title="${k}: ${v} activities"></span>`);
    }

    const nextFor = (topicId) => {
      const m = DATA.modules.find((x) => x.id === topicId);
      const quizMap = readJson(FK.quiz, {});
      const worst = m.lessonIds.filter((id) => quizMap[id]).sort((a, b) => quizMap[a].pct - quizMap[b].pct)[0];
      return worst || m.lessonIds.find((id) => !state.done.has(id)) || m.lessonIds[0];
    };

    host.innerHTML = `
      <div class="fx-stats">
        <div class="fx-stat"><span class="eyebrow">STREAK</span><b>${cur} day${cur === 1 ? "" : "s"}</b><span>best ${best}</span></div>
        <div class="fx-stat"><span class="eyebrow">LESSONS DONE</span><b>${doneCount} / ${totalLessons}</b><span>${Math.round((doneCount / totalLessons) * 100)}% of the course</span></div>
        <div class="fx-stat"><span class="eyebrow">QUIZZES</span><b>${quiz.length}</b><span>${quizAvg === null ? "none taken yet" : `average ${quizAvg}%`}</span></div>
        <div class="fx-stat"><span class="eyebrow">FLASHCARDS</span><b>${learned} learned</b><span>${due} due now</span></div>
        <div class="fx-stat"><span class="eyebrow">INTERVIEW</span><b>${ivs}</b><span>questions answered</span></div>
      </div>
      <section class="fx-panel fx-year">
        <div class="fx-year-head"><div class="eyebrow">LAST 365 DAYS</div><span class="fx-muted">${activeDays} active day${activeDays === 1 ? "" : "s"} · longest streak ${best} · current ${cur}</span></div>
        <div class="fx-heat-scroll">
          <div class="fx-heat-wrap">
            <div class="fx-heat-months" style="grid-template-columns:repeat(${col},13px)">${monthHtml.join("")}</div>
            <div class="fx-heat-body">
              <div class="fx-heat-days"><span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span></div>
              <div class="fx-heat">${daysHtml.join("")}</div>
            </div>
          </div>
        </div>
        <div class="fx-heat-legend"><span>less</span><span class="fx-day l0"></span><span class="fx-day l1"></span><span class="fx-day l2"></span><span class="fx-day l3"></span><span class="fx-day l4"></span><span>more</span></div>
      </section>
      <div class="fx-panels fx-panels-one">
        <section class="fx-panel">
          <div class="eyebrow">WEAK AREAS</div>
          ${weak.length ? `<ul class="fx-weak">${weak.map((t) => `
            <li><div><b>${esc(t.title)}</b><span>${Math.round(t.score * 100)}% right across quizzes, cards and interview answers</span></div>
            <div class="fx-weak-actions"><button class="btn btn-sm" data-open="${esc(nextFor(t.id))}">Revisit lesson</button><button class="btn btn-sm" data-drill="${t.id}">Drill cards</button></div></li>`).join("")}</ul>`
            : `<p class="fx-muted">Nothing flagged yet. Take a few lesson quizzes, review flashcards or try interview mode, and topics you struggle with will show up here.</p>`}
        </section>
      </div>
      ${renderDsaTracker()}
      <section class="fx-panel">
        <div class="eyebrow">TOPICS</div>
        <div class="fx-topics">${topics.map((t) => `
          <button class="fx-topic" data-open="${esc(DATA.modules.find((m) => m.id === t.id).lessonIds.find((id) => !state.done.has(id)) || DATA.modules.find((m) => m.id === t.id).lessonIds[0])}">
            <span class="fx-topic-name">${t.num}. ${esc(t.title)}</span>
            <span class="fx-topic-bar"><span style="width:${(t.done / t.total) * 100}%"></span></span>
            <span class="fx-topic-num">${t.done}/${t.total}${t.quizCount ? ` · quiz ${Math.round(t.score * 100)}%` : ""}</span>
          </button>`).join("")}</div>
      </section>`;
    const heatScroll = $(".fx-heat-scroll", host);
    if (heatScroll) heatScroll.scrollLeft = heatScroll.scrollWidth; // show the most recent weeks first
    $$("[data-open]", host).forEach((b) => b.addEventListener("click", () => { A.switchTab("learn"); A.openLesson(b.dataset.open, 0, true); }));
    $$("[data-drill]", host).forEach((b) => b.addEventListener("click", () => {
      deck.filter = b.dataset.drill;
      reviewMode = "cards";
      A.switchTab("review");
      $$("#view-review .fx-seg-btn").forEach((x) => x.classList.toggle("active", x.dataset.mode === "cards"));
      $("#fx-review-cards").hidden = false;
      $("#fx-review-interview").hidden = true;
      renderCards();
    }));
  }
})();
