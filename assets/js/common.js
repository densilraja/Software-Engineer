(function () {
  const KEY_THEME = "se-theme", KEY_DONE = "se-done";
  const saved = localStorage.getItem(KEY_THEME);
  if (saved) document.documentElement.dataset.theme = saved;

  window.SE = {
    done() { try { return JSON.parse(localStorage.getItem(KEY_DONE)) || []; } catch { return []; } },
    isDone(key) { return this.done().includes(key); },
    toggleDone(key) {
      const d = new Set(this.done());
      d.has(key) ? d.delete(key) : d.add(key);
      localStorage.setItem(KEY_DONE, JSON.stringify([...d]));
      return d.has(key);
    },
    key(topicId, subId) { return subId === "overview" ? topicId : `${topicId}/${subId}`; },
    url(topicId, subId) { return `topic.html?t=${topicId}` + (subId && subId !== "overview" ? `&s=${subId}` : ""); },
    category(id) { return CATEGORIES.find((c) => c.id === id); },
    // every topic starts with its overview page, followed by its subtopics
    subtopics(topicId) {
      return [{ id: "overview", title: "Overview", summary: "Big picture of the whole topic" }, ...((window.SUBTOPICS || {})[topicId] || [])];
    },
    notePath(topic, sub) {
      return sub.id === "overview" ? topic.note : topic.note.replace(/\.md$/, "") + "/" + sub.id + ".md";
    },
    ordered() { return CATEGORIES.flatMap((c) => TOPICS.filter((t) => t.category === c.id)); },
    pages() { return this.ordered().flatMap((t) => this.subtopics(t.id).map((s) => ({ topic: t, sub: s }))); }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("theme");
    if (btn) btn.onclick = () => {
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      localStorage.setItem(KEY_THEME, next);
    };
  });
})();
