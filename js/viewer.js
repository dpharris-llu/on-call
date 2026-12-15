// All coordinates are fractions of the source image, independent of its display size.
const imaging = {
  point: null,
  report: null,
  zoom: 1,
  contrast: 100,
  compare: false,
  finding: 0,
  mode: "mark",
  offsets: [
    { x: 0, y: 0 },
    { x: 0, y: 0 },
  ],
};
const imageBase = "./assets/clinical/";
let resizeStudy;
function openStudy(tab = "fundus") {
  resizeStudy?.disconnect();
  const studies = scenario.imaging;
  const reviewed = !!imaging.report;
  const fundus = tab === "fundus";
  const tabs = [
    ["perspective", "Patient view"],
    ["fundus", "Fundus"],
    ["oct", "OCT"],
  ].filter(([key]) => key === "perspective" || has(key));
  const photos = studies.photos;
  const controls = `<div class="strip">
 <button id="mark" aria-pressed="${imaging.mode === "mark"}">Mark</button>
 <button id="pan" aria-pressed="${imaging.mode === "pan"}">Pan</button>
 <button id="minus" aria-label="Zoom out">−</button><output id="scale"></output>
 <button id="plus" aria-label="Zoom in">+</button>
 <label>Contrast <input type="range" min="50" max="200" value="${imaging.contrast}" id="contrast"></label>
 <button id="resetView">Fit</button><button id="compare" aria-pressed="${imaging.compare}">Compare</button></div>
 <div id="studies">${photos
   .slice(0, imaging.compare ? 2 : 1)
   .map(
     (photo, i) =>
       `<figure><figcaption>${photo.caption}</figcaption><div class="viewport" tabindex="0" role="group" aria-label="${i ? "Comparison image" : "Study A, arrows position mark, Enter confirms"}"><img draggable="false" alt="${photo.alt}" src="${imageBase + photo.file}"></div></figure>`,
   )
   .join("")}</div>
 <p class="muted">Separate teaching photographs from different people and cameras. Neither is Daniel’s eye. Compare anatomy only. Use the fictional exam for laterality and foveal status.</p>
 ${reviewed ? `<p><b>Your observation</b> · ${imaging.report}</p><p><em>Teaching overlay</em> · The gold outline highlights a retinal break in the raised, folded area. ${imaging.point ? "Blue shows your original mark." : ""} Localization is ungraded and awaits specialist review.</p><p><b>Daniel’s simulated exam</b> · ${scenario.exam.fundus[1]}</p>` : `<p>Mark a suspicious area on A, or record that you cannot localize it. Use arrow keys or tap. Drag in Pan mode.</p><div class="strip"><select id="finding" aria-label="Observed feature"><option value="">Choose an observation</option><option>Retinal elevation with a possible break</option><option>Isolated dark spot without elevation</option><option>No definite abnormality</option><option>Uncertain location or finding</option></select><button id="clearMark">Clear mark</button><button class="go" id="recordFinding">Record &amp; reveal</button></div>`}
 <p role="status" id="status"></p>
 <details><summary>Image sources and licenses</summary>${photos.map((p) => `<p><a target="_blank" rel="noopener" href="${p.source}">${p.author} · Wikimedia Commons</a> · <a target="_blank" rel="noopener" href="${p.licenseURL}">${p.license}</a> · Original file unchanged. Display adjustments and overlays by On Call.</p>`).join("")}</details>`;
  const supplemental =
    tab === "oct"
      ? [
          "macula.svg",
          "Simulated macular OCT diagram",
          "Schematic only. A central section cannot exclude a peripheral lesion. " +
            scenario.exam.oct[1],
        ]
      : [
          "perspective.svg",
          "Approximate view through Daniel’s right eye",
          "Simulated experience based on his account. Floaters and a lower shadow are shown. Flashes are omitted. This is not a visual field test.",
        ];
  popup(
    `<div id="studio"><div class="row"><small>Daniel Reed · Imaging</small><div>${!has("page") && !complete ? '<button id="quickPage">Page retina now</button>' : ""}<button onclick="this.closest('dialog').close()">Return to case</button></div></div><div class="strip">${tabs.map(([key, label]) => `<button aria-pressed="${key === tab}" onclick="openStudy('${key}')">${label}</button>`).join("")}</div>${fundus ? controls : `<h2>${supplemental[1]}</h2><img class="sheet" src="${imageBase + supplemental[0]}" alt="${supplemental[1]}"><p>${supplemental[2]}</p>`}</div>`,
  );
  if ($("#quickPage"))
    $("#quickPage").onclick = () => {
      $("dialog").close();
      eyeAction("page");
    };
  if (!fundus) return;
  const frames = [...document.querySelectorAll("#studies .viewport")];
  const bound = (x, a, b) => Math.min(b, Math.max(a, x));
  function paint() {
    $("#scale").textContent = Math.round(imaging.zoom * 100) + "%";
    frames.forEach((frame, i) => {
      const img = frame.querySelector("img");
      if (!img.naturalWidth) return;
      const w = frame.clientWidth,
        h = frame.clientHeight;
      const factor =
        Math.min(w / img.naturalWidth, h / img.naturalHeight) * imaging.zoom;
      const iw = img.naturalWidth * factor,
        ih = img.naturalHeight * factor;
      const shift = imaging.offsets[i];
      const dx = Math.max(0, (iw - w) / 2),
        dy = Math.max(0, (ih - h) / 2);
      shift.x = bound(shift.x, -dx, dx);
      shift.y = bound(shift.y, -dy, dy);
      const x = (w - iw) / 2 + shift.x,
        y = (h - ih) / 2 + shift.y;
      Object.assign(img.style, {
        left: x + "px",
        top: y + "px",
        width: iw + "px",
        height: ih + "px",
        filter: "contrast(" + imaging.contrast + "%)",
      });
      frame.style.cursor =
        i || reviewed || imaging.mode === "pan" ? "grab" : "crosshair";
      if (i) return;
      frame.querySelectorAll("span").forEach((node) => node.remove());
      function overlay(cls, p) {
        const dot = document.createElement("span");
        dot.className = cls;
        dot.style.left = x + p.x * iw + "px";
        dot.style.top = y + p.y * ih + "px";
        if (p.width) {
          dot.style.width = p.width * iw + "px";
          dot.style.height = p.height * ih + "px";
        }
        frame.append(dot);
      }
      if (reviewed) overlay("guide", studies.annotation);
      if (imaging.point) overlay("target", imaging.point);
    });
  }
  function setMark(x, y) {
    imaging.point = { x: bound(x, 0, 1), y: bound(y, 0, 1) };
    $("#status").textContent =
      "Mark at " +
      Math.round(imaging.point.x * 100) +
      "% across, " +
      Math.round(imaging.point.y * 100) +
      "% down.";
    paint();
  }
  frames.forEach((frame, i) => {
    const img = frame.querySelector("img");
    img.onload = paint;
    img.onerror = () => {
      $("#status").textContent =
        "Image unavailable. Close and reopen to retry.";
    };
    let drag;
    frame.onpointerdown = (e) => {
      const rect = img.getBoundingClientRect();
      if (!img.naturalWidth) return;
      if (i || reviewed || imaging.mode === "pan") {
        frame.setPointerCapture(e.pointerId);
        drag = {
          x: e.clientX - imaging.offsets[i].x,
          y: e.clientY - imaging.offsets[i].y,
        };
      } else if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      )
        setMark(
          (e.clientX - rect.left) / rect.width,
          (e.clientY - rect.top) / rect.height,
        );
    };
    frame.onpointermove = (e) => {
      if (drag) {
        imaging.offsets[i] = { x: e.clientX - drag.x, y: e.clientY - drag.y };
        paint();
      }
    };
    frame.onlostpointercapture = () => (drag = null);
    frame.onkeydown = (e) => {
      const dir = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        Enter: [0, 0],
      }[e.key];
      if (!dir) return;
      e.preventDefault();
      if (!i && !reviewed && imaging.mode === "mark") {
        const p = imaging.point || { x: 0.5, y: 0.5 };
        setMark(p.x + dir[0] * 0.02, p.y + dir[1] * 0.02);
      } else {
        imaging.offsets[i].x += dir[0] * 24;
        imaging.offsets[i].y += dir[1] * 24;
        paint();
      }
    };
  });
  for (const key of ["mark", "pan"])
    $("#" + key).onclick = () => {
      imaging.mode = key;
      for (const k of ["mark", "pan"])
        $("#" + k).setAttribute("aria-pressed", key === k);
      paint();
    };
  $("#mark").disabled = reviewed;
  $("#plus").onclick = () => {
    imaging.zoom = Math.min(6, imaging.zoom + 0.5);
    paint();
  };
  $("#minus").onclick = () => {
    imaging.zoom = Math.max(1, imaging.zoom - 0.5);
    paint();
  };
  $("#contrast").oninput = (e) => {
    imaging.contrast = +e.target.value;
    paint();
  };
  $("#resetView").onclick = () => {
    imaging.zoom = 1;
    imaging.contrast = 100;
    $("#contrast").value = 100;
    paint();
  };
  $("#compare").onclick = () => {
    imaging.compare = !imaging.compare;
    openStudy();
  };
  if (!reviewed) {
    $("#finding").selectedIndex = imaging.finding;
    $("#finding").onchange = (e) => (imaging.finding = e.target.selectedIndex);
    $("#clearMark").onclick = () => {
      imaging.point = null;
      $("#status").textContent = "Mark cleared.";
      paint();
    };
    $("#recordFinding").onclick = () => {
      const f = $("#finding");
      if (!f.value || (f.selectedIndex < 3 && !imaging.point)) {
        $("#status").textContent =
          "Choose an observation. Mark its location or choose an uncertain finding.";
        return;
      }
      const p = imaging.point;
      imaging.report =
        f.value +
        (p
          ? " · " +
            Math.round(p.x * 100) +
            "% across, " +
            Math.round(p.y * 100) +
            "% down"
          : " · No mark");
      imaging.zoom = 1;
      imaging.contrast = 100;
      imaging.mode = "pan";
      eyeRecord("localization", "Image observation", imaging.report);
      eyeLine = scenario.exam.fundus[1];
      render();
      openStudy();
    };
  }
  resizeStudy = new ResizeObserver(paint);
  frames.forEach((frame) => resizeStudy.observe(frame));
  paint();
}
