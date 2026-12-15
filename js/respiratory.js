function respiratoryOptions() {
  const options = ["team", "vitals", "exam", "support", "order", "trend"];
  if (has("vitals") && has("order")) options.push("oxygen");
  if (has("oxygen")) options.push("repeat");
  if (["repeat", "team", "exam"].every(has)) options.push("update");
  return options;
}
function respiratoryChoice() {
  popup(
    "<small>Room 312 · Respiratory support</small><h2>Choose your response</h2><p>" +
      scenario.order +
      '</p><button class=option onclick="decide(0)">Wait for imaging before addressing oxygenation.</button><button class=option onclick="decide(1)">Explain the plan, check the equipment and apply nasal oxygen per order.</button><button class=option onclick="decide(2)">Give a bronchodilator without checking for an order.</button><p id="feedback" role="status"></p>',
  );
}
function decide(i) {
  if (i === 1) {
    $("dialog").close();
    act("oxygen", true);
    return;
  }
  const line =
    i === 0
      ? "Grace asks how you will address current hypoxemia while the cause is investigated."
      : "There is no verified bronchodilator order. Check the indication and the authorized plan.";
  $("#feedback").textContent = line;
  log.push({
    q:
      i === 0
        ? "Proposed waiting for imaging"
        : "Proposed unverified medication",
    line,
  });
}
function respiratoryReview() {
  const team = log.findIndex((x) => x.id === "team");
  const lines = [
    team < 0
      ? "Urgent team review outstanding."
      : "Urgent team called on action " +
        (team + 1) +
        ". What could safely wait?",
    has("exam")
      ? "Work of breathing and lung sounds assessed."
      : "Breathing assessment incomplete.",
    has("oxygen") ? "Ordered oxygen initiated." : "Ordered oxygen not started.",
    has("repeat") ? "Oxygen response reassessed." : "Response still unknown.",
    has("update")
      ? "Findings communicated to the clinician."
      : "Clinician update outstanding.",
    has("access")
      ? "Travel concern shared with permission."
      : "What might make follow-up difficult?",
    complete ? "Grace confirmed the plan." : "Bedside report pending.",
  ];
  popup(
    scenario.review +
      "<p>" +
      lines.join(" ") +
      "</p><ol>" +
      log.map((t) => "<li><b>" + t.q + "</b><br>" + t.line + "</li>").join("") +
      "</ol>",
  );
}
