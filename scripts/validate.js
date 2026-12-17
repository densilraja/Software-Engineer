// Checks every topic and subtopic page: the note exists, the animated flow exists and
// registers itself, steps only reference defined nodes, and nodes don't overlap or leave the canvas.
// Run: node scripts/validate.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
global.FLOWS = window.FLOWS = {};
for (const f of ["topics.js", "subtopics.js"]) eval(fs.readFileSync(path.join(root, "assets/js", f), "utf8"));

let failed = 0, pages = 0;
const fail = (msg) => { failed++; console.error("✗ " + msg); };

function checkFlow(key, file) {
  if (!fs.existsSync(file)) return fail(`${key}: missing flow ${path.relative(root, file)}`);
  eval(fs.readFileSync(file, "utf8"));
  const flow = FLOWS[key];
  if (!flow) return fail(`${key}: flow file does not register FLOWS["${key}"]`);
  const ids = new Set(flow.nodes.map((n) => n.id));
  flow.scenarios.forEach((s) => s.steps.forEach((st, i) => {
    [st.at, st.from, ...[].concat(st.to || [])].filter(Boolean).forEach((id) => {
      if (!ids.has(id)) fail(`${key} / ${s.name} step ${i + 1}: unknown node "${id}"`);
    });
    if (st.from && typeof st.from !== "string") fail(`${key} / ${s.name} step ${i + 1}: "from" must be one node id`);
    if (!st.at && !(st.from && st.to)) fail(`${key} / ${s.name} step ${i + 1}: needs "at" or "from" + "to"`);
  }));
  const N = flow.nodes;
  N.forEach((a, i) => {
    const aw = (a.w || 150) / 2, ah = (a.h || 62) / 2;
    if (a.x - aw < 0 || a.x + aw > 1000 || a.y - ah < 0 || a.y + ah > 520) fail(`${key}: node ${a.id} is outside the canvas`);
    N.slice(i + 1).forEach((b) => {
      const bw = (b.w || 150) / 2, bh = (b.h || 62) / 2;
      if (Math.abs(a.x - b.x) < aw + bw + 6 && Math.abs(a.y - b.y) < ah + bh + 6) fail(`${key}: nodes ${a.id} and ${b.id} overlap`);
    });
  });
}

for (const t of window.TOPICS) {
  if (!window.CATEGORIES.some((c) => c.id === t.category)) fail(`${t.id}: unknown category ${t.category}`);
  if (!fs.existsSync(path.join(root, t.note))) fail(`${t.id}: missing note ${t.note}`);
  checkFlow(t.id, path.join(root, "assets/js/flows", t.id + ".js"));
  pages++;
  const subs = (window.SUBTOPICS || {})[t.id] || [];
  const seen = new Set();
  for (const s of subs) {
    if (seen.has(s.id)) fail(`${t.id}/${s.id}: duplicate subtopic id`);
    seen.add(s.id);
    const note = path.join(root, t.note.replace(/\.md$/, ""), s.id + ".md");
    if (!fs.existsSync(note)) fail(`${t.id}/${s.id}: missing note ${path.relative(root, note)}`);
    checkFlow(`${t.id}/${s.id}`, path.join(root, "assets/js/flows", t.id, s.id + ".js"));
    pages++;
  }
  console.log(`✓ ${t.id} (${subs.length} subtopics)`);
}
if (failed) { console.error(`\n${failed} problem(s) found`); process.exit(1); }
console.log(`\nAll ${pages} pages across ${window.TOPICS.length} topics have notes and valid animated workflows.`);
