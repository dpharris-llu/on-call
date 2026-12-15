// Target term index, atlas cell, visual cue, explanation and landmarks.
const plates = [
  [
    4,
    0,
    "Compare B with A. Build the term for the change.",
    "The liver in B is larger. The suffix -megaly describes size, not the cause.",
    [
      [36, 42, "Liver"],
      [28, 72, "Gallbladder"],
    ],
  ],
  [
    0,
    -1,
    "How is the highlighted swelling distributed?",
    "Only the patient’s right arm is highlighted. One side is unilateral.",
    [[32,45,"Patient’s right arm"],[68,45,"Patient’s left arm"]],
  ],
  [
    1,
    1,
    "Adult at rest · 130 beats/min",
    "Tachy- means fast. Count beats, not breaths.",
    [
      [38, 14, "Aorta"],
      [68, 30, "Pulmonary artery"],
    ],
  ],
  [
    1,
    2,
    "Adult at rest · 30 breaths/min",
    "The rate is fast. A count alone cannot tell us whether breathing feels difficult.",
    [
      [50, 19, "Trachea"],
      [65, 50, "Bronchus"],
    ],
  ],
  [
    0,
    3,
    "Inflammation limited to the lining of this organ",
    "The stomach is involved. The intestinal lining is not involved.",
    [
      [52, 15, "Esophagus"],
      [65, 52, "Stomach"],
    ],
  ],
  [
    5,
    4,
    "Inflammation at the marked site",
    "The two ureters carry urine to the bladder. Cyst- refers here to the bladder.",
    [
      [21, 28, "Kidney"],
      [36, 55, "Ureter"],
      [50, 81, "Bladder"],
    ],
  ],
  [
    0,
    -1,
    "Which term matches the last blood sample?",
    "The glucose result falls below the reference band. Hypo- means low.",
  ],
  [
    4,
    5,
    "Inflammation of the brain tissue shown, sparing its coverings",
    "Encephal- refers to the brain. Mening- refers to its protective membranes.",
    [
      [46, 38, "Cerebrum"],
      [72, 71, "Cerebellum"],
    ],
  ],
  [
    1,
    6,
    "Inflammation centered in this joint",
    "Arthr- means joint. Tendinitis and bursitis involve different tissues.",
    [
      [51, 21, "Femur"],
      [47, 72, "Tibia"],
      [24, 78, "Fibula"],
    ],
  ],
  [
    3,
    7,
    "Disease of the inner light-sensitive layer at the back",
    "The retina lines the back of the eye. The optic nerve carries signals to the brain.",
    [
      [26, 49, "Lens"],
      [69, 35, "Retina"],
      [87, 51, "Optic nerve"],
    ],
  ],
  [
    3,
    8,
    "Which term describes the highlighted interval?",
    "Post- means after. The highlighted time follows childbirth.",
    [
      [18, 38, "Ovary"],
      [50, 40, "Uterus"],
    ],
  ],
  [
    0,
    3,
    "Which procedure is shown? The tube carries a camera.",
    "The scope passes through the esophagus to view the inside of the stomach. No abdominal opening is created.",
    [
      [53, 14, "Esophagus"],
      [65, 49, "Stomach"],
    ],
  ],
];
const organNames = [
  "Liver",
  "Heart",
  "Lungs and airways",
  "Stomach",
  "Urinary tract",
  "Brain",
  "Knee",
  "Eye",
  "Reproductive organs",
];
const art = (n) =>
  `<div class=organ role=img aria-label="${organNames[n]}" style="background-position:${(n % 3) * 50}% ${Math.floor(n / 3) * 50}%"></div>`;
function drawPlate(i, study = false) {
  const [j, n, cue, why, pins = []] = plates[i];
  const body = `<svg viewBox="0 0 300 210" role="img" aria-label="Front view with one arm highlighted"><g fill="#517581"><circle cx="150" cy="23" r="19"/><path d="M116 48 Q150 35 184 48 L173 118 179 202H155L150 130 145 202H121L127 118Z"/><path d="M180 47L193 53 222 132 208 137 174 71Z"/></g><path fill="#c34528" d="M120 47L107 53 78 132 92 137 126 71Z"/><text x="10" y="90">R →</text><text x="246" y="90">← L</text></svg>`;
  const chart = `<svg viewBox="0 0 300 210" role="img" aria-label="Glucose falls from 92 to 54 milligrams per deciliter"><text x="16" y="28">Glucose · mg/dL</text><path fill="#b9e1d2" d="M12 54H288V112H12Z"/><text x="98" y="77">70–99</text><path d="M40 68L146 98 248 160" fill="none" stroke="#304c58" stroke-width="4"/><circle cx="248" cy="160" r="7" fill="#bd3625"/><text x="25" y="57">92</text><text x="226" y="190">54</text></svg>`;
  const tube =
    '<svg class=overlay viewBox="0 0 100 100" aria-label="Scope enters from above"><path d="M51 0 Q50 25 61 38 T74 55" fill="none" stroke="#063750" stroke-width="3"/><circle cx="74" cy="55" r="3" fill="#ffdb65" stroke="#063750"/></svg>';
  let image = i === 1 ? body : i === 6 ? chart : art(n);
  if (i === 11) image += tube;
  if (i === 5 && !study)
    image += '<span class=dot style="left:50%;top:81%">✚</span>';
  if (study)
    image += pins
      .map(
        ([x, y, label], k) =>
          `<button aria-label="Landmark ${k + 1}" class=dot style="left:${x}%;top:${y}%" onclick="this.closest('figure').querySelector('output').textContent='${k + 1} · ${label}'">${k + 1}</button>`,
      )
      .join("");
  if (i === 0)
    image = `<div class=pair><div>${art(0)}A · Reference</div><div>${image}B · Comparison</div></div>`;
  return `<figure class="plate p${i}"><div class=paper><div class=frame>${image}</div>${i === 10 ? "<div class=time>Pregnancy → Birth → <mark>Day 3</mark></div>" : ""}</div><figcaption>${study ? "<small>Illustrated example · " + course[i].terms[j].word + "</small>" : ""}<p>${cue}</p>${study ? why + (pins.length ? "<output aria-live=polite>Select a numbered landmark</output>" : "") : ""}</figcaption></figure>`;
}
function lessonPlate(i) {
  return (
    "<hr>" +
    drawPlate(i, true) +
    link("visual", "Visual assessment · 12 questions") +
    (i === 0 ? link("liver", "Practice with the liver →") : "")
  );
}
function liverLab(step = 0) {
  const t = course[0].terms[4];
  if (step === 0)
    return card(
      title +
        "<h2>Select the liver</h2><div class=organs>" +
        shuffle([0, 1, 3])
          .map((n) => `<button onclick="pickOrgan(${n})">${art(n)}</button>`)
          .join("") +
        "</div><p id=hint role=status></p>",
    );
  if (step === 1)
    return card(
      title +
        "<h2>What changed in B?</h2>" +
        drawPlate(0).split("<figcaption>")[0] +
        "</figure>" +
        button("liverLab(2)", "Size increased") +
        button("wrongLiver()", "Inflammation confirmed") +
        "<p id=hint role=status></p>",
    );
  if (step === 2) {
    mode = "liver";
    queue = [[t, "build"]];
    results = [];
    index = 0;
    return ask();
  }
  if (step === 3)
    return card(
      title +
        "<h2>Explain hepatomegaly to a patient</h2>" +
        button("wrongLiver()", "Your liver has an infection.") +
        button("liverLab(4)", "Your liver is larger than usual.") +
        "<p id=hint role=status></p>",
    );
  card(
    title +
      "<h2>Exactly.</h2><p>You explained the finding without guessing the cause.</p>" +
      explanation(t, "build") +
      link("course", "Return to lessons", true),
  );
}
function wrongLiver() {
  $("#hint").textContent =
    "Size alone cannot establish inflammation or infection. Try again.";
}
function pickOrgan(n) {
  if (!n) return liverLab(1);
  $("#hint").textContent =
    "That is the " +
    organNames[n].toLowerCase() +
    ". Look for the large, lobed organ.";
}
