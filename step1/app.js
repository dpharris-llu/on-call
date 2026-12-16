const $ = (id) => document.getElementById(id),
  key = "oncall-hematology1",
  data = JSON.parse(localStorage.getItem(key) || "null") || {
    answers: {},
    cards: {},
    faculty: {},
    history: [],
    seen: {},
  };
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    $("nav").textContent = "Storage unavailable • progress temporary";
  }
}
const link = (path, label, gold = false) =>
  `<a class="btn ${gold ? "gold" : ""}" href="#${path}">${label}</a>`;
const btn = (label, action, c = "") =>
  `<button class="${c}" onclick="${action}">${label}</button>`;
const tile = (path, k, h, p = "") =>
  `<a class=tile href="#${path}"><b>→</b><small>${k}</small><h3>${h}</h3><p>${p}</p></a>`;
const grid = (arr, f) => "<div class=grid>" + arr.map(f).join("") + "</div>";
const title = (k, h) => `<small>Hematology　/　${k}</small><h1>${h}</h1>`;
const topics = lessons.map((x) => x[0]),
  paths = ["Home", "Learn", "Investigate", "Practice", "Assess", "Review"];
const sims = [
    "Iron traffic",
    "Oxygen content",
    "Marrow response",
    "Mixed cell sizes",
    "HbS polymerization",
  ],
  which = [0, 0, 3, 3, 4, 3, 2, 2, 2, 1, 3, 2];
const ref = `<details><summary>Reference values & abbreviations</summary><p>Illustrative adult intervals vary by laboratory and population. Hb 12–16 or 13–17 g/dL • MCV 80–100 fL • RDW 11.5–14.5% • MCHC 32–36 g/dL • reticulocytes 0.5–2.5% • ferritin 20–150 ng/mL • iron 60–170 µg/dL • TIBC 250–450 µg/dL • HbA2 2–3.5% • LDH 120–250 U/L. DAT = direct antiglobulin test. EMA = eosin-5-maleimide. MMA = methylmalonic acid.</p></details>`;
const nextQ = (t) =>
  bank.find((q) => q.t === t && !data.answers[q.id])?.id ?? t * 10;
const due = () =>
  deck
    .map((_, i) => i)
    .filter((i) => !data.cards[i] || data.cards[i].due <= Date.now())
    .sort(
      (a, b) =>
        (data.cards[a]?.due ?? Infinity) - (data.cards[b]?.due ?? Infinity),
    );
const pending = () =>
  Object.entries(data.answers).filter(([, v]) => !v.ok || v.conf === "Unsure");
function home() {
  return `<small>Step 1 Preparation Center　 /　 Hematology</small><section class=opening><div><small>Morning rounds　 •　 Dr. Chen</small><h1>The library stairs</h1><p>Last month Maya ran five miles. Today she took the elevator.</p><div class=row>${btn("Join rounds with sound →", "startVisit()", "gold")} ${link("case/0", "Meet Maya →")} ${link("practice", "Practice questions")} ${link("studio","Voice studio")}</div></div></section>
${grid(paths.slice(1, 5), (p, i) => tile(p.toLowerCase(), "0" + (i + 1), p, ["12 lessons · 5 simulations", "8 patients · 30 visual tasks", "100 questions · 150 cards", "5 timed blocks"][i]))}
<section><div class=row><h2>Your study record</h2>${link("review", "Review " + pending().length + " questions →")}</div>${Object.keys(data.answers).length} of 100 questions attempted <progress value="${Object.keys(data.answers).length}" max=100></progress><p>Practice and timed blocks share one bank. Reserve the blocks for a first attempt if you want unfamiliar questions.</p></section>`;
}
function learn() {
  return (
    title("Learn", "From mechanism to finding") +
    grid(sims, (s, i) => tile("sim/" + i, "Simulation " + (i + 1), s)) +
    grid(lessons, ([t], i) =>
      tile(
        "lesson/" + i,
        "Lesson " + (i + 1) + (data.seen[i] ? " · opened" : ""),
        t,
      ),
    )
  );
}
function investigate() {
  return (
    title("Investigate", "Patient files") +
    grid(cases, ([n, q], i) => tile("case/" + i, "File 0" + (i + 1), n, q)) +
    "<h2>Image rounds</h2>" +
    grid(
      ["Peripheral films", "Laboratory charts", "Pathway illustrations"],
      (n, i) => tile("visual/" + 10 * i, "10 exercises", n, "Start round →"),
    )
  );
}
function practice() {
  return (
    title("Practice", "Question studio") +
    link(
      "q/" + (bank.find((q) => !data.answers[q.id])?.id ?? 0),
      "Next unanswered →",
      true,
    ) +
    " " +
    link("cards", "Recall deck · " + due().length + " due or new") +
    grid(topics.slice(0, 10), (t, i) =>
      tile(
        "q/" + nextQ(i),
        "10 questions",
        t,
        bank.filter((q) => q.t === i && data.answers[q.id]).length +
          " attempted",
      ),
    )
  );
}
function flow(i, test = false) {
  let l = lessons[i];
  return (
    "<div class=flow>" +
    l
      .slice(1, 5)
      .map((s, j) => {
        let shape = [
          i === 4
            ? '<text x="21" y="38" fill="white" font-size="25">O₂ ↓</text>'
            : '<path d="M48 9 Q19 44 48 49 Q77 44 48 9Z" fill="#e48073"/>',
          '<circle cx="48" cy="29" r="18" fill="#83d3bd"/><circle cx="48" cy="29" r="10" fill="#24555c"/>',
          '<path d="M20 20H74M20 29H62M20 38H49" stroke="#ffcf91" stroke-width="5"/>',
          cell(i),
        ][j];
        return `<div class=node><svg viewBox="0 0 100 60">${shape}${j < 3 ? '<path d="M80 30h16l-6 -6m6 6l-6 6" stroke="#ddd" fill="none"/>' : ""}</svg>${test && j === 0 ? "?" : s}</div>`;
      })
      .join("") +
    "</div>"
  );
}
function cell(i) {
  if (i === 1)
    return (
      '<rect x="24" y="7" width="50" height="46" rx="12" fill="#22756b"/>' +
      [0, 1, 2, 3]
        .map(
          (j) =>
            '<circle cx="' +
            (38 + 22 * (j % 2)) +
            '" cy="' +
            (21 + 18 * Math.floor(j / 2)) +
            '" r="7" fill="#ffd197"/>',
        )
        .join("")
    );
  if (i === 8)
    return '<circle cx="48" cy="30" r="25" fill="#b998ce"/><path d="M32 23l14 12 13-20-6 27-18-8 24-5" stroke="#563762" stroke-width="3" fill="none"/>';
  if (i === 9 || i === 11)
    return (
      '<text x="12" y="39" font-size="24" fill="#ffd197">' +
      (i === 9 ? "DO₂ ↓" : "Liver") +
      "</text>"
    );
  if (i === 10)
    return '<circle cx="24" cy="31" r="12" fill="#ea8172"/><ellipse cx="65" cy="30" rx="24" ry="19" fill="#da675c"/>';
  if (i === 4)
    return '<path d="M20 48 Q16 9 81 12 Q42 17 20 48" fill="#ea8172"/>';
  return [0, 1, 2]
    .map(
      (j) =>
        `<g transform="translate(${20 + j * 30} ${j === 1 ? 18 : 38})"><ellipse rx="${[2, 3].includes(i) ? 18 : 13}" ry="${i === 0 ? 9 : 13}" fill="#da675c"/><circle r="${[6, 7].includes(i) ? 0 : i === 0 ? 8 : 5}" fill="#ffc2a8"/>${i === 5 ? '<circle r="3" fill="#b33"/>' : ""}</g>`,
    )
    .join("");
}
function lesson(i) {
  data.seen[i] = true;
  save();
  return (
    title("Learn · " + (i + 1), topics[i]) +
    flow(i) +
    "<section>" +
    lessons[i][5] +
    "</section>" +
    link("sim/" + which[i], "Explore " + sims[which[i]], true) +
    " " +
    (i < 10
      ? link("visual/" + (20 + i), "Check understanding")
      : link("cards", "Recall deck")) +
    " " +
    link("lesson/" + ((i + 1) % 12), "Next lesson") +
    trail(i === 10 ? 5 : i === 11 ? 7 : i)
  );
}
function trail(t) {
  return `<section><small>Follow the evidence</small><div class=row>${link("case/" + (t === 8 ? 6 : t === 9 ? 0 : t), "Patient file")} ${link("visual/" + (t === 8 ? 6 : t === 9 ? 0 : t), "Blood film")} ${link("lesson/" + t, "Mechanism")} ${link("sim/" + which[t], "Simulate")} ${link("q/" + nextQ(t), "Try a question →", true)}</div></section>`;
}
const sliders = [
  [
    ["Hepcidin signal", 0, 100, 75],
    ["Stored iron", 0, 100, 90],
  ],
  [
    ["Hb • g/dL", 4, 18, 8],
    ["SaO₂ • %", 70, 100, 99],
    ["PaO₂ • mmHg", 40, 110, 95],
  ],
  [
    ["Reticulocytes • %", 0, 15, 6],
    ["Hematocrit • %", 12, 45, 24],
    ["Maturation factor", 1, 3, 2, 0.5],
  ],
  [["Small cells • %", 0, 100, 50]],
  [
    ["Deoxygenation", 0, 100, 80],
    ["HbF • %", 0, 50, 10],
  ],
];
function sim(i) {
  return (
    title("Simulation " + (i + 1), sims[i]) +
    `<p>${["Hold stores high. Lower the inflammatory signal and watch iron availability.", "Can a person have 99% saturation and half the usual oxygen content? Adjust one variable at a time.", "How does early release change the apparent response? Adjust the assumed maturation time independently.", "Mix 65 fL and 115 fL cells. Can the average appear normal?", "Increase fetal hemoglobin while holding deoxygenation fixed. What happens to polymer tendency?"][i]}</p><div class=split><section>${sliders[i].map(([name, min, max, value, step = 1], j) => `<label>${name}　<output id=o${j}></output><input id=x${j} type=range min=${min} max=${max} value=${value} step=${step} oninput="plot(${i})"></label>`).join("")}</section><aside id=result></aside></div><p>Teaching models only. The iron and polymer scales are qualitative. Independent oxygen inputs illustrate the equation without modeling the dissociation curve.</p>${link("learn", "All lessons")} ${link("q/" + nextQ([1, 9, 8, 2, 4][i]), "Apply it →", true)}`
  );
}
function plot(i) {
  let [a, b, c] = sliders[i].map(
    (_, j) => +($("o" + j).textContent = $("x" + j).value),
  );
  let [v, max, u, p] = [
    [
      ((100 - a) * b) / 100,
      100,
      "Iron release",
      "Hepcidin removes ferroportin. Low stores also limit release.",
    ],
    [
      (1.34 * a * b) / 100 + 0.003 * c,
      25,
      "mL O₂/dL",
      "1.34 × Hb × fractional saturation + 0.003 × PaO₂",
    ],
    [
      (a * b) / 45 / c,
      6,
      "Production index",
      "Retic % × (hematocrit / 45) ÷ maturation factor. Below 2 often suggests insufficient compensation in established anemia.",
    ],
    [
      115 - a * 0.5,
      115,
      "fL · mean volume",
      a +
        "% small and " +
        (100 - a) +
        "% large cells. Look at both populations.",
    ],
    [
      (a * (100 - b)) / 100,
      100,
      "Polymer tendency",
      "More deoxygenated HbS promotes polymers. HbF interferes.",
    ],
  ][i];
  $("result").innerHTML =
    `<small>Model output</small><h2>${i === 0 || i === 4 ? (v > 60 ? "High" : v > 30 ? "Moderate" : "Low") : v.toFixed(2)} · ${u}</h2><progress value="${v}" max="${max}"></progress><p>${p}</p>`;
}
function film(i) {
  let n = photos[i][0];
  return `<img alt="Peripheral smear field ${i + 1}. See interpretation after answering." src="${n === "blood" ? "../laboratory/blood" : n}.jpg">`;
}
function chart(i) {
  let r = plots[i];
  return (
    "<section><small>Reference band in green · measured value in gold</small>" +
    [0, 4]
      .map((k) => {
        let [name, v, min, max] = r.slice(k, k + 4),
          scale = 90 / Math.max(+max, +v);
        return `<p>${name}　<strong>${v}</strong>　(range ${min}–${max})</p><div class=bar><i style="left:${min * scale}%;width:${(max - min) * scale}%"></i><b style="left:${v * scale}%"></b></div>`;
      })
      .join("") +
    "</section>"
  );
}
const visuals = [
  ...photos.map((r, i) => [film(i), ...r.slice(5), +r[4]]),
  ...plots.map((r, i) => [chart(i), ...r.slice(8), i]),
  ...lessons
    .slice(0, 10)
    .map((r, i) => [
      flow(i, true),
      "Which event best starts this sequence?",
      r[1],
      lessons[[6, 5, 7, 5, 7, 6, 2, 4, 5, 1][i]][1],
      lessons[[5, 7, 4, 6, 3, 7, 4, 5, 3, 7][i]][1],
      r[5],
      i,
    ]),
];
function check(options, answer, why, after) {
  return `<div id=choices>${options.map((o, i) => btn(o, "reveal(" + i + "," + answer + ")", "wide")).join("")}</div><aside hidden id=feedback><strong id=verdict></strong><h3>${options[answer]}</h3>${why}<div class=row>${after}</div></aside>`;
}
function reveal(i, a) {
  $("verdict").textContent = i === a ? "Correct" : "Review the evidence";
  $("feedback").hidden = false;
  $("choices")
    .querySelectorAll("button")
    .forEach((b, j) => {
      b.disabled = true;
      if (j === i) b.classList.add("chosen");
    });
}
function visual(i) {
  let [img, q, a, b, c, w, t] = visuals[i],
    o = [a, b, c],
    pos = (i * 7 + 1) % 3;
  o.unshift(...o.splice(3 - pos));
  return (
    title(
      "Investigate · " + ((i % 10) + 1) + " / 10",
      ["Blood film", "Lab pattern", "Pathway"][Math.floor(i / 10)],
    ) +
    img +
    "<h2>" +
    q +
    "</h2>" +
    check(
      o,
      pos,
      w,
      link("lesson/" + t, "Explain mechanism →", true) +
        link("visual/" + ((i + 1) % 30), "Next image") +
        link("q/" + nextQ(t), "Apply it"),
    ) +
    ref +
    "<div class=row>" +
    link("visual/" + ((i + 1) % 30), "Skip →") +
    "</div>"
  );
}
function patient(i, n) {
  let [name, quote, h, l, w] = cases[i];
  return (
    title("File 0" + (i + 1), name) +
    `<blockquote>${quote}</blockquote>${n ? "<section><small>History & examination</small><p>" + h + "</p></section>" : link("case/" + i + "/1", "Ask about symptoms and history →", true)}${n === 1 ? link("case/" + i + "/2", "View investigations →", true) : ""}${n === 2 ? "<section><small>Results · Hb in g/dL · MCV in fL</small><p>" + l + "</p></section>" + ref + "<h2>Which diagnosis fits best?</h2>" + check(topics.slice(0, 8), i, w, link("visual/" + i, "Compare a teaching film →", true) + link("lesson/" + i, "Mechanism") + (i === 0 ? '<a href="../laboratory/#case">Visit the lab →</a>' : "")) : ""}`
  );
}
const deck = [
  ...bank.map((q) => [q.stem, q.options[q.answer], q.why]),
  ...visuals.map(([img, q, a, b, c, w]) => [img + q, a, w]),
  ...lessons.map((r) => [r[6], r[7], r[5]]),
  ...cases.map(([n, q, h, l, w], i) => [
    q + " " + h + " " + l + " Which diagnosis?",
    topics[i],
    w,
  ]),
];
let cardId;
function cards() {
  cardId = due()[0];
  if (cardId == null)
    return (
      title("Recall", "All caught up") +
      "Next review " +
      new Date(
        Math.min(...Object.values(data.cards).map((c) => c.due)),
      ).toLocaleString()
    );
  let [q, a, w] = deck[cardId];
  return (
    title(
      "Recall · " + due().length + " due or new",
      "Card " + (cardId + 1) + " / 150",
    ) +
    `<section><h3>${q}</h3>${btn("Reveal answer", "this.hidden=true;$('back').hidden=false", "gold")}<div hidden id=back><strong>${a}</strong><p>${w}</p>${btn("Again · 1 min", "rate(false)")} ${btn("Recalled · " + interval() + " days", "rate(true)", "gold")}</div></section>`
  );
}
function interval() {
  return Math.min(60, (data.cards[cardId]?.days || 0.5) * 2);
}
function rate(ok) {
  let days = ok ? interval() : 0;
  data.cards[cardId] = {
    days,
    due: Date.now() + (days ? days * 86400000 : 60000),
  };
  save();
  render();
}
let testItem = {},
  route,
  id,
  sub,
  clock;
function question(q, s, timed = false, graded = false) {
  let result = q.answer === s.pick,
    lines = q.stem.split(" ");
  return `<section><small>${timed ? "Block " + (data.active.b + 1) + " · " + (id + 1) + " / 20" : "Item " + (q.id + 1) + " / 100"}</small><h2>${lines.map((word, i) => `<span onclick="markWord(${i},this)">${s.hl?.[i] ? "<mark>" + word + "</mark>" : word}</span>`).join(" ")}</h2>
${graded ? "" : "<p>Click words to highlight. Use × to cross out a choice.</p>"}
${q.options.map((o, i) => `<div class=row><button class="wide ${s.pick === i ? "chosen" : ""} ${s.cut?.[i] ? "cut" : ""}" ${graded ? "disabled" : ""} onclick="pick(${i})">${"ABCDE"[i]}　${o} ${s.pick === i ? " ✓" : ""}</button>${graded ? "" : btn(s.cut?.[i] ? "Undo" : "×", "strike(" + i + ")")}</div>`).join("")}
${graded ? `<aside><strong class="${result ? "" : "bad"}">${s.pick == null ? "Unanswered" : result ? "Correct" : "Incorrect"} · ${q.options[q.answer]}</strong><p>${q.why}</p>${!result || s.conf === "Unsure" ? `<label>What made this difficult? <select onchange="data.answers[${q.id}].reason=this.value;save()">${["Unclassified", "Knowledge gap", "Mechanism", "Visual interpretation", "Misread stem", "Calculation", "Timing"].map((r) => `<option ${data.answers[q.id]?.reason === r ? "selected" : ""}>${r}</option>`).join("")}</select></label>` : ""}</aside>` : `<div class=row>Confidence ${["Unsure", "Likely", "Certain"].map((c) => btn(c, "change('conf','" + c + "')", s.conf === c ? "chosen" : "")).join("")}</div>`}
${ref}</section>`;
}
function practiceItem(i) {
  let q = bank[i];
  return (
    question(q, testItem, false, testItem.grade) +
    (testItem.grade
      ? link("q/" + ((i + 1) % 100), "Next question →", true) + trail(q.t)
      : `<button class=gold ${testItem.pick == null ? "disabled" : ""} onclick="grade()">Check answer →</button>`)
  );
}
function state() {
  return route === "block" ? data.active.items[id] : testItem;
}
function change(k, v) {
  state()[k] = v;
  save();
  render(false);
}
function pick(i) {
  if (state().cut) delete state().cut[i];
  change("pick", i);
}
function strike(i) {
  let s = state();
  s.cut ??= {};
  if (s.pick === i) delete s.pick;
  s.cut[i] = !s.cut[i];
  save();
  render(false);
}
function markWord(i, el) {
  if (!["block", "q"].includes(route)) return;
  let s = state();
  s.hl ??= {};
  s.hl[i] = !s.hl[i];
  el.innerHTML = s.hl[i]
    ? "<mark>" + el.textContent + "</mark>"
    : el.textContent;
  save();
}
function record(q, s) {
  data.answers[q.id] = {
    ok: s.pick === q.answer,
    conf: s.conf || "Unrated",
    pick: s.pick,
    tries: 1 + (data.answers[q.id]?.tries || 0),
  };
}
function grade() {
  testItem.grade = true;
  record(bank[id], testItem);
  if (!data.answers[id].ok || testItem.conf === "Unsure") data.focus = id;
  else if (bank[data.focus]?.t === bank[id].t) delete data.focus;
  save();
  render(false);
  $("page").querySelector("aside").scrollIntoView({ block: "center" });
}
function assess() {
  return (
    title("Assess", "Timed blocks") +
    "<p>20 questions in 30 minutes. One block at a time. Time continues if you leave. Unanswered items count as incorrect. Feedback unlocks after submission. These five topic blocks use the practice bank and cover anemia only.</p>" +
    grid(
      [0, 1, 2, 3, 4],
      (i) =>
        `<section><small>Block 0${i + 1}</small><h2>20 items</h2>${data.active ? "Block in progress" : btn("Begin · 30 min", "begin(" + i + ")", "gold")}</section>`,
    ) +
    historyLinks()
  );
}
function historyLinks() {
  return data.history
    .map(
      ({ b, score, date }, i) =>
        `<p>${link("report/" + i, "Block " + (b + 1) + " · " + score + "/20 · " + date + " →")}</p>`,
    )
    .reverse()
    .join("");
}
function begin(b) {
  if (data.active) return;
  data.active = {
    b,
    end: Date.now() + 1800000,
    pos: 0,
    items: Array.from({ length: 20 }, (_, i) => ({
      qid: ((i * 7 + b * 3) % 20) * 5 + b,
    })),
  };
  save();
  location.hash = "block/0";
}
function block(i) {
  let a = data.active;
  if (!a) return assess();
  a.pos = i;
  save();
  let s = a.items[i];
  return `<div class=row>${btn(s.flag ? "★ Flagged" : "☆ Flag", "change('flag',!state().flag)")}<time class=push id=timer></time></div>${question(bank[s.qid], s, true)}<div class=row>${i ? link("block/" + (i - 1), "Previous") : ""}${i < 19 ? link("block/" + (i + 1), "Next →", true) : ""}${btn("End block", "confirmEnd()")}</div><div class="row numbers">${a.items.map((x, j) => `<button class="${j === i ? "gold" : x.pick != null ? "done" : ""}" onclick="location.hash='block/${j}'">${j + 1}${x.flag ? "★" : ""}</button>`).join("")}</div><p>${a.items.filter((x) => x.pick == null).length} unanswered · filled numbers have answers</p><aside hidden id=end>Submit all 20 answers? ${btn("Submit block", "finish()", "gold")} ${btn("Keep working", "$('end').hidden=true")}</aside>`;
}
function confirmEnd() {
  $("end").hidden = false;
  $("end").scrollIntoView();
}
function finish() {
  let a = data.active;
  if (!a) return;
  let score = 0;
  for (let s of a.items) {
    let q = bank[s.qid];
    record(q, s);
    if (s.pick === q.answer) score++;
  }
  data.history.push({ ...a, date: new Date().toLocaleDateString(), score });
  delete data.active;
  save();
  location.hash = "report/" + (data.history.length - 1);
  render();
}
function tick() {
  if (!data.active) return;
  let n = Math.ceil((data.active.end - Date.now()) / 1000);
  if (n <= 0) return finish();
  $("timer").textContent =
    Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
}
function report(i, j) {
  let h = data.history[i];
  if (!h) return assess();
  let s = h.items[j],
    q = bank[s.qid];
  return (
    title("Block " + (h.b + 1), "Review · " + h.score + " / 20") +
    '<div class="row numbers">' +
    h.items
      .map((x, k) =>
        btn(
          k +
            1 +
            (bank[x.qid].answer === x.pick ? " ✓" : " ×") +
            (x.flag ? "★" : ""),
          "location.hash='report/" + i + "/" + k + "'",
          j === k ? "gold" : "",
        ),
      )
      .join("") +
    "</div>" +
    question(q, s, false, true) +
    trail(q.t)
  );
}
function review() {
  let results = Object.values(data.answers),
    miss = pending().sort(
      (a, b) =>
        Number(b[1].conf === "Certain") - Number(a[1].conf === "Certain"),
    );
  return (
    title("Review", "Your study record") +
    `<p>Latest attempts · ${results.filter((r) => r.ok).length} correct across ${results.length} attempted. ${results.filter((r) => !r.ok && r.conf === "Certain").length} confident errors. Review those first.</p>${link("cards", "Recall · " + due().length + " new or due", true)}<h2>Missed or unsure · ${miss.length}</h2>` +
    grid(miss, ([n, v]) =>
      tile(
        "q/" + n,
        "Item " + (+n + 1) + " · " + v.conf,
        topics[bank[n].t],
        (v.reason || "Retry") + " · " + v.tries + " attempts",
      ),
    ) +
    "<h2>By topic</h2>" +
    grid(topics.slice(0, 10), (t, i) => {
      let a = bank.filter((q) => q.t === i && data.answers[q.id]);
      return tile(
        "lesson/" + i,
        a.filter((q) => data.answers[q.id].ok).length +
          " correct / " +
          a.length +
          " tried",
        t,
      );
    }) +
    historyLinks()
  );
}
const reviewList = [
  ...bank.map((q) => [
    "Question " + (q.id + 1),
    q.stem +
      "<p>" +
      q.options.join(" · ") +
      "</p>" +
      q.options[q.answer] +
      " — " +
      q.why,
  ]),
  ...cases.map((r) => [r[0], r.slice(1).join("<p>")]),
  ...lessons.map((r, i) => [r[0], flow(i) + r[5]]),
  ...visuals.map(([img, q, a, b, c, w], i) => [
    "Visual " + (i + 1),
    img + q + "<p>" + a + " — " + w + "</p>",
  ]),
  ...sims.map((s, i) => [s, link("sim/" + i, "Open simulation")]),
];
function faculty(i) {
  let r = data.faculty[i] || {};
  return (
    title("Faculty", "Content review") +
    `<p>Local draft notes only. Export to share with your curriculum team. ${Object.keys(data.faculty).length} entries saved.</p><select aria-label="Review item" onchange="location.hash='faculty/'+this.value">${reviewList.map(([name], j) => `<option value=${j} ${i === j ? "selected" : ""}>${name}</option>`).join("")}</select><section>${reviewList[i][1]}</section><select id=status aria-label="Disposition">${["Pending", "Revise", "Approved locally"].map((s) => `<option ${s === r.status ? "selected" : ""}>${s}</option>`).join("")}</select><textarea id=note aria-label="Reviewer comments" placeholder="Evidence, concerns or proposed edits">${(r.note || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</textarea>${btn("Save & next", "saveNote()", "gold")} ${btn("Export saved notes", "exportNotes()")}`
  );
}
function saveNote() {
  data.faculty[id] = {
    item: reviewList[id][0],
    status: $("status").value,
    note: $("note").value,
  };
  save();
  location.hash = "faculty/" + ((id + 1) % reviewList.length);
}
function exportNotes() {
  let a = document.createElement("a");
  a.download = "hematology-review.json";
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(data.faculty, null, 2)], {
      type: "application/json",
    }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function sources() {
  return (
    title("Reading", "References & credits") +
    `<p>Original educational items. No recalled exam questions. <a href="https://www.usmle.org/step-exams/step-1">Official USMLE Step 1 format and outline →</a></p><h2>Merck Manual Professional</h2>` +
    [
      "iron-deficiency-anemia",
      "anemia-of-chronic-disease",
      "megaloblastic-macrocytic-anemias",
      "sickle-cell-disease",
      "thalassemias",
      "hereditary-spherocytosis-and-hereditary-elliptocytosis",
      "autoimmune-hemolytic-anemia",
      "evaluation-of-anemia",
    ]
      .map(
        (s, i) =>
          `<p><a href="https://www.merckmanuals.com/professional/hematology/${i < 3 ? "anemias-caused-by-deficient-erythropoiesis" : i < 7 ? "anemias-caused-by-hemolysis" : "approach-to-the-patient-with-anemia"}/${s}">${s.replaceAll("-", " ")} →</a></p>`,
      )
      .join("") +
    "<h2>Teaching films</h2><p>Images from Wikimedia Commons, resized for display under their respective licenses. Fields illustrate findings and are independent of the fictional records.</p>" +
    photos
      .map(
        ([, file, name, l], i) =>
          `<p>${i + 1}. <a href="https://commons.wikimedia.org/wiki/File:${file}">${file.replaceAll("_", " ")}</a> · ${name} · ${l === "PD" ? "Public domain" : l === "CC0" ? '<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>' : `<a href="https://creativecommons.org/licenses/${l}/">CC ${l.toUpperCase()}</a>`}</p>`,
      )
      .join("")
  );
}
function render(scroll = true) {
  clearInterval(clock);
  let [p, n, m] = location.hash.slice(1).split("/");
  route = p || "home";
  id = Number(n) || 0;
  sub = Number(m) || 0;
  if (data.active && route !== "block") {
    route = "block";
    id = data.active.pos;
    location.replace("#block/" + id);
  }
  let screens = {
    rounds: home,
    studio,
    home,
    learn,
    investigate,
    practice,
    assess,
    review,
    faculty,
    sources,
    cards,
    lesson,
    sim,
    case: patient,
    visual,
    q: practiceItem,
    block,
    report,
  };
  let max = {
    faculty: reviewList.length,
    cards: 1,
    lesson: 12,
    sim: 5,
    case: 8,
    visual: 30,
    q: 100,
    block: 20,
    report: data.history.length,
  };
  if (!Number.isInteger(id) || id < 0 || id >= (max[route] ?? 1)) id = 0;
  if (!Number.isInteger(sub) || sub < 0 || sub >= (route === "case" ? 3 : 20))
    sub = 0;
  $("nav").innerHTML = data.active
    ? "Timed block · leave to return later"
    : paths
        .map(
          (s) =>
            `<a class="${s.toLowerCase() === route ? "active" : ""}" href="#${s.toLowerCase()}">${s}</a>`,
        )
        .join("");
  $("page").innerHTML = (Object.hasOwn(screens, route) ? screens[route] : home)(
    id,
    sub,
  );
  if (route === "sim") plot(id);
  let focus = bank[data.focus];
  if (focus && ["sim", "lesson", "case", "visual"].includes(route)) {
    let n = focus.id % 10;
    let paired = focus.t * 10 + Math.floor(n / 5) * 5 + ((n + 1) % 5);
    $("page").insertAdjacentHTML(
      "beforeend",
      "<section><small>Return to item " +
        (focus.id + 1) +
        " · related practice</small><p>Test the same topic with a different question.</p>" +
        link("q/" + paired, "Try related item " + (paired + 1) + " →", true) +
        " " +
        btn("Dismiss", "delete data.focus;save();render(false)") +
        "</section>",
    );
  }
  if (scroll) scrollTo(0, 0);
  if (data.active) {
    clock = setInterval(tick, 500);
    tick();
  }
}
onhashchange = () => {
  testItem = {};
  render();
};
render();
