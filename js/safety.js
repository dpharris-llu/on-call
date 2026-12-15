let cleared = false,
  entries = 0,
  urgent = false;
function helpNow() {
  trace("Call urgent team", "Assistance requested before routine contact.");
  if (!urgent) {
    urgent = true;
    historyList.set(
      "Immediate assistance",
      "Team called to bedside during entry.",
    );
    if (ward) act("team");
    else if (!has("team")) clinical("team");
  }
  $("#alerted").textContent =
    "Team called to bedside. Continue safety checks in parallel.";
}
let visit = {},
  safetyLog = [],
  notice = "";
function trace(a, b) {
  notice = b;
  safetyLog.push([a, b]);
  historyList.set("Safety " + safetyLog.length + " · " + a, b);
}
function safety() {
  let v = visit;
  let choices = [
    ["sign", "Read the door sign and assess exposure"],
    ["curtain", "Draw the privacy curtain"],
    ["rub", "Use hand rub"],
    ["intro", "Introduce yourself and ask permission"],
    ["name", "Ask for full name and date of birth"],
    ["band", "Compare wristband and open chart"],
    ["touch", "Start hands-on assessment"],
    ["room", "Confirm identity by bed number"],
    ["glove", "Put on gloves instead of cleaning hands"],
  ];
  if (bl && !v.safe)
    choices.unshift(["safe", "Ask her to remain seated and summon assistance"]);
  if (v.mismatch)
    choices.unshift([
      "fix",
      "Stop and reconcile the record with the nurse in charge",
    ]);
  if (!v.safe && bl && v.closeCall)
    choices.unshift(["walk", "Let her walk alone while you check the chart"]);
  let title =
    bl && !v.safe
      ? v.closeCall
        ? "She starts to stand"
        : "“I need the toilet now.”"
      : v.mismatch
        ? "The dates disagree"
        : "At the bedside";
  popup(
    "<small>Visit " +
      (entries + 1) +
      " · Before contact</small><h2>" +
      title +
      "</h2><p role=status>" +
      (notice ||
        "The curtain is open. A chart is on the trolley. Decide how to approach.") +
      '</p><button onclick="helpNow()">Call urgent team now</button><div id=alerted>' +
      (urgent ? "Team alerted." : "") +
      "</div>" +
      choices
        .filter(([k]) => !v[k] || k === "rub")
        .map(
          ([k, t]) =>
            '<button data-safe="' +
            k +
            '" onclick="safeMove(this)">' +
            t +
            "</button>",
        )
        .join("") +
      "<details><summary>Coach</summary>Address immediate danger first. Check precautions, provide privacy, introduce yourself, ask permission and have the patient state two identifiers. Compare both with the band and record. Clean hands immediately before contact, including after handling curtains or records.</details>",
  );
}
function safeMove(el) {
  let k = el.dataset.safe,
    v = visit,
    msg = "",
    id =
      scenario.identity ||
      (cardio
        ? scenario.identity
        : bl
          ? "Thandiwe Banda · 12 March 1981"
          : ward
            ? "Leon Brooks · 12 March 1953"
            : "Maria Alvarez · 19 May 1971");
  if (bl && !v.safe && k !== "safe") {
    v.closeCall = true;
    msg =
      "She sways. A colleague steadies her. Pause routine tasks and arrange assistance.";
    if (k === "walk")
      msg =
        "A colleague intervenes to prevent a fall. Arrange assisted toileting before proceeding.";
  } else if (k === "safe") {
    v.safe = true;
    msg =
      "She stays seated. A colleague brings a commode and remains with her.";
  } else if (k === "sign") {
    v.sign = true;
    msg =
      "Standard precautions. No isolation sign. No expected fluid exposure for a routine pulse check. Reassess PPE needs for each task.";
  } else if (k === "rub") {
    v.rub = true;
    msg = "Hands clean. Use soap and water if visibly soiled.";
  } else if (k === "curtain") {
    v.curtain = true;
    v.rub = false;
    msg = "The curtain is closed. Your hands touched the surroundings.";
  } else if (k === "intro") {
    v.intro = true;
    msg = "“Yes, you can assess me.”";
  } else if (k === "name") {
    if (v.intro && v.curtain) {
      v.name = true;
      msg = "“" + id + ".”";
    } else msg = "“Can we speak privately first? Who are you?”";
  } else if (k === "room") {
    msg = "Beds can change. You cannot establish identity this way.";
  } else if (k === "glove") {
    v.rub = false;
    msg =
      "Gloves cannot replace hand hygiene. Choose PPE according to exposure.";
  } else if (k === "band") {
    v.rub = false;
    if (!v.name) msg = "Ask the patient to state both identifiers first.";
    else if (bl && entries === 0) {
      v.mismatch = true;
      msg =
        "Wristband " +
        id +
        ". Open chart Thandiwe Banda · 12 May 1981. You have touched the chart.";
    } else {
      v.band = true;
      msg =
        "Both match " +
        id +
        ". You handled the record. Clean hands before patient contact.";
    }
  } else if (k === "fix") {
    v.mismatch = false;
    v.band = true;
    v.rub = false;
    msg =
      "The wrong record was open. The nurse confirms both identifiers against the correct chart and band. Clean hands before contact.";
  } else if (k === "touch") {
    if (v.sign && v.band && v.rub && v.intro && v.curtain) {
      trace(el.innerText, "Identity and precautions verified.");
      cleared = true;
      entries++;
      visit = {};
      notice = "";
      $("dialog").close();
      go(6);
      return;
    }
    msg = v.mismatch
      ? "Stop. The open chart conflicts with the wristband."
      : !v.sign
        ? "Check the posted precautions first."
        : !v.band
          ? "Pause. Identity has not been verified."
          : "Hands need cleaning again after touching the surroundings.";
  }
  trace(el.innerText, msg);
  safety();
}
const previousGo = go;
go = function (k) {
  if (k >= 5 && !accepted) return assignment();
  if (k === 6 && !cleared && !complete) return safety();
  if (n === 6 && k !== 6) {
    cleared = false;
    historyList.set(
      "Exit " + entries,
      "Visit ended. Hand hygiene reminder shown.",
    );
  }
  let leave = n === 6 && k !== 6;
  previousGo(k);
  if (leave)
    popup(
      "<h2>After contact</h2><p>Remove PPE safely as applicable and clean your hands after patient or environmental contact.</p><button id=exitClean>Perform hand hygiene</button>",
    );
  if (leave)
    $("#exitClean").onclick = () => {
      historyList.set("Exit " + entries, "Hand hygiene completed.");
      $("dialog").close();
    };
};
let threshold = false;
function door() {
  popup(
    "<small>Before entry · " +
      (bl ? "Bay B" : "Room door") +
      "</small><h2>At the doorway</h2><p id=doorcue role=status>" +
      (notice ||
        "You can see the entrance, a precautions sign and a hand rub dispenser. What do you do first?") +
      '</p><div id=alerted></div><button onclick="helpNow()">Call urgent team now</button>' +
      (bl && visit.looked && !visit.safe
        ? '<button data-safe="safe" onclick="safeMove(this);door()">Ask her to stay seated and summon assistance</button>'
        : "") +
      ["Look and listen", "Read precautions sign", "Clean hands", "Enter"]
        .map(
          (s, i) =>
            '<button data-door="' +
            i +
            '" onclick="doorChoice(this)">' +
            s +
            "</button>",
        )
        .join(""),
  );
}
function doorChoice(b) {
  let i = +b.dataset.door;
  if (i === 3) {
    threshold = true;
    trace(
      "Enter",
      visit.sign
        ? "Entered after reviewing precautions."
        : "Entered without reading the sign. Review precautions before contact.",
    );
    $("dialog").close();
    go(5);
    return;
  }
  if (i === 0 && bl && !visit.safe) {
    visit.looked = true;
    door();
  }
  if (i === 1) visit.sign = true;
  if (i === 2) visit.rub = true;
  trace(
    b.innerText,
    [
      bl
        ? "She is reaching for the bed edge. “I need to get up.”"
        : ward
          ? cardio
            ? "Emi sits upright, talking with Grace."
            : "Leon is sitting upright and breathing hard."
          : scenario.doorCue || "Maria looks toward the door.",
      "Standard precautions. No additional isolation posted. Select PPE based on exposure.",
      "Hands clean. Touching the surroundings may require cleaning again.",
    ][i],
  );
  door();
}
const doorGo = go;
go = function (k) {
  if (k >= 5 && accepted && !threshold && !complete) return door();
  if (k < 5) {
    threshold = false;
    visit = {};
    notice = "";
  }
  doorGo(k);
};
const showReview = () =>
  "<h3>Safety decisions</h3>" +
  safetyLog.map(([a, b]) => "<p><b>" + a + "</b> · " + b + "</p>").join("");
const previousReview = debrief;
debrief = function () {
  previousReview();
  $("#paper").insertAdjacentHTML("beforeend", showReview());
};
