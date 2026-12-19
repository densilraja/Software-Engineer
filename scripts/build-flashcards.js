#!/usr/bin/env node
/**
 * Builds assets/js/flashcards-data.js from the notes:
 *   - "In one line" -> "What is <lesson>, in one line?"
 *   - Quick revision bullets -> term/definition cards ("**Term:** text" or "Term: text")
 *     or fill-in-the-blank cards (a `code` or **bold** term is blanked out).
 * Run after scripts/build-lessons.js (it reads assets/js/course-data.js).
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
global.window = {};
eval(fs.readFileSync(path.join(root, "assets/js/course-data.js"), "utf8"));
const DATA = window.COURSE_DATA;

const BOILER = /^(watch out:\s*skipping the basics|in the animation:|remember the analogy:|practice .* once with a small snippet)/i;

// Markdown -> plain text. Code spans are set aside before HTML tags are stripped,
// so generics such as `List<String>` survive.
function plain(s) {
  const spans = [];
  return (s || "")
    .replace(/`([^`]+)`/g, (_, c) => `\u0000${spans.push(c) - 1}\u0000`)
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\u0000(\d+)\u0000/g, (_, i) => spans[Number(i)])
    .replace(/\s+/g, " ")
    .trim();
}

function section(md, name) {
  const re = new RegExp("^##\\s+" + name + "[^\\n]*\\n([\\s\\S]*?)(?=^##\\s|(?![\\s\\S]))", "im");
  const m = md.match(re);
  return m ? m[1] : "";
}

const cards = [];
for (const meta of DATA.lessons) {
  const file = path.join(root, meta.notePath);
  if (!fs.existsSync(file)) continue;
  const md = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const base = { lessonId: meta.id, topicId: meta.topicId, lessonTitle: meta.title };
  let n = 0;
  const add = (front, back) => {
    if (!front || !back || back.length < 3) return;
    n++;
    cards.push(Object.assign({ id: `${meta.id}#c${n}`, front, back }, base));
  };

  const oneLine = plain(section(md, "In one line").split(/\n\s*\n/).find((p) => p.trim() && !/^```/.test(p.trim())) || "");
  if (oneLine) add(`What is ${meta.title}, in one line?`, oneLine);

  const rev = section(md, "Quick revision");
  for (const line of rev.split("\n")) {
    const m = line.match(/^[-*]\s+(.*)$/);
    if (!m) continue;
    const raw = m[1].trim();
    const txt = plain(raw);
    if (BOILER.test(txt) || /^what it is:/i.test(txt) || txt.length < 12 || txt.length > 220) continue;

    const bold = raw.match(/^\*\*([^*]{2,50}?):?\*\*:?\s*(.+)$/);
    const colon = txt.match(/^([^:.;]{2,40}):\s+(.{6,})$/);
    if (bold) {
      add(`${meta.title}: ${plain(bold[1]).replace(/:$/, "")}?`, plain(bold[2]));
    } else if (colon && !/^https?$/i.test(colon[1])) {
      add(`${meta.title}: ${colon[1]}?`, colon[2]);
    } else {
      const term = (raw.match(/`([^`]{2,40})`/) || raw.match(/\*\*([^*]{2,40})\*\*/) || [])[1];
      if (term) {
        const blanked = plain(raw.replace(term, "_____"));
        if (blanked.includes("_____")) add(`${meta.title}: fill the blank. ${blanked}`, term);
      }
    }
  }
}

fs.writeFileSync(
  path.join(root, "assets/js/flashcards-data.js"),
  `// Flashcards built from notes by scripts/build-flashcards.js\nwindow.FLASHCARDS = ${JSON.stringify(cards)};\n`,
  "utf8"
);
console.log(`✓ Wrote flashcards-data.js (${cards.length} cards from ${DATA.lessons.length} lessons).`);
