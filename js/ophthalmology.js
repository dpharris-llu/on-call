let eyeLine =
    "“Something’s blocking part of the page. Could I just need new glasses?”",
  eyeTopic = "History";
function assignment() {
  popup(
    "<small>Emergency · 16:40 · Room 6</small><h2>At the edge of the page</h2><p>" +
      data[5][7] +
      "</p><p>Establish onset and laterality, assess the visual loss, decide how urgently to act and explain the plan. Confirm the receiving team’s response.</p>" +
      (accepted
        ? "Consult accepted."
        : n === 4
          ? '<button class=go onclick="takeConsult()">Accept consult →</button>'
          : "Meet Denise at the ED station."),
  );
}
function takeConsult() {
  accepted = true;
  historyList.set("Consult", data[5][7]);
  $("dialog").close();
  go(5);
}
function chart() {
  info(
    "ED chart",
    [
      data[5][7],
      ...(has("localization") ? [scenario.exam.fundus[1]] : []),
      ...log.filter((x) => scenario.exam[x.id]).map((x) => x.line),
    ].join(" "),
  );
}
function clinical() {
  eyeRecord(
    "team",
    "Request emergency assistance",
    "The ED team is at bedside. Contact retina separately for specialist review.",
  );
}
function eyeRecord(id, label, line) {
  facts.add(id);
  log.push({ id, label, line });
  historyList.set(log.length + " · " + label, line);
  eyeLine = line;
  render();
}
function eyeAction(id) {
  if (has(id) || complete) return;
  if (id === "fundus" && !["acuity", "pupils", "field"].every(has))
    return popup(
      "<h2>Before dilation</h2><p>Document visual acuity, pupils and fields first in this simulation. You can page retina at any time.</p>",
    );
  const [label, line] = scenario.history[id] || scenario.exam[id];
  if (id === "fundus") {
    eyeRecord(
      id,
      label,
      "Dilated exam performed. Review the teaching image and record an observation to reveal the simulated findings.",
    );
    return openStudy();
  }
  eyeRecord(id, label, line);
  if (id === "oct") openStudy("oct");
}
function eyeOptions(group) {
  return (
    Object.entries(group)
      .filter(
        ([id, [, , req]]) =>
          id !== "page" &&
          !has(id) &&
          (!req || has(req)) &&
          (id !== "oct" || has("localization")),
      )
      .map(
        ([id, [q]]) =>
          `<button class=option data-action="${id}" onclick="eyeAction('${id}')">${q}</button>`,
      )
      .join("") || "<p>Review your findings or select another topic.</p>"
  );
}
function encounter() {
  if (complete)
    return '<small>Consult accepted · Retina service</small><h1>Shift complete</h1><p>Dr. Patel is receiving Daniel for emergency repair planning. The ED team confirms escort and transport arrangements.</p><button onclick="debrief()">Review consult</button><button onclick="openStudy()">Images</button>';
  return `<small>Room 6 · Ophthalmology</small><h1>Daniel Reed</h1><p class=say>${eyeLine}</p><div class="clinical tools"><button onclick="chart()">Chart</button>${has("page") ? "<b>Retina contacted</b>" : '<button data-action="page" onclick="eyeAction(\'page\')">Page retina now</button>'}${has("onset") || has("fundus") ? `<button id="images" onclick="openStudy('${has("fundus") ? "fundus" : "perspective"}')">Images</button>` : ""}<button onclick="diagnose()">Impression</button><button class=go onclick="eyeReport()">Disposition</button></div><div class=tools>${["History", "Exam", "Discussion"].map((t) => `<button aria-pressed="${t === eyeTopic}" onclick="eyeTopic='${t}';render()">${t}</button>`).join("")}</div>${eyeOptions(eyeTopic === "Exam" ? scenario.exam : Object.fromEntries(Object.entries(scenario.history).filter(([id]) => ["explain", "prognosis"].includes(id) === (eyeTopic === "Discussion"))))}<div class=tools><button onclick="coach()">Coach</button><button onclick="go(5)">Step away</button><button onclick="debrief()">Debrief</button></div>`;
}
function coach() {
  popup(
    "<h2>Coach</h2><p>Does reading the center of the chart tell you about peripheral vision? Compare the field defect with the location of the retinal finding. What is still at risk?</p>",
  );
}
function diagnose() {
  if (has("diagnosis"))
    return info(
      "Impression",
      "Right rhegmatogenous retinal detachment, fovea attached.",
    );
  if (has("fundus") && !has("localization")) return openStudy();
  if (!has("fundus"))
    return popup(
      "<h2>Working impression</h2><p>Examine the peripheral retina before finalizing. Escalate suspected vision-threatening disease immediately.</p>",
    );
  popup(
    "<h2>Interpret the findings</h2><p>" +
      scenario.exam.fundus[1] +
      "</p>" +
      [
        "Uncomplicated posterior vitreous detachment",
        "Right rhegmatogenous retinal detachment, fovea attached",
        "Right retinal detachment involving the fovea",
      ]
        .map(
          (t, i) =>
            `<button class=option data-choice="${i}" onclick="impression(${i},this.innerText)">${t}</button>`,
        )
        .join("") +
      "<p id=feedback role=status></p>",
  );
}
function impression(i, label) {
  const line = [
    "A tear with elevated retina and underlying fluid is not explained by uncomplicated vitreous separation.",
    "The tear allows fluid beneath the retina. Central vision is threatened even with a spared fovea.",
    "Review the extent of fluid. The fovea is still attached.",
  ][i];
  eyeRecord(i === 1 ? "diagnosis" : "revision", label, line);
  if (i === 1) {
    $("dialog").close();
    eyeTopic = "Discussion";
    render();
  } else $("#feedback").textContent = line;
}
function eyeReport() {
  const need = {
    page: "contact retina now",
    onset: "establish onset",
    side: "confirm the affected eye with Daniel",
    diagnosis: "document your impression",
    explain: "discuss the findings with Daniel",
  };
  const pending = Object.keys(need).filter((k) => !has(k));
  if (pending.length)
    return popup(
      "<h2>Pending consult tasks</h2><p>" +
        pending.map((k) => need[k]).join(" · ") +
        ". Keep urgent evaluation moving while you complete the report.</p>",
    );
  popup(
    "<small>Dr. Patel · Retina service</small><h2>Urgent handoff</h2>" +
      [
        "Right eye, new flashes and floaters with progressive inferior field loss",
        "Superior tear and detachment with attached fovea, acuity 20/25",
        "Immediate retina service assessment for urgent repair, with supervised transfer",
        "Send home for routine review because central acuity is preserved",
      ]
        .map((s, i) => `<label><input type=checkbox id=r${i}> ${s}</label>`)
        .join("") +
      '<p id=feedback role=status></p><button class=go onclick="sendEye()">Give report</button>',
  );
}
function sendEye() {
  const issue = $("#r3").checked
    ? "Routine discharge risks central vision. Remove that recommendation."
    : [0, 1, 2].some((i) => !$("#r" + i).checked)
      ? "Include laterality, symptoms, extent and immediate disposition."
      : "";
  complete = !issue;
  eyeRecord(
    issue ? "revision" : "transfer",
    "Disposition",
    issue || "Retina service accepts immediate transfer.",
  );
  if (issue) {
    $("#feedback").textContent = issue;
    return;
  }
  $("dialog").close();
  debrief();
}
function debrief() {
  popup(
    "<small>Faculty review pending · Fictional case</small><h2>Retinal detachment</h2><p>The superior detachment explains the inferior field loss. A spared fovea can leave central acuity relatively intact. Immediate retina evaluation protects the opportunity to preserve central vision. The surgeon determines repair method and timing.</p><p>" +
      (has("page")
        ? "Retina contacted at action " +
          (log.findIndex((x) => x.id === "page") + 1) +
          ". Which tasks could have happened in parallel?"
        : "Retina has not been contacted.") +
      " " +
      (has("ride")
        ? "Daniel agreed not to drive."
        : "How will Daniel travel safely?") +
      "</p><h3>Clinical references</h3><p>These sources inform the teaching points. Patient details, exam values and game rules are simulated. The two teaching photographs come from separate people. Daniel’s OCT diagram and symptom view are simulations.</p>" +
      scenario.sources
        .map(
          ([t, u]) =>
            `<p><a style="color:#9ce8df" href="${u}" target="_blank" rel="noopener">${t} ↗</a></p>`,
        )
        .join("") +
      (has("localization")
        ? '<button onclick="openStudy()">Review marked image</button>'
        : "") +
      "<h3>Decision history</h3><ol>" +
      log
        .map((x) => "<li><b>" + x.label + "</b><br>" + x.line + "</li>")
        .join("") +
      "</ol>",
  );
}
