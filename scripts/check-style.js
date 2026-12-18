#!/usr/bin/env node
/**
 * Lints all 360 markdown notes for:
 *  - Exact 9-section order
 *  - Zero banned AI buzzwords in prose (outside fenced code blocks)
 *  - 3-5 common mistakes, 3-5 interview Q&As, exactly 5 quick revision bullets
 *  - Subtopics tagged Beginner/Intermediate/Advanced and sorted easy -> hard
 */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");

global.window = {};
eval(fs.readFileSync(path.join(root, "assets/js/course-data.js"), "utf8"));
eval(fs.readFileSync(path.join(root, "assets/js/subtopics.js"), "utf8"));

const REQUIRED = [
  "## In one line",
  "## Real-life analogy",
  "## Why it exists",
  "## How it works",
  "## Small example",
  "## Real project use",
  "## Common mistakes",
  "## Interview corner",
  "## Quick revision"
];

const BANNED_RE = /\b(robust|seamless|seamlessly|leverage|leveraged|leveraging|crucial|delve|delves|delving|game-changer|cutting-edge|paradigm|holistic|synergy|tapestry|empower)\b|in today['’]s world|it is important to note/i;

let errors = 0;
const fail = (msg) => { errors++; if (errors <= 30) console.error("✗ " + msg); };

// Check subtopic ordering
const RANK = { Beginner: 0, Intermediate: 1, Advanced: 2 };
for (const [tid, list] of Object.entries(window.SUBTOPICS)) {
  let prevRank = -1;
  for (const s of list) {
    if (!(s.level in RANK)) { fail(`${tid}/${s.id}: missing valid level (${s.level})`); continue; }
    if (s.id === "commands" || s.id === "revision-checklist") continue;
    if (RANK[s.level] < prevRank) fail(`${tid}/${s.id}: out of order (${s.level} after higher)`);
    prevRank = RANK[s.level];
  }
}

// Check all 360 notes
for (const l of window.COURSE_DATA.lessons) {
  const md = fs.readFileSync(path.join(root, l.notePath), "utf8");
  let lastIdx = -1;
  for (const h of REQUIRED) {
    const idx = md.indexOf(h);
    if (idx === -1) { fail(`${l.id}: missing "${h}"`); break; }
    if (idx < lastIdx) { fail(`${l.id}: "${h}" is out of order`); break; }
    lastIdx = idx;
  }

  // Strip fenced code blocks before buzzword check
  const prose = md.replace(/```[\s\S]*?```/g, "");
  const bm = prose.match(BANNED_RE);
  if (bm) fail(`${l.id}: banned buzzword "${bm[0]}"`);

  // Check section counts
  const section = (heading) => {
    const i = md.indexOf(heading);
    if (i === -1) return "";
    const rest = md.slice(i + heading.length);
    const next = rest.search(/\r?\n## |\r?\n<details><summary>Quick comparison/);
    return next === -1 ? rest : rest.slice(0, next);
  };

  const mistakes = (section("## Common mistakes").match(/^[-*] /gm) || []).length;
  if (mistakes < 3 || mistakes > 5) fail(`${l.id}: expected 3-5 mistakes, got ${mistakes}`);

  const qas = (section("## Interview corner").match(/<details><summary>/g) || []).length;
  if (qas < 3 || qas > 5) fail(`${l.id}: expected 3-5 Q&As, got ${qas}`);

  const rev = (section("## Quick revision").match(/^[-*] /gm) || []).length;
  if (rev !== 5) fail(`${l.id}: expected 5 quick revision bullets, got ${rev}`);
}

if (errors) {
  console.error(`\n${errors} style issue(s) found.`);
  process.exit(1);
}
console.log(`✓ All ${window.COURSE_DATA.lessons.length} pages passed the beginner-friendly 9-section style & buzzword lint!`);
