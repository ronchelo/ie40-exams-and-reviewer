// Checks IE 40 exam data files against SPEC.md.
// Usage: node tools/validate.mjs data/le1-a.js [data/le1-b.js ...]
import fs from "node:fs";
import vm from "node:vm";

const files = process.argv.slice(2);
if (!files.length) { console.log("usage: node tools/validate.mjs <data files>"); process.exit(2); }

let errors = 0, warns = 0;
const err = (w, m) => { errors++; console.log(`ERROR ${w}: ${m}`); };
const warn = (w, m) => { warns++; console.log(`WARN  ${w}: ${m}`); };

const SPEC = {
  "le1-a": { unit: "LE 1", set: "A", lec: [1, 7], n: 30, min: 3 },
  "le1-b": { unit: "LE 1", set: "B", lec: [1, 7], n: 30, min: 3 },
  "le2-a": { unit: "LE 2", set: "A", lec: [8, 14], n: 30, min: 3 },
  "le2-b": { unit: "LE 2", set: "B", lec: [8, 14], n: 30, min: 3 },
  "le3-a": { unit: "LE 3", set: "A", lec: [15, 21], n: 30, min: 3 },
  "le3-b": { unit: "LE 3", set: "B", lec: [15, 21], n: 30, min: 3 },
  "final-1": { unit: "Final", set: "1", lec: [1, 21], n: 45, min: 2 },
  "final-2": { unit: "Final", set: "2", lec: [1, 21], n: 45, min: 2 },
  "le1-c": { unit: "LE 1", set: "C", lec: [1, 7], n: 30, min: 3, hard: true },
  "le2-c": { unit: "LE 2", set: "C", lec: [8, 14], n: 30, min: 3, hard: true },
  "le3-c": { unit: "LE 3", set: "C", lec: [15, 21], n: 30, min: 3, hard: true },
  "final-3": { unit: "Final", set: "3", lec: [1, 21], n: 45, min: 2, hard: true },
};
const TAGS = new Set(["i", "b", "em", "strong", "sup", "sub", "br"]);

function checkMarkup(where, s) {
  if (typeof s !== "string" || !s.trim()) return err(where, "empty or not a string");
  for (const m of s.matchAll(/<\/?([a-zA-Z0-9]+)([^>]*)>/g)) {
    if (!TAGS.has(m[1].toLowerCase())) err(where, `tag <${m[1]}> is not allowed`);
    else if (m[2].trim() && m[2].trim() !== "/") err(where, `tag <${m[1]}> has attributes`);
  }
  // tags balanced
  for (const t of ["i", "b", "em", "strong", "sup", "sub"]) {
    const o = (s.match(new RegExp(`<${t}>`, "g")) || []).length;
    const c = (s.match(new RegExp(`</${t}>`, "g")) || []).length;
    if (o !== c) err(where, `<${t}> opened ${o} times, closed ${c}`);
  }
  const opens = (s.match(/\{\{/g) || []).length, closes = (s.match(/\}\}/g) || []).length;
  if (opens !== closes) return err(where, `unbalanced {{ }} (${opens} vs ${closes})`);
  for (const m of s.matchAll(/\{\{([^}]*)\}\}/g)) {
    const body = m[1];
    const k = body.slice(0, 2);
    if (!["m:", "d:", "a:", "f:"].includes(k)) { err(where, `unknown token {{${body}}}`); continue; }
    const inner = body.slice(2);
    if (k === "f:") { if (inner.split("|").length !== 2) err(where, `fraction needs one |: {{${body}}}`); continue; }
    const rows = inner.split(";");
    if (k === "a:") {
      const shapes = rows.map(r => r.split("|"));
      if (shapes.some(p => p.length !== 2)) { err(where, `augmented row without exactly one |: {{${body}}}`); continue; }
      const l = new Set(shapes.map(p => p[0].split(",").length)), r = new Set(shapes.map(p => p[1].split(",").length));
      if (l.size > 1 || r.size > 1) err(where, `ragged augmented matrix {{${body}}}`);
    } else {
      if (inner.includes("|")) err(where, `| inside {{${k}...}}`);
      const w = new Set(rows.map(r => r.split(",").length));
      if (w.size > 1) err(where, `ragged matrix {{${body}}}`);
    }
    if (rows.some(r => r.split(/[,|]/).some(e => !e.trim()))) err(where, `empty entry in {{${body}}}`);
  }
  if (/\$/.test(s)) warn(where, "contains $ (LaTeX is not rendered)");
  if (/\\(frac|lambda|cdot|times|begin)/.test(s)) err(where, "contains a LaTeX command");
}

const seenIds = new Set(), seenQ = new Map();
for (const f of files) {
  const ctx = { window: {} };
  try { vm.runInNewContext(fs.readFileSync(f, "utf8"), ctx, { filename: f }); }
  catch (e) { err(f, `does not run: ${e.message}`); continue; }
  const list = ctx.window.IE40_EXAMS || [];
  if (list.length !== 1) { err(f, `pushes ${list.length} exams, expected 1`); continue; }
  const ex = list[0], sp = SPEC[ex.id];
  if (!sp) { err(f, `unknown exam id ${ex.id}`); continue; }
  for (const [k, v] of [["unit", sp.unit], ["set", sp.set]]) if (ex[k] !== v) err(ex.id, `${k} should be "${v}"`);
  if (!ex.title || !ex.blurb) err(ex.id, "missing title or blurb");
  if (sp.hard && ex.level !== "hard") err(ex.id, 'level should be "hard"');
  if (ex.blurb && ex.blurb.length > 110) warn(ex.id, `blurb is ${ex.blurb.length} characters`);
  const qs = ex.questions || [];
  if (qs.length !== sp.n) err(ex.id, `${qs.length} questions, expected ${sp.n}`);
  const pos = [0, 0, 0, 0], perLec = {}, kinds = { compute: 0, concept: 0 }, topics = {};
  const prefix = ex.id.replace("-", "");
  qs.forEach((q, i) => {
    const w = `${ex.id} #${i + 1} (${q.id})`;
    if (!q.id || !q.id.startsWith(prefix + "-")) err(w, `id should start with ${prefix}-`);
    if (seenIds.has(q.id)) err(w, "duplicate id"); seenIds.add(q.id);
    if (!Number.isInteger(q.lecture) || q.lecture < sp.lec[0] || q.lecture > sp.lec[1]) err(w, `lecture ${q.lecture} outside ${sp.lec.join("-")}`);
    perLec[q.lecture] = (perLec[q.lecture] || 0) + 1;
    if (!["compute", "concept"].includes(q.kind)) err(w, `kind "${q.kind}"`); else kinds[q.kind]++;
    if (!q.topic) err(w, "missing topic"); else topics[q.topic] = (topics[q.topic] || 0) + 1;
    checkMarkup(w + " q", q.q);
    if (!Array.isArray(q.choices) || q.choices.length !== 4) { err(w, "needs exactly 4 choices"); return; }
    q.choices.forEach((c, j) => checkMarkup(`${w} choice ${j}`, c));
    const norm = q.choices.map(c => String(c).replace(/\s+/g, "").toLowerCase());
    if (new Set(norm).size !== 4) err(w, "two choices are the same");
    if (q.choices.some(c => /(all|none|both|neither) of (the )?(above|these)|both [a-d] and/i.test(c))) err(w, "choice refers to other choices");
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) err(w, `answer ${q.answer}`); else pos[q.answer]++;
    checkMarkup(w + " explain", q.explain);
    if (q.explain && q.explain.length < 40) warn(w, "explanation is very short");
    if (q.explain && /\b(choice|option|answer) \(?[a-d]\)?\b|\([a-d]\)/i.test(q.explain)) err(w, "explanation names a choice letter");
    const key = (q.q || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (seenQ.has(key)) err(w, `same question text as ${seenQ.get(key)}`); else seenQ.set(key, w);
  });
  for (let L = sp.lec[0]; L <= sp.lec[1]; L++) if ((perLec[L] || 0) < sp.min) err(ex.id, `lecture ${L} has ${perLec[L] || 0} questions, needs ${sp.min}`);
  const n = qs.length || 1;
  pos.forEach((c, j) => { if (c / n < 0.17 || c / n > 0.33) warn(ex.id, `answer position ${j} used ${c} times (${Math.round(100 * c / n)}%)`); });
  if (kinds.compute / n < 0.35 || kinds.compute / n > 0.65) warn(ex.id, `compute share ${kinds.compute}/${n}`);
  console.log(`OK    ${ex.id}: ${qs.length} questions | per lecture ${JSON.stringify(perLec)} | answer positions ${pos.join("/")} | compute ${kinds.compute}, concept ${kinds.concept} | ${Object.keys(topics).length} topics`);
}
console.log(`\n${errors} error(s), ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
