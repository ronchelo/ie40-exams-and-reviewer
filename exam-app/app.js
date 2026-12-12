"use strict";
{
  const KEY = "ie40-exams-v1";
  const ORDER = ["le1-a", "le1-b", "le1-c", "le2-a", "le2-b", "le2-c", "le3-a", "le3-b", "le3-c", "final-1", "final-2", "final-3"];
  const UNITS = [
    { unit: "LE 1", label: "LE 1", range: "Lectures 1–7" },
    { unit: "LE 2", label: "LE 2", range: "Lectures 8–14" },
    { unit: "LE 3", label: "LE 3", range: "Lectures 15–21" },
    { unit: "Final", label: "Final exams", range: "Lectures 1–21" }
  ];
  const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];
  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  const appEl = document.getElementById("app");
  const modalEl = document.getElementById("modal");
  const liveEl = document.getElementById("live");
  const skipEl = document.getElementById("skip");

  let exams = [];
  const byId = {};
  let state = {};
  let view = { type: "home" };
  let navOpen = false;
  let booted = false;
  let started = false;
  let modalOpener = null;
  let modalOpen = false;
  const lastProg = {};
  const rootEl = document.documentElement;

  /* ---------- icons ---------- */
  const svg = (inner, cls) =>
    '<svg class="' + (cls || "ic") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + inner + "</svg>";
  const ICON = {
    check: (c) => svg('<path d="M4.5 12.5l5 5 10-11"/>', c),
    cross: (c) => svg('<path d="M6 6l12 12M18 6L6 18"/>', c),
    left: (c) => svg('<path d="M19 12H5M11 5l-7 7 7 7"/>', c),
    right: (c) => svg('<path d="M5 12h14M13 5l7 7-7 7"/>', c),
    book: (c) => svg('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>', c)
  };

  /* ---------- text and maths markup ---------- */
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // Allow only i, b, em, strong, sup, sub, br (no attributes); escape everything else; keep tags balanced.
  const clean = (s) => {
    const re = /<(\/?)(i|b|em|strong|sup|sub)\s*>|<br\s*\/?>/gi;
    let out = "";
    let last = 0;
    const stack = [];
    s.replace(re, (m, close, name, off) => {
      out += esc(s.slice(last, off));
      last = off + m.length;
      if (/^<br/i.test(m)) {
        out += "<br>";
        return "";
      }
      name = name.toLowerCase();
      if (!close) {
        stack.push(name);
        out += "<" + name + ">";
      } else {
        const k = stack.lastIndexOf(name);
        if (k >= 0) {
          while (stack.length > k) out += "</" + stack.pop() + ">";
        }
      }
      return "";
    });
    out += esc(s.slice(last));
    while (stack.length) out += "</" + stack.pop() + ">";
    return out;
  };

  const cellsOf = (r) => r.split(",").map((c) => c.trim());
  const cell = (t) => '<span class="e">' + clean(t || "") + "</span>";

  const math = (k, body) => {
    if (k === "f") {
      const i = body.indexOf("|");
      const n = i < 0 ? body : body.slice(0, i);
      const d = i < 0 ? "" : body.slice(i + 1);
      return '<span class="frac"><span class="num">' + clean(n.trim()) + '</span><span class="den">' + clean(d.trim()) + "</span></span>";
    }
    const rows = body.split(";");
    let cells = "";
    let cols = 0;
    if (k === "a") {
      const parts = rows.map((r) => {
        const i = r.indexOf("|");
        return i < 0 ? [cellsOf(r), []] : [cellsOf(r.slice(0, i)), cellsOf(r.slice(i + 1))];
      });
      const L = Math.max.apply(null, parts.map((p) => p[0].length));
      const R = Math.max.apply(null, parts.map((p) => p[1].length));
      parts.forEach((p) => {
        for (let i = 0; i < L; i++) cells += cell(p[0][i]);
        cells += '<span class="rule"></span>';
        for (let i = 0; i < R; i++) cells += cell(p[1][i]);
      });
      cols = L + 1 + R;
    } else {
      const parts = rows.map(cellsOf);
      cols = Math.max.apply(null, parts.map((p) => p.length));
      parts.forEach((p) => {
        for (let i = 0; i < cols; i++) cells += cell(p[i]);
      });
    }
    const kind = k === "d" ? "mx-d" : "mx-m";
    return '<span class="mx ' + kind + '"><span class="br br-l"></span><span class="mx-grid n' + Math.min(Math.max(cols, 1), 12) + '">' + cells + '</span><span class="br br-r"></span></span>';
  };

  const rich = (s) => {
    const store = [];
    let t = String(s == null ? "" : s).replace(/[\u0001\u0002]/g, "");
    t = t.replace(/\{\{([mdaf]):([\s\S]*?)\}\}/g, (m, k, b) => {
      store.push(math(k, b));
      return "\u0001" + (store.length - 1) + "\u0002";
    });
    t = clean(t);
    return t.replace(/\u0001(\d+)\u0002/g, (m, i) => store[+i]);
  };

  // Plain one-line text for lists (no markup).
  const plain = (s, max) => {
    let t = String(s == null ? "" : s)
      .replace(/\{\{[ma]:[\s\S]*?\}\}/g, " [matrix] ")
      .replace(/\{\{d:[\s\S]*?\}\}/g, " [determinant] ")
      .replace(/\{\{f:([\s\S]*?)\|([\s\S]*?)\}\}/g, " ($1)/($2) ")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (max && t.length > max) t = t.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
    return esc(t);
  };

  /* ---------- storage and state ---------- */
  const loadLocal = () => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const o = JSON.parse(raw);
        if (o && typeof o === "object" && !Array.isArray(o)) return o;
      }
    } catch (e) { /* storage unavailable */ }
    return {};
  };
  const persist = () => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) { /* storage unavailable */ }
  };

  const fresh = () => ({ perm: {}, answers: {}, current: 0, best: null, attempts: 0 });
  const norm = (s) => {
    if (!s.perm || typeof s.perm !== "object") s.perm = {};
    if (!s.answers || typeof s.answers !== "object") s.answers = {};
    if (typeof s.current !== "number" || !(s.current >= 0)) s.current = 0;
    if (typeof s.best !== "number") s.best = null;
    if (typeof s.attempts !== "number") s.attempts = 0;
    return s;
  };
  const S = (id) => {
    if (!state[id] || typeof state[id] !== "object") state[id] = fresh();
    return norm(state[id]);
  };
  const peek = (id) => (state[id] && typeof state[id] === "object" ? norm(state[id]) : fresh());

  const shuffle = (n) => {
    const a = [];
    for (let i = 0; i < n; i++) a.push(i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  };
  const validPerm = (p, n) => {
    if (!Array.isArray(p) || p.length !== n) return false;
    const seen = {};
    for (let i = 0; i < n; i++) {
      if (typeof p[i] !== "number" || p[i] < 0 || p[i] >= n || seen[p[i]]) return false;
      seen[p[i]] = 1;
    }
    return true;
  };
  const ensurePerm = (ex, st) => {
    let changed = false;
    ex.questions.forEach((q) => {
      if (!validPerm(st.perm[q.id], q.choices.length)) {
        st.perm[q.id] = shuffle(q.choices.length);
        changed = true;
      }
    });
    if (changed) persist();
  };

  const isAns = (st, q) => typeof st.answers[q.id] === "number";
  const stats = (ex) => {
    const st = peek(ex.id);
    let answered = 0;
    let correct = 0;
    ex.questions.forEach((q) => {
      if (isAns(st, q)) {
        answered++;
        if (st.answers[q.id] === q.answer) correct++;
      }
    });
    return { st, total: ex.questions.length, answered, correct };
  };
  const bumpBest = (ex) => {
    const s = stats(ex);
    const st = S(ex.id);
    if (s.answered > 0 && (st.best === null || s.correct > st.best)) st.best = s.correct;
  };

  /* ---------- exam data ---------- */
  const lectureRange = (ex) => {
    let ls = Array.isArray(ex.lectures) ? ex.lectures.filter((n) => typeof n === "number") : [];
    if (!ls.length) ls = ex.questions.map((q) => q.lecture).filter((n) => typeof n === "number");
    if (!ls.length) return "";
    const lo = Math.min.apply(null, ls);
    const hi = Math.max.apply(null, ls);
    return lo === hi ? "Lecture " + lo : "Lectures " + lo + "–" + hi;
  };

  const buildExams = () => {
    const raw = Array.isArray(window.IE40_EXAMS) ? window.IE40_EXAMS : [];
    exams = [];
    raw.forEach((e) => {
      if (!e || typeof e.id !== "string" || !/^[a-z0-9-]+$/i.test(e.id) || byId[e.id] || !Array.isArray(e.questions)) return;
      const qs = [];
      e.questions.forEach((q, i) => {
        if (!q || !Array.isArray(q.choices) || q.choices.length < 2 || typeof q.answer !== "number" || q.answer < 0 || q.answer >= q.choices.length) return;
        qs.push({
          id: String(q.id || e.id + "-" + (i + 1)),
          lecture: q.lecture,
          topic: q.topic ? String(q.topic) : "Other",
          kind: q.kind === "concept" ? "concept" : "compute",
          q: q.q,
          choices: q.choices,
          answer: q.answer,
          explain: q.explain
        });
      });
      if (!qs.length) return;
      const ex = {
        id: e.id,
        unit: e.unit,
        set: e.set,
        title: String(e.title || e.id),
        blurb: e.blurb ? String(e.blurb) : "",
        level: e.level === "hard" ? "hard" : "",
        lectures: e.lectures,
        questions: qs
      };
      byId[ex.id] = ex;
      exams.push(ex);
    });
    const rank = (id) => {
      const i = ORDER.indexOf(id);
      return i < 0 ? 99 : i;
    };
    exams.sort((a, b) => rank(a.id) - rank(b.id));
  };

  /* ---------- helpers ---------- */
  const announce = (t) => {
    liveEl.textContent = "";
    window.setTimeout(() => { liveEl.textContent = t; }, 30);
  };
  const go = (hash) => {
    if (location.hash.replace(/^#/, "") === hash) route();
    else location.hash = hash;
  };
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

  const paintBars = () => {
    const fills = appEl.querySelectorAll(".fill");
    for (let i = 0; i < fills.length; i++) {
      const el = fills[i];
      const v = +el.getAttribute("data-v") || 0;
      const from = el.getAttribute("data-from");
      const delay = el.getAttribute("data-delay");
      if (from !== null || delay !== null) {
        el.style.transform = "scaleX(" + (from !== null ? +from : 0) + ")";
        if (delay !== null) el.style.transitionDelay = delay + "ms";
        void el.offsetWidth;
        window.requestAnimationFrame(() => { el.style.transform = "scaleX(" + v + ")"; });
      } else {
        el.style.transform = "scaleX(" + v + ")";
      }
    }
  };

  const bandHome = () => {
    let tot = 0, ans = 0, cor = 0;
    exams.forEach((e) => { const t = stats(e); tot += t.total; ans += t.answered; cor += t.correct; });
    const pct = tot ? Math.round((ans / tot) * 100) : 0;
    const acc = ans ? Math.round((cor / ans) * 100) : null;
    return (
      '<header class="band"><div class="wrap hero"><div class="hero-copy"><p class="band-sub">Unofficial study set · Mathematical Methods for Industrial Engineers</p><h1>IE 40 practice exams</h1><p class="band-lead">' +
      (WORDS[exams.length] || exams.length) + " multiple-choice exam" + (exams.length === 1 ? "" : "s") +
      " on Lectures 1–21, with reviewer notes for every unit. Pick an answer and see right away if it is correct.</p></div>" +
      '<div class="hero-stat" role="group" aria-label="Your progress"><p class="big">' + ans + "<small>of " + tot + " answered</small></p>" +
      '<div class="bar" aria-hidden="true"><span class="fill" data-v="' + (tot ? ans / tot : 0) + '"></span></div>' +
      "<p>" + (ans ? acc + "% correct so far · " + pct + "% of all questions done" : "Your progress saves in this browser.") + "</p></div></div></header>"
    );
  };

  const backLink = () => '<a class="back" href="#home">' + ICON.left("") + "All exams</a>";

  /* ---------- notes (reviewer) ---------- */
  const NOTE_UNITS = [
    { uid: "le1", unit: "LE 1", lo: 1, hi: 7 },
    { uid: "le2", unit: "LE 2", lo: 8, hi: 14 },
    { uid: "le3", unit: "LE 3", lo: 15, hi: 21 },
    { uid: "wrap", unit: "Final", lo: 1, hi: 21 }
  ];
  const NIDX = window.IE40_NOTES_INDEX && typeof window.IE40_NOTES_INDEX === "object" ? window.IE40_NOTES_INDEX : {};
  const DOC_NAMES = { methods: "Methods and examples", concepts: "Concepts" };
  let cameFrom = null; // { id, q } of the exam question that sent the reader to the notes
  let tocOpen = false;
  let pendingFrom = null;
  const loading = {};

  const notesUnitFor = (lec) => NOTE_UNITS.find((u) => u.uid !== "wrap" && lec >= u.lo && lec <= u.hi);
  const docsOf = (uid) => (NIDX[uid] && NIDX[uid].docs) || {};
  const docOrder = (uid) => ["methods", "concepts"].filter((d) => docsOf(uid)[d]);
  const notesHash = (uid, doc, sid) => "notes-" + uid + (doc === "concepts" && docOrder(uid)[0] !== "concepts" ? "-concepts" : "") + (sid ? "--" + sid : "");

  // the section that covers a lecture, preferring the given document
  const sectionFor = (lec, prefer) => {
    const u = notesUnitFor(lec);
    if (!u || !NIDX[u.uid]) return null;
    const order = prefer === "concepts" ? ["concepts", "methods"] : ["methods", "concepts"];
    for (const d of order) {
      const secs = docsOf(u.uid)[d] || [];
      const s = secs.find((x) => Array.isArray(x.lectures) && x.lectures.indexOf(lec) >= 0);
      if (s) return { uid: u.uid, doc: d, sid: s.id, title: s.title };
    }
    return null;
  };

  const lecText = (ls) => {
    if (!ls || !ls.length) return "";
    if (ls.length === 1) return "Lecture " + ls[0];
    return "Lectures " + ls.slice(0, -1).join(", ") + " and " + ls[ls.length - 1];
  };

  const loadNotes = (uid, doc, done) => {
    const key = uid + "-" + doc;
    const N = window.IE40_NOTES || {};
    if (N[key]) return done(true);
    if (loading[key]) return loading[key].push(done);
    loading[key] = [done];
    if (!document.getElementById("katex-css")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "vendor/katex/katex.min.css";
      l.id = "katex-css";
      document.head.appendChild(l);
    }
    const sc = document.createElement("script");
    sc.src = "notes/" + key + ".js";
    const finish = (ok) => {
      const cbs = loading[key] || [];
      delete loading[key];
      cbs.forEach((f) => f(ok));
    };
    sc.addEventListener("load", () => finish(!!(window.IE40_NOTES && window.IE40_NOTES[key])));
    sc.addEventListener("error", () => finish(false));
    document.body.appendChild(sc);
  };

  const notesCard = (u) => {
    const n = NIDX[u.uid];
    if (!n) return "";
    const docs = docOrder(u.uid);
    const count = docs.reduce((a, d) => a + docsOf(u.uid)[d].length, 0);
    const blurb = u.uid === "wrap"
      ? "Cheat sheet for the night before, the ideas that link the units, and a one-line self-test."
      : "Steps, worked examples and practice problems, plus the ideas behind each method and a concept quiz.";
    return (
      '<a class="card card-notes" href="#' + notesHash(u.uid, docs[0]) + '">' +
      '<h3 class="card-title">' + (u.uid === "wrap" ? "Wrap-up notes" : esc(n.title) + " notes") + "</h3>" +
      '<p class="card-blurb">' + esc(blurb) + "</p>" +
      '<p class="card-meta">' + count + " sections" + (u.uid === "wrap" ? "" : " · " + esc(n.sub)) + "</p>" +
      '<span class="btn card-btn">' + ICON.book("") + "Read notes</span></a>"
    );
  };

  const renderNotes = () => {
    const uid = view.uid;
    const doc = view.doc;
    const n = NIDX[uid];
    const isWrap = uid === "wrap";
    const unitTitle = isWrap ? "Wrap-up notes" : n.title + " notes";
    document.title = unitTitle + " · IE 40 practice exams";
    let back = backLink();
    if (cameFrom && byId[cameFrom.id]) {
      back = '<a class="back" href="#' + esc(cameFrom.id) + '">' + ICON.left("") + "Back to " + esc(byId[cameFrom.id].title) + ", question " + (cameFrom.q + 1) + "</a>";
    }
    const u = NOTE_UNITS.find((x) => x.uid === uid);
    const lead = isWrap ? n.sub : n.sub + " · Lectures " + u.lo + "–" + u.hi;
    const docs = docOrder(uid);
    const tabs = docs.length > 1
      ? '<nav class="tabs" aria-label="Notes"><ul>' + docs.map((d) =>
          '<li><a class="tab" href="#' + notesHash(uid, d) + '"' + (d === doc ? ' aria-current="page"' : "") + ">" + DOC_NAMES[d] + "</a></li>").join("") + "</ul></nav>"
      : "";
    const band =
      '<header class="band"><div class="wrap">' + back + '<h1>' + esc(unitTitle) + '</h1><p class="band-lead">' + esc(lead) + "</p>" + tabs + "</div></header>";

    const secs = docsOf(uid)[doc] || [];
    const toc =
      '<aside class="qnav toc" aria-labelledby="toc-h"><div class="qnav-head"><h2 class="qnav-title" id="toc-h">Contents</h2>' +
      '<button type="button" class="btn qnav-toggle" data-action="toggle-toc" aria-expanded="' + tocOpen + '" aria-controls="toc-body">' + (tocOpen ? "Hide list" : "Show list") + "</button></div>" +
      '<div class="qnav-body' + (tocOpen ? " open" : "") + '" id="toc-body"><ol class="toc-list">' +
      secs.map((s) => '<li><a href="#' + notesHash(uid, doc, s.id) + '" data-sid="' + esc(s.id) + '"><span class="toc-t">' + s.title + "</span>" +
        (s.lectures && s.lectures.length ? '<span class="toc-l">' + (s.lectures.length === 1 ? "L" + s.lectures[0] : "L" + s.lectures[0] + "–" + s.lectures[s.lectures.length - 1]) + "</span>" : "") + "</a></li>").join("") +
      "</ol></div></aside>";

    const main = (inner) =>
      '<main class="wrap main" id="main"><div class="notes">' + toc + '<article class="doc" id="skip-target" tabindex="-1">' + inner + "</article></div></main>";

    const N = window.IE40_NOTES || {};
    if (!N[uid + "-" + doc]) {
      appEl.innerHTML = band + main('<p class="doc-wait">Loading the notes…</p>');
      skipEl.textContent = "Skip to notes";
      const want = view;
      loadNotes(uid, doc, (ok) => {
        if (view !== want) return;
        if (ok) renderNotes();
        else appEl.querySelector(".doc").innerHTML = '<p class="doc-wait">The notes file did not load. Check that the notes folder sits next to this page, then reload.</p>';
      });
      return;
    }
    const full = N[uid + "-" + doc] || [];
    const practice = isWrap
      ? ["final-1", "final-2", "final-3"]
      : exams.filter((e) => e.unit === n.title).map((e) => e.id);
    const tail = practice.filter((id) => byId[id]).length
      ? '<section class="doc-next" aria-labelledby="next-h"><h2 id="next-h">Test yourself</h2><div class="row">' +
        practice.filter((id) => byId[id]).map((id, i) => '<a class="btn' + (i === 0 ? " btn-primary" : "") + '" href="#' + esc(id) + '">Practise ' + esc(byId[id].title) + "</a>").join("") + "</div></section>"
      : "";
    const body = full.map((s) =>
      '<section class="nsec" id="' + esc(s.id) + '" aria-labelledby="h-' + esc(s.id) + '"><h2 id="h-' + esc(s.id) + '" tabindex="-1">' + s.title + "</h2>" +
      (s.lectures && s.lectures.length ? '<p class="lec">' + lecText(s.lectures) + "</p>" : "") + s.html + "</section>").join("");
    appEl.innerHTML = band + main(body + tail);
    skipEl.textContent = "Skip to notes";
    watchToc();
  };

  // highlight the section being read in the contents list
  let tocObs = null;
  const watchToc = () => {
    if (tocObs) tocObs.disconnect();
    if (!("IntersectionObserver" in window)) return;
    const links = appEl.querySelectorAll(".toc-list a");
    const mark = (id) => {
      for (let i = 0; i < links.length; i++) {
        if (links[i].getAttribute("data-sid") === id) links[i].setAttribute("aria-current", "true");
        else links[i].removeAttribute("aria-current");
      }
    };
    tocObs = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) mark(en.target.id); });
    }, { rootMargin: "-20% 0px -70% 0px" });
    appEl.querySelectorAll(".nsec").forEach((el) => tocObs.observe(el));
  };

  const jumpTo = (sid) => {
    const el = sid ? document.getElementById(sid) : null;
    if (!el) {
      window.scrollTo(0, 0);
      return false;
    }
    el.scrollIntoView({ block: "start" });
    const h = el.querySelector("h2");
    if (h) h.focus({ preventScroll: true });
    return true;
  };

  /* ---------- home ---------- */
  const cardHtml = (ex) => {
    const s = stats(ex);
    const done = s.answered === s.total;
    let status;
    let label;
    if (s.answered === 0) {
      status = "Not started";
      label = "Start exam";
    } else if (done) {
      status = "Score " + s.correct + " of " + s.total;
      label = "Retake exam";
    } else {
      status = s.answered + " of " + s.total + " answered";
      label = "Continue exam";
    }
    if (s.st.best !== null) status += " · best " + s.st.best + " of " + s.total;
    const meta = s.total + " questions" + (lectureRange(ex) ? " · " + lectureRange(ex) : "");
    return (
      '<a class="card" href="#' + esc(ex.id) + '" data-exam="' + esc(ex.id) + '"' + (done ? ' data-done="1"' : "") + ">" +
      '<h3 class="card-title">' + esc(ex.title) + (ex.level === "hard" ? ' <span class="tag-hard">Harder</span>' : "") + "</h3>" +
      (ex.blurb ? '<p class="card-blurb">' + esc(ex.blurb) + "</p>" : "") +
      '<p class="card-meta">' + esc(meta) + "</p>" +
      '<div class="card-prog"><div class="bar" aria-hidden="true"><span class="fill" data-v="' + (s.answered / s.total) + '"></span></div><p class="card-status">' + esc(status) + "</p></div>" +
      '<span class="btn btn-primary card-btn">' + label + "</span></a>"
    );
  };

  const renderHome = () => {
    document.title = "IE 40 practice exams";
    const groups = UNITS.map((u) => ({ u, list: exams.filter((e) => e.unit === u.unit) })).filter((g) => g.list.length);
    const rest = exams.filter((e) => !UNITS.some((u) => u.unit === e.unit));
    if (rest.length) groups.push({ u: { label: "More exams", range: "" }, list: rest });
    let body;
    if (!groups.length) {
      body =
        '<section class="empty"><h2>No exams loaded</h2><p>The exam files were not found. Check that the data folder sits next to this page, then reload.</p></section>';
    } else {
      body = groups
        .map(
          (g) => {
            const nu = NOTE_UNITS.find((x) => x.unit === g.u.unit);
            const nc = nu ? notesCard(nu) : "";
            return '<section class="group"><div class="group-head"><h2>' + esc(g.u.label) + "</h2>" +
            (g.u.range ? '<p class="group-range">' + esc(g.u.range) + "</p>" : "") +
            '</div><div class="cards' + (nc ? " with-notes" : "") + ((nc ? 1 : 0) + g.list.length === 4 ? " four" : "") + '">' + nc + g.list.map(cardHtml).join("") + "</div></section>";
          }
        )
        .join("");
    }
    appEl.innerHTML = bandHome() + '<main class="wrap main" id="skip-target" tabindex="-1">' + body + "</main>";
    skipEl.textContent = "Skip to exams";
    paintBars();
  };

  /* ---------- exam ---------- */
  const navSquare = (ex, st, i) => {
    const q = ex.questions[i];
    const cur = i === st.current;
    let cls = "qsq";
    let icon = "";
    let st8 = "not answered";
    if (isAns(st, q)) {
      if (st.answers[q.id] === q.answer) {
        cls += " s-ok";
        icon = ICON.check("ic");
        st8 = "correct";
      } else {
        cls += " s-bad";
        icon = ICON.cross("ic");
        st8 = "incorrect";
      }
    }
    if (cur) cls += " s-cur";
    return (
      '<li><button type="button" class="' + cls + '" data-action="goto" data-q="' + i + '" aria-label="Question ' + (i + 1) + ", " + st8 + (cur ? ", current" : "") + '"' +
      (cur ? ' aria-current="step"' : "") + ">" + (i + 1) + icon + "</button></li>"
    );
  };

  const noteLink = (q) => {
    const s = typeof q.lecture === "number" ? sectionFor(q.lecture, q.kind === "concept" ? "concepts" : "methods") : null;
    if (!s) return "";
    return '<p class="note-link"><a href="#' + notesHash(s.uid, s.doc, s.sid) + '" data-action="to-notes">' + ICON.book("") +
      "Read the notes on Lecture " + q.lecture + "</a></p>";
  };

  const renderExam = (opts) => {
    opts = opts || {};
    const ex = byId[view.id];
    const st = S(ex.id);
    ensurePerm(ex, st);
    const total = ex.questions.length;
    if (st.current > total - 1) st.current = total - 1;
    const s = stats(ex);
    const q = ex.questions[st.current];
    const perm = st.perm[q.id];
    const answered = isAns(st, q);
    const chosen = st.answers[q.id];
    const right = answered && chosen === q.answer;
    const allDone = s.answered === total;
    document.title = ex.title + " · IE 40 practice exams";

    const band =
      '<header class="band"><div class="wrap">' + backLink() +
      '<div class="exam-head"><h1>' + esc(ex.title) + '</h1><p class="counts">' + s.answered + " of " + total + " answered · " + s.correct + " correct</p></div>" +
      '<div class="bar topprog" role="progressbar" aria-label="Questions answered" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + s.answered + '"><span class="fill" data-v="' + (s.answered / total) + '"' + (lastProg[ex.id] !== undefined ? ' data-from="' + lastProg[ex.id] + '"' : "") + "></span></div></div></header>";
    lastProg[ex.id] = s.answered / total;

    let grid = "";
    for (let i = 0; i < total; i++) grid += navSquare(ex, st, i);
    const nav =
      '<aside class="qnav" aria-labelledby="qnav-h"><div class="qnav-head"><h2 class="qnav-title" id="qnav-h">Questions</h2>' +
      '<button type="button" class="btn qnav-toggle" data-action="toggle-nav" aria-expanded="' + navOpen + '" aria-controls="qnav-body">' + (navOpen ? "Hide list" : "Show list") + "</button></div>" +
      '<div class="qnav-body' + (navOpen ? " open" : "") + '" id="qnav-body"><ul class="qgrid">' + grid + "</ul>" +
      '<ul class="legend"><li><span class="sw s-cur"></span>Current</li><li><span class="sw"></span>Not answered</li>' +
      '<li><span class="sw s-ok">' + ICON.check("") + '</span>Correct</li><li><span class="sw s-bad">' + ICON.cross("") + "</span>Incorrect</li></ul></div></aside>";

    let choices = "";
    perm.forEach((orig, pos) => {
      let cls = "choice";
      let stat = "";
      if (answered) {
        if (orig === q.answer) {
          cls += " is-correct" + (opts.fresh ? " fresh" : "");
          stat = '<span class="cstat' + (opts.fresh ? " fresh" : "") + '">' + ICON.check("") + '<span class="cword">' + (orig === chosen ? "Correct" : "Correct answer") + "</span></span>";
        } else if (orig === chosen) {
          cls += " is-wrong" + (opts.fresh ? " fresh" : "");
          stat = '<span class="cstat' + (opts.fresh ? " fresh" : "") + '">' + ICON.cross("") + '<span class="cword">Incorrect</span></span>';
        } else cls += " is-dim";
      }
      choices +=
        '<button type="button" class="' + cls + '" data-action="pick" data-pos="' + pos + '"' + (answered ? ' aria-disabled="true"' : "") + ">" +
        '<span class="letter" aria-hidden="true">' + LETTERS[pos] + '</span><span class="sr-only">' + LETTERS[pos] + ". </span>" +
        '<span class="ctext rich">' + rich(q.choices[orig]) + "</span>" + stat + "</button>";
    });

    let explain = "";
    if (answered) {
      explain =
        '<div class="explain ' + (right ? "ok" : "bad") + (opts.fresh ? " fresh" : "") + '"><h3 class="explain-h">' +
        (right ? ICON.check("") + "Correct" : ICON.cross("") + "Incorrect. The answer is " + LETTERS[perm.indexOf(q.answer)] + ".") +
        "</h3>" + (q.explain ? '<p class="rich">' + rich(q.explain) + "</p>" : "") + noteLink(q) + "</div>";
    }

    const sub = [q.lecture ? "Lecture " + q.lecture : "", q.topic].filter(Boolean).join(" · ");
    const actions =
      '<div class="actions"><button type="button" class="btn" data-action="prev"' + (st.current === 0 ? " disabled" : "") + ">" + ICON.left("") + "Previous</button>" +
      '<button type="button" class="btn' + (answered && !allDone ? " btn-primary" : "") + '" data-action="next"' + (st.current >= total - 1 ? " disabled" : "") + ">Next" + ICON.right("") + "</button>" +
      '<span class="spacer"></span>' +
      (allDone
        ? '<button type="button" class="btn btn-primary" data-action="results">See results</button>'
        : '<button type="button" class="btn btn-quiet" data-action="results">Finish and see results</button>') +
      "</div>";

    const card =
      '<div class="qcard"><div class="qmeta"><h2 class="qno" id="skip-target" tabindex="-1">Question ' + (st.current + 1) + " of " + total + "</h2>" +
      '<p class="qsub">' + esc(sub) + "</p></div>" +
      '<p class="q rich" id="qtext">' + rich(q.q) + "</p>" +
      '<div class="choices" role="group" aria-labelledby="qtext">' + choices + "</div>" +
      explain + actions +
      '<p class="keys">Keys: 1–4 or A–D to answer · ← and → (or K and J) to move · Enter for the next question.</p></div>';

    appEl.innerHTML = band + '<main class="wrap main" id="main"><div class="exam">' + nav + card + "</div></main>";
    skipEl.textContent = "Skip to question";
    paintBars();
    if (opts.swap && rootEl.getAttribute("data-input") !== "kbd") {
      const qc = appEl.querySelector(".qcard");
      if (qc) qc.classList.add("enter");
    }

    const f = opts.focus;
    if (f === "q") {
      const t = document.getElementById("skip-target");
      if (t) t.focus();
    } else if (typeof f === "string" && f.indexOf("choice") === 0) {
      const b = appEl.querySelector('.choice[data-pos="' + f.slice(6) + '"]');
      if (b) b.focus({ preventScroll: true });
    } else if (f === "toggle") {
      const b = appEl.querySelector(".qnav-toggle");
      if (b) b.focus({ preventScroll: true });
    } else if (f === "route") {
      const t = document.getElementById("skip-target");
      if (t) t.focus({ preventScroll: true });
    }
  };

  const pickPos = (pos) => {
    const ex = byId[view.id];
    const st = S(ex.id);
    const q = ex.questions[st.current];
    if (isAns(st, q)) return;
    const orig = st.perm[q.id][pos];
    if (typeof orig !== "number") return;
    if (Object.keys(st.answers).length === 0) st.attempts++;
    st.answers[q.id] = orig;
    const s = stats(ex);
    if (s.answered === s.total) bumpBest(ex);
    persist();
    const right = orig === q.answer;
    let msg = right ? "Correct." : "Incorrect. The correct answer is " + LETTERS[st.perm[q.id].indexOf(q.answer)] + ".";
    if (s.answered === s.total) msg += " All questions answered.";
    announce(msg);
    renderExam({ focus: "choice" + pos, fresh: true });
  };

  const setQ = (n) => {
    const ex = byId[view.id];
    const st = S(ex.id);
    const t = Math.max(0, Math.min(ex.questions.length - 1, n));
    st.current = t;
    persist();
    renderExam({ focus: "q", swap: true });
  };

  const LECTURES = {
    1: "Matrix definitions, types and properties", 2: "GEM and GJRM", 3: "Matrix inversion, LU decomposition",
    4: "LU (cont.), determinants", 5: "Determinants (cont.)", 6: "Theorems on determinants", 7: "Types of solutions",
    8: "Vector spaces and subspaces", 9: "Span, independence, basis", 10: "Row space, left null space, rank-nullity",
    11: "Orthogonality, least squares", 12: "Linear transformations", 13: "Eigenvalues and eigenvectors",
    14: "Diagonalization, matrix powers", 15: "Intro to DEs, separable DEs", 16: "FOLDE, exact DEs", 17: "Integrating factor",
    18: "SHODE, 2nd-order linear DEs", 19: "Homogeneous DEs (roots)", 20: "Undetermined coefficients", 21: "Systems of DEs"
  };
  /* ---------- results ---------- */
  const DELAYS = [0, 40, 90, 130, 180, 220, 270, 310, 360];
  let barN = 0;
  const bar = (label, a, b, href) =>
    '<li class="brow"><span class="blabel">' + (href ? '<a href="#' + esc(href) + '">' + esc(label) + "</a>" : esc(label)) + '</span><div class="bar" aria-hidden="true"><span class="fill" data-v="' + (b ? a / b : 0) + '" data-delay="' + DELAYS[Math.min(barN++, DELAYS.length - 1)] + '"></span></div><span class="bval">' + a + " of " + b + "</span></li>";

  const renderResults = () => {
    const ex = byId[view.id];
    const st = S(ex.id);
    ensurePerm(ex, st);
    barN = 0;
    const s = stats(ex);
    bumpBest(ex);
    persist();
    document.title = "Results: " + ex.title + " · IE 40 practice exams";

    // by lecture (each question has its own topic, so lectures are the useful grouping)
    const topics = [];
    const tmap = {};
    ex.questions.forEach((q) => {
      const lec = typeof q.lecture === "number" ? q.lecture : 99;
      let t = tmap[lec];
      if (!t) {
        const ns = lec === 99 ? null : sectionFor(lec, "methods");
        t = tmap[lec] = { name: lec === 99 ? "Other" : "L" + lec + " · " + (LECTURES[lec] || "Lecture " + lec), lec: lec, a: 0, b: 0, href: ns ? notesHash(ns.uid, ns.doc, ns.sid) : "" };
        topics.push(t);
      }
      t.b++;
      if (isAns(st, q) && st.answers[q.id] === q.answer) t.a++;
    });
    topics.sort((x, y) => x.lec - y.lec);

    let byLE = "";
    if (ex.unit === "Final") {
      const groups = [
        { name: "LE 1 (Lectures 1–7)", lo: 1, hi: 7, a: 0, b: 0 },
        { name: "LE 2 (Lectures 8–14)", lo: 8, hi: 14, a: 0, b: 0 },
        { name: "LE 3 (Lectures 15–21)", lo: 15, hi: 21, a: 0, b: 0 }
      ];
      ex.questions.forEach((q) => {
        groups.forEach((g) => {
          if (q.lecture >= g.lo && q.lecture <= g.hi) {
            g.b++;
            if (isAns(st, q) && st.answers[q.id] === q.answer) g.a++;
          }
        });
      });
      byLE = '<section class="rsec" aria-labelledby="h-le"><h2 id="h-le">By unit</h2><ul class="brows">' +
        groups.filter((g) => g.b).map((g) => bar(g.name, g.a, g.b)).join("") + "</ul></section>";
    }

    let missed = "";
    ex.questions.forEach((q, i) => {
      const a = isAns(st, q);
      if (a && st.answers[q.id] === q.answer) return;
      missed +=
        '<li><a class="miss" href="#' + esc(ex.id) + '" data-action="goq" data-q="' + i + '"><span class="miss-n">Question ' + (i + 1) + "</span>" +
        '<span class="miss-meta">' + esc([q.lecture ? "Lecture " + q.lecture : "", q.topic, a ? "Incorrect" : "Not answered"].filter(Boolean).join(" · ")) + "</span>" +
        '<span class="miss-q">' + plain(q.q, 120) + "</span></a></li>";
    });

    const un = s.total - s.answered;
    const band =
      '<header class="band"><div class="wrap">' + backLink() + '<h1>' + esc(ex.title) + ": results</h1></div></header>";
    const main =
      '<main class="wrap main" id="main"><div class="score" id="skip-target" tabindex="-1"><span class="score-num">' + s.correct + "/" + s.total + '</span><span class="score-pct">' + pct(s.correct, s.total) + "%</span>" +
      '<p class="score-note">' + s.correct + " correct, " + (s.answered - s.correct) + " incorrect" + (un ? ", " + un + " not answered" : "") +
      (st.best !== null ? " · best score " + st.best + " of " + s.total : "") + "</p></div>" +
      byLE +
      '<section class="rsec" aria-labelledby="h-topic"><h2 id="h-topic">By lecture</h2><p class="rsec-note">Each lecture links to its notes.</p><ul class="brows">' + topics.map((t) => bar(t.name, t.a, t.b, t.href)).join("") + "</ul></section>" +
      '<section class="rsec" aria-labelledby="h-miss"><h2 id="h-miss">Questions to revisit</h2>' +
      (missed ? '<ul class="misses">' + missed + "</ul>" : "<p>Nothing missed. Every question is correct.</p>") + "</section>" +
      '<div class="rbtns"><button type="button" class="btn btn-primary" data-action="review">Review answers</button>' +
      '<button type="button" class="btn" data-action="retake" data-id="' + esc(ex.id) + '">Retake exam</button>' +
      '<a class="btn" href="#home">All exams</a></div></main>';
    appEl.innerHTML = band + main;
    skipEl.textContent = "Skip to score";
    paintBars();
    if (rootEl.getAttribute("data-input") !== "kbd") {
      const sc = appEl.querySelector(".score");
      if (sc) {
        sc.classList.add("pre");
        window.requestAnimationFrame(() => sc.classList.remove("pre"));
      }
    }
    announce("Results: " + s.correct + " of " + s.total + ", " + pct(s.correct, s.total) + " percent.");
  };

  /* ---------- dialog ---------- */
  const closeModal = (restore) => {
    const ov = modalEl.querySelector(".overlay");
    if (ov) {
      ov.classList.add("closing");
      window.setTimeout(() => { if (!modalOpen && ov.parentNode === modalEl) modalEl.innerHTML = ""; }, 150);
    }
    modalOpen = false;
    if (restore && modalOpener && document.contains(modalOpener)) modalOpener.focus();
    modalOpener = null;
  };
  const openRetake = (id, withResults) => {
    const ex = byId[id];
    if (!ex) return;
    modalOpener = document.activeElement;
    modalOpen = true;
    modalEl.innerHTML =
      '<div class="overlay" data-action="cancel"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-h" aria-describedby="dlg-d">' +
      '<h2 id="dlg-h">Retake this exam?</h2><p id="dlg-d">Your answers for ' + esc(ex.title) + " will be cleared and the choices shuffled again. Your best score is kept.</p>" +
      '<div class="row"><button type="button" class="btn btn-primary" data-action="do-retake" data-id="' + esc(id) + '">Retake exam</button>' +
      (withResults ? '<button type="button" class="btn" data-action="see-results" data-id="' + esc(id) + '">See results</button>' : "") +
      '<button type="button" class="btn" data-action="cancel">Cancel</button></div></div></div>';
    const first = modalEl.querySelector("button");
    if (first) first.focus();
  };

  /* ---------- routing ---------- */
  const route = () => {
    if (modalOpen) closeModal(false);
    let h = "";
    try { h = decodeURIComponent(location.hash.replace(/^#/, "")); } catch (e) { h = ""; }
    const m = /^(.+)-results$/.exec(h);
    const nm = /^notes-(le1|le2|le3|wrap)(-concepts)?(?:--([a-z0-9-]+))?$/.exec(h);
    if (nm && NIDX[nm[1]]) {
      const uid = nm[1];
      const doc = nm[2] ? "concepts" : docOrder(uid)[0];
      const sid = nm[3] || "";
      const same = view.type === "notes" && view.uid === uid && view.doc === doc && appEl.querySelector(".nsec");
      if (view.type !== "notes") tocOpen = false;
      if (view.type === "exam" && pendingFrom) cameFrom = pendingFrom;
      else if (view.type !== "notes") cameFrom = null;
      pendingFrom = null;
      if (!same) {
        view = { type: "notes", uid, doc };
        renderNotes();
        if (!window.IE40_NOTES || !window.IE40_NOTES[uid + "-" + doc]) {
          const want = view;
          loadNotes(uid, doc, () => { if (view === want && sid) jumpTo(sid); });
          window.scrollTo(0, 0);
          booted = true;
          return;
        }
      }
      if (!jumpTo(sid)) {
        window.scrollTo(0, 0);
        const t = document.getElementById("skip-target");
        if (t && booted) t.focus({ preventScroll: true });
      }
      booted = true;
      return;
    }
    if (m && byId[m[1]]) {
      view = { type: "results", id: m[1] };
      renderResults();
    } else if (byId[h]) {
      view = { type: "exam", id: h };
      renderExam({ focus: booted ? "route" : null });
    } else {
      view = { type: "home" };
      renderHome();
    }
    window.scrollTo(0, 0);
    if (booted && view.type !== "exam") {
      const t = document.getElementById("skip-target");
      if (t) t.focus({ preventScroll: true });
    }
    booted = true;
  };

  /* ---------- events ---------- */
  const onClick = (e) => {
    const card = e.target.closest("a.card");
    if (card && card.getAttribute("data-done") && !(e.ctrlKey || e.metaKey || e.shiftKey || e.button)) {
      e.preventDefault();
      openRetake(card.getAttribute("data-exam"), true);
      return;
    }
    const el = e.target.closest("[data-action]");
    if (!el || !view) return;
    const a = el.getAttribute("data-action");
    if (el.tagName === "A" && (e.ctrlKey || e.metaKey || e.shiftKey || e.button)) return;
    const ex = byId[view.id];
    switch (a) {
      case "pick":
        if (view.type === "exam") pickPos(+el.getAttribute("data-pos"));
        break;
      case "goto":
        setQ(+el.getAttribute("data-q"));
        break;
      case "prev":
        setQ(S(ex.id).current - 1);
        break;
      case "next":
        setQ(S(ex.id).current + 1);
        break;
      case "results":
        go(ex.id + "-results");
        break;
      case "toggle-toc":
        tocOpen = !tocOpen;
        {
          const body = appEl.querySelector("#toc-body");
          if (body) body.classList.toggle("open", tocOpen);
          el.setAttribute("aria-expanded", String(tocOpen));
          el.textContent = tocOpen ? "Hide list" : "Show list";
        }
        break;
      case "to-notes":
        if (view.type === "exam") pendingFrom = { id: view.id, q: S(view.id).current };
        break;
      case "toggle-nav":
        navOpen = !navOpen;
        renderExam({ focus: "toggle" });
        break;
      case "goq":
        e.preventDefault();
        S(ex.id).current = +el.getAttribute("data-q");
        persist();
        go(ex.id);
        break;
      case "review":
        S(ex.id).current = 0;
        persist();
        go(ex.id);
        break;
      case "retake":
        openRetake(el.getAttribute("data-id"), false);
        break;
      default:
    }
  };

  const onModalClick = (e) => {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const a = el.getAttribute("data-action");
    if (a === "cancel") {
      if (el.classList.contains("overlay") && e.target !== el) return;
      closeModal(true);
    } else if (a === "do-retake") {
      const id = el.getAttribute("data-id");
      const st = S(id);
      st.perm = {};
      st.answers = {};
      st.current = 0;
      persist();
      closeModal(false);
      go(id);
    } else if (a === "see-results") {
      const id = el.getAttribute("data-id");
      closeModal(false);
      go(id + "-results");
    }
  };

  const onKey = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (modalOpen) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal(true);
      } else if (e.key === "Tab") {
        const bs = modalEl.querySelectorAll("button");
        if (!bs.length) return;
        const first = bs[0];
        const last = bs[bs.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      return;
    }
    if (view.type !== "exam") return;
    const ex = byId[view.id];
    const st = S(ex.id);
    const q = ex.questions[st.current];
    const k = e.key;
    if (/^[1-4]$/.test(k)) {
      e.preventDefault();
      pickPos(+k - 1);
    } else if (/^[a-dA-D]$/.test(k)) {
      e.preventDefault();
      pickPos(k.toUpperCase().charCodeAt(0) - 65);
    } else if (k === "ArrowRight" || k === "j" || k === "J") {
      e.preventDefault();
      setQ(st.current + 1);
    } else if (k === "ArrowLeft" || k === "k" || k === "K") {
      e.preventDefault();
      setQ(st.current - 1);
    } else if (k === "Enter" && isAns(st, q)) {
      const t = e.target;
      if (t === document || t === document.body || (t.closest && t.closest(".choice"))) {
        e.preventDefault();
        setQ(st.current + 1);
      }
    }
  };

  /* ---------- start ---------- */
  document.addEventListener("keydown", () => { rootEl.setAttribute("data-input", "kbd"); }, true);
  document.addEventListener("pointerdown", () => { rootEl.setAttribute("data-input", "pointer"); }, true);

  const start = (data) => {
    if (started) return;
    started = true;
    state = data && typeof data === "object" && !Array.isArray(data) && Object.keys(data).length ? data : loadLocal();
    buildExams();
    appEl.addEventListener("click", onClick);
    modalEl.addEventListener("click", onModalClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", route);
    skipEl.addEventListener("click", (e) => {
      e.preventDefault();
      const t = document.getElementById("skip-target");
      if (t) t.focus();
    });
    route();
  };

  try {
    if (window.claude && window.claude.hot && typeof window.claude.hot.snapshot === "function") {
      window.claude.hot.snapshot(() => state);
    }
  } catch (e) { /* no hot reload host */ }

  if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start);
  else start((window.claude && window.claude.hot && window.claude.hot.data) || {});
}
