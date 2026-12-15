const $ = (q) => document.querySelector(q),
  main = $("main"),
  dlg = $("dialog");
let day = 0,
  trust = 50,
  steps = sites.map(() => 0),
  poor = new Set(),
  pinned = new Set(),
  fund = new Set(),
  claim = -1,
  metric = -1,
  stage = -1,
  view = 0;
const cost = () => [...fund].reduce((s, i) => s + options[i][1], 0);
const btn = (fn, label, cls = "", disabled = false) =>
  `<button class="${cls}" onclick="${fn}" ${disabled ? "disabled" : ""}>${label}</button>`;
const go = (n, t) => btn("page(" + n + ")", t, "primary");
const face = (i) =>
  `<div class=face role=img aria-label="${sites[i][3]}" style="background-position:${((i % 4) * 100) / 3}% ${i >= 4 ? 100 : 0}%"></div>`;
function reset() {
  if (confirm("Leave this attempt and clear your field notes?"))
    location.reload();
}
function page(n) {
  view = n;
  $("nav").innerHTML = n
    ? ["Map", "Population", "Evidence", "Plan", "Outcomes"]
        .map((s, i) =>
          btn(
            "page(" + (i + 1) + ")",
            s,
            i + 1 === n ? "active" : "",
            i === 4 && stage < 0,
          ),
        )
        .join("")
    : "";
  main.innerHTML =
    (n
      ? `<div class=bar><small>Arroyo · ${stage < 0 ? "Day " + Math.max(1, day) + " / 30" : ["Month 3", "Year 1", "Year 3"][stage]}</small><span>Trust ${trust}/100</span><span>$${(100 - cost()) * 1000 === 0 ? "0" : 100 - cost() + ",000"} left</span><span>${pinned.size} sources cited</span></div>`
      : "") + [intro, map, data, board, plan, outcome][n]();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function intro() {
  return `<section class=hero><div><small>Public health practice · Case 01</small><h1>The Missing<br>Inhalers</h1><p>Monday morning · San Bernardino County</p><blockquote>“More children are coming to the emergency department with asthma. Where would you start, and what would you change?”</blockquote><p>You’re the public health nurse. Compare three neighborhoods, interview residents and cite at least three sources. You have 30 days and $100,000 to propose a response.</p>${go(1, "Enter Arroyo →")} <a href="../home-visit/" style="display:inline-block;padding:12px;text-decoration:underline">Visit Elena’s apartment ↗</a> <p class=sub>One sitting · Refreshing resets the case.</p></div></section>`;
}
function map() {
  return `<div class=row><h2>Arroyo neighborhood</h2>${go(2, "Compare visit rates →")}</div><p>${stage >= 0 ? "Fieldwork closed. Review conversations below." : day >= 30 ? "Day 30 · Submit your proposal using your field notes." : "Select a location. Each question uses two days. Looking around is free."}</p>
 <div class=map>${sites.map(([name, x, y], i) => `<button aria-label="${name}" class="pin ${steps[i] ? "done" : ""}" style="left:${x}%;top:${y}%" onclick="meet(${i})">${i + 1}<span> · ${name} ${steps[i] ? "✓" : "+"}</span></button>`).join("")}</div>
 <div class=grid>${sites.map((s, i) => btn("meet(" + i + ")", i + 1 + " · " + s[0] + " · " + steps[i] + "/2", steps[i] ? "done" : "")).join("")}</div>${go(3, "Open field notes →")}`;
}
function meet(i) {
  const s = sites[i],
    k = steps[i],
    closed = stage >= 0 || day >= 30;
  dlg.innerHTML = `<div class=row><small>${s[0]} · Day ${Math.max(1, day)}</small>${btn("dlg.close()", "Close ×")}</div><div class=person>${face(i)}<div><h2 id=who>${s[3]}</h2>${s[4]}<br>${btn("readMood(" + i + ")", "Observe demeanor")}</div></div><p id=mood></p>
 <blockquote>“${s[6]}”</blockquote>${poor.has(i) ? "<p>They draw back after your request for names. You withdraw the request and agree to discuss only general patterns. Trust fell by 8.</p>" : ""}
 ${[0, 1]
   .filter((j) => j < k)
   .map(
     (j) =>
       "<em>" +
       s[7 + 2 * j] +
       "</em><blockquote>“" +
       s[8 + 2 * j] +
       "”</blockquote>",
   )
   .join("")}
 ${closed || k === 2 ? goNotes() : `<small>Ask · 2 days</small>${btn("ask(" + i + ",false)", s[7 + 2 * k], "choice")}${!k && !poor.has(i) ? btn("ask(" + i + ",true)", "Can you give me the names of affected families for my public report?", "choice") : ""}`}${k && !closed && k < 2 ? goNotes() : ""}`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = dlg.scrollHeight;
}
function goNotes() {
  return btn("dlg.close();page(3)", "Review evidence →", "primary");
}
function readMood(i) {
  $("#mood").textContent = sites[i][5];
}
function ask(i, bad) {
  if (day >= 30 || stage >= 0) return;
  day = Math.min(30, day + 2);
  if (bad) {
    poor.add(i);
    trust -= 8;
  } else {
    steps[i]++;
    trust += i === 2 || i === 6 ? 4 : 1;
  }
  trust = Math.max(0, Math.min(100, trust));
  const y = scrollY;
  page(1);
  scrollTo(0, y);
  meet(i);
}
const rows = [
  ["Arroyo", 1000, 18, 30],
  ["Citrus", 3000, 36, 39],
  ["Summit", 2000, 22, 22],
];
function data() {
  return `<h2>Which neighborhood changed most?</h2><p>Asthma ED visits among children aged 5–14. Same quarter one year apart. Child populations held constant in this exercise.</p>
 <section><table><tr><th>Area</th><th>Children</th><th>Prior visits</th><th>Now</th></tr>${rows.map((r) => "<tr>" + r.map((x) => "<td>" + x + "</td>").join("") + "</tr>").join("")}</table><h3>Visits per 1,000 children</h3><p>Visits ÷ children × 1,000. A child can visit more than once.</p>${rows.map(([name, p, a, b]) => `<strong>${name}</strong> · ${(a * 1000) / p} → ${(b * 1000) / p}<div class=meter style="width:${((a * 1000) / p) * 3}%;background:#698088"></div><div class=meter style="width:${((b * 1000) / p) * 3}%"></div>`).join("")}<p>Gray shows the prior quarter one year ago. Mint shows the current quarter.</p></section>
 <h3>Where would you prioritize investigation?</h3>${rows.map(([s], i) => btn("compare(" + i + ")", s)).join(" ")}<p id=reason role=status></p>${go(1, "Explore Arroyo")} ${go(3, "Review field notes")}`;
}
function compare(i) {
  $("#reason").textContent =
    (i === 0 ? "Yes. " : "Look again at the denominators. ") +
    "Arroyo rose by 12 visits per 1,000. Citrus had more visits but rose by only one per 1,000. These counts cannot establish a cause.";
}
function board() {
  return `<h2>Community health record</h2><p>Select at least three independent sources for your proposal. Weigh what each person observed against what remains uncertain.</p>
 <section><small>Population record</small><h3>Arroyo · 18 → 30 visits per 1,000</h3>Same quarter, one year apart. ${go(2, "Compare areas")}</section>
 <div class=grid>${sites.map((s, i) => (!steps[i] ? "" : `<article><small>${s[11]}</small><h3>${s[3]} · ${s[4]}</h3><p>${s[8]}</p>${steps[i] > 1 ? "<p>" + s[10] + "</p>" : btn("meet(" + i + ")", "Return to source")}${toggle("pinned", i, "Cite this source")}</article>`)).join("")}</div>
 ${!steps.some(Boolean) ? "<p>No interviews recorded yet. Ask a question on the map.</p>" : ""}
 ${go(1, "Return to map")} ${go(4, "Draft proposal →")}`;
}
function toggle(name, i, label, sub = "") {
  const checked = (name === "fund" ? fund : pinned).has(i);
  return `<label><input type=checkbox ${checked ? "checked" : ""} ${stage >= 0 || (name === "fund" && !checked && cost() + options[i][1] > 100) ? "disabled" : ""} onchange="change(${name},${i})"><span>${label}<div class=sub>${sub}</div></span></label>`;
}
function change(set, i) {
  if (stage >= 0) return;
  set.has(i) ? set.delete(i) : set.add(i);
  const y = scrollY;
  page(view);
  scrollTo(0, y);
  main
    .querySelectorAll("input[type=checkbox]")
    [set === fund ? i : steps.slice(0, i).filter(Boolean).length]?.focus({
      preventScroll: true,
    });
}
const claims = [
  "Freight traffic caused the entire increase.",
  "Access barriers and housing conditions warrant investigation alongside other exposures.",
  "Families chose to skip care. Education alone will solve the problem.",
];
const metrics = [
  "Total flyers distributed",
  "Quarterly asthma ED visits per 1,000 children by neighborhood",
  "Number of interviews conducted",
];
function radios(list, name, current) {
  return list
    .map(
      (v, i) =>
        `<label><input type=radio name=${name} ${stage >= 0 ? "disabled" : ""} ${current === i ? "checked" : ""} onchange="${name}=${i};ready()">${v}</label>`,
    )
    .join("");
}
function plan() {
  return `<h2>Brief the county board</h2><section><h3>What does the evidence support?</h3>${radios(claims, "claim", claim)}<h3>How will you assess health outcomes?</h3>${radios(metrics, "metric", metric)}</section>
 <h3>Allocate $100,000</h3><p>Unspent funds stay in reserve. Each program lists matching sources from your citations. Check that their testimony supports your reasoning.</p>
 <section>${options
   .map(([s, c, ids, , , desc], i) =>
     toggle(
       "fund",
       i,
       s + " · $" + c + ",000",
       desc +
         " • " +
         (ids
           .filter((k) => pinned.has(k))
           .map((k) => sites[k][3])
           .join(", ") || "No matching citation"),
     ),
   )
   .join("")}</section>
 <div class="row sticky">${go(3, "Evidence (" + pinned.size + ")")}<b>$${((100 - cost()) * 1000).toLocaleString("en-US")} left</b>${stage >= 0 ? go(5, "View results") : btn("submitPlan()", "Submit plan →", "primary", !!missing())}<span class=sub id=missing>${stage < 0 ? missing() : "Submitted"}</span></div>`;
}
function missing() {
  return pinned.size < 3
    ? "Cite three sources in Evidence."
    : claim < 0 || metric < 0
      ? "Choose a conclusion and a measure."
      : !fund.size
        ? "Fund at least one program."
        : "";
}
function ready() {
  $("#missing").textContent = missing();
  $(".sticky button.primary:last-of-type").disabled = !!missing();
}
function submitPlan() {
  if (
    !missing() &&
    confirm(
      "Close fieldwork and commit this budget? You can replay after seeing the outcomes.",
    )
  ) {
    day = 30;
    stage = 0;
    page(5);
  }
}
function outcome() {
  const has = (i) => fund.has(i),
    chosen = [...fund],
    backed = (i) => options[i][2].some((k) => pinned.has(k));
  const reach = Math.min(100, trust + (has(0) ? 15 : 0) + (has(3) ? 8 : 0));
  const access = chosen.reduce(
    (v, i) => v + options[i][3] * (backed(i) ? 1 : 0.6),
    0,
  );
  const housing = (has(8) ? (has(4) ? 9 : 5) : 0) * (backed(8) ? 1 : 0.6);
  const effects = [0.35, 1, 0.75],
    repairs = [0, 0.7, 1];
  const projected = effects.map((e, k) =>
    Math.round(30 - ((access * e + housing * repairs[k]) * reach) / 100),
  );
  const now = projected[stage],
    labels = ["Month 3", "Year 1", "Year 3"];
  const unsupported = chosen
    .filter((i) => !backed(i))
    .map((i) => options[i][0]);
  return `<small>Simulated follow-up · ${labels[stage]}</small><h2>What changed for families?</h2><p>Illustrative outcomes from a teaching model. These are not forecasts or observed effects.</p>
 <div class=grid><article><small>Arroyo visits / 1,000</small><h2>30 → ${now}</h2>Quarterly asthma ED visits</article><article><small>Gap with Summit</small><h2>19 → ${now - 11}</h2>Visits per 1,000 above the comparison area</article><article><small>Program reach</small><h2>${reach}%</h2>Modeled share of eligible households reached</article></div>
 <section>${[30, ...projected.slice(0, stage + 1)].map((v, i) => `${["Baseline", ...labels][i]} · ${v}<div class=meter style="width:${v * 3}%"></div>`).join("")}
 <blockquote>“${has(6) ? "I could get the refill delivered this time." : has(5) ? "I can get to the pharmacy after work now." : has(3) ? "Someone called to help me arrange a visit." : "I still have to find a way to get to the pharmacy."} ${has(8) && stage > 0 ? "The roof was finally repaired." : "When it rains I still check the bedroom wall."}”</blockquote><em>Elena · Fictional follow-up</em></section>
 <h3>Board feedback</h3>
 <p>${claim === 1 ? "Your conclusion leaves room for multiple explanations." : "Your conclusion goes beyond the evidence. Neither intent nor a single pollution source can be inferred from visit counts."} ${metric === 1 ? "A population rate lets you compare neighborhoods." : "Your indicator measures activity. Include ED visits per 1,000 children to evaluate health outcomes."}</p>
 <p>${unsupported.length ? "Seek local evidence for " + unsupported.join(", ") + "." : "Each program has a related source. Verify the relevant barrier with residents before rollout."} ${poor.size ? "Requests for names strained trust. Use de-identified totals and obtain consent." : "You protected privacy during interviews."}</p>
 <p>${has(7) ? "The air study provides local monitoring. It does not prove causation." : "Local air exposure remains uncertain."} ${has(8) && !has(4) ? "The repair fund lacked a systematic way to prioritize homes." : ""} ${!has(0) ? "Schedule a public report-back with residents." : ""}</p>
 ${stage === 2 ? "<h3>Case complete</h3><p>One-time access funding tapers off. Which services would you sustain? What would you ask families before the next budget cycle?</p>" + btn("reset()", "Replay case", "primary") : btn("stage++;page(5)", "Advance to " + labels[stage + 1] + " →", "primary")} ${go(4, "Review plan")}
 <details><summary>Model assumptions & learning references</summary><p>All numbers are invented for discussion. Trust starts at 50, rises with respectful questions and falls by eight per request for names. Listening adds 15 points to reach and community health workers add eight. Reach is capped at 100%. Programs without a related citation receive 60% of their assumed effect.</p>
 <p>Access points · ${access.toFixed(1)}. Outreach, school, health workers, shuttle, pharmacy and advocacy contribute 1, 3, 5, 3, 5 and 2 respectively. Repairs contribute five points, or nine with assessment. Inspections and monitoring alone avert no visits.</p><p>Subtract reach times the weighted points from 30 and round. Access weights are 35%, 100%, 75%. Repair weights are 0%, 70%, 100%. Summit remains at 11. The model excludes seasonality and random variation. Interview stories illustrate possibilities.</p>
 <a href="https://www.cdc.gov/asthma/" target="_blank">CDC · Asthma ↗</a> · <a href="https://www.cdc.gov/program-evaluation/" target="_blank">CDC · Program evaluation ↗</a></details>`;
}
page(0);
