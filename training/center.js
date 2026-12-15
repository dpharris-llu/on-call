const $ = (s) => document.querySelector(s),
  main = $("main"),
  all = course.flatMap((u) => u.terms),
  key = "oncall.terms.1";
let state = { done: [], miss: [], best: null },
  persistent = true;
try {
  state = JSON.parse(localStorage.getItem(key)) || state;
} catch {
  persistent = false;
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    persistent = false;
  }
  $("#count").textContent = "Review (" + state.miss.length + ")";
}
const link = (to, text, primary = false) =>
  `<a class="btn ${primary ? "primary" : ""}" href="#${to}">${text}</a>`;
const button = (action, text, primary = false) =>
  `<button class="${primary ? "primary" : ""}" onclick="${action}">${text}</button>`;
function show(html) {
  main.innerHTML = html;
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function card(html) {
  show("<article>" + html + "</article>");
}
const title = "<small>Clinical Training Center · Medical terminology</small>";
const meter = () =>
  `<progress max="12" value="${state.done.length}"></progress><div class=muted>${state.done.length} of 12 lessons passed · Best assessment ${state.best === null ? "—" : state.best + "/24"}</div>`;
function home() {
  show(`<section class=hero><small>On Call &nbsp; / &nbsp; Independent study</small><h1>Clinical<br>Training Center</h1><p>Build skills you can use in any clinical setting. Start here, at your own pace.</p><div>${link("course", "Enter medical terminology →", true)} <a class=btn href="../laboratory/#scope">Virtual microscope →</a> <a class=btn href="../step1/">Step 1 Preparation Center →</a></div></section>
 <section><small>Module 01 &nbsp; / &nbsp; All professions</small><div class=row><h2>Medical terminology</h2>${link("library", "Browse 72 terms")}${link("visual", "Visual assessment")}</div><p>Take a word apart, build it from memory and explain a chart entry to a patient.</p>${meter()}</section>`);
}
function overview() {
  const next = course.findIndex((_, i) => !state.done.includes(i));
  show(`<small>Module 01 · Independent study</small><h1>Medical terminology</h1><p>Study six terms per lesson. Get at least 6 of 7 checks right to pass a lesson. Missed terms stay in Review until you recall them there.</p>${meter()}<br>
 ${next < 0 ? link("exam", "Take assessment", true) : link("lesson/" + next, (state.done.length ? "Continue" : "Start") + " · " + course[next].title, true)}
 ${link("review", "Review missed terms")}${link("build", "Word builder")}${link("visual", "Visual assessment")}${link("liver", "Liver lab")}
 <div class=grid>${course
   .map(
     (u, i) =>
       `<a class=tile href="#lesson/${i}"><small>${("0" + (i + 1)).slice(-2)} &nbsp; / &nbsp; ${state.done.includes(i) ? "✓ Passed" : "6 terms"}</small><strong>${u.title}</strong><span class=muted>${u.terms
         .slice(0, 2)
         .map((t) => t.word)
         .join(" · ")} …</span></a>`,
   )
   .join("")}</div>
 <section><small>Final assessment</small><h2>Can you translate the chart?</h2><p>24 questions across all 12 lessons. Aim for 20 correct. You can take this at any time.</p>${link("exam", "Begin assessment →", true)}</section>`);
}
const clean = (p) => p.replaceAll("/", "");
const prefixes =
  "uni bi sub intra inter peri brady tachy hyper hypo dys a olig poly hemi primi multi ante post".split(
    " ",
  );
const parts = (t) =>
  `<div class=parts>${t.parts
    .map(([part, m], idx) => {
      const kind =
        idx === 0 && prefixes.includes(part)
          ? "prefix"
          : idx === t.parts.length - 1 &&
              ![
                "lateral",
                "cutaneous",
                "venous",
                "costal",
                "orbital",
                "partum",
                "gravida",
                "men",
              ].includes(part)
            ? "suffix"
            : "root";
      const [base, vowel] = part.split("/");
      return (
        `<span class=${kind}><label>${kind}</label><b>${base}</b>${m.replaceAll("-", " ")}</span>` +
        (vowel
          ? "<span class=vowel><label>Link</label><b>o</b>joining vowel</span>"
          : "")
      );
    })
    .join("")}</div>`;
function lesson(i, j = 0) {
  const u = course[i],
    t = u.terms[j];
  card(`${title}<h2>${i + 1}. ${u.title}</h2><p>${u.lesson}</p><hr><small>Term ${j + 1} of 6</small><h2>${t.word}</h2>${parts(t)}<p>${t.meaning}</p>
 <div class=row>${j ? button("lesson(" + i + "," + (j - 1) + ")", "← Previous") : link("course", "All lessons")}
 ${j < 5 ? button("lesson(" + i + "," + (j + 1) + ")", "Next term →", true) : link("check/" + i, "Start lesson check →", true)}</div>
 <p>Read the colors from left to right. A linking vowel connects parts.</p>${link("check/" + i, "Skip to check")} ${lessonPlate(i)}`);
}
function library() {
  show(
    title +
      '<h2>Glossary</h2><input aria-label="Search glossary" placeholder="Search a term, word part or meaning"><div id=list></div>',
  );
  const search = () => {
    const q = $("input").value.trim().toLowerCase().replaceAll("/", "");
    $("#list").innerHTML =
      [...all]
        .sort((a, b) => a.word.localeCompare(b.word))
        .filter((t) =>
          clean(
            [t.word, t.meaning, ...t.parts.flat()]
              .join(" ")
              .replaceAll("-", " "),
          ).includes(q),
        )
        .map(
          (t) =>
            `<details><summary>${t.word} &nbsp; +</summary>${t.meaning}${parts(t)}${link("lesson/" + t.i, course[t.i].title)}</details>`,
        )
        .join("") || "No terms found.";
  };
  $("input").oninput = search;
  search();
}
function shuffle(arr) {
  const out = [...arr];
  for (let j = out.length - 1; j > 0; j--) {
    let k = Math.floor(Math.random() * (j + 1));
    [out[k], out[j]] = [out[j], out[k]];
  }
  return out;
}
let mode, queue, index, results, unit, selected, bank;
const labels = {
  visual: "Visual assessment",
  check: "Lesson check",
  review: "Recall practice",
  build: "Word builder",
  exam: "Final assessment",
};
function start(type, i) {
  mode = type;
  unit = i;
  index = 0;
  results = [];
  if (type === "visual")
    queue = shuffle(
      plates.map(([j], k) => [course[k].terms[j], k === 0 ? "build" : "term"]),
    );
  const note = (u) => [
    u.terms.find((t) => u.note.includes("[" + t.word + "]")),
    "note",
  ];
  if (type === "exam")
    queue = shuffle(
      course.flatMap((u) => [
        note(u),
        [shuffle(u.terms.filter((t) => t !== note(u)[0]))[0], "spell"],
      ]),
    );
  if (type === "check")
    queue = [
      ...shuffle(course[i].terms).map((t, k) => [
        t,
        ["decode", "term", "build"][k % 3],
      ]),
      note(course[i]),
    ];
  if (type === "build")
    queue = shuffle(all)
      .slice(0, 10)
      .map((t) => [t, "build"]);
  if (type === "review")
    queue = shuffle(all.filter((t) => state.miss.includes(t.word))).map((t) => [
      t,
      "spell",
    ]);
  if (!queue.length)
    return card(
      title +
        "<h2>No terms to review</h2><p>Missed questions will appear here for spelling practice.</p>" +
        link("course", "Browse lessons", true),
    );
  ask();
}
function ask() {
  if (mode === "liver" && index === 1) return liverLab(results[0].ok ? 3 : 2);
  if (index === queue.length) return finish();
  const [t, kind] = queue[index],
    u = course[t.i];
  let prompt, actions;
  if (kind === "spell") {
    prompt = "Spell the term for " + t.meaning + ".";
    actions =
      '<form><input aria-label="Medical term" required pattern=".*\\S.*" autocomplete=off autocapitalize=none spellcheck=false><button class=primary>Submit answer</button></form>' +
      button("answer(false)", "I don’t know");
  } else if (kind === "build") {
    prompt = "Build the term for " + t.meaning + ".";
    selected = [];
    bank = shuffle([
      ...t.parts.map((p) => clean(p[0])),
      ...shuffle(
        [
          ...new Set(u.terms.flatMap((x) => x.parts.map((p) => clean(p[0])))),
        ].filter((p) => !t.parts.some((a) => clean(a[0]) === p)),
      ).slice(0, 3),
    ]);
    actions = "<div id=builder></div>";
  } else {
    const decode = kind !== "term";
    prompt =
      kind === "note"
        ? u.note.replace("[", "<em>").replace("]", "</em>") +
          "<p>What does the highlighted term mean?</p>"
        : decode
          ? "What does <em>" + t.word + "</em> mean?"
          : "Which term means " + t.meaning + "?";
    actions = shuffle([
      t,
      ...shuffle(u.terms.filter((x) => x !== t)).slice(0, 3),
    ])
      .map(
        (x) =>
          `<button class=choice onclick="answer(${t === x},this.textContent)">${decode ? x.meaning : x.word}</button>`,
      )
      .join("");
  }
  card(
    `<small>${labels[mode] || "Liver lab"} · ${index + 1} of ${queue.length}</small><progress max=${queue.length} value=${index}></progress>${mode === "visual" || mode === "liver" ? drawPlate(t.i) : "<h2>" + prompt + "</h2>"}${actions}`,
  );
  if (kind === "build") assemble();
  if ($("form"))
    $("form").onsubmit = (e) => {
      e.preventDefault();
      const v = $("input").value.trim();
      answer(v.toLowerCase() === t.word, v);
    };
}
function assemble() {
  $("#builder").innerHTML =
    '<h3 style="overflow-wrap:anywhere">' +
    (selected.map((k) => bank[k]).join("") || "Choose parts in order") +
    "</h3>" +
    bank
      .map(
        (p, k) =>
          `<button ${selected.includes(k) ? "disabled" : ""} onclick="selected.push(${k});assemble()">${p}</button>`,
      )
      .join("") +
    "<hr>" +
    button("selected.pop();assemble()", "Undo") +
    button("submitParts()", "Check word", true);
}
function submitParts() {
  const v = selected.map((k) => bank[k]).join("");
  answer(v === queue[index][0].word, v);
}
function explanation(t, kind) {
  const u = course[t.i];
  return `<strong>${t.word}</strong> · ${t.meaning}${parts(t)}${kind === "note" ? "<p>" + u.note.replace(/[\[\]]/g, "") + "<br>In everyday language — " + u.translation + "</p>" : ""}`;
}
function answer(ok, value = "") {
  const [t, kind] = queue[index++];
  results.push({ ok, t, kind, value });
  if (!ok && !state.miss.includes(t.word)) state.miss.push(t.word);
  if (ok && mode === "review")
    state.miss = state.miss.filter((w) => w !== t.word);
  save();
  if (mode === "exam") return ask();
  card(
    `<small>${labels[mode] || "Liver lab"}</small><h2>${ok ? "Correct" : "Take another look"}</h2><div class="${ok ? "good" : "bad"}"><div id=given></div>${explanation(t, kind)}${mode === "visual" ? plates[t.i][3] : ""}</div>${button("ask()", mode === "liver" ? (ok ? "Explain to patient" : "Try again") : index === queue.length ? "See results" : "Next →", true)}`,
  );
  if (!ok) $("#given").textContent = "Your answer — " + (value || "Skipped");
}
function finish() {
  const score = results.filter((x) => x.ok).length,
    passed = mode === "exam" ? score >= 20 : score >= 6;
  if (mode === "check" && passed && !state.done.includes(unit))
    state.done.push(unit);
  if (mode === "exam") state.best = Math.max(state.best || 0, score);
  save();
  card(`<small>${labels[mode]} · Results</small><h2>${score} / ${results.length} ${["check", "exam"].includes(mode) ? (passed ? "· Passed" : "· Keep practicing") : ""}</h2>
 ${mode === "check" && passed && unit < 11 ? link("lesson/" + (unit + 1), "Next lesson →", true) : ""}
 ${link("course", "Lessons")}${mode !== "review" && state.miss.length ? link("review", "Review missed terms") : ""}${button("start(mode,unit)", "Try again")}
 ${results.map(({ ok, t, kind }) => `<div class="${ok ? "good" : "bad"}"><div class=given></div>${explanation(t, kind)}</div>`).join("")}`);
  document
    .querySelectorAll(".given")
    .forEach(
      (el, k) =>
        (el.textContent = results[k].ok
          ? "✓ Correct"
          : "Your answer — " + (results[k].value || "Skipped")),
    );
}
function route() {
  const [path, num] = location.hash.slice(1).split("/"),
    i = Number(num);
  if (path === "liver") return liverLab();
  if (path === "course") return overview();
  if (path === "library") return library();
  if (path === "lesson" && course[i]) return lesson(i);
  if (Object.hasOwn(labels, path) && (path !== "check" || course[i]))
    return start(path, i);
  if (path === "sources")
    return card(
      title +
        `<h2>Study references</h2><p><a href="https://medlineplus.gov/appendixa.html">MedlinePlus · Word parts and what they mean</a></p><p><a href="https://medlineplus.gov/medwords/medicalwords.html">National Library of Medicine · Understanding medical words</a></p><p>Original practice items with simplified word divisions. Use context to confirm meanings. Examples are fictional. AI-generated illustrations and animated diagrams are schematic and pending faculty review.</p><h2>Progress</h2>${meter()}<p>${persistent ? "This browser stores passed lessons, missed terms and your best score. Shared browsers share progress." : "Storage unavailable. Progress lasts only until you leave."} Leaving an activity ends the current attempt.</p>${button("resetProgress()", "Clear saved progress")}`,
    );
  home();
}
function resetProgress() {
  if (confirm("Clear all terminology progress on this browser?")) {
    state = { done: [], miss: [], best: null };
    save();
    route();
  }
}
window.onhashchange = route;
save();
route();
