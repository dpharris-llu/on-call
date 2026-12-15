const moves = scenario.moves;
let trust = 0,
  pressure = 0,
  tab = "Next",
  paused = false,
  stopped = false,
  last = "",
  cue = "She looks up from her phone.",
  speaker = "Maria",
  used = new Set();
const done = () => has("test") && has("team");
function saveTurn(id, label, line, why, who = "Maria") {
  speaker = who;
  reply = line;
  last = id;
  tab = "Next";
  log.push({ label, line, why, who, cue });
  historyList.set(log.length + " · " + label, who + " — " + line);
  render();
}
function pick(id) {
  if (paused || stopped) return;
  let [, group, q, short, long, req, effect = 0] = moves.find(
    (m) => m[0] === id,
  );
  let open = trust >= 2 && pressure < 3,
    answer = open && long ? long : short;
  used.add(id);
  facts.add(id);
  trust += effect;
  pressure = Math.max(0, pressure + (effect > 0 ? -2 : effect < 0 ? 3 : 1));
  if (id === "pause" && open && !has("meal")) {
    answer = "I just realized I never ate my lunch.";
    facts.add("meal");
  }
  if ((id === "home" && open) || (id === "time" && open)) facts.add("care");
  if (id === "later") paused = true;
  if (pressure >= 3) facts.add("pressure");
  cue = paused
    ? "She settles back against the pillow."
    : pressure >= 3
      ? "She looks away and tightens her grip on the phone."
      : id === "pause"
        ? "You wait quietly."
        : open
          ? "She turns toward you."
          : "She glances at the clock.";
  let why =
    effect < 0
      ? "The question assumed a cause before Maria explained it."
      : effect > 0
        ? "You gave Maria more control over the pace."
        : open
          ? "Maria was willing to elaborate."
          : "A brief answer can leave important context unexplored.";
  if (pressure >= 5) {
    stopped = true;
    facts.delete(id);
    answer = "Please stop asking questions for now.";
    cue = "She raises her hand.";
    why =
      "Maria set a boundary. Continue essential care and wait for permission.";
  }
  saveTurn(id, q, answer, why);
}
function assignment() {
  popup(
    `<small>Wednesday · 3:15 PM · Emergency</small><h2>Your assignment</h2><p>Registered nurse · Room 6</p><b>Denise Carter · Charge nurse</b><p>“Maria Alvarez is 54. She nearly fainted at work today. She’s alert but anxious to leave. We’ve seen several heat-related cases today. Her assessment is still incomplete.”</p><p>“Take over her care. Find out what needs attention now, act within nursing scope and update the provider. Check how she responds and find out what could make continuing care difficult.”</p><p>You remain responsible until another nurse accepts your report. Use <b>Give handoff</b> in Room 6 to finish.</p>${complete ? "Care transferred to Miguel." : accepted ? "You have accepted care." : n === 4 ? '<button class=go onclick="accept()">Accept care and enter Room 6 →</button>' : "Meet Denise at the nurses’ station to accept care."}`,
  );
}
function accept() {
  accepted = true;
  historyList.set("Assignment", "Accepted Room 6 from Denise Carter.");
  $("dialog").close();
  go(5);
}
function report() {
  let items = [
    ["s", "Maria Alvarez, 54 · Near-fainting at work"],
    [
      "b",
      "Medication history " +
        (has("med") ? "includes glipizide" : "needs confirmation"),
    ],
    [
      "a",
      has("test")
        ? "Glucose 54 mg/dL" +
          (has("repeat")
            ? ", then 92 mg/dL after protocol"
            : ", follow-up pending")
        : "Cause still under assessment",
    ],
    [
      "r",
      "Continue observation and provider follow-up. Recheck for returning symptoms.",
    ],
    ["x", "Assume heat explains the episode. No further monitoring needed."],
  ];
  if (has("meal"))
    items.push([
      "meal",
      "Missed lunch. Review meal timing and medication safety with the team.",
    ]);
  if (has("time"))
    items.push([
      "bus",
      "Check transport before leaving. " +
        (has("rideDesk")
          ? "Ride requested, still unconfirmed."
          : "Maria is concerned about the last bus."),
    ]);
  popup(
    "<small>Transfer of care · Room 6</small><h2>Report to Miguel, RN</h2><p>Select what you will communicate. Miguel will confirm whether he can take over.</p>" +
      items
        .map(
          ([id, t]) =>
            '<label style="display:block;padding:9px;border-bottom:1px solid #ffffff33"><input type=checkbox value="' +
            id +
            '"> ' +
            t +
            "</label>",
        )
        .join("") +
      '<p id=feedback role=status></p><button class=go onclick="sendReport()">Give report</button>',
  );
}
function sendReport() {
  let selected = [...document.querySelectorAll("#paper input:checked")],
    ids = selected.map((x) => x.value);
  let issue = !has("repeat")
    ? "I’ll help, but we still need the team’s assessment, intervention and response documented. Stay with Maria."
    : ids.includes("x")
      ? "Heat alone doesn’t account for these findings. What monitoring does she need?"
      : !["s", "b", "a", "r"].every((x) => ids.includes(x))
        ? "Please include the situation, background, assessment and next steps."
        : "I’ve got Room 6. I’ll continue monitoring and follow up with the provider.";
  log.push({
    label:
      "Report to Miguel · " +
      selected.map((x) => x.parentNode.textContent).join(" / "),
    line: issue,
    who: "Miguel",
    cue: "Transfer request",
    why: issue.startsWith("I’ve") ? "Care accepted." : "Care remains with you.",
  });
  if (!issue.startsWith("I’ve")) {
    $("#feedback").textContent = issue;
    return;
  }
  complete = true;
  ids.forEach((k) => facts.add("sent-" + k));
  $("dialog").close();
  render();
  debrief();
}
function review() {
  let rows = [
    [
      "Clinical judgment",
      has("vitals") ? "Vital signs assessed." : "No vital signs obtained.",
      has("med") && has("meal")
        ? "Medication and meal history explored."
        : "Medication or meal history incomplete.",
    ],
    [
      "Patient safety",
      has("test") ? "Low glucose identified." : "No glucose result obtained.",
      has("protocol")
        ? has("repeat")
          ? "Intervention and reassessment completed."
          : "Response still unknown."
        : "No protocol initiated.",
    ],
    [
      "Professional practice",
      has("team") ? "Provider involved." : "Provider review outstanding.",
      complete ? "Miguel accepted care." : "You retain responsibility.",
    ],
    [
      "Human connection",
      has("family")
        ? "Asked who should participate."
        : "Visitor preference unconfirmed.",
      used.has("assume")
        ? "Consider the effect of assuming why lunch was missed."
        : has("time")
          ? "Acknowledged her concern about time."
          : "Her urgency to leave deserves exploration.",
    ],
    [
      "Whole-person care",
      has("sent-bus")
        ? "Transport concern handed over."
        : has("rideDesk")
          ? "Ride request pending. Include it in the report."
          : "No transport plan communicated.",
      has("sent-meal")
        ? "Meal timing included in follow-up."
        : "Consider what made lunch difficult at work.",
    ],
  ];
  return (
    "<h3>Practice review</h3>" +
    rows
      .map(([t, a, b]) => "<b>" + t + "</b><p>" + a + " " + b + "</p>")
      .join("")
  );
}

function clinical(id) {
  if (has(id)) return;
  facts.add(id);
  let [q, line] =
    id === "vitals"
      ? [
          "Assess vital signs",
          has("repeat")
            ? "Alert. Pulse 84, BP 118/74, respirations 16, SpO₂ 98%, temperature 37°C."
            : "Alert, sweaty. Pulse 108, BP 110/70, respirations 18, SpO₂ 98%, temperature 37°C.",
        ]
      : id === "protocol"
        ? [
            "Initiate nursing protocol",
            "You initiate the facility hypoglycemia protocol with the team. A repeat assessment is due.",
          ]
        : id === "test"
          ? [
              "Check bedside glucose",
              "54 mg/dL. Maria is awake and responsive.",
            ]
          : id === "team"
            ? ["Request immediate team review", "The clinical team joins you."]
            : id === "rideDesk"
              ? [
                  "Request a ride for two",
                  "Social work is checking availability. No ride is confirmed.",
                ]
              : [
                  "Reassess after protocol",
                  "Repeat glucose is 92 mg/dL. Maria reports less shaking. Continued monitoring and team review are planned.",
                ];
  if (done() && ["team", "test"].includes(id))
    line +=
      " The provider confirms the finding. Nursing intervention is needed now.";
  else if (id === "test") line += " Urgent review needed.";
  else if (id === "team") line += " The team requests a bedside glucose check.";
  cue =
    stopped || paused ? "Questions remain on hold." : "Room 6 · Team update";
  saveTurn(
    id,
    q,
    line,
    "Clinical actions remain available regardless of rapport.",
    "Care team",
  );
}
function resumeTalk() {
  if (stopped && !has("repeat")) return;
  paused = stopped = false;
  pressure = 0;
  cue = "Maria nods.";
  saveTurn(
    "return",
    "Is it okay to continue?",
    "Yes, slowly please.",
    "You checked permission before resuming.",
  );
}
function coach() {
  popup(
    "<h2>Coach</h2><p>" +
      (!done()
        ? "What urgent concern needs assessment before a longer history? "
        : !has("protocol")
          ? "Which intervention is authorized by the facility protocol? "
          : !has("repeat")
            ? "What would tell you whether the intervention helped? "
            : "What could make the next shift at work safer? ") +
      (stopped || paused
        ? "Honor the pause. Essential care can continue."
        : pressure >= 3
          ? "Notice her body language. How might you give her more control?"
          : "Which facts came from Maria, and which are your interpretations?") +
      "</p>",
  );
}
function debrief() {
  popup(
    "<small>Faculty discussion · fictional case</small><h2>Symptomatic hypoglycemia</h2><p>Glipizide and a missed meal contributed to Maria’s low glucose. She suspected the heat. Her packed lunch stayed in the fridge because nobody could cover her station.</p><p>" +
      (has("test") ? "Glucose checked. " : "No glucose result obtained. ") +
      (has("team") ? "Team involved. " : "Team review not requested. ") +
      (has("repeat") ? "Response reassessed." : "No repeat check recorded.") +
      "</p><p>What did you know before acting? What still needs follow-up before Maria leaves?</p>" +
      review() +
      "<h3>Encounter replay</h3><ol>" +
      log
        .map(
          (t) =>
            "<li><b>" +
            t.label +
            "</b><br>" +
            t.who +
            " · " +
            t.line +
            "<br><i>" +
            t.cue +
            "</i><br>" +
            t.why +
            "</li>",
        )
        .join("") +
      "</ol>",
  );
}
function encounter() {
  if (complete)
    return '<small>Room 6 · Care transferred</small><h1>Shift complete</h1><p>Miguel accepted your report and will continue monitoring Maria. This transfer is not a discharge.</p><button class=go onclick="debrief()">Review encounter</button>';

  const list = moves.filter(
    ([id, , , , , req]) => !has(id) && !used.has(id) && (!req || has(req)),
  );
  const rank = (m) =>
    m[5] === last ? 10 : pressure >= 3 && m[6] > 0 ? 9 : m[5] ? 5 : 0;
  let choices =
    tab === "Next"
      ? [...list].sort((a, b) => rank(b) - rank(a)).slice(0, 3)
      : list.filter((m) => m[1] === tab);
  let options =
    stopped || paused
      ? stopped && !has("repeat")
        ? "Maria has asked to stop. Continue care and reassess before seeking permission."
        : '<button onclick="resumeTalk()">Ask permission to resume</button>'
      : "<div class=tools>" +
        ["Next", ...new Set(list.map((m) => m[1]))]
          .map(
            (g) =>
              `<button aria-pressed="${tab === g}" onclick="tab='${g}';render()">${g}</button>`,
          )
          .join("") +
        "</div>" +
        choices
          .map(
            ([id, g, q, , , req]) =>
              `<button class=option data-id="${id}" onclick="pick('${id}')"><span>${g}${req ? " · Follow-up" : ""}</span>${q}</button>`,
          )
          .join("");
  return `<small>Room 6 · ${log.length} exchanges</small><h1>Maria Alvarez</h1><p class=cue>${cue}</p><p class=say>${speaker === "Maria" ? "“" + reply + "”" : reply}</p><div class=clinical><div class=tools><button onclick="chart()">Chart</button>${[
    ["vitals", "Vital signs"],
    ["test", "Check glucose"],
    ["team", "Urgent team review"],
    ...(done() && !has("protocol") ? [["protocol", "Initiate protocol"]] : []),
    ...(has("protocol") ? [["repeat", "Reassess"]] : []),
    ...(has("help") ? [["rideDesk", "Request ride"]] : []),
  ]
    .filter(([k]) => !has(k))
    .map(([k, t]) => `<button onclick="clinical('${k}')">${t}</button>`)
    .join(
      "",
    )}</div>${has("repeat") ? "92 mg/dL · Monitoring continues" : has("test") ? "54 mg/dL · " + (has("protocol") ? "Protocol started" : "Urgent review needed") : has("team") ? "Team present · Glucose pending" : ""}</div>${options}<div class=tools><button onclick="coach()">Coach</button><button onclick="go(5)">Step away</button><button class=go onclick="report()">Give handoff</button><button onclick="debrief()">Debrief</button></div>`;
}
const priorClinical = clinical;
clinical = function (id) {
  if (id === "test" || id === "protocol") {
    popup(
      "<small>Point of care</small><h2>Before proceeding</h2><p>" +
        (id === "test"
          ? "Verify identity and testing authority. Explain the fingerstick. Clean hands, use gloves and follow equipment and sharps precautions."
          : "Confirm patient identity, allergy status, current assessment and eligibility under the local protocol with the team. Resolve discrepancies first.") +
        "</p><button class=go id=ready>Checks complete · Proceed</button>",
    );
    $("#ready").onclick = () => {
      $("dialog").close();
      priorClinical(id);
    };
    return;
  }
  priorClinical(id);
};
