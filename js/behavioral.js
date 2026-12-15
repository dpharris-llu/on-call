$("header span").textContent = "Behavioral health · Outpatient";
$("footer label").remove();
$("#toggle").textContent = "Route";
function assignment() {
  popup(`<small>Behavioral health · Pediatric referral</small><h2>Meet Elena</h2>
 <p>Elena agreed to counseling after her son Mateo’s second emergency visit for asthma. Two appointments were missed. The referral gives no reason.</p>
 <p>You’re a supervised trainee. Meet Elena privately, listen for her priorities and agree on one feasible next step. Respect her choice if she wants to stop.</p>
 ${n === 4 ? '<button class=go onclick="acceptReferral()">Enter counseling room →</button>' : accepted ? "<p>Referral received.</p>" : "<p>Receive the referral at behavioral health reception.</p>"}`);
}
function acceptReferral() {
  accepted = true;
  $("dialog").close();
  go(5);
}
const visit = document.createElement("iframe");
visit.id = "visit";
visit.title = "Behavioral health conversation with Elena";
visit.hidden = true;
$("main").after(visit);
visit.onload = () => {
  const doc = visit.contentDocument;
  if (!doc?.querySelector("main")) return;
  const resize = () => {
    if (!visit.hidden) visit.style.height = doc.body.offsetHeight + 2 + "px";
  };
  new ResizeObserver(resize).observe(doc.body);
  resize();
};
function displayVisit() {
  const active = n === 6;
  visit.hidden = !active;
  document.body.classList.toggle("inVisit", active);
  if (active && !visit.hasAttribute("src")) visit.src = "./behavioral-health/";
  return active;
}
