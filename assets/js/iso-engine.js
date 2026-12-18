/*
 * IsoEngine: lightweight isometric 3D-style SVG diagram & animation engine.
 * Supports:
 *   1. Rich "isometric-stage" lessons (diagonal user crowd platform, 3D diamond
 *      server blocks, load bars, booting timer badges, streaming request dots).
 *   2. "projected" lessons (all converted legacy flows rendered as crisp 3D
 *      isometric blocks with animated dashed paths, traveling dots & badges).
 * Respects prefers-reduced-motion and pause/replay controls.
 */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const VW = 1000;
  const VH = 540;

  const USER_COLORS = [
    "#f2b880", "#b8c7f2", "#c5e0b4", "#e8b4c8",
    "#f5d97e", "#d2bce8", "#a8d8d8", "#f0a899"
  ];

  const TONES = {
    mauve:    { top: "#d4b0b5", sideL: "#bc9197", sideR: "#a87c82", stroke: "#2b2623" },
    overloaded:{ top: "#d4a5ab", sideL: "#bd848c", sideR: "#a66c74", stroke: "#6e1f27" },
    blue:     { top: "#d6e2f0", sideL: "#bccde0", sideR: "#a6b9cf", stroke: "#3b4a59" },
    booting:  { top: "#d8e3f0", sideL: "#c0cfe0", sideR: "#adbed1", stroke: "#4a5a6a" },
    sage:     { top: "#cde2bf", sideL: "#b2cc9f", sideR: "#9bb887", stroke: "#2b2623" },
    ok:       { top: "#cde2bf", sideL: "#b2cc9f", sideR: "#9bb887", stroke: "#2b2623" },
    peach:    { top: "#f2d3b8", sideL: "#deb896", sideR: "#cca27e", stroke: "#2b2623" },
    sand:     { top: "#ebe1cc", sideL: "#d5c8ae", sideR: "#c2b396", stroke: "#2b2623" },
    lavender: { top: "#dcd3f2", sideL: "#c2b5e0", sideR: "#ada0cf", stroke: "#2b2623" },
    down:     { top: "#dedad2", sideL: "#c4bfb5", sideR: "#b0aba0", stroke: "#6e2b2b" },
    warn:     { top: "#f5dfad", sideL: "#dec387", sideR: "#c9ac6d", stroke: "#6e4e12" },
    idle:     { top: "#f7f3ea", sideL: "#e3ddd0", sideR: "#d1cabd", stroke: "#8a8275" }
  };

  function el(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    if (attrs) {
      for (const k in attrs) {
        if (attrs[k] !== undefined && attrs[k] !== null) {
          node.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function seeded(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function drawGlyph(kind, cx, cy, parent, color = "#2b2623") {
    const g = el("g", {
      transform: `translate(${cx},${cy})`,
      fill: "none",
      stroke: color,
      "stroke-width": "1.6",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }, parent);

    if (kind === "server") {
      el("rect", { x: -11, y: -11, width: 22, height: 9, rx: 2, fill: "rgba(255,255,255,0.45)" }, g);
      el("rect", { x: -11, y: 1, width: 22, height: 9, rx: 2, fill: "rgba(255,255,255,0.45)" }, g);
      el("circle", { cx: -6, cy: -6.5, r: 1.2, fill: color, stroke: "none" }, g);
      el("line", { x1: 1, y1: -6.5, x2: 7, y2: -6.5 }, g);
      el("circle", { cx: -6, cy: 5.5, r: 1.2, fill: color, stroke: "none" }, g);
      el("line", { x1: 1, y1: 5.5, x2: 7, y2: 5.5 }, g);
    } else if (kind === "db") {
      el("ellipse", { cx: 0, cy: -7, rx: 10, ry: 4, fill: "rgba(255,255,255,0.5)" }, g);
      el("path", { d: "M-10,-7 L-10,7 A10,4 0 0,0 10,7 L10,-7", fill: "rgba(255,255,255,0.28)" }, g);
      el("path", { d: "M-10,0 A10,4 0 0,0 10,0" }, g);
    } else if (kind === "cache") {
      el("polygon", { points: "1,-11 -8,1 -1,1 -3,11 8,-2 1,-2", fill: "rgba(255,255,255,0.55)" }, g);
    } else if (kind === "queue") {
      el("rect", { x: -12, y: -6, width: 6, height: 12, rx: 1.5, fill: "rgba(255,255,255,0.5)" }, g);
      el("rect", { x: -3, y: -6, width: 6, height: 12, rx: 1.5, fill: "rgba(255,255,255,0.5)" }, g);
      el("rect", { x: 6, y: -6, width: 6, height: 12, rx: 1.5, fill: "rgba(255,255,255,0.5)" }, g);
    } else if (kind === "lb") {
      el("circle", { cx: -8, cy: 0, r: 3, fill: "rgba(255,255,255,0.6)" }, g);
      el("circle", { cx: 8, cy: -7, r: 2.5, fill: "rgba(255,255,255,0.6)" }, g);
      el("circle", { cx: 8, cy: 0, r: 2.5, fill: "rgba(255,255,255,0.6)" }, g);
      el("circle", { cx: 8, cy: 7, r: 2.5, fill: "rgba(255,255,255,0.6)" }, g);
      el("path", { d: "M-5,0 L5,-7 M-5,0 L5,0 M-5,0 L5,7" }, g);
    } else if (kind === "bucket") {
      el("path", { d: "M-9,-7 L-7,9 L7,9 L9,-7 Z", fill: "rgba(255,255,255,0.45)" }, g);
      el("ellipse", { cx: 0, cy: -7, rx: 9, ry: 3, fill: "rgba(255,255,255,0.65)" }, g);
    } else if (kind === "cloud") {
      el("path", { d: "M-8,6 H8 A5,5 0 0,0 8,-4 A7,7 0 0,0 -5,-5 A5,5 0 0,0 -8,6 Z", fill: "rgba(255,255,255,0.5)" }, g);
    } else {
      el("rect", { x: -10, y: -9, width: 20, height: 18, rx: 3, fill: "rgba(255,255,255,0.45)" }, g);
      el("path", { d: "M-5,-2 L-1,1 L-5,4 M1,4 H6" }, g);
    }
  }

  function drawPerson(x, y, color, parent, scale = 1) {
    const g = el("g", { transform: `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${scale})`, class: "iso-person" }, parent);
    // tiny ground shadow
    el("ellipse", { cx: 0, cy: 1.5, rx: 4.5, ry: 2, fill: "rgba(0,0,0,0.12)" }, g);
    // torso
    el("rect", { x: -4.2, y: -15, width: 8.4, height: 14, rx: 3.8, fill: color, stroke: "#2b2623", "stroke-width": "1.2" }, g);
    // head
    el("circle", { cx: 0, cy: -20.5, r: 3.6, fill: "#f7ece1", stroke: "#2b2623", "stroke-width": "1.2" }, g);
  }

  function drawLoadPill(x, y, load, parent) {
    const g = el("g", { transform: `translate(${x},${y})`, class: "iso-load-pill" }, parent);
    const w = 68, h = 20;
    // hard offset shadow
    el("rect", { x: -w / 2 + 1.5, y: -h / 2 + 1.5, width: w, height: h, rx: 10, fill: "#222" }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: "#fffdf9", stroke: "#222", "stroke-width": "1.1" }, g);
    const pct = Math.max(0, Math.min(100, load));
    const fill = pct >= 85 ? "#d94343" : pct >= 65 ? "#d98c2b" : "#5a9a3c";
    // mini bar track
    el("rect", { x: -24, y: -2.5, width: 22, height: 5, rx: 2.5, fill: "#e6e0d4" }, g);
    el("rect", { x: -24, y: -2.5, width: Math.max(2, (22 * pct) / 100), height: 5, rx: 2.5, fill }, g);
    const t = el("text", {
      x: 16, y: 3.2, "text-anchor": "middle",
      "font-size": "9.5", "font-weight": "700",
      fill: pct >= 85 ? "#b82e2e" : "#222",
      "font-family": "var(--font-mono)"
    }, g);
    t.textContent = `${pct}%`;
  }

  function drawTimerPill(x, y, text, parent) {
    const g = el("g", { transform: `translate(${x},${y})`, class: "iso-timer-pill" }, parent);
    const w = Math.max(66, text.length * 6.5 + 26);
    const h = 21;
    el("rect", { x: -w / 2 + 1.5, y: -h / 2 + 1.5, width: w, height: h, rx: 10.5, fill: "#222" }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10.5, fill: "#f8e8c8", stroke: "#222", "stroke-width": "1.1" }, g);
    // tiny hourglass icon
    el("path", {
      d: `M${-w / 2 + 10},-4.5 H${-w / 2 + 16} L${-w / 2 + 13},0 L${-w / 2 + 16},4.5 H${-w / 2 + 10} L${-w / 2 + 13},0 Z`,
      fill: "none", stroke: "#222", "stroke-width": "1.1"
    }, g);
    const t = el("text", {
      x: 6, y: 3.2, "text-anchor": "middle",
      "font-size": "9.5", "font-weight": "700",
      fill: "#222", "font-family": "var(--font-mono)"
    }, g);
    t.textContent = text;
  }

  function drawCaptionPill(x, y, text, parent) {
    if (!text) return;
    const g = el("g", { transform: `translate(${x},${y})`, class: "iso-caption-pill" }, parent);
    const w = Math.max(110, text.length * 6.4 + 30);
    const h = 24;
    el("rect", { x: -w / 2 + 2, y: -h / 2 + 2, width: w, height: h, rx: 12, fill: "#222" }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill: "#fffdf9", stroke: "#222", "stroke-width": "1.1" }, g);
    const t = el("text", {
      x: 0, y: 3.5, "text-anchor": "middle",
      "font-size": "10", "font-weight": "600",
      fill: "#2b2623", "font-family": "var(--font-mono)"
    }, g);
    t.textContent = text;
  }

  class IsoEngine {
    constructor(container) {
      this.container = container;
      this.lesson = null;
      this.loadedLessonId = null;
      this.stepIdx = 0;
      this.paused = false;
      this.rafId = null;
      this.startTime = performance.now();
      this.speed = 1;          // 0.5x .. 2x playback speed
      this.clock = 0;          // virtual ms, advances by real time * speed while playing
      this.clockStart = 0;
      this.whatIf = null;      // { down: Set<id>, loadByNode: {id: pct}, offBadge: {id: text}, dotsPer: n }
      this.onNodeClick = null; // (nodeId) => void
      this.onDotClick = null;  // (dotInfo, clientX, clientY) => void
      this.dots = [];
      this.cache = { nodes: {}, edges: {}, groupsBuilt: false, platformBuilt: false, people: [], lastUsers: -1 };
      this.buildSvg();
    }

    buildSvg() {
      this.container.innerHTML = "";
      this.svg = el("svg", {
        viewBox: `0 0 ${VW} ${VH}`,
        class: "iso-svg",
        preserveAspectRatio: "xMidYMid meet",
        role: "img"
      }, this.container);

      const defs = el("defs", {}, this.svg);
      // Faint isometric grid pattern inside canvas
      const pat = el("pattern", {
        id: "isoGrid",
        width: "48",
        height: "27.71",
        patternUnits: "userSpaceOnUse"
      }, defs);
      el("path", {
        d: "M 0 13.855 L 24 0 L 48 13.855 L 24 27.71 Z",
        fill: "none",
        stroke: "var(--grid-line)",
        "stroke-width": "0.8"
      }, pat);

      // Soft drop shadow filter for isometric blocks
      const flt = el("filter", { id: "isoDrop", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
      el("feDropShadow", { dx: "0", dy: "6", stdDeviation: "4", "flood-color": "#000", "flood-opacity": "0.08" }, flt);

      // Background grid rect
      el("rect", { x: 0, y: 0, width: VW, height: VH, fill: "url(#isoGrid)" }, this.svg);

      this.gBack = el("g", { class: "iso-layer-back" }, this.svg);
      this.gEdges = el("g", { class: "iso-layer-edges" }, this.svg);
      this.gNodes = el("g", { class: "iso-layer-nodes" }, this.svg);
      this.gFront = el("g", { class: "iso-layer-front" }, this.svg);
      this.gDots = el("g", { class: "iso-layer-dots" }, this.svg);
      this.gOverlay = el("g", { class: "iso-layer-overlay" }, this.svg);
    }

    load(lesson, stepIdx = 0) {
      const isNewLesson = !lesson || lesson.id !== this.loadedLessonId;
      this.lesson = lesson;
      if (isNewLesson) {
        this.loadedLessonId = lesson ? lesson.id : null;
        this.clearLayers();
      }
      this.svg.setAttribute("aria-label", lesson.diagramTitle || lesson.title);
      this.renderStep(stepIdx);
      this.startLoop();
    }

    setPaused(paused) {
      this.paused = !!paused;
      this.svg.classList.toggle("is-paused", this.paused);
    }

    setSpeed(x) {
      this.speed = Math.max(0.25, Math.min(3, Number(x) || 1));
    }

    replay() {
      this.startTime = performance.now();
      this.clockStart = this.clock;
      this.setPaused(false);
      this.renderStep(this.stepIdx);
    }

    destroy() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    clearLayers() {
      this.gBack.innerHTML = "";
      this.gEdges.innerHTML = "";
      this.gNodes.innerHTML = "";
      this.gFront.innerHTML = "";
      this.gDots.innerHTML = "";
      this.gOverlay.innerHTML = "";
      this.dots = [];
      this.cache = { nodes: {}, edges: {}, groupsBuilt: false, platformBuilt: false, people: [], lastUsers: -1 };
    }

    renderStep(stepIdx) {
      if (!this.lesson) return;
      this.stepIdx = Math.max(0, Math.min(this.lesson.steps.length - 1, stepIdx));
      this.startTime = performance.now();
      this.clockStart = this.clock;
      const step = this.lesson.steps[this.stepIdx];
      if (!step) return;

      if (this.lesson.sceneType === "isometric-stage") {
        this.renderIsometricStage(step);
      } else {
        this.renderProjectedFlow(step);
      }
      this.tickDots(performance.now());
    }

    // -----------------------------------------------------------------------
    // 1. Rich Isometric Stage renderer (flagship lessons)
    // -----------------------------------------------------------------------
    renderIsometricStage(step) {
      const diag = step.diagram || {};
      const nodeStates = diag.nodeStates || {};
      const plat = this.lesson.platform;

      // Helper to get point along platform front/top edge
      const platPoint = (t, offset = 0) => {
        if (!plat) return { x: 260, y: 360 };
        const dx = plat.p2.x - plat.p1.x;
        const dy = plat.p2.y - plat.p1.y;
        const len = Math.hypot(dx, dy) || 1;
        // Normal pointing up-right toward servers
        const nx = dy / len;
        const ny = -dx / len;
        return {
          x: plat.p1.x + dx * t + nx * offset,
          y: plat.p1.y + dy * t + ny * offset
        };
      };

      // Draw edges / request streams (behind nodes)
      this.gEdges.innerHTML = "";
      this.gDots.innerHTML = "";
      this.gOverlay.innerHTML = "";
      this.dots = [];
      const streams = diag.streams || [];
      streams.forEach((st, idx) => {
        let p1, p2;
        if (typeof st.fromUser === "number") {
          p1 = platPoint(st.fromUser, (plat ? plat.width * 0.42 : 0));
        } else {
          const fn = this.lesson.nodes.find((n) => n.id === st.from);
          if (!fn) return;
          p1 = { x: fn.x, y: fn.y };
        }
        const tn = this.lesson.nodes.find((n) => n.id === st.to);
        if (!tn) return;
        // Connect near bottom-left edge of target isometric diamond
        p2 = { x: tn.x - 18, y: tn.y + 18 };

        const isDashedOnly = !!st.dashedOnly;
        el("line", {
          x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
          class: "iso-edge" + (isDashedOnly ? " is-faint" : ""),
          "stroke-dasharray": isDashedOnly ? "4 5" : "5 5"
        }, this.gEdges);

        if (!isDashedOnly && (st.rate || 0) > 0) {
          const count = Math.max(1, Math.round(st.rate * 2));
          for (let k = 0; k < count; k++) {
            const isFail = st.failRate > 0 && ((k + idx) % Math.max(1, Math.round(1 / st.failRate)) === 0);
            this.dots.push({
              x1: p1.x, y1: p1.y,
              x2: p2.x, y2: p2.y,
              phase: k / count,
              speed: 0.34 + (st.rate * 0.08),
              kind: isFail ? "fail" : "req",
              el: this.createDotEl(isFail ? "fail" : "req")
            });
          }
        }
      });

      // Build all diamond nodes once (sorted by y), then reuse & update attributes
      const sortedNodes = [...this.lesson.nodes].sort((a, b) => a.y - b.y);
      sortedNodes.forEach((node) => {
        const st = nodeStates[node.id];
        this.drawIsoDiamondBlock(node, st || { visible: false });
      });

      // Draw user crowd platform once (in front of edges, nicely angled)
      if (plat) {
        const w = plat.width || 56;
        if (!this.cache.platformBuilt) {
          this.cache.platformBuilt = true;
          const dx = plat.p2.x - plat.p1.x;
          const dy = plat.p2.y - plat.p1.y;
          const len = Math.hypot(dx, dy) || 1;
          const nx = dy / len;
          const ny = -dx / len;
          const depth = 11;

          const c1 = { x: plat.p1.x + nx * w * 0.5, y: plat.p1.y + ny * w * 0.5 };
          const c2 = { x: plat.p2.x + nx * w * 0.5, y: plat.p2.y + ny * w * 0.5 };
          const c3 = { x: plat.p2.x - nx * w * 0.5, y: plat.p2.y - ny * w * 0.5 };
          const c4 = { x: plat.p1.x - nx * w * 0.5, y: plat.p1.y - ny * w * 0.5 };

          el("polygon", {
            points: `${c4.x},${c4.y} ${c3.x},${c3.y} ${c3.x},${c3.y + depth} ${c4.x},${c4.y + depth}`,
            fill: "var(--plat-side)", stroke: "#2b2623", "stroke-width": "1.2", "stroke-linejoin": "round"
          }, this.gFront);
          el("polygon", {
            points: `${c3.x},${c3.y} ${c2.x},${c2.y} ${c2.x},${c2.y + depth} ${c3.x},${c3.y + depth}`,
            fill: "var(--plat-side-dark)", stroke: "#2b2623", "stroke-width": "1.2", "stroke-linejoin": "round"
          }, this.gFront);
          el("polygon", {
            points: `${c1.x},${c1.y} ${c2.x},${c2.y} ${c3.x},${c3.y} ${c4.x},${c4.y}`,
            fill: "var(--plat-top)", stroke: "#2b2623", "stroke-width": "1.2", "stroke-linejoin": "round",
            filter: "url(#isoDrop)"
          }, this.gFront);
          this.cache.peopleGroup = el("g", { class: "iso-people-group" }, this.gFront);
        }

        // Only update crowd figures when count changes
        const userCount = Math.min(54, Math.max(0, diag.users || 0));
        if (userCount !== this.cache.lastUsers && this.cache.peopleGroup) {
          this.cache.lastUsers = userCount;
          this.cache.peopleGroup.innerHTML = "";
          const rng = seeded(101 + userCount * 17);
          const people = [];
          for (let i = 0; i < userCount; i++) {
            const row = i % 3;
            const col = Math.floor(i / 3);
            const cols = Math.ceil(userCount / 3);
            const t = 0.08 + (cols > 1 ? (col / (cols - 1)) * 0.84 : 0.42) + (rng() - 0.5) * 0.025;
            const off = (row - 1) * (w * 0.25) + (rng() - 0.5) * 5;
            const pt = platPoint(Math.max(0.05, Math.min(0.95, t)), off);
            people.push({ x: pt.x, y: pt.y, color: USER_COLORS[Math.floor(rng() * USER_COLORS.length)] });
          }
          people.sort((a, b) => a.y - b.y);
          people.forEach((p) => drawPerson(p.x, p.y, p.color, this.cache.peopleGroup, 1));
        }
      }

      // Bottom-right caption pill (near right end of platform)
      if (diag.caption) {
        drawCaptionPill(640, 505, diag.caption, this.gOverlay);
      }
    }

    drawIsoDiamondBlock(node, st) {
      const scale = node.scale || 1;
      const rx = 50 * scale;
      const ry = 29 * scale;
      const h = 24 * scale;

      let ref = this.cache.nodes[node.id];
      if (!ref) {
        const g = el("g", { transform: `translate(${node.x},${node.y})`, class: "iso-block" }, this.gNodes);
        const pulse = el("ellipse", {
          cx: 0, cy: h * 0.55, rx: rx + 12, ry: ry + 8,
          fill: "none", stroke: "#d94343", "stroke-width": "2.2",
          class: "iso-pulse-ring", display: "none"
        }, g);
        el("ellipse", { cx: 0, cy: h + 8, rx: rx * 0.92, ry: ry * 0.72, fill: "rgba(0,0,0,0.09)" }, g);
        const sideL = el("path", { d: `M ${-rx},0 L 0,${ry} L 0,${ry + h} L ${-rx},${h} Z`, "stroke-width": "1.3", "stroke-linejoin": "round" }, g);
        const sideR = el("path", { d: `M ${rx},0 L 0,${ry} L 0,${ry + h} L ${rx},${h} Z`, "stroke-width": "1.3", "stroke-linejoin": "round" }, g);
        const top = el("path", { d: `M 0,${-ry} L ${rx},0 L 0,${ry} L ${-rx},0 Z`, "stroke-width": "1.3", "stroke-linejoin": "round" }, g);
        drawGlyph(node.kind, 0, -4 * scale, g, "#2b2623");
        const lbl = el("text", {
          x: 0, y: 17 * scale, "text-anchor": "middle",
          "font-size": `${10.5 * Math.min(1.15, scale)}`, "font-weight": "700",
          "font-family": "var(--font-mono)"
        }, g);
        const downX = el("g", { transform: `translate(${rx * 0.55},${-ry * 0.55})`, display: "none" }, g);
        el("circle", { r: 10, fill: "#d94343", stroke: "#222", "stroke-width": "1.2" }, downX);
        el("path", { d: "M-4,-4 L4,4 M4,-4 L-4,4", stroke: "#fff", "stroke-width": "2", "stroke-linecap": "round" }, downX);
        const pillSlot = el("g", {}, g);
        ref = { g, pulse, sideL, sideR, top, lbl, downX, pillSlot, lastPill: "" };
        this.cache.nodes[node.id] = ref;
      }

      if (!st || !st.visible) {
        ref.g.setAttribute("display", "none");
        return;
      }
      ref.g.setAttribute("display", "inline");

      const state = st.state || "ok";
      const toneKey = state === "overloaded" ? "overloaded"
        : state === "booting" ? "booting"
        : state === "down" ? "down"
        : state === "warn" ? "warn"
        : (node.tone || "sage");
      const tone = TONES[toneKey] || TONES.sage;

      ref.g.setAttribute("class", `iso-block is-${state}`);
      ref.pulse.setAttribute("display", state === "overloaded" ? "inline" : "none");
      ref.sideL.setAttribute("fill", tone.sideL);
      ref.sideL.setAttribute("stroke", tone.stroke);
      ref.sideR.setAttribute("fill", tone.sideR);
      ref.sideR.setAttribute("stroke", tone.stroke);
      ref.top.setAttribute("fill", tone.top);
      ref.top.setAttribute("stroke", tone.stroke);
      ref.lbl.setAttribute("fill", state === "down" ? "#6e2b2b" : "#222");
      ref.lbl.textContent = st.label || node.label;
      ref.downX.setAttribute("display", state === "down" ? "inline" : "none");

      const pillSig = `${typeof st.load === "number" ? st.load : ""}|${st.bootTimer || ""}`;
      if (pillSig !== ref.lastPill) {
        ref.lastPill = pillSig;
        ref.pillSlot.innerHTML = "";
        if (typeof st.load === "number") drawLoadPill(rx * 0.35, -ry - 14, st.load, ref.pillSlot);
        if (st.bootTimer) drawTimerPill(0, -ry - 18, st.bootTimer, ref.pillSlot);
      }
    }

    // -----------------------------------------------------------------------
    // 2. Projected Legacy Flow renderer (all 291 converted lessons)
    // -----------------------------------------------------------------------
    renderProjectedFlow(step) {
      const diag = step.diagram || {};
      const wi = this.whatIf;
      let nodeStates = diag.nodeStates || {};
      let packets = diag.packets || [];
      if (wi) {
        const ns = {};
        (this.lesson.nodes || []).forEach((n) => {
          const base = Object.assign({ state: "idle" }, nodeStates[n.id] || {});
          if (wi.down && wi.down.has(n.id)) {
            ns[n.id] = { state: "down", badge: (wi.offBadge && wi.offBadge[n.id]) || "DOWN" };
          } else {
            const ld = wi.loadByNode ? wi.loadByNode[n.id] : undefined;
            if (typeof ld === "number" && base.state !== "idle") {
              base.load = Math.round(Math.min(100, ld));
              if (ld >= 100) base.state = "overloaded";
              else if (ld >= 80 && base.state !== "overloaded") base.state = "warn";
            }
            ns[n.id] = base;
          }
        });
        nodeStates = ns;
        packets = packets.map((p) => (wi.down && (wi.down.has(p.from) || wi.down.has(p.to)))
          ? Object.assign({}, p, { kind: "fail" })
          : (wi.loadByNode && (wi.loadByNode[p.to] || 0) >= 100 ? Object.assign({}, p, { kind: p.kind === "ok" ? "warn" : "fail" }) : p));
      }
      this.effective = { nodeStates, packets };
      const nodes = this.lesson.nodes || [];
      const groups = this.lesson.groups || [];
      const edges = this.lesson.edges || [];

      const padX = 28, padY = 26;
      const sx = (VW - padX * 2) / 1000;
      const sy = (VH - padY * 2 - 26) / 520;
      const tx = (x) => padX + x * sx;
      const ty = (y) => padY + y * sy;

      // Draw group plates once per lesson
      if (!this.cache.groupsBuilt) {
        this.cache.groupsBuilt = true;
        groups.forEach((gr) => {
          const gx = tx(gr.x), gy = ty(gr.y), gw = gr.w * sx, gh = gr.h * sy;
          el("rect", {
            x: gx + 3, y: gy + 5, width: gw, height: gh, rx: 14,
            fill: "var(--group-shadow)"
          }, this.gBack);
          el("rect", {
            x: gx, y: gy, width: gw, height: gh, rx: 14,
            fill: "var(--group-bg)", stroke: "var(--group-border)",
            "stroke-width": "1.2", "stroke-dasharray": "6 4"
          }, this.gBack);
          const t = el("text", {
            x: gx + 12, y: gy + gh - 10,
            "font-size": "10", "font-weight": "700",
            fill: "var(--text-muted)", "font-family": "var(--font-mono)"
          }, this.gBack);
          t.textContent = gr.label;
        });
      }

      const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
      const activeEdgeKeys = new Set(packets.map((p) => [p.from, p.to].sort().join("|")));

      // Reuse background dashed edges; update active class & dasharray only
      edges.forEach((e) => {
        const a = nodeMap[e.from], b = nodeMap[e.to];
        if (!a || !b) return;
        const ek = [e.from, e.to].sort().join("|");
        const isActive = activeEdgeKeys.has(ek);
        let line = this.cache.edges[ek];
        if (!line) {
          line = el("line", { x1: tx(a.x), y1: ty(a.y), x2: tx(b.x), y2: ty(b.y) }, this.gEdges);
          this.cache.edges[ek] = line;
        }
        line.setAttribute("class", "iso-edge" + (isActive ? " is-active" : " is-faint"));
        line.setAttribute("stroke-dasharray", isActive ? "6 4" : "4 6");
      });

      // Reuse isometric 3D-extruded node blocks; update attributes only
      nodes.forEach((n) => {
        const st = nodeStates[n.id] || { state: "idle" };
        const state = st.state || "idle";
        const cx = tx(n.x), cy = ty(n.y);
        const w = Math.max(118, (n.w || 150) * sx);
        const h = Math.max(54, (n.h || 62) * sy);
        const depth = 8;

        let toneKey = "idle";
        if (state === "down") toneKey = "idle";
        else if (state === "overloaded") toneKey = "overloaded";
        else if (state === "warn") toneKey = "warn";
        else if (state === "ok") toneKey = "ok";
        else if (state === "active") {
          toneKey = n.kind === "db" ? "blue"
            : n.kind === "cache" ? "peach"
            : n.kind === "queue" ? "lavender"
            : n.kind === "lb" ? "sand"
            : "sage";
        } else if (state === "done") {
          toneKey = "sand";
        } else {
          toneKey = n.kind === "db" ? "blue" : n.kind === "cache" ? "peach" : "idle";
        }
        const tone = TONES[toneKey] || TONES.idle;

        let ref = this.cache.nodes[n.id];
        if (!ref) {
          const g = el("g", { transform: `translate(${cx - w / 2},${cy - h / 2})`, class: "iso-card-node" }, this.gNodes);
          g.dataset.node = n.id;
          g.addEventListener("click", () => { if (this.onNodeClick) this.onNodeClick(n.id); });
          const pulse = el("rect", {
            x: -5, y: -5, width: w + 10, height: h + depth + 10, rx: 14,
            fill: "none", stroke: "#d94343", "stroke-width": "2.2",
            class: "iso-pulse-ring", display: "none"
          }, g);
          const side = el("rect", { x: 0, y: depth, width: w, height: h, rx: 11 }, g);
          const top = el("rect", { x: 0, y: 0, width: w, height: h, rx: 11 }, g);

          if (n.kind === "users") {
            drawPerson(16, h / 2 + 9, "#f2b880", g, 0.72);
            drawPerson(25, h / 2 + 11, "#b8c7f2", g, 0.72);
          } else {
            drawGlyph(n.kind, 20, h / 2, g, "#2b2623");
          }

          const textX = 36 + (w - 42) / 2;
          const maxChars = Math.max(10, Math.floor((w - 44) / 6.3));
          const labelStr = n.label.length > maxChars ? n.label.slice(0, maxChars - 1) + "…" : n.label;
          const lbl = el("text", {
            x: textX, y: n.sub ? h / 2 - 4 : h / 2 + 4,
            "text-anchor": "middle", "font-size": "10.5", "font-weight": "700",
            fill: "#1f1c19", "font-family": "var(--font-mono)"
          }, g);
          lbl.textContent = labelStr;

          if (n.sub) {
            const maxSub = Math.max(10, Math.floor((w - 44) / 5.4));
            const subStr = n.sub.length > maxSub ? n.sub.slice(0, maxSub - 1) + "…" : n.sub;
            const sub = el("text", {
              x: textX, y: h / 2 + 12,
              "text-anchor": "middle", "font-size": "8.8", "font-weight": "500",
              fill: "#4d463e", "font-family": "var(--font-mono)"
            }, g);
            sub.textContent = subStr;
          }

          const pillSlot = el("g", {}, g);
          ref = { g, pulse, side, top, pillSlot, lastPill: "" };
          this.cache.nodes[n.id] = ref;
        }

        const sw = state === "active" || state === "overloaded" ? "1.6" : "1.1";
        const sc = state === "active" || state === "overloaded" ? "#222" : tone.stroke;
        ref.g.setAttribute("class", `iso-card-node is-${state}`);
        ref.g.setAttribute("opacity", state === "idle" ? "0.78" : state === "down" ? "0.5" : "1");
        ref.pulse.setAttribute("display", state === "overloaded" ? "inline" : "none");
        ref.side.setAttribute("fill", tone.sideL);
        ref.side.setAttribute("stroke", sc);
        ref.side.setAttribute("stroke-width", sw);
        ref.top.setAttribute("fill", tone.top);
        ref.top.setAttribute("stroke", sc);
        ref.top.setAttribute("stroke-width", sw);

        const pillSig = `${typeof st.load === "number" ? st.load : ""}|${st.badge || ""}|${state}`;
        if (pillSig !== ref.lastPill) {
          ref.lastPill = pillSig;
          ref.pillSlot.innerHTML = "";
          if (typeof st.load === "number") drawLoadPill(w - 28, -12, st.load, ref.pillSlot);
          if (st.badge) {
            const bText = st.badge.length > 28 ? st.badge.slice(0, 27) + "…" : st.badge;
            const bw = Math.min(230, bText.length * 6.3 + 22);
            const bg = el("g", { transform: `translate(${w / 2},${-18})` }, ref.pillSlot);
            el("rect", { x: -bw / 2 + 1.5, y: -10 + 1.5, width: bw, height: 20, rx: 10, fill: "#222" }, bg);
            el("rect", { x: -bw / 2, y: -10, width: bw, height: 20, rx: 10, fill: state === "overloaded" || state === "down" ? "#f9d6d6" : "#fffdf9", stroke: "#222", "stroke-width": "1.1" }, bg);
            const bt = el("text", { x: 0, y: 3.2, "text-anchor": "middle", "font-size": "9.2", "font-weight": "700", fill: "#222", "font-family": "var(--font-mono)" }, bg);
            bt.textContent = bText;
          }
        }
      });

      // Refresh only transient traveling dots & overlay pills
      this.gDots.innerHTML = "";
      this.gOverlay.innerHTML = "";
      this.dots = [];
      packets.forEach((pk, idx) => {
        const a = nodeMap[pk.from], b = nodeMap[pk.to];
        if (!a || !b) return;
        const x1 = tx(a.x), y1 = ty(a.y), x2 = tx(b.x), y2 = ty(b.y);
        const kind = pk.kind || "req";

        // Dots per active packet (more when the what-if load is higher)
        const per = Math.max(1, Math.min(6, (wi && wi.dotsPer) || 2));
        for (let k = 0; k < per; k++) {
          const dot = {
            x1, y1, x2, y2,
            phase: k / per + idx * 0.12,
            speed: 0.42,
            kind,
            info: { from: pk.from, to: pk.to, label: pk.label || "", kind, stepIdx: this.stepIdx },
            el: this.createDotEl(kind)
          };
          dot.el.addEventListener("click", (ev) => {
            ev.stopPropagation();
            if (this.onDotClick) this.onDotClick(dot.info, ev.clientX, ev.clientY);
          });
          this.dots.push(dot);
        }

        // Midpoint label pill on the active path
        if (pk.label) {
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2 - 14;
          const txt = pk.label.length > 26 ? pk.label.slice(0, 25) + "…" : pk.label;
          const bw = Math.min(220, txt.length * 6.2 + 20);
          const lg = el("g", { transform: `translate(${mx},${my})` }, this.gOverlay);
          el("rect", { x: -bw / 2 + 1.5, y: -10 + 1.5, width: bw, height: 20, rx: 6, fill: "#222" }, lg);
          el("rect", {
            x: -bw / 2, y: -10, width: bw, height: 20, rx: 6,
            fill: kind === "fail" ? "#fbd5d5" : kind === "ok" ? "#daf0cc" : kind === "warn" ? "#fce8be" : "#fffdf9",
            stroke: "#222", "stroke-width": "1.1"
          }, lg);
          const lt = el("text", { x: 0, y: 3.2, "text-anchor": "middle", "font-size": "9.2", "font-weight": "700", fill: "#222", "font-family": "var(--font-mono)" }, lg);
          lt.textContent = txt;
        }
      });

      if (diag.caption) {
        drawCaptionPill(860, 514, diag.caption, this.gOverlay);
      }
    }

    createDotEl(kind) {
      const g = el("g", { class: `iso-dot is-${kind}` }, this.gDots);
      el("circle", { r: 12, fill: "transparent", class: "iso-dot-hit" }, g);
      if (kind === "fail") {
        el("circle", { r: 6.2, fill: "#d94343", stroke: "#222", "stroke-width": "1.1" }, g);
        el("path", { d: "M-2.2,-2.2 L2.2,2.2 M2.2,-2.2 L-2.2,2.2", stroke: "#fff", "stroke-width": "1.5", "stroke-linecap": "round" }, g);
      } else if (kind === "ok") {
        el("circle", { r: 5.5, fill: "#5a9a3c", stroke: "#222", "stroke-width": "1.1" }, g);
      } else if (kind === "warn") {
        el("circle", { r: 5.5, fill: "#e09a2b", stroke: "#222", "stroke-width": "1.1" }, g);
      } else {
        el("circle", { r: 5.2, fill: "#e39b56", stroke: "#222", "stroke-width": "1.1" }, g);
      }
      return g;
    }

    tickDots(now) {
      if (!this.dots.length) return;
      const elapsed = reducedMotion() ? 0.8 : (this.clock - this.clockStart) / 1000;
      for (const d of this.dots) {
        const t = (d.phase + elapsed * d.speed) % 1;
        // Failed dots stop slightly before target and fade out
        const effT = d.kind === "fail" ? Math.min(0.86, t) : t;
        const x = d.x1 + (d.x2 - d.x1) * effT;
        const y = d.y1 + (d.y2 - d.y1) * effT;
        d.el.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);
        if (d.kind === "fail" && t > 0.8) {
          d.el.setAttribute("opacity", String(Math.max(0, (1 - t) * 5).toFixed(2)));
        } else {
          d.el.setAttribute("opacity", "1");
        }
      }
    }

    startLoop() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      let last = performance.now();
      const frame = (now) => {
        if (this.paused) {
          this.startTime += (now - last);
        } else if (!reducedMotion()) {
          this.clock += Math.min(100, now - last) * this.speed;
          this.tickDots(now);
        }
        last = now;
        this.rafId = requestAnimationFrame(frame);
      };
      this.rafId = requestAnimationFrame(frame);
    }
  }

  window.IsoEngine = IsoEngine;
})();
