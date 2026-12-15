const slides = {
  scope: {
    file: "blood.jpg",
    name: "Peripheral blood film",
    credit: "E. Uthman, MD · CC BY-SA 2.0 · Resized",
    target: [0.378, 0.568],
    radius: 0.036,
    task: "Find the large, round, deep-purple cell just left of center. Place the crosshair on it.",
    hint: "Most cells are pink rings. Look just below and left of the center of the original field.",
    finding:
      "The purple cell is a white blood cell. Now compare the surrounding red cells. Many have broad pale centers and vary in size.",
    question: "Which feature is visible in the surrounding red cells?",
    choices: [
      "Large pale centers and variation in size",
      "A uniform field of solid purple cells",
    ],
    right: 0,
  },
  histology: {
    file: "tissue.jpg",
    name: "Adipose tissue section",
    credit: "Hyeree Kim and colleagues · CC BY 4.0",
    target: [0.405, 0.212],
    radius: 0.075,
    task: "Mark the cluster of large clear spaces near the top, just left of center, above the horizontal pink band.",
    hint: "Use the field overview. Look for a honeycomb of empty-looking compartments at about 11 o’clock.",
    finding:
      "The clear spaces represent fat cells in this teaching section. Compare their thin outlines with the broader pink tissue bands.",
    question: "What pattern do the marked cells form?",
    choices: [
      "A sheet of densely packed dark nuclei",
      "Large clear spaces separated by thin borders",
    ],
    right: 1,
  },
};
let redraw = null;
function scope(k) {
  const s = slides[k],
    img = new Image();
  let zoom = 1,
    x = 0.5,
    y = 0.5,
    marked = null,
    found = false,
    hint = false,
    drag;
  show(`<div class=row><div><small>Virtual microscope · ${k === "scope" ? "Hematology" : "Surgical pathology"}</small><h2>${s.name}</h2></div><div>${jump("scope", "Blood film", k === "scope")} ${jump("histology", "Tissue", k === "histology")}</div></div>
 <div class=work><section class=view><canvas width=900 height=900 tabindex=0 aria-label="Virtual slide. Drag or use arrow keys to move the field. Click to mark."></canvas><div class=tools>${button("", "Reset field", "reset")} ${button("", "Mark center", "center")} ${button("", "Hint", "hint")}</div>
 <p class=nano>${s.credit} · <a href="#sources">Credits</a></p></section>
 <aside><small>Slide viewer · Digital zoom</small><div class=tools id=zooms>${[1, 2, 4].map((z) => '<button data-z="' + z + '">' + z + "×</button>").join("")}</div>
 <label>Focus <output id=fo></output><input id=f type=range min=0 max=100 value=23></label>
 <label>Illumination <output id=li></output><input id=l type=range min=20 max=180 value=75></label>
 <div class=tools><button data-x="-1" aria-label="View left">←</button><button data-y="-1" aria-label="View up">↑</button><button data-y="1" aria-label="View down">↓</button><button data-x="1" aria-label="View right">→</button></div>
 <p class=nano>Drag to explore. Select a point to mark it. Zoom follows your mark. The controls simulate a single image plane.</p>
 <div class=feedback id=guide role=status>Loading slide…</div><div id=readout></div></aside></div>
 <div class=tools>${jump("tour", "Lab tour")}${jump("case", "Case record")}${jump("sources", "About these images")}</div>`);
  const canvas = $("canvas"),
    ctx = canvas.getContext("2d"),
    f = $("#f"),
    l = $("#l"),
    [tx, ty] = s.target;
  const w = () => (900 * zoom * img.naturalWidth) / img.naturalHeight,
    h = () => 900 * zoom;
  const px = (u) => 450 + (u - x) * w(),
    py = (v) => 450 + (v - y) * h();
  const clamp = (a) => Math.max(0, Math.min(1, a));
  function paint() {
    if (!img.naturalWidth || !canvas.isConnected) return;
    const blur = Math.abs(f.value - 60),
      good = blur <= 6,
      light = l.value >= 80 && l.value <= 120;
    ctx.fillStyle = "#13252c";
    ctx.fillRect(0, 0, 900, 900);
    ctx.filter =
      "brightness(" +
      l.value +
      "%) blur(" +
      Math.max(0, blur - 3) * 0.32 +
      "px)";
    ctx.drawImage(img, px(0), py(0), w(), h());
    ctx.filter = "none";
    if (hint) {
      ctx.strokeStyle = "#973719";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(px(tx), py(ty), s.radius * w(), 0, Math.PI * 2);
      ctx.stroke();
    }
    if (marked) {
      const a = px(marked[0]),
        b = py(marked[1]);
      ctx.strokeStyle = "#00453d";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(a - 26, b);
      ctx.lineTo(a + 26, b);
      ctx.moveTo(a, b - 26);
      ctx.lineTo(a, b + 26);
      ctx.stroke();
    }
    $("#fo").textContent = good ? "Sharp" : f.value + " / 100";
    $("#li").textContent = l.value + "%";
    document
      .querySelectorAll("[data-z]")
      .forEach((el) => el.classList.toggle("selected", +el.dataset.z === zoom));
    const hit =
      marked &&
      Math.hypot((marked[0] - tx) * w(), (marked[1] - ty) * h()) <=
        s.radius * w();
    const visible =
      marked && Math.hypot(px(marked[0]) - 450, py(marked[1]) - 450) < 450;
    $("#guide").textContent = !good
      ? "Adjust focus until the cell borders look sharp."
      : !light
        ? "Balance illumination to see the different shades."
        : zoom === 1
          ? "Switch to 2× or 4×. " + s.task
          : !marked
            ? s.task
            : !visible
              ? "Move back to your mark or mark a new area."
              : !hit
                ? "Try again. " + s.task
                : s.finding;
    if (hint && !hit) $("#guide").textContent += " " + s.hint;
    if (good && light && hit && visible && zoom >= 2 && !found) {
      found = true;
      $("#readout").innerHTML =
        "<h3>" +
        s.question +
        "</h3>" +
        s.choices
          .map(
            (c, i) =>
              "<button class=choice data-answer=" + i + ">" + c + "</button>",
          )
          .join("") +
        "<p id=retry role=status></p>";
      $("#readout").onclick = (e) => {
        if (!e.target.hasAttribute("data-answer")) return;
        if (+e.target.dataset.answer !== s.right) {
          $("#retry").textContent = "Look again. " + s.finding;
          return;
        }
        flag.add(k === "scope" ? "blood" : "tissueImage");
        $("#readout").innerHTML =
          "<p>✓ Observation recorded. " +
          s.finding +
          "</p>" +
          (k === "scope"
            ? jump("chem", "Check ferritin →", true)
            : jump("tissue", "Review the tissue report →", true)) +
          " " +
          jump("case", "Case record");
      };
    }
  }
  function move(dx, dy) {
    x = clamp(x + (dx * 0.11) / zoom);
    y = clamp(y + (dy * 0.11) / zoom);
    paint();
  }
  document
    .querySelectorAll("[data-x],[data-y]")
    .forEach(
      (b) => (b.onclick = () => move(+(b.dataset.x || 0), +(b.dataset.y || 0))),
    );
  document.querySelectorAll("[data-z]").forEach(
    (b) =>
      (b.onclick = () => {
        if (marked) [x, y] = marked;
        zoom = +b.dataset.z;
        paint();
      }),
  );
  canvas.onkeydown = (e) => {
    const v = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    }[e.key];
    if (v) {
      e.preventDefault();
      move(...v);
    }
  };
  canvas.onpointerdown = (e) => {
    if (!img.naturalWidth) return;
    drag = [e.clientX, e.clientY, x, y];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    const scale = 900 / canvas.clientWidth;
    x = clamp(drag[2] - ((e.clientX - drag[0]) * scale) / w());
    y = clamp(drag[3] - ((e.clientY - drag[1]) * scale) / h());
    paint();
  };
  canvas.onpointerup = (e) => {
    if (!drag) return;
    if (Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 6) {
      const r = canvas.getBoundingClientRect();
      marked = [
        x + (((e.clientX - r.left) / r.width - 0.5) * 900) / w(),
        y + (((e.clientY - r.top) / r.height - 0.5) * 900) / h(),
      ];
    }
    drag = null;
    paint();
  };
  canvas.onpointercancel = () => (drag = null);
  f.oninput = l.oninput = paint;
  $(".reset").onclick = () => {
    x = y = 0.5;
    zoom = 1;
    marked = null;
    hint = false;
    paint();
  };
  $(".center").onclick = () => {
    marked = [x, y];
    paint();
  };
  $(".hint").onclick = () => {
    hint = true;
    x = tx;
    y = ty;
    marked = null;
    zoom = 2;
    paint();
  };
  img.onload = paint;
  img.onerror = () => {
    if (canvas.isConnected)
      $("#guide").textContent = "The slide did not load. Reload to retry.";
  };
  img.src = s.file;
}
window.onhashchange = render;
render();
