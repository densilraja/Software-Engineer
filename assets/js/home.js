(function () {
  const $ = (s) => document.querySelector(s);
  let filterCat = "all";
  let query = "";
  const fullText = {}; // page key -> lower-cased note text, loaded on first search

  function stats() {
    const pages = SE.pages();
    const done = pages.filter((p) => SE.isDone(SE.key(p.topic.id, p.sub.id))).length;
    const pct = Math.round((done / pages.length) * 100);
    $("#s-topics").textContent = TOPICS.length;
    $("#s-cats").textContent = CATEGORIES.length;
    $("#s-subs").textContent = pages.length - TOPICS.length;
    $("#s-flows").textContent = pages.length;
    $("#s-done").textContent = pct + "%";
    $("#s-bar").style.width = pct + "%";
  }

  function chips() {
    const box = $("#chips");
    box.innerHTML = "";
    [{ id: "all", title: "All" }, ...CATEGORIES].forEach((c) => {
      const b = document.createElement("button");
      b.className = "chip" + (filterCat === c.id ? " active" : "");
      b.textContent = (c.icon ? c.icon + " " : "") + c.title;
      b.onclick = () => { filterCat = c.id; chips(); render(); };
      box.appendChild(b);
    });
  }

  // returns the pages of a topic that match the query (overview first)
  function matchingPages(t) {
    return SE.subtopics(t.id).filter((s) => {
      const k = SE.key(t.id, s.id);
      const hay = (s.id === "overview" ? [t.title, t.summary, ...(t.tags || [])] : [s.title, s.summary || ""]).join(" ").toLowerCase();
      return hay.includes(query) || (fullText[k] || "").includes(query);
    });
  }

  function render() {
    const main = $("#catalog");
    main.innerHTML = "";
    CATEGORIES.forEach((c) => {
      if (filterCat !== "all" && filterCat !== c.id) return;
      const items = TOPICS.filter((t) => t.category === c.id).map((t) => ({ t, hits: query ? matchingPages(t) : null }))
        .filter((x) => !query || x.hits.length);
      if (!items.length) return;
      const sec = document.createElement("section");
      sec.className = "category";
      sec.innerHTML = `<h2>${c.icon} ${c.title}</h2><p>${c.blurb}</p><div class="grid"></div>`;
      const grid = sec.querySelector(".grid");
      items.forEach(({ t, hits }) => {
        const subs = SE.subtopics(t.id).length - 1;
        const a = document.createElement("a");
        a.className = "card";
        a.href = SE.url(t.id);
        const hitList = hits && hits.some((h) => h.id !== "overview")
          ? `<p class="hits">${hits.filter((h) => h.id !== "overview").slice(0, 6).map((h) => `→ ${h.title}`).join("<br>")}</p>` : "";
        a.innerHTML = `${t.extra ? '<span class="badge-extra">bonus</span>' : ""}${SE.isDone(t.id) ? '<span class="done-mark">✓ done</span>' : ""}
          <h3>${t.title}</h3><p>${t.summary}</p>${hitList}
          <div class="tags">${(t.tags || []).map((x) => `<span class="tag">${x}</span>`).join("")}<span class="tag">▶ ${subs + 1} animated pages</span></div>`;
        if (hitList) a.href = SE.url(t.id, hits.find((h) => h.id !== "overview").id);
        grid.appendChild(a);
      });
      main.appendChild(sec);
    });
    if (!main.children.length) main.innerHTML = '<section class="category"><p>No topic matches that search yet.</p></section>';
  }

  function roadmap() {
    const order = ["java", "os", "cn", "dbms", "git", "spring-boot", "lld", "sdlc", "docker", "cicd", "aws", "redis", "kafka", "rate-limiting", "hld", "microservices", "kubernetes", "terraform", "ansible", "prometheus", "grafana"];
    $("#roadmap").innerHTML = order.map((id) => TOPICS.find((t) => t.id === id)).filter(Boolean)
      .map((t) => `<li><a href="${SE.url(t.id)}">${t.title}</a></li>`).join("");
  }

  let loaded = false;
  async function loadFullText() {
    if (loaded) return;
    loaded = true;
    await Promise.all(SE.pages().map(async ({ topic, sub }) => {
      try { fullText[SE.key(topic.id, sub.id)] = (await (await fetch(SE.notePath(topic, sub))).text()).toLowerCase(); } catch { /* titles still searchable */ }
    }));
    render();
  }

  $("#q").addEventListener("input", (e) => {
    query = e.target.value.trim().toLowerCase();
    loadFullText();
    render();
  });

  stats(); chips(); render(); roadmap();
})();
