function pick(name, value, items, fn) {
  return items
    .map((item, k) =>
      btn(
        name + "=" + k + ";" + fn + "()",
        item,
        "choice " + (k === value ? "active" : ""),
      ),
    )
    .join("");
}
function routes() {
  if (!outside) return leave();
  show(`<small>Walkability · After the storm</small><h2>Which park works today?</h2>${say("He wants to play with his aunt. They have half an hour each way. We want a paved route where we won’t have to step into traffic.")}
 <div class=grid><article><small>Juniper Park · 0.3 mile</small><h3>7 minutes on foot</h3>Front steps → standing water → six-lane crossing → shaded benches and soccer field. The only paved entrance has pooled water today.</article><article><small>Cedar Park · 0.7 mile</small><h3>17 minutes on foot</h3>Side ramp → continuous dry sidewalk → two quiet side streets with curb ramps → covered play court. No major road crossing. Less shade on the way.</article></div>
 <p>Fictional walking times and route observations. Consider the surface, crossings, family preference and access to shelter.</p>
 ${pick("route", route, ["Juniper via the shortest route", "Cedar via the side ramp", "Postpone outdoor play until the family reassesses conditions"], "routes")}
 ${route < 0 ? "" : say(["We won’t walk into traffic to avoid the puddle. Can we try a different route or wait?", "That fits. We’ll check the weather, air quality and Mateo’s asthma plan before leaving.", "We can plan an indoor game today. Let’s check the path after it dries."][route])}
 <div class=links>${btn("visit(4)", "Inspect street")}${btn("visit(5)", "Visit Juniper")}${btn("visit(6)", "Neighborhood map")}${next("board()", "Review evidence →")}</div>`);
}
const categories = {
  damp: "Moisture",
  irritant: "Possible irritant",
  access: "Access",
  support: "Family & community",
  walk: "Walkability",
  traffic: "Traffic",
  care: "Care routines",
  play: "Activity",
  context: "Context",
};
function board() {
  const items = evidence();
  show(`<small>Field notes · ${items.length} findings</small><h2>What do we know?</h2>
 <p>Separate visible findings from family reports. Compare the apartment with the routes to care and play.</p>
 <div class=grid>${items.map((o) => `<article><small>${scc(o.i)} · ${categories[o.tag]}</small><h3>${o.title}</h3>${o.obs}${asked.has(o.id) ? "<div class=notice>Elena · “" + o.a + "”</div>" : "<p>No interview recorded.</p>"}${btn("visit(" + o.i + ");inspect(" + scenes[o.i].objects.indexOf(o) + ")", "Review finding")}</article>`).join("") || "<article>Inspect an object and choose Document finding to start.</article>"}</div>
 <section><h3>What belongs in your assessment?</h3>${pick("assessment", assessment, ["A stain proves mold caused both emergency visits.", "Possible exposures and access barriers need verification with the family and care team.", "The missed visits show that Elena is neglecting care."], "board")}
 ${assessment < 0 ? "" : "<div class=notice>" + ["A stain may suggest moisture. Visual inspection cannot identify mold or establish causation.", "Keep observations, reported experiences and hypotheses distinct. Seek symptom timing and a clinical review.", "Document missed visits objectively. Ask about work schedules and transport before interpreting attendance."][assessment] + "</div>"}</section>
 ${requirements()}<div class=links>${btn("visit(room)", "Keep exploring")}${btn("routes()", "Compare parks")}${next("plan()", "Build plan →")}</div>`);
}
function missing() {
  const items = evidence();
  return [
    !homeReady() && "Ask about and document a home finding",
    !items.some(
      (o) => o.i === 4 && ["walk", "traffic", "access"].includes(o.tag),
    ) && "Document access or traffic on the street",
    !items.some(
      (o) => o.i >= 5 && ["play", "support", "care", "access"].includes(o.tag),
    ) && "Document a park or neighborhood resource",
    items.filter((o) => asked.has(o.id)).length < 2 &&
      "Include Elena’s responses on two findings",
    route < 1 && "Agree on a feasible park option",
    assessment !== 1 && "Review your interpretation in Evidence",
  ].filter(Boolean);
}
function requirements() {
  return missing().length
    ? "<div class=notice><b>Still to do</b><ul>" +
        missing()
          .map((s) => "<li>" + s + "</li>")
          .join("") +
        "</ul></div>"
    : "<div class=notice>Ready to discuss options with Elena.</div>";
}
const actions = [
  [
    "Clinical follow-up",
    "Arrange a pediatric review of symptoms, inhaler technique and a current written asthma action plan.",
    "care",
    "Let’s ask for an evening appointment. I want my sister to understand the plan too.",
  ],
  [
    "Refill support",
    "Ask the pharmacy together about delivery, pickup options and costs.",
    "access",
    "Yes, I can join the call. Please check the cost first.",
  ],
  [
    "Moisture assessment",
    "Offer a confidential housing consultation about moisture and repair options.",
    "damp",
    "I’ll talk to an adviser. Please leave the landlord out of it unless I agree.",
  ],
  [
    "Reduce irritants",
    "Identify a product or indoor exposure Elena wants to try changing.",
    "irritant",
    "I can try one change at a time and track symptoms.",
  ],
  [
    "School partnership",
    "Ask Elena to authorize coordination with the school nurse about the action plan.",
    "support",
    "I’d like to review what will be shared before signing.",
  ],
  [
    "Active play",
    "Plan for outdoor conditions and activity with Mateo’s clinical team and aunt.",
    "play",
    "He’ll be excited. We’ll check conditions before we go.",
  ],
  [
    "Report the apartment",
    "Identify the family and send a complaint to the landlord without discussion.",
    "damp",
    "I asked you not to do that. Please talk with me about safer options.",
  ],
];
const has = (i) => choices.has(i);
const support = (i) =>
  evidence().filter((o) => o.tag === actions[i][2] && asked.has(o.id));
function selectAction(i) {
  if (follow >= 0) return;
  if (has(i)) {
    choices.delete(i);
    return plan();
  }
  if (i === 6) overstep = true;
  pop(
    actions[i][0],
    say(actions[i][3]) +
      (i === 6
        ? "<p>Elena declines. Respect her boundary. Explain any applicable legal obligations with your supervisor. No report was sent.</p>" +
          next("dialog.close()", "Acknowledge and revise")
        : next("choices.add(" + i + ");plan()", "Agree on this step")),
  );
}
function plan() {
  if (follow >= 0) return review();
  if (missing().length) return board();
  show(`<small>Shared decisions · ${choices.size} / 3</small><h2>What feels manageable this week?</h2>${say("I can take on two or three things. Can we pick them together?")}
 <p>Offer each step and listen to Elena. Include at least one step tied to her documented responses. The family’s existing emergency plan and routine care continue regardless of your choices.</p>
 <div class=grid>${actions
   .map(
     ([title, desc], i) =>
       `<article><small>${
         support(i)
           .map((o) => o.title)
           .join(" · ") || "Referral or new discussion"
       }</small><h3>${title}</h3><p>${desc}</p>${btn("selectAction(" + i + ")", has(i) ? "✓ Agreed · Remove" : "Offer to Elena", has(i) ? "active" : "", choices.size >= 3 && !has(i))}</article>`,
   )
   .join("")}</div>
 <p>${choices.size < 2 ? "Agree on at least two actions." : ![...choices].some((i) => support(i).length) ? "Ask about and document a finding that supports a selected action." : "Ready for follow-up."}</p>
 ${btn("board()", "Evidence")} ${btn("follow=0;review()", "Complete visit · Day 7 →", "primary", choices.size < 2 || ![...choices].some((i) => support(i).length))}`);
}
const milestones = [7, 30, 90, 180];
const updates = [
  [
    "The clinic offers a late visit.",
    "The family reviews the written plan with the clinician.",
    "The care team reviews the symptom log.",
    "Elena schedules a plan update before next winter.",
  ],
  [
    "The pharmacy confirms a delivery option.",
    "Elena reports the refill arrived on time.",
    "A delivery fee needs another review.",
    "The family has a backup pickup arrangement.",
  ],
  [
    "A tenant adviser calls privately.",
    "Elena agrees to request a leak inspection.",
    "The source of water entry is repaired in this scenario.",
    "Elena reports the wall stayed dry through the latest storm.",
  ],
  [
    "Elena chooses one fragrance to remove.",
    "The family tracks cough alongside changes in products.",
    "The pattern still varies with weather.",
    "Elena has a routine she can sustain.",
  ],
  [
    "Elena reviews the school release.",
    "The nurse requests an updated plan with permission.",
    "School staff coordinate with the family.",
    "A new school term calls for another review.",
  ],
  [
    "The family checks activity guidance.",
    "Mateo tries a family outing.",
    "His aunt plans around warmer afternoons.",
    "The family looks for shade and checks air quality during summer.",
  ],
];
function utilization() {
  if (follow < 2)
    return "<b>Baseline · Six weeks before referral</b><p>Two ED visits. No hospital stays documented. A full six-week follow-up window is still pending.</p>";
  return `<h3>Care record · Matched time windows</h3>
 <p>Authorized records in this fictional case. Each row covers the six weeks ending on the date shown. These windows do not cover the entire visit period.</p>
 <table><tr><th>Ending</th><th>ED visits</th><th>Inpatient stays</th></tr><tr><td>Referral</td><td>2</td><td>0</td></tr><tr><td>Day 90</td><td>1</td><td>0</td></tr>${follow === 3 ? "<tr><td>Day 180</td><td>0</td><td>0</td></tr>" : ""}</table>
 <p>What can you tell the care team?</p>
 ${btn("interpret(false)", "Our plan prevented two hospital admissions.", "choice")}${btn("interpret(true)", "ED use was lower in the follow-up window. The cause remains uncertain.", "choice")}
 <div id=interpret role=status></div>`;
}
function interpret(ok) {
  $("#interpret").textContent =
    (ok ? "Yes. " : "Review the two columns. ") +
    "There were no documented inpatient stays in either comparison period. Seasonal changes, other care and chance could all affect ED visits. All plans use the same example counts.";
}
function review() {
  const day = milestones[follow];
  show(`<small>Simulated follow-up · Day ${day} / 180</small><h2>${["One week later", "A month later", "Spring review", "Late summer"][follow]}</h2><p>One fictional trajectory. Outcomes vary in practice. The model makes no prediction of admissions prevented.</p>
 <div class=grid>${[...choices].map((i) => "<article><small>" + actions[i][0] + "</small><p>" + updates[i][follow] + "</p></article>").join("")}</div>
 <section><h3>What remains open?</h3><p>${has(0) ? "Confirm that all caregivers understand the plan." : "Check whether the family has had a timely clinical review."} ${has(1) ? "Confirm ongoing affordability." : "Check for delays getting the next refill."} ${has(2) ? "Reassess after rain." : "Ask privately whether the family needs help with moisture or repairs."}</p>
 <p>${route === 1 ? "Cedar offered a dry route after the storm. In summer, reconsider heat and shade." : "The family chose indoor play after the storm. Revisit outdoor options when conditions change."}</p>
 ${overstep ? "<p>Elena declined disclosure. How could you build trust before proposing an outside referral?</p>" : ""}
 ${utilization()}<b>Track separately</b><p>Ask about emergency visits, inpatient admissions, nights with symptoms, school absences and caregiver sleep. Compare with baseline and confirm utilization with authorized records.</p></section>
 ${follow < 3 ? next("follow++;review()", "Advance to day " + milestones[follow + 1] + " →") : `<section><small>Debrief · From family to community</small><h3>Other families have reported similar concerns.</h3><p>How would you compare visits per 1,000 children, account for repeat visits and investigate patterns without identifying households? Bring one potential exposure and one protective resource to the discussion.</p><a class=btn href="../public-health/">Start The Missing Inhalers →</a> ${btn("location.reload()", "Replay visit")}</section>`}
 <details><summary>Teaching notes and resources</summary><p>Follow-up stories are scripted for each accepted action. No causal effects or probabilities were estimated. The visit assumes stable symptoms. Acute symptoms require the appropriate emergency response.</p><a href="https://www.cdc.gov/asthma/control/index.html" target=_blank>CDC · Controlling asthma ↗</a> · <a href="https://www.airnow.gov/" target=_blank>AirNow ↗</a></details>`);
}
intro();
