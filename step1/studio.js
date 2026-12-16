const introText =
  "Good morning. I’m Doctor Chen. Maya used to run five miles. Now she stops halfway up the library stairs. Before we open her chart, what would you like to ask her?";
const candidates = [
  ["Kokoro", "Current voice · Dr. Chen’s script", "chen0.mp3?v=kokoro1"],
  [
    "Sarah",
    "Mature and reassuring",
    "EXAVITQu4vr4xnSDxMaL/01a3e33c-6e99-4ee7-8543-ff2216a32186.mp3",
  ],
  [
    "Alice",
    "Clear and engaging",
    "Xb7hH8MSUJpSbSDYk0k2/d10f7534-11f6-41fe-a012-2de1e482d336.mp3",
  ],
  [
    "Matilda",
    "Professional and measured",
    "XrExE9yKIg1WjnnlVkGX/b930e18d-6b4d-466e-bab2-0ae97c6d8535.mp3",
  ],
];
const imports = new Map();
function favorite() {
  return candidates.some(([name]) => name === data.chenChoice)
    ? data.chenChoice
    : "Kokoro";
}
function introSource() {
  return imports.get(favorite()) || candidates[0][2];
}
function selectVoice(i) {
  data.chenChoice = candidates[i][0];
  save();
  document.querySelectorAll(".cast").forEach((el, j) => {
    el.setAttribute("aria-pressed", i === j);
    el.textContent = i === j ? "✓ Preferred" : "Choose voice";
  });
  $("selection").textContent =
    favorite() +
    (imports.has(favorite())
      ? " · Custom introduction ready for this tab"
      : " · Preference saved on this device");
}
function loadReading(i, file) {
  if (!file) return;
  const url = URL.createObjectURL(file),
    test = new Audio();
  test.onerror = () => {
    URL.revokeObjectURL(url);
    $("selection").textContent =
      "Could not play this file. Choose an MP3 recording.";
  };
  test.onloadedmetadata = () => {
    const name = candidates[i][0];
    if (imports.has(name)) URL.revokeObjectURL(imports.get(name));
    imports.set(name, url);
    $("sample" + i).src = url;
    $("type" + i).textContent = "Imported reading";
    selectVoice(i);
  };
  test.src = url;
}
function studio() {
  return `<small>On Call　 /　 Casting room</small><h1>Dr. Chen’s voice</h1>
<div class="split audition"><div><img src="rounds.jpg?v=chen2" alt="Dr. Chen and Maya"><p>“${introText}”</p></div>
<div><small>Morning rounds　 /　 Take 01</small><h2>Listen for the pause</h2><p>Does the last question give you room to think? Compare Kokoro’s introduction with three public ElevenLabs demos. Each demo uses its own script.</p>
<p id=selection role=status>${favorite()} · ${imports.has(favorite()) ? "Custom introduction ready for this tab" : "Current preference"}</p>
${btn("Try in rounds →", "startVisit(true)", "gold")}</div></div>
<div class="grid audition">${candidates
    .map(
      (
        [name, tone, path],
        i,
      ) => `<div class=tile><small id=type${i}>${imports.has(name) ? "Imported reading" : i ? "ElevenLabs demo" : "In use"}</small><h3>${name}</h3><p>${tone}</p>
<audio aria-label="${name} sample" id=sample${i} controls preload=none onplay="document.querySelectorAll('audio').forEach(a=>{if(a!==this)a.pause()})" src="${imports.get(name) || (i ? "https://storage.googleapis.com/eleven-public-prod/premade/voices/" : "") + path}" onerror="this.nextElementSibling.hidden=false"></audio><p hidden>Audio unavailable. Check your connection or import a reading.</p>
<button class=cast aria-pressed="${favorite() === name}" onclick="selectVoice(${i})">${favorite() === name ? "✓ Preferred" : "Choose voice"}</button>
${i ? `<label>Import introduction<input type=file accept="audio/mpeg" onchange="loadReading(${i},this.files[0])"></label>` : ""}</div>`,
    )
    .join("")}</div>
<section><h2>Use the same script</h2><p><a href="private-audition.html" download>Download the private audition tool ↓</a> and open it on your computer. Generate an MP3 with your ElevenLabs account, then import it under the matching voice above. Generation uses account credits.</p><p>Only the voice preference persists. An imported file stays in this tab until refresh and replaces only the opening line in your preview. Without an import, this preview uses Kokoro. Regular rounds open with the Synthesia video. Public demos never play during the case.</p></section>`;
}
