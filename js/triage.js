// Every arrival is fictional. A wave ends when the observing nurse takes over.
const people = scenario.cases;
const priorities = ["Red", "Yellow", "Green"];
const routesTo = ["Resuscitation", "Urgent care area", "Lower acuity area"];
const colors = ["#f78e7a", "#f5d373", "#90dcc0"];
const assessments = {
  quote: "What happened?",
  history: "Focused history",
  exam: "Observe & examine",
  v: "Vital signs",
  context: "Support needs",
};
let wave = 0,
  active = null,
  solo = null,
  records = [],
  feedback = null,
  reviewing = false;
let group = [];
function batch() {
  const indices =
    solo === null ? [0, 1, 2, 3].map((i) => wave * 4 + i) : [solo];
  group = indices.map((id) => ({
    id,
    p: people[id],
    seen: new Set(),
    state: "Waiting",
  }));
  active = null;
  feedback = null;
  drawDesk();
}
function startTriage() {
  document.body.classList.add("triage");
  $("header span").textContent = "Triage nurse · Emergency";
  $("#toggle").textContent = "Guide";
  $("#toggle").onclick = guide;
  $("#toggle").removeAttribute("id");
  window.onresize = null;
  $("main").replaceChildren();
  batch();
}
function portrait(i) {
  return `<span class="face" aria-hidden="true" style="background-position:${((i % 4) * 100) / 3}% ${Math.floor(i / 4) * 50}%"></span>`;
}
function sources() {
  return scenario.sources
    .map(
      ([label, url]) =>
        `<p><a href="${url}" target="_blank" rel="noopener">${label} ↗</a></p>`,
    )
    .join("");
}
function assignment() {
  popup(
    '<small>Arroyo Valley · Triage RN</small><h2>First through the door</h2><p>Denise, charge nurse</p><p>“Scan the entire group before taking a detailed history. Tell me who needs immediate help, who needs urgent care and who can safely wait with observation. If someone changes, triage them again.”</p><p>Three groups of four adults arrive. Choose the first patient, gather only what you need and route each person. Your initial choices stay in the debrief. The supervising nurse corrects unsafe routes before transfer.</p><p>Use standard precautions and screen for infection risk at first contact. Hand hygiene, identity verification and privacy apply throughout. Never delay emergency response to finish intake.</p><button onclick="guide()">Priority guide</button>',
  );
}
function guide() {
  popup(
    "<small>Adult IITT · Educational adaptation</small><h2>Priority guide</h2><p><b>Red · Immediate</b><br>Start the emergency response. Examples include respiratory distress, major bleeding or a weak fast pulse.</p><p><b>Yellow · Urgent</b><br>Without red signs, look for urgent features such as recent fainting, persistent vomiting or a visibly deformed limb.</p><p><b>Green · Lower acuity</b><br>Check vital signs and rule out red and yellow criteria first. Green patients still need clinical evaluation and monitoring.</p><p>Repeat observations when symptoms change. Get senior review for high-risk vitals or any concern. Destinations and timing here are simulated. Follow local protocols in practice.</p>" +
      sources(),
  );
}
function library() {
  popup(
    '<small>Practice mode</small><h2>Choose an arrival</h2><p>Starting a new exercise clears this run.</p><button class=go onclick="startRun(null)">Full shift · 12 arrivals</button>' +
      people
        .map(
          (p, i) =>
            `<button class=case onclick="startRun(${i})">${i + 1}. ${p.name}, ${p.age} · ${p.reason}</button>`,
        )
        .join(""),
  );
}
function startRun(id) {
  $("dialog").close();
  wave = 0;
  solo = id;
  records = [];
  historyList.clear();
  reviewing = false;
  batch();
  window.scrollTo(0, 0);
}
function selectPatient(i) {
  if (feedback) return;
  active = i;
  drawDesk();
  if (innerWidth <= 810) $("#patientDesk").scrollIntoView({ block: "start" });
}
function vitals(v) {
  const [sys, dia, hr, rr, o, temp] = v;
  return `BP ${sys}/${dia} mmHg · Pulse ${hr}/min · RR ${rr}/min · SpO₂ ${o}% on room air · ${temp} °C`;
}
function recordCheck(k) {
  const item = group[active];
  if (["exam", "v"].includes(k) && !item.seen.has("clean")) {
    popup(
      '<h2>Before contact</h2><p>Explain the assessment, confirm identity and clean your hands. Choose PPE for anticipated exposure. If emergency signs are visible, call the team now.</p><button onclick="prepare(0)">Gloves alone</button><button class=go onclick="prepare(1)">Prepare for safe contact</button><button onclick="prepare(2)">Call resuscitation team</button><p id=hint role=status></p>',
    );
    item.pending = k;
    return;
  }
  item.seen.add(k);
  historyList.set(
    item.p.name + " · " + item.state + " · " + assessments[k],
    k === "v" ? vitals(item.p.v) : item.p[k],
  );
  drawDesk();
}
function prepare(k) {
  const item = group[active];
  if (!k) {
    item.gloves = true;
    $("#hint").textContent =
      "Gloves cannot replace hand hygiene. Reconsider before touching the patient.";
    return;
  }
  $("dialog").close();
  if (k === 2) return routePatient(0);
  item.seen.add("clean");
  recordCheck(item.pending);
}
function routePatient(level) {
  const item = group[active];
  if (!item || item.done || feedback) return;
  const p = item.p;
  const unaddressed = group.filter(
    (x) => !x.done && x !== item && x.p.level === 0,
  );
  const evidence = [...item.seen].filter((k) => k !== "clean");
  const record = {
    id: item.id,
    name: p.name,
    reason: p.reason,
    arrival: p.arrival,
    level,
    expected: p.level,
    why: p.why,
    watch: p.watch,
    stage: item.state,
    unaddressed: unaddressed.map((x) => x.p.name),
    evidence,
    gloves: item.gloves,
  };
  records.push(record);
  feedback = record;
  item.done = true;
  item.result = priorities[p.level];
  historyList.set(
    records.length + " · " + p.name,
    priorities[level] + " → " + routesTo[p.level] + ". " + p.why,
  );
  drawDesk();
  $("#routeResult").focus();
}
function result(r) {
  return `<div class=answer><b>${r.level === r.expected ? "Priority matched" : r.level > r.expected ? "Undertriage · nurse escalated" : "Overtriage · nurse reviewed"} · ${priorities[r.expected]}</b><p>You chose ${priorities[r.level]}. ${routesTo[r.expected]} accepts care.</p><p>${r.why}</p><b>Monitor</b><p>${r.watch}</p>
 ${r.unaddressed.length && r.expected !== 0 ? "<p>Another arrival had visible emergency signs. How could you have summoned help sooner?</p>" : ""}
 ${r.level === 2 && !r.evidence.includes("v") ? "<p>You chose Green without checking vital signs. A correct category alone does not establish safety.</p>" : ""}
 ${r.gloves ? "<p>Remember hand hygiene even when using gloves.</p>" : ""}</div>`;
}
function proceed() {
  if (!feedback) return;
  feedback = null;
  active = null;
  if (group.every((x) => x.done)) {
    const changing = group.find((x) => x.p.change && !x.changed);
    if (changing) {
      changing.changed = true;
      changing.done = false;
      changing.state = "Reassess now";
      const p = changing.p;
      changing.p = {
        ...p,
        ...p.change,
        quote: "“Something is getting worse.”",
        history: p.history + " Earlier priority was Yellow.",
      };
      changing.seen = new Set();
      changing.gloves = false;
    } else if (solo !== null || wave === 2) {
      reviewing = true;
    } else {
      wave++;
      batch();
    }
  }
  drawDesk();
  window.scrollTo(0, 0);
}
function debriefTriage() {
  let initial = records.filter((r) => r.stage === "Waiting"),
    repeat = records.filter((r) => r.stage !== "Waiting");
  const count = (list) => list.filter((r) => r.level === r.expected).length;
  return `<div class=banner><small>Practice debrief · ${solo === null ? "Full shift" : "Single patient"}</small><h1>Shift complete</h1><p>${count(initial)} of ${initial.length} initial priorities matched · ${count(repeat)} of ${repeat.length} reassessments matched</p><p>${records.filter((r) => r.level > r.expected).length} undertriaged · ${records.filter((r) => r.level < r.expected).length} overtriaged</p><button onclick="library()">Practice again</button></div><h2>Decision history</h2><p>Which arrivals could you identify from the doorway? Which needed a question or a change in condition to reveal their risk?</p>${records.map((r, i) => `<details><summary>${i + 1}. ${r.name} · ${r.stage === "Waiting" ? r.reason : "Reassessment"} · ${priorities[r.level]} → ${priorities[r.expected]}</summary><p>${r.arrival}</p><p>Information requested · ${r.evidence.map((k) => assessments[k]).join(", ") || "First impression only"}</p>${result(r)}</details>`).join("")}<h3>References</h3><p>Independent fictional practice cases. Priority assignments and progression are teaching assumptions pending emergency nursing faculty review.</p>${sources()}`;
}
function patientPanel() {
  if (active === null)
    return '<small>Intake desk</small><h2>Who needs you first?</h2><p>Scan the arrivals. Select a patient to assess or route immediately. You can switch patients before committing.</p><button onclick="guide()">Review priorities</button>';
  const item = group[active],
    p = item.p;
  const intro = `<div class=person>${portrait(item.id)}<div><small>${item.state} · Age ${p.age}</small><h2>${p.name}</h2>${p.reason}</div></div>`;
  if (feedback)
    return (
      intro +
      '<div id=routeResult tabindex="-1">' +
      result(feedback) +
      '</div><button class=go onclick="proceed()">Continue shift →</button>'
    );
  if (item.done)
    return intro + result(records.filter((r) => r.id === item.id).at(-1));
  return (
    intro +
    `<p>${p.arrival}</p><div class="bar"><button class=urgent onclick="routePatient(0)">Call resuscitation team now</button></div>
 <small>Focused assessment</small><div class=bar>${Object.entries(assessments)
   .map(
     ([k, label]) =>
       `<button data-check="${k}" class="${item.seen.has(k) ? "chosen" : ""}" onclick="recordCheck('${k}')">${label}</button>`,
   )
   .join("")}</div>
 ${[...item.seen]
   .filter((k) => k !== "clean")
   .reverse()
   .map(
     (k) =>
       `<div class=observed><b>${assessments[k]}</b><br>${k === "quote" ? "“" + p.quote + "”" : k === "v" ? vitals(p.v) : p[k]}</div>`,
   )
   .join("")}
 <small>Assign priority and route</small><div class=levels>${priorities.map((label, i) => `<button data-level="${i}" style="--ink:${colors[i]}" onclick="routePatient(${i})"><b>${label}</b>${routesTo[i]}</button>`).join("")}</div><p class=sub>Choosing a destination records your decision. Call immediate help whenever indicated.</p>`
  );
}
function drawDesk() {
  if (reviewing) {
    $("main").innerHTML = debriefTriage();
    return;
  }
  const waiting = group.filter((x) => !x.done);
  $("main").innerHTML =
    `<div class=banner><small>Arroyo Valley · ${scenario.framework}</small><h1>${scenario.title}</h1><p>Scan for emergency signs, assign a priority and route each adult. Reassess anyone whose condition changes.</p><button onclick="library()">Choose a case</button> <button onclick="assignment()">Shift brief</button></div>
 <div class=row><h2>${solo === null ? "Arrivals " + (wave + 1) + " / 3" : "Individual practice"}</h2><span>${waiting.length} awaiting assessment · ${records.length} decisions</span></div>
 ${waiting.some((x) => x.changed) ? "<div class=alertbox role=alert>Change reported from the urgent area. Reassess the patient before continuing.</div>" : ""}
 <div class=board><div class=queue>${group.map((x, i) => `<button class="tile ${x.done ? "done" : ""}" data-person="${x.id}" aria-current="${active === i}" ${feedback ? "disabled" : ""} onclick="selectPatient(${i})">${portrait(x.id)}<span><b>${x.p.name}, ${x.p.age}</b>${x.done ? "Transferred · " + x.result : x.p.reason}<span>${x.done ? "Review decision" : x.p.arrival}</span></span></button>`).join("")}</div><div class=desk id=patientDesk aria-live=polite>${patientPanel()}</div></div>
 <p class=sub>Fictional adult cases · Three-level IITT exercise · No live clock · Follow local protocols in practice.</p>`;
}
