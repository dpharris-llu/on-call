const $ = (s) => document.querySelector(s),
  main = $("main");
const jump = (h, t, primary = false) =>
  `<a href="#${h}" class="btn ${primary ? "primary" : ""}">${t}</a>`;
const button = (f, t, c = "") =>
  `<button onclick="${f}" class="${c}">${t}</button>`;
const flag = new Set(),
  log = [],
  visited = new Set();
function show(html) {
  main.innerHTML = html;
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
const stations = [
  [
    16,
    73,
    "Specimen receiving",
    "Barcode reader",
    "A specimen label and an electronic request must point to the same person. A scan can retrieve the record. People still have to resolve discrepancies.",
    "Choose the record that matches the referral.",
    "receive",
  ],
  [
    13,
    25,
    "Hematology",
    "Blood cell analyzer",
    "A whole blood sample can tell us how many cells are present, how large they are and how much hemoglobin they contain. An instrument flag needs human review.",
    "Compare a blood count with its reference intervals.",
    "cbc",
  ],
  [
    49,
    27,
    "Clinical chemistry",
    "Automated assay platform",
    "A serum sample can be used to measure ferritin, a protein that helps us understand stored iron. Interpret it in clinical context.",
    "Review a quality alert before accepting a result.",
    "chem",
  ],
  [
    89,
    15,
    "Transfusion service",
    "Monitored refrigerator",
    "Blood components are tracked individually. A temperature alert calls for review by qualified blood bank staff.",
    "Review a simulated alarm and protect inventory.",
    "bank",
  ],
  [
    77,
    37,
    "Anatomic pathology",
    "Digital slide scanner",
    "A pathologist compares the appearance of tissue with its microscopic architecture and clinical history. A scanner creates a digital image for review.",
    "Compare an excised specimen and tissue section.",
    "tissue",
  ],
  [
    68,
    60,
    "Microscopy",
    "Binocular microscope",
    "A prepared blood film allows individual cells to be examined. Compare shape and central pallor with the automated report.",
    "Adjust the image and mark a cell.",
    "scope",
  ],
];
function home() {
  show(`<section class=hero><div><small>Pathology & laboratory medicine</small><h1>Inside the lab</h1><p>A student who used to run three miles now stops to rest on the stairs. What can the lab tell her care team?</p><div class=tools>${jump("case", "Open the case →", true)}${jump("tour", "Tour the lab")}</div></div></section>
 <div class=grid>${[
   [
     "scope",
     "01 · Student",
     "Try the microscope",
     "Examine a real blood film and find a cell.",
   ],
   [
     "tissue",
     "02 · Pathologist",
     "From tissue to slide",
     "Explore a second case in surgical pathology.",
   ],
   [
     "director",
     "03 · Lab director",
     "Lead the quality huddle",
     "Decide which service needs attention first.",
   ],
 ]
   .map(
     ([h, k, t, p]) =>
       `<article><small>${k}</small><h3>${t}</h3><p>${p}</p>${jump(h, "Enter →")}</article>`,
   )
   .join("")}</div>
 <p>Use the activities in any order. The patient case takes you through a complete review. Your progress lasts until you refresh. ${jump("careers", "Explore careers")}</p>`);
}
function tour(i) {
  show(
    `<div class=row><div><small>Laboratory tour · ${visited.size} / 6 stations</small><h2>Follow a specimen</h2></div>${jump("case", "Patient case")}</div><div class=scene role=group aria-label="Illustrated laboratory">${stations.map(([x, y, t], j) => `<button class=pin style="left:${x}%;top:${y}%" aria-label="${t}" onclick="station(${j})">${j + 1}<span> · ${t}</span></button>`).join("")}</div><div class=tools>${stations.map((s, j) => button("station(" + j + ")", (visited.has(j) ? "✓ " : "") + (j + 1) + " · " + s[2])).join("")}</div><div id=station></div>`,
  );
}
function station(i) {
  visited.add(i);
  tour();
  const [x, y, t, e, d, a, h] = stations[i];
  $("#station").innerHTML =
    `<section class=work><div class=equipment style="background-position:${x}% ${y}%"></div><div><small>${t}</small><h3>${e}</h3><p>${d}</p>${jump(h, a, true)}</div></section>`;
  $("#station").scrollIntoView({ block: "nearest" });
}
const steps = ["receive", "cbc", "blood", "chem", "report"];
const titles = [
  "Check identity",
  "Read the CBC",
  "Examine the film",
  "Verify ferritin",
  "Consult the team",
];
function brief() {
  show(`<small>Case 01 · Hematopathology consult</small><h2>Why is Maya so tired?</h2><div class=work><section><small>Outpatient referral · Maya Park, 20</small><h3>“I thought I was just out of shape.”</h3><p>Maya used to run before class. For two months she’s been exhausted, especially on stairs. She has also mentioned unusually heavy periods to her clinician.</p><p>The clinician orders a complete blood count (CBC), a blood film review and ferritin. The team wants to know whether anemia could explain her symptoms.</p><div class=feedback>You’re shadowing the lab team. Review fictional records, examine an illustrative slide and draft a message for a pathologist to check. No real results are issued.</div>${jump(steps.find((k) => !flag.has(k)) || "debrief", steps.some((k) => flag.has(k)) ? "Continue →" : "Receive specimens →", true)}</section>
 <aside><small>Case record · ${steps.filter((k) => flag.has(k)).length} / 5</small>${steps.map((k, i) => "<p>" + (flag.has(k) ? "✓ " : "○ ") + titles[i] + "</p>").join("")}<p>Reference intervals belong to this fictional lab. Teaching images come from separate published examples.</p>${jump("tour", "Lab tour")}</aside></div>`);
}
const questions = {
  receive: [
    "Match the request",
    "Maya Park · Patient MP-4072 · Accession H-214. Choose the matching record for review. Two similar identifiers have been flagged.",
    [
      "Maya Park · MP-4027 · H-214",
      "Maya Park · MP-4072 · H-214",
      "Mina Park · MP-4072 · H-214",
    ],
    1,
    "The name, patient identifier and accession agree. The other records stay on hold for authorized resolution.",
    "A similar name or a transposed digit can send a result to the wrong chart. Compare all three fields.",
    "cbc",
  ],
  cbc: [
    "Interpret the complete blood count",
    "Which description fits the red cell results?",
    [
      "Anemia with small red cells",
      "Anemia with large red cells",
      "Typical red cell size and hemoglobin",
    ],
    0,
    "Hemoglobin is low and the mean cell volume (MCV) is below range. This is a microcytic anemia pattern. Review the film for additional clues.",
    "Compare both hemoglobin and MCV to the supplied ranges. RDW describes variation in red cell size.",
    "scope",
  ],
  chem: [
    "A quality flag interrupts review",
    "Ferritin is on hold. The quality control result falls outside this laboratory’s assigned range. How should the team handle the pending result?",
    [
      "Accept it because it fits the CBC",
      "Replace the result with the lower reference limit",
      "Keep the result on hold and request an authorized quality review",
    ],
    2,
    "The supervisor documented resolution and accepted a new run. The verified ferritin is 6 ng/mL. The local interval is 15–150 ng/mL. This supports depleted iron stores.",
    "A plausible result still needs a valid run. The team must resolve the quality issue before reporting.",
    "report",
  ],
  report: [
    "Draft the pathologist’s comment",
    "Which message distinguishes what the results support from what still needs investigation?",
    [
      "The anemia proves menstrual blood loss is the only cause.",
      "The findings support iron deficiency anemia. Evaluate the underlying cause with Maya and arrange follow-up.",
      "Normal platelet count rules out anemia.",
    ],
    1,
    "The care team can discuss blood loss, nutrition and other relevant history with Maya. Her heavy periods are an important clue. The lab alone cannot establish the source.",
    "Separate the laboratory pattern from its cause. The platelet count does not determine whether Maya is anemic.",
    "debrief",
  ],
  bank: [
    "A storage alarm at shift change",
    "The dashboard shows a temperature excursion with an uncertain duration. What needs to happen before anyone relies on the affected inventory?",
    [
      "Continue routine availability because the door is now closed",
      "Flag affected inventory for a hold and alert the transfusion service supervisor under local policy",
      "Decide all products must be discarded without review",
    ],
    1,
    "Qualified staff need a documented assessment of the excursion and the affected products. The director reviews the response and the audit trail.",
    "A current reading cannot reconstruct the entire event. Escalate under the service’s approved procedure.",
    "director",
  ],
  director: [
    "Which service needs attention?",
    "Three services report identification issues this month. Which has the highest proportion of affected accessions?",
    ["Clinic A · 12 of 3,000", "Clinic B · 8 of 400", "Clinic C · 15 of 5,000"],
    1,
    "B has 20 events per 1,000 accessions, compared with 4 at A and 3 at C. Check the definitions, reporting completeness and workflow with staff before attributing cause.",
    "Compare the number of events divided by the number of accessions. Volume alone can be misleading.",
    "huddle",
  ],
  huddle: [
    "Lead the next huddle",
    "Staff describe interruptions at intake. What improvement plan would you support?",
    [
      "Invite staff to map interruptions, pilot a change and track identification events per 1,000 alongside delays",
      "Rank individual staff by raw incident counts",
      "Track speed alone and stop collecting identification concerns",
    ],
    0,
    "In the fictional pilot, events fall from 8/400 to 4/500. That’s 20 to 8 per 1,000. Median wait rises from 6 to 11 minutes. The team needs to investigate the delay and keep monitoring both measures.",
    "A useful project measures safety and unintended effects. Reporting differences can distort staff comparisons.",
    "tour",
  ],
  tissue: [
    "The lump under the skin",
    "A second fictional patient had a slow-growing thigh lump removed. The pathologist describes mature fat cells without significant atypia in the reviewed sections. Which explanation best conveys the signed interpretation of lipoma?",
    [
      "A benign growth of fat cells",
      "A confirmed malignant tumor",
      "An iron storage disorder",
    ],
    0,
    "The signed report describes a benign fatty tumor. Interpretation depends on the complete case and representative sections. These two photographs illustrate different specimens.",
    "Lipoma refers to a benign fatty tumor. Color or a single image cannot establish that diagnosis.",
    "histology",
  ],
};
const cbc = `<table><tr><th>Test</th><th>Result</th><th>Lab interval</th></tr><tr><td>Hemoglobin</td><td><b>9.4 ↓</b></td><td>12–16 g/dL</td></tr><tr><td>MCV</td><td><b>70 ↓</b></td><td>80–100 fL</td></tr><tr><td>RDW</td><td><b>18 ↑</b></td><td>11–15%</td></tr><tr><td>Platelets</td><td>305</td><td>150–450 × 10⁹/L</td></tr></table>`;
function display(k) {
  return {
    receive:
      "<small>Specimen receiving · H-214</small><h3>Requisition</h3><p>Maya Park · MP-4072</p><hr><p>01　Whole blood · CBC and film</p><p>02　Serum · Ferritin</p><p class=nano>Simulation labels only. No clinical identifiers.</p>",
    cbc:
      "<small>Hematology · Valid controls</small><h3>H-214 · Review flag</h3>" +
      cbc +
      "<p>MCV measures average red cell size. RDW describes how much cell size varies.</p>",
    chem:
      "<small>Clinical chemistry · QC alert</small><h3 id=status>H-214 · Held</h3><p>Control interval · 90–110 arbitrary units</p>" +
      [97, 101, 99, 124]
        .map(
          (v, i) =>
            "Run " +
            (i + 1) +
            " · " +
            v +
            '<div class=track><div style="width:' +
            v / 1.4 +
            "%;background:" +
            (v > 110 ? "#ff997d" : "#8ee3d2") +
            '"></div></div>',
        )
        .join("") +
      "<p>Control readings check the run. These are separate from Maya’s ferritin result.</p>",
    report:
      "<small>Verified results · H-214</small>" +
      cbc +
      "<p>Blood film · prominent central pallor and variable cell size.</p><p>Ferritin · 6 ng/mL ↓ (15–150)</p>",
    bank: '<small>Transfusion service · Separate scenario</small><div class=equipment style="background-position:98% 0"></div><h3>Storage alert</h3>Review pending · Temperature history incomplete',
    director:
      "<small>Quality dashboard</small><h3>Identification events</h3><p>Each accession represents a lab request. Calculate events per 1,000 accessions to compare sites.</p>" +
      button("document.getElementById('calc').hidden=false", "Show formula") +
      "<p id=calc hidden>Events ÷ accessions × 1,000</p>",
    huddle:
      "<small>Clinic B · Review</small><h3>20 per 1,000</h3><p>Median wait · 6 minutes</p><p>“At the busiest times I’m answering calls while checking the patient record.”</p>",
    tissue:
      '<small>Surgical pathology · Case 02</small><h3>Specimen archive</h3><details><summary>Show excised tissue photograph · Graphic medical content</summary><img src="gross.jpg" alt="Excised thigh lipoma with attached skin"><p>David Burgess · CC BY-SA 4.0</p></details><img src="tissue.jpg" alt="Microscopic view of fatty tissue"><p class=nano>Hyeree Kim and colleagues · CC BY 4.0</p>' +
      jump("histology", "Inspect slide"),
  }[k];
}
function quiz(k) {
  const [t, q, a] = questions[k];
  if (k === "report" && !steps.slice(0, 4).every((s) => flag.has(s)))
    return brief();
  show(
    `<small>${steps.includes(k) ? "Maya Park · Case 01" : "Independent station"}</small><h2>${t}</h2><div class=work><section>${display(k)}</section><aside><h3>Your decision</h3><p>${q}</p><div id=options>${a.map((x, i) => button("answer('" + k + "'," + i + ")", x, "choice")).join("")}</div><div id=feedback role=status></div></aside></div>${jump("case", "Case record")} ${jump("tour", "Lab tour")}`,
  );

  if (k === "cbc" || k === "chem") {
    const blood = k === "cbc";
    const names = blood
      ? ["Hemoglobin", "MCV", "RDW", "Platelets"]
      : ["Run 1", "Run 2", "Run 3", "Run 4"];
    const picked = new Set();
    const panel = document.createElement("div");
    panel.innerHTML =
      "<b>" +
      (blood
        ? "Flag every value outside its interval."
        : "Select the control run outside the interval.") +
      "</b><div class=tools>" +
      names
        .map(
          (v, i) =>
            '<button aria-pressed=false data-item="' +
            i +
            '">' +
            v +
            "</button>",
        )
        .join("") +
      "</div><button class=verify>Review flags</button><p role=status id=message></p>";
    $("section").append(panel);
    const choices = [...document.querySelectorAll("#options button")];
    choices.forEach((b) => (b.disabled = true));
    panel.querySelectorAll("[data-item]").forEach(
      (b) =>
        (b.onclick = () => {
          const n = +b.dataset.item;
          if (picked.has(n)) picked.delete(n);
          else picked.add(n);
          b.setAttribute("aria-pressed", picked.has(n));
          b.classList.toggle("selected", picked.has(n));
          $("#message").textContent = "";
        }),
    );
    $(".verify").onclick = () => {
      if ([...picked].sort().join() !== (blood ? "0,1,2" : "3")) {
        $("#message").textContent = blood
          ? "Check both ends of each interval. A value can be high or low."
          : "Look for a reading below 90 or above 110.";
        log.push(k);
        return;
      }
      panel.innerHTML =
        "<div class=feedback>✓ " +
        (blood
          ? "Two low results and one high result flagged."
          : "Run 4 exceeds the upper bound. The patient result stays on hold.") +
        "</div>";
      choices.forEach((b) => (b.disabled = false));
      $("#options").scrollIntoView({ block: "nearest" });
    };
  }
}
function answer(k, i) {
  const [, , a, right, yes, no, to] = questions[k],
    ok = i === right;
  if (!ok) log.push(k);
  if (ok) {
    flag.add(k);
    $("#options").innerHTML = "<b>✓ " + a[i] + "</b>";
    if (k === "chem")
      $("#status").textContent = "H-214 · Verified after review";
  }
  const dest =
    ok && to === "report" && steps.slice(0, 4).some((x) => !flag.has(x))
      ? "case"
      : to;
  $("#feedback").innerHTML =
    '<div class="feedback ' +
    (ok ? "" : "warn") +
    '">' +
    (ok ? yes : no) +
    "</div>" +
    (ok
      ? jump(
          dest,
          {
            cbc: "Open analyzer",
            scope: "Examine film",
            report: "Draft comment",
            debrief: "Debrief",
            director: "Quality huddle",
            huddle: "Plan a response",
            tour: "Return to lab",
            histology: "View tissue",
            case: "Continue case",
          }[dest] + " →",
          true,
        )
      : "");
  $("#feedback").scrollIntoView({ block: "nearest" });
}
function debrief() {
  if (!steps.every((k) => flag.has(k))) return brief();
  show(`<small>Case complete · H-214</small><h2>From a blood count to a care plan</h2><section><h3>What Maya hears</h3><p>“Your blood has less hemoglobin than expected. That can help explain why stairs feel harder. Your results suggest your iron stores are low. Let’s talk about what might be causing that and what happens next.”</p><p>What would you want to know about Maya’s history before drawing conclusions about the cause?</p></section>
 <div class=grid>${titles.map((t, i) => "<article><small>✓ " + t + "</small><p>" + ["Matched the patient record to the order.", "Identified low hemoglobin and small red cells.", "Focused the slide and marked the teaching target.", "Held an invalid run for quality review.", "Distinguished evidence of iron deficiency from its cause."][i] + "</p></article>").join("")}</div>
 <p>Practice decisions revisited · ${log.filter((k) => steps.includes(k)).length}. This is formative feedback. It does not establish equipment competency.</p>
 ${jump("director", "Take the director’s chair →", true)} ${jump("tissue", "Try surgical pathology")} ${jump("careers", "Meet the team")}`);
}
function careers() {
  show(`<small>A Day in the Life of… · Laboratory medicine</small><h2>Who makes a result trustworthy?</h2><p>Follow one patient across the team. Try the part of the job that interests you, then compare how each person contributes.</p>
 <div class=grid>${[
   [
     "Specimen processor",
     "I match requests with specimens and flag conflicting identifiers.",
     "Explore medical terminology and entry-level lab support training.",
     "receive",
   ],
   [
     "Clinical laboratory scientist",
     "I evaluate instrument data, review blood films and investigate quality flags.",
     "Explore a clinical laboratory science degree, clinical training and California licensure.",
     "cbc",
   ],
   [
     "Histotechnologist",
     "I help create tissue slides so the pathologist can see the structure of cells.",
     "Explore histotechnology programs and certification pathways.",
     "histology",
   ],
   [
     "Pathologist",
     "I’m a physician who interprets laboratory findings and tissue changes in the context of a patient’s history.",
     "Explore college prerequisites, medical school and pathology residency.",
     "tissue",
   ],
   [
     "Transfusion service scientist",
     "I help protect patients by reviewing component records and responding to quality alerts.",
     "Explore laboratory science and further blood banking experience.",
     "bank",
   ],
   [
     "Laboratory director",
     "I oversee quality, help resolve unusual results and work with teams to improve safety.",
     "This is a senior role. Qualifications depend on the laboratory, testing and jurisdiction.",
     "director",
   ],
 ]
   .map(
     ([t, d, r, k]) =>
       "<article><small>" +
       t +
       "</small><h3>" +
       d +
       "</h3><p>" +
       r +
       "</p>" +
       jump(k, "Try my station →") +
       "</article>",
   )
   .join("")}</div>
 <div class=tools><a href="https://alliedhealth.llu.edu/academics/clinical-laboratory-science-bs">LLU · Clinical Laboratory Science BS ↗</a><a href="https://medicine.llu.edu/academics/medical-student-education/medicine-specialty-advising/pathology">LLU · Pathology career advising ↗</a><a href="../careers/#role/4">Shadow Eli in the Career Center →</a><a href="../">All On Call shifts</a></div>`);
}
function sources() {
  show(`<small>Teaching notes</small><h2>Specimens & sources</h2><section><h3>Microscopy and tissue</h3>
 <p><a href="https://commons.wikimedia.org/wiki/File:Iron_deficiency_anemia.jpg">Iron deficiency anemia</a> · E. Uthman, MD. Resized JPEG, presented with simulated optics. Image and image adaptations under <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>.</p>
 <p><a href="https://commons.wikimedia.org/wiki/File:Histopathology_of_lipoma.jpg">Histopathology of lipoma</a> · Hyeree Kim, Sang Hyun Cho, Jeong Deuk Lee and Hei Sung Kim. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Display includes simulated optics.</p>
 <p><a href="https://commons.wikimedia.org/wiki/File:Lipoma_from_thigh.jpg">Lipoma from thigh</a> · David Burgess. Unmodified original under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
 <p>These images come from separate published cases. The room is an AI illustration. All patients, console readings and quality events in the simulation are fictional.</p></section>
 <section><h3>Clinical reading</h3><div class=tools><a href="https://medlineplus.gov/lab-tests/ferritin-blood-test/">MedlinePlus · Ferritin</a><a href="https://medlineplus.gov/lab-tests/red-blood-cell-rbc-indices/">MedlinePlus · Red cell indices</a><a href="https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/pathology-reports-fact-sheet">NCI · Surgical pathology reports</a></div>
 <p>Faculty prompt · What could go wrong between the patient and the report? Ask students to identify one check that prevents an error and one decision that requires judgment.</p>
 <p>Digital zoom changes display scale only. Focus and brightness are simulated on a flat picture. No calibrated measurements, real analyzer controls or clinical validation are provided. Use local procedures and supervised training for physical equipment.</p></section>${jump("tour", "Lab tour")}`);
}
function render() {
  const k = location.hash.slice(1);
  if (k === "scope" || k === "histology") return scope(k);
  if (Object.hasOwn(questions, k)) return quiz(k);
  const pages = {
    tour,
    case: brief,
    debrief,
    careers,
    sources,
    blood: () => scope("scope"),
  };
  if (Object.hasOwn(pages, k)) return pages[k]();
  home();
}
