/*
 * FlowEngine: renders an animated "real-time workflow" diagram from plain data.
 *
 * A flow looks like:
 * {
 *   title: "Request lifecycle",
 *   nodes: [ { id: "client", label: "Client", sub: "Browser", icon: "💻", x: 120, y: 260 } ],
 *   scenarios: [
 *     { name: "Happy path", steps: [
 *         { from: "client", to: "server", label: "GET /", note: "What is happening and why." },
 *         { at: "server", label: "parse", note: "A step that happens inside one node." },
 *         { from: "lb", to: ["s1", "s2"], label: "fan-out", note: "One step can send to several nodes." }
 *     ] }
 *   ]
 * }
 * Coordinates are in a 1000 x 520 viewBox.
 */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const W = 1000, H = 520, NW = 150, NH = 62;

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function html(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  const toList = (v) => (Array.isArray(v) ? v : [v]);
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  class FlowEngine {
    constructor(root, flow) {
      this.root = root;
      this.flow = flow;
      this.scenario = 0;
      this.step = -1;
      this.playing = false;
      this.speed = 1;
      this.token = 0;
      this.build();
      this.selectScenario(0);
    }

    get steps() { return this.flow.scenarios[this.scenario].steps; }

    build() {
      const r = this.root;
      r.innerHTML = "";
      r.classList.add("flow");

      const head = html("div", "flow-head");
      head.appendChild(html("div", "flow-title", this.flow.title || "Workflow"));
      this.tabs = html("div", "flow-tabs");
      this.flow.scenarios.forEach((s, i) => {
        const b = html("button", "flow-tab", s.name);
        b.onclick = () => this.selectScenario(i);
        this.tabs.appendChild(b);
      });
      head.appendChild(this.tabs);
      r.appendChild(head);

      const stage = html("div", "flow-stage");
      this.svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "flow-svg", role: "img", "aria-label": this.flow.title || "workflow" });
      const defs = el("defs", {}, this.svg);
      const grad = el("radialGradient", { id: "pk" + Math.random().toString(36).slice(2, 7) }, defs);
      this.pkGrad = grad.id;
      el("stop", { offset: "0%", "stop-color": "#fff" }, grad);
      el("stop", { offset: "100%", "stop-color": "var(--accent)" }, grad);

      this.gGroups = el("g", {}, this.svg);
      this.gEdges = el("g", {}, this.svg);
      this.gPackets = el("g", {}, this.svg);
      this.gNodes = el("g", {}, this.svg);
      this.gBadges = el("g", {}, this.svg);
      stage.appendChild(this.svg);
      r.appendChild(stage);

      const bar = html("div", "flow-controls");
      const mk = (txt, title, fn) => { const b = html("button", "flow-btn", txt); b.title = title; b.onclick = fn; bar.appendChild(b); return b; };
      mk("⏮", "Restart", () => this.reset());
      mk("◀", "Previous step", () => { this.pause(); this.goto(this.step - 1, false); });
      this.playBtn = mk("▶ Play", "Play / pause", () => (this.playing ? this.pause() : this.play()));
      mk("▶|", "Next step", () => { this.pause(); this.goto(this.step + 1, true); });
      const sp = html("select", "flow-speed");
      [["0.5", "0.5×"], ["1", "1×"], ["1.5", "1.5×"], ["2", "2×"]].forEach(([v, t]) => { const o = html("option", "", t); o.value = v; if (v === "1") o.selected = true; sp.appendChild(o); });
      sp.onchange = () => (this.speed = parseFloat(sp.value));
      bar.appendChild(sp);
      this.counter = html("span", "flow-counter");
      bar.appendChild(this.counter);
      r.appendChild(bar);

      this.narr = html("div", "flow-narration");
      r.appendChild(this.narr);
      this.log = html("ol", "flow-log");
      r.appendChild(this.log);

      this.nodeEls = {};
      this.drawGroups();
      this.flow.nodes.forEach((n) => this.drawNode(n));
    }

    node(id) {
      const n = this.flow.nodes.find((x) => x.id === id);
      if (!n) throw new Error("Unknown node " + id + " in flow " + this.flow.title);
      return n;
    }

    drawGroups() {
      (this.flow.groups || []).forEach((g) => {
        el("rect", { x: g.x, y: g.y, width: g.w, height: g.h, rx: 14, class: "flow-group" }, this.gGroups);
        const t = el("text", { x: g.x + 12, y: g.y + g.h - 10, class: "flow-group-label" }, this.gGroups);
        t.textContent = g.label;
      });
    }

    drawNode(n) {
      const w = n.w || NW, h = n.h || NH;
      const g = el("g", { class: "flow-node" + (n.kind ? " kind-" + n.kind : ""), transform: `translate(${n.x - w / 2},${n.y - h / 2})` }, this.gNodes);
      el("rect", { width: w, height: h, rx: 12 }, g);
      const t = el("text", { x: w / 2, y: n.sub ? h / 2 - 3 : h / 2 + 5, "text-anchor": "middle", class: "flow-node-label" }, g);
      t.textContent = (n.icon ? n.icon + " " : "") + n.label;
      if (n.sub) {
        const s = el("text", { x: w / 2, y: h / 2 + 15, "text-anchor": "middle", class: "flow-node-sub" }, g);
        s.textContent = n.sub;
      }
      this.nodeEls[n.id] = g;
    }

    drawEdges() {
      this.gEdges.innerHTML = "";
      this.edgeEls = {};
      const seen = new Set();
      this.steps.forEach((s) => {
        if (!s.from) return;
        toList(s.to).forEach((to) => {
          const key = [s.from, to].sort().join("|");
          if (seen.has(key)) return;
          seen.add(key);
          const a = this.node(s.from), b = this.node(to);
          this.edgeEls[key] = el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: "flow-edge" }, this.gEdges);
        });
      });
    }

    path(from, to) {
      const a = this.node(from), b = this.node(to);
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      const off = from < to ? 9 : -9; // keep request and response packets apart
      const ox = (-dy / len) * off, oy = (dx / len) * off;
      return { x1: a.x + ox, y1: a.y + oy, x2: b.x + ox, y2: b.y + oy };
    }

    selectScenario(i) {
      this.pause();
      this.scenario = i;
      [...this.tabs.children].forEach((b, j) => b.classList.toggle("active", i === j));
      this.tabs.style.display = this.flow.scenarios.length > 1 ? "" : "none";
      this.drawEdges();
      // fade nodes that this scenario never touches
      const used = new Set();
      this.steps.forEach((st) => [st.at, st.from, ...(st.to ? toList(st.to) : [])].filter(Boolean).forEach((x) => used.add(x)));
      Object.entries(this.nodeEls).forEach(([id, g]) => g.classList.toggle("unused", !used.has(id)));
      this.log.innerHTML = "";
      this.steps.forEach((s, j) => {
        const li = html("li", "");
        const who = s.at ? this.node(s.at).label : `${this.node(s.from).label} → ${toList(s.to).map((t) => this.node(t).label).join(", ")}`;
        li.appendChild(html("b", "", who));
        li.appendChild(html("span", "", " " + (s.label ? "[" + s.label + "] " : "") + (s.note || "")));
        li.onclick = () => { this.pause(); this.goto(j, true); };
        this.log.appendChild(li);
      });
      this.reset();
    }

    reset() {
      this.pause();
      this.token++;
      this.step = -1;
      this.clearVisuals();
      this.narr.innerHTML = "";
      this.narr.appendChild(html("span", "flow-hint", this.flow.scenarios[this.scenario].intro || "Press ▶ Play to watch the workflow step by step, or click any step below."));
      this.updateChrome();
    }

    clearVisuals() {
      this.gPackets.innerHTML = "";
      this.gBadges.innerHTML = "";
      Object.values(this.nodeEls).forEach((g) => g.classList.remove("active", "done"));
      Object.values(this.edgeEls || {}).forEach((e) => e.classList.remove("active"));
    }

    updateChrome() {
      this.counter.textContent = `Step ${Math.max(0, this.step + 1)} / ${this.steps.length}`;
      [...this.log.children].forEach((li, j) => {
        li.classList.toggle("current", j === this.step);
        li.classList.toggle("past", j < this.step);
      });
      const cur = this.log.children[this.step];
      if (cur && this.playing) cur.scrollIntoView({ block: "nearest", behavior: "smooth" });
      this.playBtn.textContent = this.playing ? "⏸ Pause" : "▶ Play";
    }

    play() {
      if (this.step >= this.steps.length - 1) this.reset();
      this.playing = true;
      this.updateChrome();
      this.loop();
    }

    pause() {
      this.playing = false;
      if (this.playBtn) this.updateChrome();
    }

    async loop() {
      const my = ++this.token;
      while (this.playing && my === this.token && this.step < this.steps.length - 1) {
        await this.goto(this.step + 1, true, my);
        if (my !== this.token) return;
        await this.wait(650 / this.speed);
      }
      if (my === this.token) { this.playing = false; this.updateChrome(); }
    }

    wait(ms) { return new Promise((r) => setTimeout(r, ms)); }

    async goto(i, animate, tokenArg) {
      if (i < 0 || i >= this.steps.length) return;
      const my = tokenArg || ++this.token;
      this.step = i;
      this.clearVisuals();
      // nodes already involved earlier keep a soft highlight
      for (let j = 0; j < i; j++) {
        const s = this.steps[j];
        [s.at, s.from, ...(s.to ? toList(s.to) : [])].filter(Boolean).forEach((id) => this.nodeEls[id].classList.add("done"));
      }
      const s = this.steps[i];
      this.updateChrome();
      this.narr.innerHTML = "";
      const tag = html("span", "flow-step-tag", `Step ${i + 1}`);
      this.narr.appendChild(tag);
      if (s.label) this.narr.appendChild(html("code", "flow-step-label", s.label));
      this.narr.appendChild(html("span", "", " " + (s.note || "")));
      if (s.code) {
        const pre = html("pre", "flow-code");
        pre.appendChild(html("code", "", s.code));
        this.narr.appendChild(pre);
      }

      if (s.at) {
        this.nodeEls[s.at].classList.add("active");
        this.badge(s.at, s.label || "processing");
        return;
      }
      const targets = toList(s.to);
      this.nodeEls[s.from].classList.add("active");
      targets.forEach((t) => {
        const key = [s.from, t].sort().join("|");
        if (this.edgeEls[key]) this.edgeEls[key].classList.add("active");
      });
      const packets = targets.map((t) => this.packet(s, t));
      const dur = (s.slow ? 2000 : 1300) / this.speed;
      if (animate) {
        const t0 = performance.now();
        await new Promise((res) => {
          const frame = (now) => {
            if (my !== this.token) return res();
            const p = Math.min(1, (now - t0) / dur);
            packets.forEach((pk) => pk.move(ease(p)));
            if (p < 1) requestAnimationFrame(frame); else res();
          };
          requestAnimationFrame(frame);
        });
      } else packets.forEach((pk) => pk.move(1));
      if (my !== this.token) return;
      targets.forEach((t) => this.nodeEls[t].classList.add("active"));
    }

    packet(s, to) {
      const p = this.path(s.from, to);
      const g = el("g", { class: "flow-packet" + (s.kind ? " kind-" + s.kind : "") }, this.gPackets);
      el("circle", { r: 9, fill: `url(#${this.pkGrad})` }, g);
      let label;
      if (s.label) {
        const tw = Math.min(220, 12 + s.label.length * 7.2);
        el("rect", { x: -tw / 2, y: -34, width: tw, height: 20, rx: 6, class: "flow-packet-bg" }, g);
        label = el("text", { y: -19, "text-anchor": "middle", class: "flow-packet-label" }, g);
        label.textContent = s.label;
      }
      return {
        move(t) {
          const x = p.x1 + (p.x2 - p.x1) * t, y = p.y1 + (p.y2 - p.y1) * t;
          g.setAttribute("transform", `translate(${x},${y})`);
        }
      };
    }

    badge(id, text) {
      const n = this.node(id);
      const h = n.h || NH;
      const tw = Math.min(260, 14 + text.length * 7.2);
      const g = el("g", { class: "flow-badge", transform: `translate(${n.x},${n.y - h / 2 - 18})` }, this.gBadges);
      el("rect", { x: -tw / 2, y: -12, width: tw, height: 22, rx: 11 }, g);
      const t = el("text", { y: 4, "text-anchor": "middle" }, g);
      t.textContent = text;
    }
  }

  window.FlowEngine = FlowEngine;
  window.FLOWS = window.FLOWS || {};
})();
