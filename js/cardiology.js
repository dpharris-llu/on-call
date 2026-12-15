function cardiacOptions() {
  const ids = ["vitals", "exam", "support", "ecg", "labs", "echo", "team"];
  if (has("echo")) ids.unshift("interpret");
  if (has("interpret")) ids.unshift("plan");
  if (has("plan") && has("support")) ids.unshift("repeat");
  return ids;
}
function cardiacStatus() {
  if (has("repeat")) return "Reassessed · Monitored";
  if (has("interpret")) return "Severe aortic stenosis · Symptomatic";
  if (has("echo")) return "Echo available · See chart";
  return has("vitals")
    ? "BP 128/72 · HR 76 · At rest"
    : "Exertional near-syncope";
}
const decisions = {
  interpret: [
    [
      "Moderate valve disease because ejection fraction is normal",
      "Ejection fraction describes ventricular contraction. Reconsider the velocity, gradient and valve area together.",
    ],
    ["Symptomatic severe high-gradient aortic stenosis", ""],
    [
      "Heat-related presyncope alone",
      "What accounts for the obstruction on the echo? Consider the circumstances of her symptoms.",
    ],
  ],
  plan: [
    [
      "Maintain monitored care and request urgent valve team evaluation for replacement",
      "",
    ],
    [
      "Routine outpatient echo next year",
      "Waiting for routine surveillance leaves the current exertional symptoms unaddressed.",
    ],
    [
      "Schedule exercise testing to reproduce symptoms",
      "Provoking exertion in symptomatic severe aortic stenosis is unsafe. The team holds the proposed test.",
    ],
  ],
};
function decideCardiac(key) {
  const buttons = decisions[key]
    .map(
      ([label], i) =>
        `<button class=option data-choice="${i}" onclick="chooseCardiac('${key}',${i})">${label}</button>`,
    )
    .join("");
  popup(
    "<small>Room 314 · Consult decision</small><h2>" +
      scenario.actions[key][0] +
      "</h2><p>" +
      scenario.actions.echo[1] +
      "</p>" +
      buttons +
      "<p role=status id=advice></p>",
  );
}
function chooseCardiac(key, i) {
  const [q, feedback] = decisions[key][i];
  const line = feedback || actions[key][1];
  log.push({ id: feedback ? "revision" : key, q, line });
  historyList.set(log.length + " · " + q, line);
  if (feedback) {
    $("#advice").textContent = feedback;
    return;
  }
  facts.add(key);
  wardLine = line;
  viewTab = "Next";
  $("dialog").close();
  render();
}
function cardiacReport() {
  const needed = {
    vitals: "current stability",
    change: "Emi’s account of the event",
    exam: "cardiac examination",
    ecg: "rhythm review",
    echo: "structural assessment",
    interpret: "your interpretation",
    plan: "your recommendation",
    support: "bedside safety",
    repeat: "reassessment",
    explain: "discussion with Emi",
  };
  const missing = Object.keys(needed).filter((k) => !has(k));
  if (missing.length)
    return popup(
      "<small>Dr. Shah · Hospitalist</small><h2>Consult in progress</h2><p>Please update me on " +
        missing.map((k) => needed[k]).join(", ") +
        ".</p><p>Use Explore to ask about symptoms and Connect to discuss findings.</p>",
    );
  const items = [
    "Emi Tanaka · Exertional chest tightness and near-syncope",
    "Severe obstruction on echo despite preserved systolic function. Consider concurrent coronary disease.",
    "Continue telemetry and assisted mobility. Escalate recurrent symptoms immediately. Request urgent valve team review.",
    "Clear for discharge because symptoms resolved at rest.",
  ];
  if (has("permission"))
    items.push(
      "Include her niece with permission and coordinate transport support.",
    );
  popup(
    "<small>Dr. Shah · Hospitalist</small><h2>Report your recommendations</h2>" +
      items
        .map(
          (x, i) =>
            "<label><input type=checkbox id=r" + i + "> " + x + "</label>",
        )
        .join("") +
      '<p id=advice role=status></p><button class=go onclick="finishCardiac()">Send report</button>',
  );
}
function finishCardiac() {
  const issue = $("#r3").checked
    ? "Discharge conflicts with the risk of recurrent symptoms. Remove that recommendation."
    : [0, 1, 2].some((i) => !$("#r" + i).checked)
      ? "Include presentation, interpretation and the immediate care plan."
      : "";
  const line =
    issue ||
    "Dr. Shah confirms monitored care and urgent valve team evaluation.";
  log.push({ q: "Consult report", line });
  if (issue) {
    $("#advice").textContent = issue;
    return;
  }
  if ($("#r4")?.checked) facts.add("travel");
  complete = true;
  $("dialog").close();
  render();
  debrief();
}
function cardiacReview() {
  popup(
    "<small>Cardiology · Practice review</small><h2>Halfway up the stairs</h2><p>Exertional near-syncope and chest tightness fit severe aortic stenosis. Peak velocity 4.6 m/s, mean gradient 49 mmHg and valve area 0.7 cm² agree. An ejection fraction of 62% does not exclude severe obstruction.</p><p>" +
      [
        has("ecg")
          ? "A short period of sinus rhythm cannot rule out intermittent arrhythmia."
          : "What other cardiac causes still need evaluation?",
        has("plan")
          ? "Valve team evaluation recommended."
          : "Definitive management remains unresolved.",
        has("options")
          ? "You addressed Emi’s question about surgery."
          : "What would you ask Emi before discussing valve replacement?",
        has("travel")
          ? "Transport support communicated with permission."
          : "How might Emi get to follow-up?",
        complete ? "Hospitalist confirmed your plan." : "Report pending.",
      ].join(" ") +
      "</p><ol>" +
      log.map((t) => "<li><b>" + t.q + "</b><br>" + t.line + "</li>").join("") +
      "</ol>",
  );
}
