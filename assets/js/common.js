(function () {
  const KEY_THEME = "se-theme", KEY_DONE = "se-done";
  const saved = localStorage.getItem(KEY_THEME);
  if (saved) document.documentElement.dataset.theme = saved;

  window.SE = {
    done() { try { return JSON.parse(localStorage.getItem(KEY_DONE)) || []; } catch { return []; } },
    isDone(id) { return this.done().includes(id); },
    toggleDone(id) {
      const d = new Set(this.done());
      d.has(id) ? d.delete(id) : d.add(id);
      localStorage.setItem(KEY_DONE, JSON.stringify([...d]));
      return d.has(id);
    },
    category(id) { return CATEGORIES.find((c) => c.id === id); },
    ordered() {
      // topics in category order, the order used for next/previous navigation
      return CATEGORIES.flatMap((c) => TOPICS.filter((t) => t.category === c.id));
    }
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
