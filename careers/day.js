const $ = (s) => document.querySelector(s),
  key = "career-passport-v1",
  main = $("main");
let book = { saved: [], ratings: {} },
  stored = true;
try {
  book = JSON.parse(localStorage.getItem(key)) || book;
} catch {
  stored = false;
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(book));
  } catch {
    stored = false;
  }
  $("#pass").textContent = "Passport · " + Object.keys(book.ratings).length;
}
const link = (url, t, cls = "btn") =>
  `<a class="${cls}" href="#${url}">${t}</a>`;
const btn = (action, t, cls = "") =>
  `<button class="${cls}" onclick="${action}">${t}</button>`;
const face = (i) =>
  `<div aria-hidden=true class=face style="background-position:${((i % 4) * 100) / 3}% ${Math.floor(i / 4) * 50}%"></div>`;
const heart = (i) =>
  btn(
    "favorite(" + i + ",this)",
    book.saved.includes(i) ? "♥ Saved" : "♡ Save",
    "heart",
  );
function favorite(i, b) {
  book.saved = book.saved.includes(i)
    ? book.saved.filter((v) => v !== i)
    : [...book.saved, i];
  save();
  b.textContent = book.saved.includes(i) ? "♥ Saved" : "♡ Save";
  if (location.hash === "#passport") render();
}
function show(html) {
  main.innerHTML = html;
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
const tagNames = (r) => [...r.tags].map((k) => interests[k]).join(" · ");
function cards(list) {
  return (
    "<div class=grid>" +
    list
      .map(
        (r) =>
          `<article>${link("role/" + r.i, face(r.i) + "<small>" + r.time + " · " + r.mentor + "</small><h3>" + r.name + "</h3>", "profile")}<p>${tagNames(r)}</p><div class=row>${link("role/" + r.i, book.ratings[r.i] ? "✓ Revisit" : "Try this job →", "plain")}${heart(r.i)}</div></article>`,
      )
      .join("") +
    "</div>"
  );
}
function surprise() {
  const pool = roles.filter((r) => !book.ratings[r.i]),
    arr = pool.length ? pool : roles;
  location.hash = "role/" + arr[Math.floor(Math.random() * arr.length)].i;
}
function home() {
  show(`<section class=hero><div><small>Healthcare careers &nbsp; / &nbsp; Student edition</small><h1>A Day in the<br>Life of<span>…</span></h1><p>One patient. Twelve people who make her day work. Whose shoes will you step into?</p>
 ${link("story", "Follow Maya →", "btn hot")} ${link("map", "Explore campus")} <a class=btn href="./behavioral/">Behavioral health →</a> <a class=btn href="../laboratory/#careers">Laboratory careers →</a></div></section>
 <div class=paths>${link("match", "<small>01 / Discover</small><h3>Start with what you like ↗</h3>", "path")}${link("browse", "<small>02 / Browse</small><h3>I have a job in mind ↗</h3>", "path")}${btn("surprise()", "<small>03 / Random</small><h3>Surprise me ↗</h3>", "path")}</div>`);
}
function map() {
  show(
    `<small>Campus tour · Six stops</small><h2>Where would you like to work?</h2><div class=map>${[
      [24, 26],
      [77, 29],
      [17, 46],
      [78, 48],
      [16, 72],
      [85, 77],
    ]
      .map(
        ([x, y], i) =>
          `<a href="#place/${i}" class=pin style="left:${x}%;top:${y}%">${i + 1}<span> · ${buildings[i]}</span></a>`,
      )
      .join(
        "",
      )}</div><div class=links>${buildings.map((b, i) => link("place/" + i, i + 1 + " · " + b)).join("")}</div>`,
  );
}
function story() {
  show(`<small>One day · Twelve perspectives</small><h2>Follow Maya Park</h2><p>Maya is 20. She has a chemistry exam tomorrow, but this morning she wakes up with severe stomach pain. Her sister brings her to the hospital. Meet the people who help Maya and the people who keep the hospital running.</p>
 ${link("role/0", "Start at 7 AM →", "btn hot")}<div class=timeline>${roles.map((r) => link("role/" + r.i, "<time>" + r.time + "</time>" + face(r.i) + "<strong>" + r.name + "</strong><b>" + (book.ratings[r.i] ? "✓" : "→") + "</b>", "line")).join("")}</div>`);
}
function browse() {
  show(
    '<small>Career directory</small><h2>Meet your mentors</h2><input type=search aria-label="Find a career" placeholder="Try IT, HR, revenue cycle or nursing"><div id=list></div>',
  );
  const aliases = [
    "billing revenue cycle registration",
    "nursing rn",
    "computers technology",
    "ultrasound imaging",
    "lab testing",
    "logistics operations",
    "spiritual care",
    "design art graphics",
    "revenue cycle finance insurance",
    "billing finance",
    "human resources hiring",
    "statistics data",
  ];
  const search = () => {
    const q = $("input").value.trim().toLowerCase();
    $("#list").innerHTML =
      cards(
        roles.filter((r) =>
          q === "it"
            ? r.i === 2
            : [r.name, r.mentor, aliases[r.i], tagNames(r)]
                .join(" ")
                .toLowerCase()
                .includes(q),
        ),
      ) || "";
    if (!$(".profile"))
      $("#list").textContent = "No matching mentor yet. Try another keyword.";
  };
  $("input").oninput = search;
  search();
}
function match(k) {
  show(
    "<small>Interest finder</small><h2>What sounds fun today?</h2><p>Pick an activity to see careers that use it. Try as many as you like.</p>" +
      interests
        .map((t, i) => link("match/" + i, t, i === k ? "btn hot" : "btn"))
        .join(" ") +
      cards(roles.filter((r) => r.tags.includes(String(k)))),
  );
}
function shadow(r, j = 0) {
  const task = r.tasks[j];
  show(`<section class=shift><aside>${face(r.i)}<div><small>${buildings[r.place]} · ${r.time}</small><h3>${r.mentor}</h3>${heart(r.i)}</div></aside>
 <div><small>Shadow a mentor · ${j + 1} / 2</small><h2>${r.name}</h2><p>${r.scene}</p><h3>${task[0]}</h3>
 <div id=choices>${[1, 2, 3]
   .sort(() => Math.random() - 0.5)
   .map((k) =>
     btn("choose(" + r.i + "," + j + "," + k + ",this)", task[k], "answer"),
   )
   .join("")}</div>
 <div id=reply role=status></div>${r.i===4?'<a class=btn href="../laboratory/">Explore the clinical lab →</a>':""}</div></section>${link("story", "← Back to Maya’s day", "plain")}`);
}
function choose(i, j, k, b) {
  const r = roles[i],
    ok = k === 1;
  b.disabled = true;
  if (ok)
    $("#choices").innerHTML = "<p class=selected>✓ " + r.tasks[j][1] + "</p>";
  $("#reply").innerHTML =
    "<strong>" +
    r.mentor +
    (ok ? " · You got it" : " · Try again") +
    "</strong><p>" +
    r.tasks[j][4] +
    "</p>" +
    (ok
      ? j === 0
        ? btn("shadow(roles[" + i + "],1)", "Next challenge →", "hot")
        : btn("reflect(" + i + ")", "See your impact →", "hot")
      : "");
  $("#reply").scrollIntoView({ block: "nearest" });
}
const resources =
  '<div class=links><a href="https://llu.edu/academics/programs" target="_blank" rel="noopener">Explore LLU programs ↗</a><a href="https://careers.lluh.org/" target="_blank" rel="noopener">Explore LLU Health jobs ↗</a><a href="https://www.bls.gov/ooh/" target="_blank" rel="noopener">US pay & outlook ↗</a></div>';
function reflect(i) {
  const r = roles[i];
  show(
    `<section class=shift><aside>${face(i)}<div><h3>${r.mentor}</h3>${heart(i)}</div></aside><div><small>End of your visit · ${r.name}</small><h2>What changed?</h2><p>“${r.impact}”</p><h3>One way into this field</h3><p>${r.path}</p><strong>Try this while you’re in school</strong><p>${r.tryIt}</p><h3>How did that work feel?</h3><p>Pick one to stamp your passport. You can change it by replaying.</p>${["Not for me", "Curious", "Loved it"].map((t, k) => btn("stamp(" + i + "," + (k + 1) + ")", t)).join(" ")}</div></section>${resources}`,
  );
}
function stamp(i, n) {
  book.ratings[i] = n;
  save();
  location.hash = "stamp/" + i;
}
function summary(r) {
  const next = roles[r.i + 1];
  show(
    `<section><small>✓ Passport stamped · ${Object.keys(book.ratings).length} of 12</small><h2>${r.name}</h2><p>${next ? "Next up at " + next.time + " — " + next.mentor + ", " + next.name + "." : "Maya heads home with follow-up instructions. Her family knows where to ask for support. Which part of the day would you want to do again?"}</p>${next ? link("role/" + next.i, "Continue Maya’s day →", "btn hot") : ""} ${link("passport", "My passport")} ${link("map", "Campus")}</section>`,
  );
}
function passport() {
  const done = roles.filter((r) => book.ratings[r.i]),
    saved = roles.filter((r) => book.saved.includes(r.i));
  const score = interests.map((t, i) =>
    done.reduce(
      (s, r) => s + (r.tags.includes(String(i)) ? book.ratings[r.i] - 1 : 0),
      0,
    ),
  );
  const recommended = roles
    .filter((r) => !book.ratings[r.i])
    .map((r) => ({ r, n: score[r.tags[0]] + score[r.tags[1]] }))
    .filter((x) => x.n)
    .sort((a, b) => b.n - a.n)
    .slice(0, 3)
    .map((x) => x.r);
  show(`<small>My career passport</small> <a class=btn href="./behavioral/#passport">Behavioral health passport →</a><h2>${done.length} of 12 careers explored</h2><progress max=12 value=${done.length}></progress><p>${stored ? "Saved on this browser. Others using it can see your choices." : "Storage unavailable. Progress lasts until you leave."}</p>
 ${done.map((r) => link("role/" + r.i, "✓ " + r.name + " · " + ["", "Not for me", "Curious", "Loved it"][book.ratings[r.i]], "stamp")).join("")}
 ${done.length === 12 ? "<h3>All twelve stamps earned!</h3>" : ""}
 ${recommended.length ? "<h3>Try these next</h3><p>These jobs share interests with roles you rated Curious or Loved it. Loved it counts twice. These suggestions reflect your preferences, not an aptitude score.</p>" + cards(recommended) : link("match", "Explore interests →", "btn hot")}
 <h3>Saved careers</h3>${saved.length ? cards(saved) : "<p>Use ♡ Save on any career to keep it here.</p>"}${resources}${btn("clearBook()", "Clear passport")}`);
}
function clearBook() {
  if (confirm("Remove all saved careers and ratings on this browser?")) {
    book = { saved: [], ratings: {} };
    save();
    passport();
  }
}
function render() {
  const [page, num] = location.hash.slice(1).split("/"),
    i = Number(num);
  if (page === "role" && roles[i]) return shadow(roles[i]);
  if (page === "stamp" && roles[i] && book.ratings[i]) return summary(roles[i]);
  if (page === "place" && buildings[i])
    return show(
      link("map", "← Campus", "plain") +
        "<h2>" +
        buildings[i] +
        "</h2>" +
        cards(roles.filter((r) => r.place === i)),
    );
  if (page === "match") return match(i);
  if (page === "story") return story();
  if (page === "map") return map();
  if (page === "passport") return passport();
  if (page === "browse") return browse();
  if (page === "about")
    return show(
      "<section><h2>Exploring healthcare careers</h2><p>Designed for high school juniors, seniors and college freshmen. Each short activity shows one part of a job. The day is compressed. The campus, people, records and AI-generated portraits are fictional.</p><p>Education routes are general US examples. Requirements vary by employer and location. Check the current university catalog for degrees and the employer’s listings for jobs. Careers featured here do not imply a corresponding LLU program or opening.</p>" +
        resources +
        "</section>",
    );
  home();
}
window.onhashchange = render;
save();
render();
