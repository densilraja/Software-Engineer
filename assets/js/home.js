(function () {
  const $ = (s) => document.querySelector(s);
  let filterCat = "all";
  let query = "";
  const fullText = {}; // topic id -> lower-cased note text, loaded on first search

  function stats() {
    const done = SE.done().filter((id) => TOPICS.some((t) => t.id === id)).length;
    const pct = Math.round((done / TOPICS.length) * 100);
    $("#s-topics").textContent = TOPICS.length;
    $("#s-cats").textContent = CATEGORIES.length;
    $("#s-flows").textContent = TOPICS.length;
    $("#s-done").textContent = pct + "%";
    $("#s-bar").style.width = pct + "%";
  }

  function chips() {
    const box = $("#chips");
    const all = [{ id: "all", title: "All" }, ...CATEGORIES];
    box.innerHTML = "";
    all.forEach((c) => {
      const b = document.createElement("button");
      b.className = "chip" + (filterCat === c.id ? " active" : "");
      b.textContent = (c.icon ? c.icon + " " : "") + c.title;
      b.onclick = () => { filterCat = c.id; chips(); render(); };
      box.appendChild(b);
    });
  }

  function matches(t) {
    if (!query) return true;
    const hay = [t.title, t.summary, ...(t.tags || [])].join(" ").toLowerCase();
    return hay.includes(query) || (fullText[t.id] || "").includes(query);
  }

  function render() {
    const main = $("#catalog");
    main.innerHTML = "";
    CATEGORIES.forEach((c) => {
      if (filterCat !== "all" && filterCat !== c.id) return;
      const items = TOPICS.filter((t) => t.category === c.id && matches(t));
      if (!items.length) return;
      const sec = document.createElement("section");
      sec.className = "category";
      sec.innerHTML = `<h2>${c.icon} ${c.title}</h2><p>${c.blurb}</p><div class="grid"></div>`;
      const grid = sec.querySelector(".grid");
      items.forEach((t) => {
        const a = document.createElement("a");
        a.className = "card";
        a.href = "topic.html?t=" + t.id;
        a.innerHTML = `${t.extra ? '<span class="badge-extra">bonus</span>' : ""}${SE.isDone(t.id) ? '<span class="done-mark">✓ done</span>' : ""}
          <h3>${t.title}</h3><p>${t.summary}</p>
          <div class="tags">${(t.tags || []).map((x) => `<span class="tag">${x}</span>`).join("")}<span class="tag">▶ animated</span></div>`;
        grid.appendChild(a);
      });
      main.appendChild(sec);
    });
    if (!main.children.length) main.innerHTML = '<section class="category"><p>No topic matches that search yet.</p></section>';
  }

  function roadmap() {
    const order = ["java", "os", "cn", "dbms", "git", "spring-boot", "lld", "sdlc", "docker", "cicd", "aws", "redis", "kafka", "rate-limiting", "hld", "microservices", "kubernetes", "terraform", "ansible", "prometheus", "grafana"];
    $("#roadmap").innerHTML = order
      .map((id) => TOPICS.find((t) => t.id === id))
      .filter(Boolean)
      .map((t) => `<li><a href="topic.html?t=${t.id}">${t.title}</a></li>`)
      .join("");
  }

  let loaded = false;
  async function loadFullText() {
    if (loaded) return;
    loaded = true;
    await Promise.all(TOPICS.map(async (t) => {
      try { fullText[t.id] = (await (await fetch(t.note)).text()).toLowerCase(); } catch { /* offline: titles still searchable */ }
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
