(async function () {
  const $ = (s) => document.querySelector(s);
  const id = new URLSearchParams(location.search).get("t") || TOPICS[0].id;
  const topic = TOPICS.find((t) => t.id === id);
  if (!topic) { $("#title").textContent = "Topic not found"; return; }
  const cat = SE.category(topic.category);
  document.title = topic.title + " · Software Engineer";
  $("#title").textContent = topic.title;
  $("#crumbs").innerHTML = `<a href="./">Home</a> / ${cat.icon} ${cat.title}`;

  // sidebar
  $("#sidebar").innerHTML = CATEGORIES.map((c) =>
    `<h4>${c.icon} ${c.title}</h4>` +
    TOPICS.filter((t) => t.category === c.id)
      .map((t) => `<a href="topic.html?t=${t.id}" class="${t.id === id ? "active" : ""}">${SE.isDone(t.id) ? "✓ " : ""}${t.title}</a>`).join("")
  ).join("");
  $("#menu").onclick = () => $("#sidebar").classList.toggle("open");

  // done toggle
  const doneBtn = $("#done-btn");
  const paintDone = (d) => (doneBtn.textContent = d ? "✅ Done" : "☐ Mark as done");
  paintDone(SE.isDone(id));
  doneBtn.onclick = () => paintDone(SE.toggleDone(id));

  // tabs
  document.querySelectorAll("#tabs button").forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll("#tabs button").forEach((x) => x.classList.toggle("active", x === b));
      $("#flow-section").style.display = b.dataset.tab === "notes" ? "none" : "";
      $("#notes-section").style.display = b.dataset.tab === "flow" ? "none" : "";
    };
  });

  // pager
  const ord = SE.ordered();
  const i = ord.findIndex((t) => t.id === id);
  const prev = ord[i - 1], next = ord[i + 1];
  $("#pager").innerHTML =
    (prev ? `<a href="topic.html?t=${prev.id}"><small>← Previous</small>${prev.title}</a>` : "<span></span>") +
    (next ? `<a class="next" href="topic.html?t=${next.id}"><small>Next →</small>${next.title}</a>` : "<span></span>");

  // animated workflow
  const s = document.createElement("script");
  s.src = `assets/js/flows/${id}.js`;
  s.onload = () => {
    const flow = window.FLOWS[id];
    if (flow) new FlowEngine($("#flow"), flow);
  };
  s.onerror = () => ($("#flow").textContent = "No animation for this topic yet.");
  document.body.appendChild(s);

  // notes
  try {
    const res = await fetch(topic.note);
    if (!res.ok) throw new Error(res.status);
    const md = await res.text();
    marked.setOptions({ gfm: true });
    $("#md").innerHTML = marked.parse(md);
  } catch (e) {
    $("#md").innerHTML = `<p>Could not load the notes (${e.message}). If you opened this file directly from disk, serve the folder instead, for example <code>python -m http.server</code>.</p>`;
    return;
  }
  document.querySelectorAll("#md pre code").forEach((b) => { try { hljs.highlightElement(b); } catch {} });

  // table of contents from h2s
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const ul = $("#toc ul");
  document.querySelectorAll("#md h2").forEach((h) => {
    h.id = slug(h.textContent);
    const li = document.createElement("li");
    li.innerHTML = `<a href="#${h.id}">${h.textContent}</a>`;
    ul.appendChild(li);
  });
  if (!ul.children.length) $("#toc").style.display = "none";
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
})();
