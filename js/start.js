// All paths resolve relative to the HTML page, including on GitHub Pages project sites.
const $ = (selector) => document.querySelector(selector);
const routes = {
  triage: "triage",
  behavioral: "elena",
  eye: "daniel",
  cardio: "emi",
  ed: "maria",
  ward: "leon",
  rt: "leon",
  blantyre: "thandiwe",
};
const requested = new URLSearchParams(location.search).get("unit");
const unit = Object.hasOwn(routes, requested) ? requested : "ed";
const behavioral = unit === "behavioral";
const cardio = unit === "cardio";
const rt = unit === "rt";
const bl = unit === "blantyre",
  ward = !behavioral && unit !== "ed" && unit !== "eye";
let scenario,
  pics,
  data,
  observations,
  accepted = false,
  complete = false;
const log = [],
  facts = new Set(),
  has = (key) => facts.has(key);
async function readJSON(path) {
  const res = await fetch(path);
  if (!res.ok) throw Error(path + " " + res.status);
  return res.json();
}
function loadScript(name) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "./js/" + name + ".js";
    script.onload = resolve;
    script.onerror = reject;
    document.body.append(script);
  });
}
async function start() {
  scenario = await readJSON("./scenarios/" + routes[unit] + ".json");
  if (rt) {
    Object.assign(scenario, await readJSON("./scenarios/respiratory.json"));
    scenario.scenes[0].description = scenario.wardDescription;
    scenario.scenes[1].extra[1] += " " + scenario.order;
    scenario.overrides[0].description =
      "You are the respiratory therapist covering the medical ward. Review the consult and meet Grace on level 3.";
    await loadScript("respiratory");
  }
  if (unit === "triage") {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "./css/triage.css";
    document.head.append(css);
    await loadScript("navigation");
    await loadScript("triage");
    startTriage();
    document.body.inert = false;
    return;
  }
  const environment = await readJSON(
    "./environments/" + scenario.environment + ".json",
  );
  const scenes = [...environment.scenes, ...scenario.scenes];
  Object.assign(scenes, scenario.overrides);
  data = scenes.map((s) => [
    s.level,
    s.title,
    s.description,
    s.destination,
    ...s.point,
    ...s.extra,
  ]);
  observations = scenes.map((s) => s.observations);
  pics = [...environment.images, ...scenario.images].map(
    (name) => "./assets/" + scenario.environment + "/" + name + ".jpg",
  );
  if (ward) {
    $("#plan img").alt = "Medical ward floor plan";
    $("header span").textContent =
      (scenario.role || "Registered nurse") + " · Inpatient";
    $("#map small").textContent = bl ? "Bay B · Medical" : "Medical · Level 3";
    $("#plan button:nth-of-type(2)").textContent = scenario.room;
    $("#plan button:nth-of-type(3)").remove();
  }
  if (unit === "eye") {
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = "./css/viewer.css";
    document.head.append(style);
    await loadScript("viewer");
  }
  await loadScript("navigation");
  if (behavioral) {
    await loadScript("behavioral");
    render();
    document.body.inert = false;
    return;
  }
  if (cardio) await loadScript("cardiology");
  if (unit === "eye")
    $("header span").textContent = "Ophthalmologist · Emergency";
  await loadScript(
    unit === "eye" ? "ophthalmology" : ward ? "inpatient" : "emergency",
  );
  await loadScript("safety");
  render();
  document.body.inert = false;
  if (requested !== unit) units();
}
start().catch((error) => {
  console.error(error);
  document.body.inert = false;
  document.body.innerHTML =
    '<h2>The shift could not load.</h2><p>Check your connection and reload the page.</p><button onclick="location.reload()">Retry</button>';
});
