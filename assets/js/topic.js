(async function () {
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const id = params.get("t") || TOPICS[0].id;
  const topic = TOPICS.find((t) => t.id === id);
  if (!topic) { $("#title").textContent = "Topic not found"; return; }
  const subs = SE.subtopics(id);
  const subId = params.get("s") || "overview";
  const sub = subs.find((x) => x.id === subId) || subs[0];
  const key = SE.key(id, sub.id);
  const cat = SE.category(topic.category);

  const pageTitle = sub.id === "overview" ? topic.title : sub.title;
  document.title = pageTitle + " · " + (sub.id === "overview" ? "" : topic.title + " · ") + "Software Engineer";
  $("#title").textContent = pageTitle;
  $("#crumbs").innerHTML = `<a href="./">Home</a> / ${cat.icon} ${cat.title} / <a href="${SE.url(id)}">${topic.title}</a>` +
    (sub.id === "overview" ? "" : ` / ${sub.title}`) +
    (subs.length > 1 ? ` <span class="sub-count">· ${subs.length - 1} subtopics</span>` : "");

  // sidebar: all topics, with the current topic's subtopics expanded
  $("#sidebar").innerHTML = CATEGORIES.map((c) =>
    `<h4>${c.icon} ${c.title}</h4>` +
    TOPICS.filter((t) => t.category === c.id).map((t) => {
      let h = `<a href="${SE.url(t.id)}" class="${t.id === id ? "active" : ""}">${SE.isDone(SE.key(t.id, "overview")) ? "✓ " : ""}${t.title}</a>`;
      if (t.id === id && subs.length > 1) {
        h += `<div class="subs">` + subs.map((x) =>
          `<a href="${SE.url(t.id, x.id)}" class="${x.id === sub.id ? "active" : ""}">${SE.isDone(SE.key(t.id, x.id)) ? "✓ " : ""}${x.title}</a>`).join("") + `</div>`;
      }
      return h;
    }).join("")
  ).join("");
  $("#menu").onclick = () => $("#sidebar").classList.toggle("open");
  document.querySelector("#sidebar a.active:last-of-type")?.scrollIntoView({ block: "center" });

  // subtopic chips (handy on mobile)
  if (subs.length > 1) {
    const nav = $("#subnav");
    nav.innerHTML = subs.map((x) =>
      `<a href="${SE.url(id, x.id)}" class="${x.id === sub.id ? "active" : ""} ${SE.isDone(SE.key(id, x.id)) ? "done" : ""}">${x.title}</a>`).join("");
  }

  // done toggle
  const doneBtn = $("#done-btn");
  const paintDone = (d) => (doneBtn.textContent = d ? "✅ Done" : "☐ Mark as done");
  paintDone(SE.isDone(key));
  doneBtn.onclick = () => paintDone(SE.toggleDone(key));

  // tabs
  document.querySelectorAll("#tabs button").forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll("#tabs button").forEach((x) => x.classList.toggle("active", x === b));
      $("#flow-section").style.display = b.dataset.tab === "notes" ? "none" : "";
      $("#notes-section").style.display = b.dataset.tab === "flow" ? "none" : "";
    };
  });

  // pager walks every page of every topic in order
  const pages = SE.pages();
  const i = pages.findIndex((p) => p.topic.id === id && p.sub.id === sub.id);
  const label = (p) => (p.sub.id === "overview" ? p.topic.title : `${p.topic.title} · ${p.sub.title}`);
  const prev = pages[i - 1], next = pages[i + 1];
  $("#pager").innerHTML =
    (prev ? `<a href="${SE.url(prev.topic.id, prev.sub.id)}"><small>← Previous</small>${label(prev)}</a>` : "<span></span>") +
    (next ? `<a class="next" href="${SE.url(next.topic.id, next.sub.id)}"><small>Next →</small>${label(next)}</a>` : "<span></span>");

  // animated workflow
  const flowKey = sub.id === "overview" ? id : `${id}/${sub.id}`;
  const s = document.createElement("script");
  s.src = `assets/js/flows/${flowKey}.js`;
  s.onload = () => { const flow = window.FLOWS[flowKey]; if (flow) new FlowEngine($("#flow"), flow); };
  s.onerror = () => ($("#flow").textContent = "No animation for this page yet.");
  document.body.appendChild(s);

  // notes
  try {
    const res = await fetch(SE.notePath(topic, sub));
    if (!res.ok) throw new Error(res.status);
    $("#md").innerHTML = marked.parse(await res.text(), { gfm: true });
  } catch (e) {
    $("#md").innerHTML = `<p>Could not load the notes (${e.message}). If you opened this file directly from disk, serve the folder instead, for example <code>python -m http.server</code>.</p>`;
    return;
  }
  document.querySelectorAll("#md pre code").forEach((b) => { try { hljs.highlightElement(b); } catch {} });

  // on the overview page, list the subtopics as cards
  if (sub.id === "overview" && subs.length > 1) {
    const grid = document.createElement("div");
    grid.innerHTML = `<h2>Subtopics in this topic</h2><div class="sub-grid">` + subs.slice(1).map((x, n) =>
      `<a href="${SE.url(id, x.id)}">${SE.isDone(SE.key(id, x.id)) ? "✓ " : ""}${n + 1}. ${x.title}<small>${x.summary || ""}</small></a>`).join("") + `</div>`;
    $("#md").prepend(grid);
  }

  // table of contents from h2s
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const ul = $("#toc ul");
  document.querySelectorAll("#md h2").forEach((h) => {
    h.id = slug(h.textContent);
    const li = document.createElement("li");
    li.innerHTML = `<a href="#${h.id}">${h.textContent}</a>`;
    ul.appendChild(li);
  });
  if (ul.children.length < 2) $("#toc").style.display = "none";
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
})();
