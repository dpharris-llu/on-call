let { wardLine, actions, questions } = scenario;
let viewTab = "Next",
  strain = 0;
function chart() {
  info(
    scenario.room + " · Chart",
    data[5][7] +
      " " +
      Object.keys(actions)
        .filter(has)
        .map((k) => actions[k][1])
        .join(" "),
  );
}
function accept() {
  accepted = true;
  historyList.set(
    "Assignment",
    "Accepted " + scenario.room + " from " + scenario.charge,
  );
  $("dialog").close();
  go(5);
}
function assignment() {
  popup(
    scenario.brief +
      (accepted
        ? "Assignment accepted."
        : n === 4
          ? '<button class=go onclick="accept()">Accept ' +
            scenario.room +
            " →</button>"
          : "Meet " + scenario.charge + " at the nurses’ station."),
  );
}
function act(id, confirmed = false) {
  if (cardio && ["interpret", "plan"].includes(id)) return decideCardiac(id);
  if (rt && id === "oxygen" && !confirmed) return respiratoryChoice();
  if (has(id) || complete) return;
  let [q, line] = actions[id] || questions.find((x) => x[0] === id).slice(2);
  if (!actions[id]) {
    strain = ["quiet", "reflect"].includes(id) ? 0 : strain + 1;
    if (strain > 2) {
      line = "“Could we pause? I need a moment.”";
      strain = 3;
    } else facts.add(id);
  } else facts.add(id);
  if (id === "repeat") strain = 0;
  if (id === "vitals" || id === "exam")
    historyList.set("Initial assessment · " + id, line);
  wardLine = line;
  viewTab = "Next";
  log.push({ id, q, line });
  historyList.set(log.length + " · " + q, line);
  render();
}
function encounter() {
  if (cardio && complete)
    return '<small>Room 314 · Consult complete</small><h1>Shift complete</h1><p>Dr. Shah confirms the monitoring plan and valve team referral. Emi remains on the ward.</p><button onclick="debrief()">Review consult</button>';
  if (complete && rt)
    return '<small>Room 312 · Consult complete</small><h1>Shift complete</h1><p>Grace confirmed your monitoring plan. Leon remains on the ward.</p><button onclick="debrief()">Review consult</button>';
  if (complete)
    return (
      "<small>" +
      scenario.room +
      " · Care transferred</small><h1>Shift complete</h1><p>" +
      scenario.nurse +
      ' has accepted ongoing care. The patient remains on the ward.</p><button onclick="debrief()">Review shift</button>'
    );
  let available = questions.filter(
    ([id, g, q, l, req]) => !has(id) && (!req || has(req)),
  );
  if (bl && !has("language"))
    available = available.filter((x) => ["language", "quiet"].includes(x[0]));
  if (strain >= 3)
    available = available.filter((x) => ["quiet", "reflect"].includes(x[0]));
  let opts =
    viewTab === "Next"
      ? available.sort((a, b) => Number(!!b[4]) - Number(!!a[4])).slice(0, 3)
      : available.filter((x) => x[1] === viewTab);
  let ids = ["team", "vitals", "exam", "support", "trend"];
  if (has("team") && has("vitals") && has("exam")) ids.push("update");
  if (has("update")) ids.push("repeat");
  if (has("consent")) ids.push("consult");
  if (cardio) ids = cardiacOptions();
  if (rt) ids = respiratoryOptions();
  return `<small>${scenario.room} · Inpatient · ${log.length} actions</small><h1>${scenario.person}</h1><p class=say>${wardLine}</p><div class=clinical>${cardio ? cardiacStatus() : rt && has("oxygen") && !has("repeat") ? "On oxygen · Reassessment due" : scenario.status[has("repeat") ? 0 : has("vitals") ? 1 : 2]}<div class=tools><button onclick="chart()">Chart</button>${ids
    .filter((id) => !has(id))
    .map(
      (id) =>
        `<button data-action="${id}" onclick="act('${id}')">${actions[id][0]}</button>`,
    )
    .join(
      "",
    )}</div></div><div class=tools>${["Next", ...new Set(available.map((x) => x[1]))].map((g) => `<button aria-pressed="${viewTab === g}" onclick="viewTab='${g}';render()">${g}</button>`).join("")}</div>${opts.map(([id, g, q]) => `<button class=option data-action="${id}" onclick="act('${id}')"><span>${g}</span>${q}</button>`).join("")}${strain >= 3 ? '<button onclick="strain=0;viewTab=&quot;Next&quot;;wardLine=&quot;The patient rests, then nods to continue.&quot;;render()">Pause and listen</button>' : ""}<div class=tools><button onclick="popup(&quot;<p>What has changed from baseline? Who needs to know now? What will you recheck?</p>&quot;)">Coach</button><button onclick="go(5)">Step away</button><button class=go onclick="report()">${cardio ? "Call hospitalist" : "Give handoff"}</button><button onclick="debrief()">Debrief</button></div>`;
}
function report() {
  if (cardio) return cardiacReport();
  if (rt && !has("update"))
    return popup(
      "<h2>Grace · RN</h2><p>Before you finish the consult, I need the respiratory assessment, verified oxygen response and confirmation that the team received your update.</p>",
    );
  if (bl && !has("support"))
    return popup(
      "<h2>Peter · RN</h2><p>How will we keep Thandiwe safe when she needs to use the toilet? Secure the bedside before transfer.</p>",
    );
  if (!has("repeat"))
    return popup(
      "<h2>" +
        scenario.nurse +
        " · RN</h2><p>“I’ll assist you now. I need the current vital signs, focused assessment, team response and reassessment before you hand over.”</p>",
    );
  popup(
    (rt ? "<small>Respiratory consult · " : "<small>Transfer · ") +
      scenario.room +
      "</small><h2>Report to " +
      scenario.nurse +
      "</h2>" +
      scenario.recommendations
        .concat(has(rt ? "explain" : "barrier") ? [scenario.access] : [])
        .map(
          (s, i) =>
            "<label><input type=checkbox id=r" + i + "> " + s + "</label>",
        )
        .join("") +
      '<p role=status id=message></p><button class=go onclick="transfer()">Give report</button>',
  );
}
function transfer() {
  if ($("#r3").checked || ![0, 1, 2].every((i) => $("#r" + i).checked)) {
    $("#message").textContent = $("#r3").checked
      ? "That conflicts with the ongoing safety risk. Revise the monitoring plan."
      : "Include the patient, change from baseline, response and monitoring needs.";
    return;
  }
  if ($("#r4")?.checked) facts.add("access");
  complete = true;
  log.push({
    q: rt ? "Respiratory report" : "Transfer of responsibility",
    line: rt
      ? "Grace confirms the monitoring plan."
      : scenario.nurse + " accepts care and continues monitoring.",
  });
  $("dialog").close();
  render();
  debrief();
}
function debrief() {
  if (cardio) return cardiacReview();
  if (rt) return respiratoryReview();
  const early = log.findIndex((x) => x.id === "team");
  popup(
    scenario.review +
      [
        early < 0
          ? "No urgent review requested."
          : "Team called on action " +
            (early + 1) +
            ". Consider which questions could wait.",
        has("trend")
          ? "Intake and output trends reviewed."
          : "Intake and output trends unexplored.",
        has("support")
          ? "Bedside support addressed."
          : "What immediate support was needed?",
        has("repeat") ? "Response reassessed." : "Response unknown.",
        has("access")
          ? "Access barrier handed over."
          : "What could interfere with follow-up?",
        complete
          ? scenario.nurse + " accepted care."
          : "You remain responsible.",
      ].join(" ") +
      "</p><ol>" +
      log.map((x) => "<li><b>" + x.q + "</b><br>" + x.line + "</li>").join("") +
      "</ol>",
  );
}
