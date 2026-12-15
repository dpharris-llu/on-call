const $ = (s) => document.querySelector(s),
  main = $("main"),
  key = "sbh-explorer-1",
  base = "https://behavioralhealth.llu.edu/";
let profile = { ratings: {}, saved: [], stage: 0 },
  session = false,
  order = [],
  selected = -1;
try {
  profile = JSON.parse(localStorage.getItem(key)) || profile;
} catch {
  session = true;
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(profile));
  } catch {
    session = true;
  }
  $("#pass").textContent = "Passport · " + Object.keys(profile.ratings).length;
}
const link = (h, t, c = "btn") => `<a href="#${h}" class="${c}">${t}</a>`;
const button = (fn, t, c = "") =>
  `<button onclick="${fn}" class="${c}">${t}</button>`;
const out = (h, t) =>
  `<a class=external href="${base + h}" target="_blank" rel=noopener>${t} ↗</a>`;
const face = (i) =>
  `<div class="portrait p${i}" aria-hidden=true style="background-position:${((i % 4) * 100) / 3}% ${Math.floor(i / 4) * 100}%"></div>`;
const programs = (r) =>
  r.programs.map(([t, h]) => out("academics/" + h, t)).join(" ");
const saved = (i) =>
  button(
    "favorite(" + i + ",this)",
    profile.saved.includes(i) ? "♥ Saved" : "♡ Save",
    "heart",
  );
function favorite(i, b) {
  profile.saved = profile.saved.includes(i)
    ? profile.saved.filter((k) => k !== i)
    : [...profile.saved, i];
  save();
  b.textContent = profile.saved.includes(i) ? "♥ Saved" : "♡ Save";
  if (location.hash === "#passport") passport();
}
function show(html) {
  main.innerHTML = html;
  main.focus({ preventScroll: true });
  scrollTo(0, 0);
}
const tour = "School of Behavioral Health · Career discovery";
const links = () =>
  "<div class=links>" +
  out("admissions/meet-our-students", "Meet LLU students") +
  out("admissions/info-sessions", "Find an info session") +
  out(
    "admissions/request-information?school_abbr=SBH",
    "Request information from LLU",
  ) +
  "</div>";
function home() {
  show(`<section class=opening><div><small>${tour}</small><h1>“Can Bear<br>go first?”</h1><p>Mateo is eight. After two emergency visits for asthma, he’s nervous about his next test. His mom, Elena, is losing sleep. Where would you start?</p>${link("shadow/0", "Meet Mateo →", "btn hot")} ${link("roles", "Choose a mentor")}</div><div class=cover>${face(7)}<span>Mateo · Pediatric clinic</span></div></section>
 <div class=paths>${link("roles", "<small>01 / Try a role</small><h3>Seven ways to help ↗</h3>", "path")}${link("compare", "<small>02 / Compare</small><h3>What’s the difference? ↗</h3>", "path")}${link("path", "<small>03 / Plan</small><h3>My next step at LLU ↗</h3>", "path")}</div>
 <p>Give each mentor about three minutes. No clinical experience needed. These stories are fictional. ${link("host", "Leading a group?", "plain")}</p>`);
}
function tile(i) {
  const r = stories[i];
  return `<article>${link("shadow/" + i, face(i) + "<small>" + r.mentor + " · " + r.place + "</small><h3>" + r.job + "</h3>", "profile")}<p>${r.hook}</p><div class=row>${link("shadow/" + i, profile.ratings[i] ? "✓ Revisit" : "Shadow →", "plain")}${saved(i)}</div></article>`;
}
const grid = (ids) => "<div class=grid>" + ids.map(tile).join("") + "</div>";
function roles() {
  show(
    `<small>${tour}</small><h2>Pick the work you’d like to try.</h2><p>Follow Mateo and Elena through five visits, explore a research question their community inspired, or meet Jordan in a separate recovery program. Each visit stands on its own.</p>${grid(stories.map((r, i) => i))}`,
  );
}
function studio(i, html) {
  const r = stories[i];
  show(
    `<section class=shift><aside>${face(i)}<div><small>Your mentor · ${r.mentor}</small><h3>${r.job}</h3>${saved(i)}</div><p>${r.work}</p></aside><div>${html}</div></section><div class=row>${link("roles", "← All mentors", "plain")}${link("compare/" + i + "/" + r.peer, "Compare this career →", "plain")}</div>`,
  );
}
function shadow(i) {
  selected = -1;
  const r = stories[i];
  studio(
    i,
    `<small>1 / 3 · ${r.place}</small><h2>${r.hook}</h2><p>${r.scene}</p><div class=voice>${i === 0 ? face(7) : i < 5 ? '<div class="portrait elena"></div>' : ""}<div><small>${r.client}</small><blockquote>${r.line}</blockquote></div></div><h3>What would you try?</h3><div id=options>${[
      0, 1, 2,
    ]
      .sort(() => Math.random() - 0.5)
      .map((j) =>
        button("respond(" + i + "," + j + ")", r.choices[j][0], "answer"),
      )
      .join("")}</div><div id=reply aria-live=polite></div>`,
  );
}
function respond(i, j) {
  const r = stories[i],
    a = r.choices[j];
  selected = j;
  $("#options").innerHTML = "<strong>You</strong> · " + a[0];
  $("#reply").innerHTML =
    "<blockquote>" +
    a[1] +
    "</blockquote><p><strong>" +
    r.mentor +
    "</strong> · " +
    a[2] +
    "</p>" +
    button("shadow(" + i + ")", "Try another approach") +
    " " +
    button("task(" + i + ")", "Try the work →", "hot");
  $("#reply").scrollIntoView({ block: "nearest" });
}
function task(i) {
  order = [];
  const r = stories[i];
  studio(
    i,
    `<small>2 / 3 · ${r.skill}</small><h2>${r.task}</h2><p>${r.hint}</p><div id=cards></div><div id=result aria-live=polite></div>`,
  );
  draw(i);
}
function draw(i) {
  const r = stories[i];
  $("#cards").innerHTML =
    "<small>Your sequence · " +
    order.length +
    " / " +
    r.answer.length +
    "</small><ol>" +
    order.map((k) => "<li>" + r.cards[k] + "</li>").join("") +
    "</ol>" +
    r.cards
      .map((c, k) =>
        order.includes(k) || order.length === r.answer.length
          ? ""
          : button("add(" + i + "," + k + ")", c, "answer"),
      )
      .join("") +
    (order.length ? button("order.pop();draw(" + i + ")", "Undo") : "") +
    " " +
    (order.length === r.answer.length
      ? button("check(" + i + ")", "Check with " + r.mentor, "hot")
      : "");
  $("#result").innerHTML = "";
}
function add(i, k) {
  if (order.length < stories[i].answer.length) {
    order.push(k);
    draw(i);
  }
}
function check(i) {
  const r = stories[i],
    ok = order.join() === r.answer.join();
  $("#cards").innerHTML =
    "<ol>" + order.map((k) => "<li>" + r.cards[k] + "</li>").join("") + "</ol>";
  $("#result").innerHTML =
    "<h3>" +
    r.mentor +
    " · " +
    (ok ? "That fits." : "Let’s try again.") +
    "</h3>" +
    r.tip +
    "<p>" +
    (ok
      ? button("finish(" + i + ")", "See what happens →", "hot")
      : button("task(" + i + ")", "Rebuild sequence", "hot")) +
    "</p>";
}
const ratings = ["Still exploring", "Curious", "Would love to try"];
function finish(i) {
  const r = stories[i];
  studio(
    i,
    `<small>3 / 3 · End of your visit</small><h2>What changed?</h2><p>${r.impact}</p><h3>Try this at school</h3><p>${r.action}</p><h3>How did this work feel?</h3><p>Choose a reaction to stamp your passport. There’s no right answer.</p>${ratings.map((t, k) => button("stamp(" + i + "," + k + ")", t)).join(" ")}`,
  );
}
function stamp(i, k) {
  profile.ratings[i] = k + 1;
  save();
  location.hash = "takeaway/" + i;
}
function takeaway(i) {
  const r = stories[i];
  show(
    `<small>✓ Passport stamped · ${ratings[profile.ratings[i] - 1]}</small><h2>${r.job}</h2>${pathCard(i)}<div class=links>${link("shadow/" + r.peer, "Try " + stories[r.peer].job.toLowerCase() + " →", "btn hot")}${link("compare/" + i + "/" + r.peer, "Compare these two")}${link("passport", "My passport")}</div>${links()}`,
  );
}
function pathCard(i) {
  const r = stories[i];
  return `<article><div class=mini>${face(i)}<div><small>${depts[r.dept]}</small><h3>${r.job}</h3></div></div><p>${r.work}</p><strong>Possible pathway</strong><p>${r.route}</p>${programs(r)}<p><strong>Ask an advisor</strong><br>${r.ask}</p>${link("shadow/" + i, "Shadow " + r.mentor, "plain")}　${saved(i)}</article>`;
}
function compare(a = 1, b = 3) {
  const picker = (v, n) =>
    '<select aria-label="Career ' +
    n +
    '" onchange="pick(' +
    n +
    ",+this.value," +
    a +
    "," +
    b +
    ')">' +
    stories
      .map(
        (r, k) =>
          "<option value=" +
          k +
          (k === v ? " selected" : "") +
          ">" +
          r.job +
          "</option>",
      )
      .join("") +
    "</select>";
  show(
    `<small>Compare two paths</small><h2>Where would you spend your day?</h2><p>Many professionals share skills. These mentors illustrate one setting for each career. State licensing rules and program prerequisites vary.</p><div class=duo>${[a, b].map((k, n) => "<div>" + picker(k, n) + pathCard(k) + "</div>").join("")}</div>${link("path", "Plan my next step →", "btn hot")}`,
  );
}
function pick(n, k, a, b) {
  location.hash =
    "compare/" + (n ? (k === a ? b : a) : k) + "/" + (n ? k : k === b ? a : b);
}
const stages = ["High school junior", "High school senior", "College freshman"];
const steps = [
  "Try a psychology or child development class if available. Ask your counselor about a supervised service project. Bookmark the LLU summer program for after graduation.",
  "Ask a college advisor how your first degree could prepare you for graduate training. Check the LLU summer program’s current graduation-year rules and application dates.",
  "Bring your career comparison to an academic advisor. Ask about introductory statistics, human development and a supervised research or service opportunity. Check program prerequisites before choosing courses.",
];
function path() {
  show(`<small>Loma Linda University · School of Behavioral Health</small><h2>What can I do this year?</h2><p>These LLU degree programs are graduate pathways. Start with a first college degree and check the prerequisites for the program that interests you.</p>${stages.map((s, k) => button("profile.stage=" + k + ";save();path()", s, k === profile.stage ? "hot" : "")).join(" ")}
 <section><h3>${stages[profile.stage]}</h3><p>${steps[profile.stage]}</p><h3>Introduction to Behavioral Health</h3><p>LLU’s summer program offers eligible high school graduates hands-on learning, mentoring and career presentations. Eligibility and dates depend on the current cycle.</p>${out("academics/introduction-behavioral-health", "Check summer program eligibility")}</section>
 <h3>Explore all three departments</h3>${depts
   .map(
     (d, k) =>
       "<details><summary>" +
       d +
       "</summary>" +
       stories
         .filter((r) => r.dept === k)
         .map(programs)
         .join(" ") +
       "</details>",
   )
   .join("")}${links()}`);
}
function passport() {
  const done = stories.map((r, i) => i).filter((i) => profile.ratings[i]),
    ids = [
      ...new Set([
        ...profile.saved,
        ...done.sort((a, b) => profile.ratings[b] - profile.ratings[a]),
      ]),
    ];
  show(`<small>My behavioral health passport</small><h2>${done.length} of 7 visits</h2><progress max=7 value=${done.length}></progress><p>${session ? "This visit is only stored until you leave." : "Saved in this browser. Others on this device can see your choices."} This is a record of your interests, not an aptitude test.</p>
 <div class=links>${link("roles", "Meet mentors", "btn hot")}${ids.length > 1 ? link("compare/" + ids[0] + "/" + ids[1], "Compare my first two") : ""}${button("window.print()", "Print my plan")}${button("reset()", "Clear my passport")}</div>
 <section><small>${stages[profile.stage]} · ${link("path", "Change school year", "plain")}</small><p>${steps[profile.stage]}</p></section>
 ${ids.map((i) => `<article><small>${profile.saved.includes(i) ? "♥ Saved · " : ""}${ratings[profile.ratings[i] - 1] || "To explore"}</small><h3>${stories[i].job}</h3><strong>${stories[i].skill}</strong><p>${stories[i].action}</p><p>Ask an advisor — ${stories[i].ask}</p>${programs(stories[i])} ${saved(i)}</article>`).join("")}${links()}`);
}
function reset() {
  if (
    confirm(
      "Clear behavioral health ratings, saved roles and school year on this device?",
    )
  ) {
    profile = { ratings: {}, saved: [], stage: 0 };
    save();
    passport();
  }
}
function host() {
  show(
    `<section class=shift><aside><img width="100%" src="scan.png" alt="QR code for this career game"><small>Scan to play on your phone</small></aside><div><small>Open house · Five-minute activity</small><h2>Seven careers in behavioral health</h2><p>Mateo brings his bear to a test. His mother Elena is exhausted. Invite students to pick the part of the story they want to change.</p><h3>Minute 1 · Ask</h3>“Would you rather help Mateo practice, listen to Elena or work out how the family can get care?”<h3>Minutes 2–4 · Try</h3>Let students vote on a response. Replay another option and ask what changed. Complete the mentor’s work sample together.<h3>Minute 5 · Connect</h3>Compare two careers. Ask each student to choose one question to bring to an advisor.<p>Six activities connect to this family or their community. The recovery program follows a separate adult client.</p>${link("roles", "Start with the group →", "btn hot")} ${button("window.print()", "Print event guide")}</div></section><p>Use personal devices for passports. On a shared device, clear the passport between visitors.</p>`,
  );
}
function about() {
  show(
    `<section><small>About this experience</small><h2>Career exploration for students</h2><p>These brief, scripted activities show a small part of each job. The people and AI portraits are fictional. No clinical decisions or career qualifications are assessed. This independent prototype awaits faculty review.</p><p>Only your role ratings, saved roles and school year are stored in this browser when available. No login or personal story is requested. The passport can be cleared at any time. LLU websites and forms open separately. No game responses are sent to them.</p>${out("academics", "Official LLU School of Behavioral Health program directory")} ${link("path", "Programs and next steps")}</section>`,
  );
}
function render() {
  const [page, a, b] = location.hash.slice(1).split("/"),
    i = Number(a),
    j = Number(b);
  if (page === "shadow" && stories[i]) return shadow(i);
  if (page === "takeaway" && stories[i] && profile.ratings[i])
    return takeaway(i);
  if (page === "compare")
    return stories[i] && stories[j] && i !== j ? compare(i, j) : compare();
  const routes = { roles, path, passport, host, about };
  return Object.hasOwn(routes, page) ? routes[page]() : home();
}
window.onhashchange = render;
save();
render();
