let n = 0,
  max = 0,
  mode = "Automatic",
  override = null,
  historyList = new Map(),
  reply =
    "“Do you know how much longer I’m going to be here? I really need to leave.”";
function popup(s) {
  $("#paper").innerHTML = s;
  $("dialog").showModal();
  $("dialog").scrollTop = 0;
}
function info(t, s) {
  historyList.set(t, s);
  popup("<h2>" + t + "</h2><p>" + s + "</p>");
}
function fact(k) {
  if (k === 4) return assignment();
  if (k === 5 && has("test"))
    return info(
      "Updated chart",
      "Initial glucose 54 mg/dL. " +
        (has("protocol") ? "Protocol started. " : "Urgent review needed. ") +
        (has("repeat") ? "Repeat 92 mg/dL." : ""),
    );
  info(data[k][6], data[k][7]);
}
function chart() {
  fact(5);
}
function notes() {
  popup(
    "<h2>Field notes</h2>" +
      (historyList.size
        ? "<ol>" +
          Array.from(
            historyList,
            ([t, s]) => "<li><b>" + t + "</b><br>" + s + "</li>",
          ).join("") +
          "</ol>"
        : "Observations and conversations will appear here."),
  );
}
function resetAsk() {
  popup(
    '<h2>Clear this shift?</h2><button onclick="location.reload()">Start again</button>',
  );
}
function go(k) {
  if (k >= 5 && !accepted) return assignment();
  n = k;
  max = Math.max(max, k);
  override = null;
  $("#map").classList.remove("large");
  $("#expand").textContent = "Enlarge";
  render();
  window.scrollTo(0, 0);
}
function advance() {
  if (n === 4 && (!behavioral || !accepted)) fact(4);
  else go(n + 1);
}
function map() {
  if (behavioral) return;
  if (n >= 4 && !$("#plan img").hasAttribute("src"))
    $("#plan img").src = pics[6];
  let visible =
    override ??
    (mode === "Always visible" || (mode === "Automatic" && n !== 6));
  $("#map").hidden = n < 4 || !visible;
  $("#toggle").textContent =
    n < 4 ? "Route" : visible ? "Hide map" : "Show map";
  $("#where").textContent =
    "●  " +
    (n === 4 ? "Nurses’ station" : ward ? scenario.room : "Room 6") +
    "  ·  " +
    (n === 6 ? "In conversation" : "Exploring");
}
function toggle() {
  if (behavioral || n < 4)
    return popup(
      "<h2>Your route</h2>" +
        data
          .map(
            (d, k) =>
              "<button " +
              (k > max ? "disabled" : "") +
              " onclick=\"this.closest('dialog').close();go(" +
              k +
              ')">' +
              d[0] +
              "</button>",
          )
          .join(""),
    );
  override = $("#map").hidden;
  map();
  if (override && innerWidth <= 800) $("#map").scrollIntoView();
}
function size() {
  let big = $("#map").classList.toggle("large");
  $("#expand").textContent = big ? "Reduce" : "Enlarge";
}
function position() {
  let v = $("#view"),
    p = $("#pin"),
    w = v.clientWidth,
    h = v.clientHeight,
    r = v.naturalWidth / v.naturalHeight || 1,
    f = n === 0 ? Math.min(w / r, h) : Math.max(w / r, h);
  p.style.left =
    Math.max(85, Math.min(w - 85, w / 2 + ((data[n][4] - 50) * r * f) / 100)) +
    "px";
  p.style.top = h / 2 + ((data[n][5] - 50) * f) / 100 + "px";
}
function render() {
  let [l, t, s, a] = data[n];
  $("nav").innerHTML = data
    .map(
      ([label], k) =>
        "<button " +
        (k > max ? "disabled" : "") +
        ' aria-current="' +
        (k === n) +
        '" onclick="go(' +
        k +
        ')">' +
        (k + 1) +
        "　" +
        label +
        "</button>",
    )
    .join("");
  if (behavioral && displayVisit()) return;
  $("main").className = n === 0 ? "world" : n === 6 ? "talk" : "";
  $("#view").onload = position;
  $("#view").src = pics[Math.min(n, 5)];
  $("#view").alt = t;
  $("#pin").hidden = n === 6;
  $("#pin").textContent = a;
  $("section").innerHTML =
    n === 6
      ? encounter()
      : "<small>0" +
        (n + 1) +
        " / 07　·　" +
        l +
        "</small><h1>" +
        t +
        "</h1><p>" +
        (n === 6 ? reply : s) +
        "</p>" +
        ('<div class=row style="justify-content:start">' +
          (n ? '<button onclick="go(' + (n - 1) + ')">← Back</button>' : "") +
          '<button onclick="fact(' +
          n +
          ')">' +
          data[n][6] +
          '</button><button class=go onclick="go(' +
          (n + 1) +
          ')">' +
          (n === 4
            ? accepted
              ? behavioral
                ? a
                : ward
                  ? "Enter " + scenario.room
                  : "Enter Room 6"
              : "Receive assignment"
            : a) +
          " →</button></div>");
  position();
  map();
}
$("main").insertAdjacentHTML(
  "afterbegin",
  '<div id="points" style="display:contents"></div>',
);
function examine(j) {
  if (!behavioral && n === 4 && j === 1) return chart();
  let [, , title, body] = observations[n][j];
  info(title, body);
  markers();
}
function markers() {
  let v = $("#view"),
    w = v.clientWidth,
    h = v.clientHeight,
    r = v.naturalWidth / v.naturalHeight || 1,
    f = n === 0 ? Math.min(w / r, h) : Math.max(w / r, h),
    desktop = innerWidth > 800;
  $("#points").innerHTML = observations[n]
    .map(([x, y, title], j) => {
      let left = w / 2 + ((x - 50) * r * f) / 100,
        top = h / 2 + ((y - 50) * f) / 100;
      if (n === 6 && desktop) {
        left = (w - r * f) * 0.25 + (x * r * f) / 100;
        top = (h - f) * 0.4 + (y * f) / 100;
      }
      if (
        left < 18 ||
        left > w - 18 ||
        top < 18 ||
        top > h - 18 ||
        (desktop && n === 6 && left > w * 0.51)
      )
        return "";
      return (
        '<button title="' +
        title +
        '" aria-label="' +
        title +
        '" class="dot ' +
        (historyList.has(title) ? "done" : "") +
        '" style="left:' +
        left +
        "px;top:" +
        top +
        'px" onclick="examine(' +
        j +
        ')">' +
        (historyList.has(title) ? "✓" : "+") +
        "</button>"
      );
    })
    .join("");
}
const oldRender = render;
render = function () {
  oldRender();
  if (behavioral && n === 6) return;
  $("section").insertAdjacentHTML(
    "beforeend",
    "<details id=examine><summary>Explore this scene · 3 observations</summary>" +
      observations[n]
        .map(
          ([x, y, t], j) =>
            '<button onclick="examine(' + j + ')">' + t + "</button>",
        )
        .join("") +
      "</details>",
  );
  markers();
};
const oldPosition = position;
position = function () {
  if (behavioral && n === 6) return;
  oldPosition();
  markers();
};
window.onresize = position;
function units() {
  popup(`<small>On Call · Choose your profession</small><h2>Choose your shift</h2>
 <button class=case onclick="window.open('./careers/','_blank','noopener')"><small>Career Center · 12 mentors</small><b>A Day in the Life of…</b>Follow Maya through a hospital day →</button>
 <button class=case onclick="location.href='./step1/'"><small>School of Medicine · Year 2</small><b>Step 1 Preparation Center</b>Hematology cases and practice blocks →</button>
 <button class=case onclick="location.href='./laboratory/'"><small>Pathology · Clinical laboratory science</small><b>Inside the lab</b>Specimens, equipment and consultation →</button>
 <button class=case onclick="window.open('./careers/behavioral/','_blank','noopener')"><small>Career Center · School of Behavioral Health</small><b>Shadow seven mentors</b>Meet Mateo and Elena →</button>
 <button class=case data-unit="behavioral" onclick="location.search='?unit=behavioral'"><small>Behavioral health · 3 perspectives</small><b>Before the next rain</b>Community clinic · Meet Elena →</button>
 <button class=case onclick="window.open('./training/','_blank','noopener')"><small>Learning Center · Independent study</small><b>Clinical Training Center</b>Medical terminology →</button>
 <button class=case data-unit="home" onclick="location.href='./home-visit/'"><small>Public health nurse · Home visit</small><b>After the rain</b>Elena’s apartment and neighborhood →</button>
 <button class=case onclick="location.href='./public-health/'"><small>Public health nurse · Community assessment</small><b>Public Health Practice</b>The Missing Inhalers →</button>
 <h3>Registered nurse</h3>
 <button class=case data-unit="triage" onclick="location.search='?unit=triage'"><small>California · 12 adult cases</small><b>Emergency triage</b>First through the door</button>
 <button class=case data-unit="ward"  onclick="location.search='?unit=ward'"><small>07:00 · California · Room 312</small><b>Inpatient ward</b>A restless night</button>
 <button class=case data-unit="ed" onclick="location.search='?unit=ed'"><small>15:15 · California · Room 6</small><b>Emergency department</b>The afternoon shift</button>
 <button class=case data-unit="blantyre" onclick="location.search='?unit=blantyre'"><small>07:00 · Blantyre, Malawi · Bed 4</small><b>Inpatient ward</b>On my feet</button>
 <h3>Ophthalmologist</h3>
 <button class=case data-unit="eye" onclick="location.search='?unit=eye'"><small>16:40 · California · Room 6</small><b>Emergency eye consult</b>At the edge of the page</button>
 <h3>Cardiologist</h3>
 <button class=case data-unit="cardio" onclick="location.search='?unit=cardio'"><small>09:00 · California · Room 314</small><b>Cardiology consult</b>Halfway up the stairs</button>
 <h3>Respiratory therapist</h3>
 <button class=case data-unit="rt" onclick="location.search='?unit=rt'"><small>07:00 · California · Room 312</small><b>Inpatient consult</b>A change in breathing</button>
 <p>Choosing a shift starts a new session. Close to stay here.</p>`);
}
