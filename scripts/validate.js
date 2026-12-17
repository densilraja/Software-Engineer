// Checks that every topic has a note and an animated flow, and that every flow only references nodes it defines.
// Run: node scripts/validate.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
global.FLOWS = window.FLOWS = {};
eval(fs.readFileSync(path.join(root, "assets/js/topics.js"), "utf8"));

let failed = 0;
const fail = (msg) => { failed++; console.error("✗ " + msg); };

for (const t of window.TOPICS) {
  if (!window.CATEGORIES.some((c) => c.id === t.category)) fail(`${t.id}: unknown category ${t.category}`);
  if (!fs.existsSync(path.join(root, t.note))) fail(`${t.id}: missing note ${t.note}`);
  const flowFile = path.join(root, "assets/js/flows", t.id + ".js");
  if (!fs.existsSync(flowFile)) { fail(`${t.id}: missing flow ${flowFile}`); continue; }
  eval(fs.readFileSync(flowFile, "utf8"));
  const flow = FLOWS[t.id];
  if (!flow) { fail(`${t.id}: flow file does not register FLOWS["${t.id}"]`); continue; }
  const ids = new Set(flow.nodes.map((n) => n.id));
  flow.scenarios.forEach((s) => s.steps.forEach((st, i) => {
    [st.at, st.from, ...[].concat(st.to || [])].filter(Boolean).forEach((id) => {
      if (!ids.has(id)) fail(`${t.id} / ${s.name} step ${i + 1}: unknown node "${id}"`);
    });
    if (!st.at && !(st.from && st.to)) fail(`${t.id} / ${s.name} step ${i + 1}: needs "at" or "from" + "to"`);
  }));
  console.log(`✓ ${t.id}`);
}
if (failed) { console.error(`\n${failed} problem(s) found`); process.exit(1); }
console.log(`\nAll ${window.TOPICS.length} topics have notes and valid animated flows.`);
