const $ = (s) => document.querySelector(s),
  main = $("main"),
  dialog = $("dialog"),
  all = scenes.flatMap((s) => s.objects);
const seen = new Set(),
  asked = new Set(),
  notes = new Set(),
  allowed = new Set([0]),
  choices = new Set();
let room = 0,
  entered = false,
  outside = false,
  mode = "Guided",
  route = -1,
  assessment = -1,
  follow = -1,
  overstep = false;
const btn = (fn, label, cls = "", off = false) =>
  `<button onclick="${fn}" class="${cls}" ${off ? "disabled" : ""}>${label}</button>`;
const next = (fn, label) => btn(fn, label, "primary");
const say = (text) =>
  `<div class=quote><div class=face role=img aria-label="Elena"></div><blockquote>“${text}”</blockquote></div>`;
function show(html) {
  dialog.close();
  $("nav").innerHTML =
    btn("brief()", "Referral") +
    btn("weather()", "Late February · 62°F") +
    (entered && follow < 0
      ? btn("visit(room)", "Explore") +
        btn("board()", "Evidence · " + notes.size) +
        btn("plan()", "Plan")
      : "") +
    (follow >= 0 ? btn("review()", "Follow-up") : "");
  main.innerHTML = html;
  main.focus({ preventScroll: true });
  scrollTo(0, 0);
}
function pop(title, html) {
  dialog.innerHTML =
    "<div class=row><small>After the rain</small>" +
    btn("dialog.close()", "Close ×") +
    "</div><h3 id=heading>" +
    title +
    "</h3>" +
    html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
const climate = `<p>Inland Southern California has mild winter afternoons and cool nights. Rain tends to arrive in episodes between dry spells. Nearby Redlands averages a February high of 67.4°F, a low of 42.3°F and 2.99 inches of precipitation for the month.</p><p><b>This fictional week</b> · Yesterday’s storm brought 0.8 inches. Today it’s clearing, 62°F at 3 PM. More rain is expected Friday. Compare what stays wet indoors and what becomes difficult to reach outdoors.</p><a href="https://www.ncei.noaa.gov/data/normals-monthly/1991-2020/access/USC00047306.csv" target="_blank">NOAA · Redlands 1991–2020 normals (CSV) ↗</a>`;
function weather() {
  pop("Late winter · San Bernardino County", climate);
}
const referral =
  "Mateo, 8, has asthma. He has had two emergency department visits in six weeks. No inpatient admissions are documented. He is comfortable today. His mother Elena invited you to discuss what could help him stay well at home.";
function brief() {
  pop(
    "Public health nursing referral",
    "<p>" +
      referral +
      "</p><p>Explore the apartment first. Ask before entering each space. Walk the neighborhood, compare two parks, then agree on up to three actions with Elena. Document a home finding, a street barrier and a neighborhood resource. Ask at least two follow-up questions.</p>",
  );
}
function intro() {
  show(
    `<section class=hero><div><small>Public health nurse · Arroyo Valley</small><h1>After the rain</h1><p>${referral}</p><p>Start at Elena’s door. Explore the apartment, then walk the neighborhood. Choose practical steps to help prevent asthma flares and avoidable hospital care.</p>${next("door()", "Knock on the door →")} ${btn("weather()", "Late February · Weather")}<p>One sitting · Refreshing restarts the visit.</p></div></section><details><summary>Season and local weather</summary>${climate}</details>`,
  );
}
function door(retry = false) {
  show(`<section><small>Apartment entrance · 3 PM</small><h2>Ask before entering</h2>${say(retry ? "I need to know what you’ll share before you come in." : "I can show you around. Are you going to report us to the landlord?")}
 ${retry ? "<p>Pause. Explain your role, what you document, and the limits of privacy before asking for permission.</p>" : ""}
 ${btn("permission()", "“I’m your public health nurse. Can we discuss what I document, the limits of privacy and what you’d like help with?”", "choice")}
 ${btn("door(true)", "“Let’s get the inspection done first. Then we can talk.”", "choice")}${btn("door(true)", "“I promise I’ll never share anything with anyone.”", "choice")}</section>`);
}
function permission() {
  pop(
    "Agree on boundaries",
    "<p>You review the visit purpose, care team documentation, confidentiality and applicable reporting limits. You agree to ask before contacting outside organizations.</p>" +
      say(
        "You can come into the living room. Ask before we go anywhere else. No pictures, please.",
      ) +
      next("entered=true;visit(0)", "Clean hands and enter →"),
  );
}
function visit(i) {
  if (!entered) return intro();
  if (i > 3 && !outside) return leave();
  if (i < 4 && !allowed.has(i))
    return pop(
      "May we look together?",
      say(
        [
          "",
          "We can look around the kitchen. Please ask before reading any papers.",
          "Sure, just leave the cabinets closed.",
          "Yes. Please leave his backpack closed.",
        ][i],
      ) +
        next(
          "allowed.add(" + i + ");visit(" + i + ")",
          "Respect that boundary →",
        ),
    );
  room = i;
  const s = scenes[i],
    out = i >= 4;
  show(`<div class=row><div><small>${out ? "02 · Neighborhood walk" : "01 · Home visit"} / Late winter</small><h2>${s.name}</h2></div><select aria-label="Observation mode" onchange="mode=this.value;visit(room)">${["Guided", "Search"].map((m) => "<option " + (mode === m ? "selected" : "") + ">" + m + "</option>").join("")}</select></div>
 <div class=links>${scenes.map((scene, k) => (k < 4 || outside ? btn("visit(" + k + ")", scene.name, k === i ? "active" : "") : "")).join("")}</div>
 <p>${mode === "Search" ? "Find objects directly in the photo. Use the object list below for keyboard access." : "Select a marker to inspect an object. Mint checks show what you’ve seen."} Ask Elena, then decide what belongs in your notes. <span id=pan></span></p>
 <div class="scroll ${s.w / s.h > 3 ? "wide" : ""} ${mode === "Search" ? "hunt" : ""}"><div class=scene><img src="${s.url}" width="${s.w}" style="aspect-ratio:${s.w}/${s.h}" alt="${s.name}">${s.objects.map((o, j) => `<button class="dot ${seen.has(o.id) ? "seen" : ""}" aria-label="${o.title}" title="${o.title}" style="left:${o.x}%;top:${o.y}%" onclick="inspect(${j})">${seen.has(o.id) ? "✓" : "+"}</button>`).join("")}</div></div>
 <div class=row><span>${s.objects.filter((o) => seen.has(o.id)).length} / ${s.objects.length} inspected</span>${btn("board()", "View evidence")}${i === 3 || (i < 3 && homeReady()) ? next("leave()", "Walk the neighborhood →") : i === 6 ? next("routes()", "Compare parks →") : next("visit(" + (i + 1) + ")", scc(i + 1) + " →")}</div>
 <details><summary>Object list · ${s.objects.length} places to inspect</summary><div class=links>${s.objects.map((o, j) => btn("inspect(" + j + ")", o.title, notes.has(o.id) ? "seen" : "")).join("")}</div></details>
 ${out ? btn("routes()", "Compare walking routes") : btn("leave()", "Finish apartment visit")}`);
  if ($(".scroll").scrollWidth > $(".scroll").clientWidth)
    $("#pan").textContent = "Swipe sideways to see the entire scene.";
}
function scc(i) {
  return scenes[i].name;
}
function inspect(j) {
  const s = scenes[room],
    o = s.objects[j],
    spoken = asked.has(o.id);
  seen.add(o.id);
  pop(
    o.title,
    `<div class=crop style="background-image:url(${s.url});background-position:${o.x}% ${o.y}%;background-size:${s.w / s.h > 3 ? 310 : 175}% auto"></div><p>${o.obs}</p>
 ${spoken ? "<small>You asked</small><p>" + o.q + "</p>" + say(o.a) : btn("ask(" + j + ")", "Ask Elena · " + o.q, "choice")}
 ${btn("record(" + j + ")", notes.has(o.id) ? "Remove from evidence" : "Document finding", "primary")} ${btn("dialog.close()", "Keep looking")}`,
  );
  dialog.onclose = () => {
    dialog.onclose = null;
    if (!$(".scroll")) return;
    const x = $(".scroll").scrollLeft,
      y = scrollY,
      d = $("details").open;
    visit(room);
    $(".scroll").scrollLeft = x;
    $("details").open = d;
    scrollTo(0, y);
  };
}
function ask(j) {
  asked.add(scenes[room].objects[j].id);
  inspect(j);
}
function record(j) {
  const id = scenes[room].objects[j].id;
  if (notes.has(id)) notes.delete(id);
  else notes.add(id);
  dialog.close();
}
const evidence = () => all.filter((o) => notes.has(o.id));
const homeReady = () => evidence().some((o) => o.i < 4 && asked.has(o.id));
function leave() {
  if (!homeReady())
    return pop(
      "Before you leave",
      "Ask Elena about a finding in the apartment and document it. You can return to any room.",
    );
  if (outside) return visit(4);
  pop(
    "From home to neighborhood",
    say(
      "I can walk with you to Juniper Park. It’s close, but after a storm the shortcut is tricky. My sister sometimes takes Mateo to Cedar instead.",
    ) +
      "<p>You thank Elena, clean your hands and agree to walk together. Look for a barrier along the street and a community resource.</p>" +
      next("outside=true;visit(4)", "Step outside →"),
  );
}
