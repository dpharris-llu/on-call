// Fictional teaching encounter. Keep dialogue in memory for this visit.
const consult = [
  [
    "How has this changed your day?",
    "My friends take the stairs to study together. I wait for the elevator and make excuses. I miss running with them.",
  ],
  [
    "Have you noticed any bleeding?",
    "My periods last eight days. The first few days are so heavy that I plan class around bathroom breaks.",
  ],
  [
    "Have your eating habits changed?",
    "I keep a cup of ice beside my books. I chew through it every night. Does that count?",
  ],
  [
    "Has anyone in your family had anemia?",
    "No one I know of. My mom asked me that too.",
  ],
];
const prompts = [
  ["What would you like to ask Maya?", ...consult.map((c) => c[0])],
  [
    "What do you see in the red cells?",
    "Many have unusually large pale centers.",
    "I see dense spheres without pale centers.",
    "I can diagnose iron deficiency from this film alone.",
  ],
  [
    "Which result best reflects iron stores?",
    "Ferritin • 6 ng/mL",
    "MCV • 70 fL",
    "RDW • 18%",
  ],
  [
    "Maya asks why her oxygen reading looks fine.",
    "Your blood carries less oxygen even though the hemoglobin you have is almost fully loaded.",
    "A reading of 99% means your blood carries as much oxygen as it always did.",
    "Your lungs must be struggling to absorb oxygen.",
  ],
];
const guidance = [
  [],
  [
    "Yes. That broad central pallor suggests less hemoglobin in each cell. What else could give us small, pale cells?",
    "Look again at a pale center and compare it with the rim. A spherocyte would lose that pale center. Here the pale centers are wide.",
    "Hold that thought. Thalassemia can also give us small, pale cells. Let’s look for independent evidence of depleted stores.",
  ],
  [
    "Exactly. Ferritin of 6 supports depleted iron stores. Heavy periods could explain the loss. We still need to understand the bleeding and consider other contributors.",
    "MCV tells us average size. Both thalassemia and iron deficiency can lower it. Which marker measures stored iron?",
    "RDW tells us how much cell size varies. It can rise with iron deficiency, but it cannot tell us how full the stores are. Try again.",
  ],
  [
    "That connects her symptoms to the physiology. Let’s make sure we’ve heard what matters to her.",
    "Imagine two buses, one with half the seats. Both are full. Could they carry the same number of people? Try again.",
    "We have no evidence of impaired loading here. Think about how much hemoglobin is available to carry oxygen.",
  ],
];
let visit;
const chenTranscript = "Good morning. I’m Dr. Chen, your attending pathologist. Today, I’d like you to meet Maya. She’s a 20-year-old collegiate runner who has been experiencing progressive fatigue. Before we look at her laboratory results, what would you like to know?";
function showBriefing(){
  $("page").innerHTML = `<div class="row"><small>Morning rounds　 /　 Pathology</small>
  <div class=push>${btn("Skip to interview →","interviewMaya()")}</div></div>
  <video id="briefing" poster="chen.jpg" controls playsinline aria-label="Dr. Chen introduces Maya" style="display:block;width:100%;max-height:66vh;margin:16px auto;border-radius:16px;background:black">
  <source src="maya-intro.mp4" type="video/mp4">
  <track kind="captions" src="maya-intro.vtt" srclang="en" label="English" default>
  </video><div class=row><strong>Dr. Chen · Attending pathologist</strong>
  <span class=push id=handoff role=status>Maya’s interview follows the introduction.</span></div>
  <details id=spoken><summary>Read the introduction</summary><p>${chenTranscript}</p></details>`;
  scrollTo(0,0);
  const clip=$("briefing");
  clip.onended=interviewMaya;
  clip.play().catch(()=>{
    if(!clip.isConnected)return;
    $("spoken").open=true;
    $("handoff").textContent="Press play or skip to the interview.";
  });
}
function interviewMaya(){
  const clip=$("briefing");
  if(!clip)return;
  clip.onended=null;
  clip.pause();
  sessionScene();
  scrollTo(0,0);
  document.querySelector(".choices button")?.focus({preventScroll:true});
}
function startVisit(audition=false) {
  history.replaceState(null, "", "#rounds");
  visit = {
    stage: 0, audition,
    asked: [],
    miss: [],
    log: [
      [
        "Dr. Chen",
        audition ? "Good morning. I’m Dr. Chen. Maya used to run five miles. Now she stops halfway up the library stairs. Before we open her chart, what would you like to ask her?" : chenTranscript,
      ],
    ],
  };
  if (!audition) return showBriefing();
  sessionScene();
  speak(0);
}
function speak(n) {
  let audio = $("voice");
  audio.src = n===0 ? introSource() : "chen" + n + ".mp3?v=kokoro1";
  audio.play().catch(() => {});
}
function sessionScene() {
  let { stage: s, log, asked, ready, miss } = visit;
  let media =
    s === 3
      ? '<video controls playsinline preload="metadata" src="oxygen.mp4?v=kokoro1" aria-label="Oxygen transport with narration and open captions"></video>'
      : s === 1
        ? film(0)
        : s === 2
          ? "<div class=chartnote><small>Maya Park　/　20 years</small><h2>Laboratory report</h2>" +
            [
              "Hemoglobin|9.4 g/dL|12–16",
              "MCV|70 fL|80–100",
              "RDW|18%|11.5–14.5",
              "Ferritin|6 ng/mL|20–150",
            ]
              .map((r) => {
                let [a, b, c] = r.split("|");
                return `<p>${a} <strong>${b}</strong> ${c}</p>`;
              })
              .join("") +
            "<small>Illustrative reference intervals at right</small></div>"
          : '<div style="overflow:hidden;border-radius:16px"><img src="rounds.jpg?v=chen2" style="transform:scale(1.7);transform-origin:100% 25%" alt="Maya at her consultation"></div>';
  let k = s > 3 ? s - 1 : s;
  let menu =
    s === 5
      ? `<h2>After rounds</h2><p>${miss.length ? "Revisit " + miss.map((i) => ["", "cell morphology", "iron stores", "oxygen content"][i]).join(" and ") + "." : "You connected cell appearance, iron stores and oxygen transport."}</p>${link("q/" + (miss.includes(3) ? 90 : 0), "Try a Step 1 question →", true)} ${link("sim/1", "Model oxygen transport")} ${btn("Repeat visit", "startVisit()")}`
      : s === 3
        ? `<h2>Teaching pause</h2><p>Watch Dr. Chen’s explanation. Then explain it to Maya in words you’d use at the bedside.</p>${btn("Return to Maya →", "advanceVisit()", "gold")}`
        : `<h3>${prompts[k][0]}</h3>${
            ready
              ? ""
              : prompts[k]
                  .slice(1)
                  .map((a, i) =>
                    s === 0 && asked.includes(i)
                      ? ""
                      : btn(a, "respond(" + i + ")", "wide"),
                  )
                  .join("")
          }${s === 0 && asked.length ? btn("Review blood film →", "advanceVisit()", "gold") : ready ? btn(["", "Review labs →", "Visit the whiteboard →", "Finish rounds →"][k], "advanceVisit()", "gold") : ""}`;
  $("page").innerHTML =
    `<div class=row><small>Teaching rounds　/　${s + 1} of 6</small><span class=push>${["Consultation", "Microscope", "Laboratory", "Whiteboard", "Teach-back", "Debrief"][s]}</span></div><div class=rounds><article>${media}${s === 1 ? '<p>Teaching film · Ed Uthman · <a href="#sources">Source & license</a></p>' : ""}${!s && !visit.audition ? btn("Replay introduction", "showBriefing()") : s !== 3 && s !== 5 ? '<audio id=voice controls preload=none src="' + (s===0?introSource():"chen"+[0,6,7,0,8][s]+".mp3?v=kokoro1") + '"></audio>' : ""}<div id=transcript role=log aria-label="Visit transcript">${log.map(([name, t]) => `<p><strong>${name}</strong>　${t}</p>`).join("")}</div></article><div class=choices><small>${s === 5 ? "Dr. Chen" : "Your turn"}</small>${menu}</div></div><p>Fictional encounter · Scripted dialogue · Synthetic narration · Kokoro ${visit.audition?"· Voice audition":"· Synthesia introduction"} · AI-generated portrait</p>`;
  $("transcript").scrollTop = $("transcript").scrollHeight;
}
function respond(i) {
  let v = visit,
    k = v.stage === 4 ? 3 : v.stage;
  v.log.push(["You", prompts[k][i + 1]]);
  if (!k) {
    v.asked.push(i);
    v.log.push(["Maya", consult[i][1]]);
  } else {
    if (i && !v.miss.includes(k)) v.miss.push(k);
    v.log.push(["Dr. Chen", guidance[k][i]]);
    v.ready = !i || k === 1;
  }
  sessionScene();
}
function advanceVisit() {
  let v = visit,
    s = ++v.stage;
  v.ready = false;
  if (s === 1 && !v.asked.includes(1))
    v.log.push(
      ["Dr. Chen", "Before we leave, I’d ask about possible blood loss."],
      ["Maya", consult[1][1]],
    );
  if (s === 2)
    v.log.push([
      "Dr. Chen",
      "Her hemoglobin is low at 9.4. Now look at the iron studies.",
    ]);
  if (s === 5)
    v.log.push(
      [
        "Maya",
        "So I can have a good oxygen reading and still feel exhausted. I want to know why I’m losing iron.",
      ],
      [
        "Dr. Chen",
        "We’ll evaluate her heavy bleeding with her. Remember to ask how symptoms affect school and training when we follow up.",
      ],
    );
  else
    v.log.push([
      "Dr. Chen",
      [
        "",
        "Take a close look at the centers of these red cells. What do you notice?",
        "Let’s check your reasoning. Which result tells us most about her iron reserves?",
        "Imagine Maya’s oxygen saturation reads 99%. Why might stairs still be so difficult?",
        "Now take this back to Maya. She’s wondering why her oxygen reading looks fine. What would you tell her?",
      ][s],
    ]);
  sessionScene();
  scrollTo(0, 0);
  if (s === 3)
    document
      .querySelector("video")
      .play()
      .catch(() => {});
  else if (s !== 5) speak([0, 6, 7, 0, 8][s]);
}
