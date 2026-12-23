let guideNumber = 0,
  guideScene = null,
  guideMode = "video",
  guideMarker = 0,
  guideStep = 0,
  guideCompleted = {};
try {
  guideCompleted =
    JSON.parse(localStorage.getItem("nerveTechniqueChecks")) || {};
} catch {}
const stepNames = ["Position", "Record", "Stimulate", "Check"];
const studyLabel = (s) => s.name + " · " + s.kind + " — " + s.target;
const labelsFor = (s) => [
  "G1",
  "G2",
  "G",
  ...s.sites.map((_, i) => "S" + (i + 1)),
];
const regions = ["Upper limb", "Lower limb", "Special studies"];
function guidePage(i = guideNumber, top = true) {
  teardown();
  showingIntro = false;
  activeTab(1);
  guideNumber = i;
  guideMarker = guideStep = 0;
  const s = nerveStudies[i],
    group = nerveStudies.filter((a) => a.region === s.region);
  const q = [s.wrong, s.answer];
  if ([1, 2, 5, 6, 9, 11, 13, 14, 17, 20].includes(i)) q.reverse();
  const direct = i === 2 ? 6 : i === 1 ? 5 : 0;
  const label =
    i === 2 ? "Ulnar case" : i === 1 ? "Sensory case" : "Median case";
  app.innerHTML = `<div class="intro row lessonHead"><div><div class="eyebrow">Clinical skills · <span id="doneCount"></span></div><h1>Nerve conduction techniques</h1><p>Follow Nova’s demonstration, inspect each electrode and check your placement.</p></div><button class="primary" onclick="simulation()">Open simulator →</button></div>
 <section class="card guidePicker">
 <div class="guideTabs">${regions.map((r, k) => `<button aria-pressed="${r === s.region}" onclick="guidePage(${[0, 11, 18][k]},false)">${r}</button>`).join("")}</div>
 <div class="pick"><label for="studyChoice">Choose a study</label>
 <select id="studyChoice" onchange="guidePage(+this.value,false)">${group.map((a) => `<option value="${nerveStudies.indexOf(a)}" ${a === s ? "selected" : ""}>${guideCompleted[nerveStudies.indexOf(a)] ? "✓ " : ""}${studyLabel(a)}</option>`).join("")}</select></div></section>
 <div class="guideGrid"><section class="card viewer guideMedia"><div class="tools" id="guideTools"><button onclick="switchGuide('video')">▷ Nova video</button><button onclick="switchGuide('model')">◇ 3D placement</button><button onclick="guideVR()">◉ VR</button><small>${s.kind === "Motor" ? "CMAP · mV" : "SNAP · µV"}</small></div>
 <div class="screen" id="guideScreen"><video id="film" aria-label="${studyLabel(s)} with Nova" preload="auto" playsinline src="techniques/guide${i}.mp4"></video><canvas id="placement" tabindex="0" aria-label="${s.view} electrode model. Rotate with arrow keys. Select a marker below for details."></canvas></div>
 <div id="playStrip"><button id="playDemo" onclick="toggleGuide()">▷ Play lesson</button><input aria-label="Video time" type="range" min="0" max="1000" value="0" oninput="if(film.duration)film.currentTime=film.duration*this.value/1000"><span id="guideTime"></span><button id="fullDemo" onclick="fullGuide()" aria-label="Full screen">⛶</button></div>
 <div id="modelStrip" hidden><div class="bottom"><small>Drag to rotate · Play for voice guidance</small><button aria-label="Zoom out" onclick="guideScene.adjust(.85)">−</button><button aria-label="Zoom in" onclick="guideScene.adjust(1.18)">+</button><button aria-label="Reset view" onclick="guideScene.adjust(0)">${icon("reset")}</button></div>
 <div class="markerRow">${labelsFor(s)
   .map((t, k) => `<button onclick="pickPad(${k})">${t}</button>`)
   .join("")}</div><div id="padInfo" aria-live="polite"></div></div>
 <div class="key"><span>G1 Active</span><span>G2 Reference</span><span>G Ground</span><span>S Stimulus</span></div></section>
 <section class="card protocol"><div class="eyebrow">${s.region} · ${s.kind}</div><h2>${s.name} nerve</h2><p>${s.target} · ${s.view}</p><div id="guideSteps">${s.lines.map((a, k) => `<button onclick="seekStep(${k})"><b>${k + 1}</b><span><strong>${stepNames[k]}</strong>${a}</span></button>`).join("")}</div></section></div>
 <section class="card guideTip"><h2>${[0, 1, 2, 3, 4, 7, 11, 13, 14, 15].includes(i) ? "Example laboratory protocol" : "Technique note"}</h2><p>${s.extra}</p><p class="guideCaution">${i === 20 || i === 18 || i === 19 || [9, 10, 17].includes(i) ? "Specialist demonstration only. " : "Simulation only. "}Diagrams simplify the anatomy. Confirm landmarks and distances with your supervisor’s protocol.</p>
 <details><summary>Preparation, measurement and supervision</summary><p>Practise on the model. Clinical testing requires consent, trained supervision and a local safety protocol. Check skin condition and temperature, clean recording sites, support the limb and verify low, balanced electrode impedances. The diagrams flatten some surfaces and are not drawn to scale.</p>
 <p>G1 is the active recording electrode. G2 is the reference. G is the ground, generally between recording and stimulation. S marks the stimulating cathode. For these conventional examples the anode is farther from G1. Each stimulus site is tested separately. Measure along the nerve path with the limb held in the protocol position. Match distance, temperature, age and recording method to the reference data.</p>
 <p>${s.kind === "Motor" ? "For a motor response, check the target twitch and waveform onset. Confirm a response plateau and adequate supramaximal stimulation at each site before comparing amplitudes. Motor velocity requires two sites along the same nerve and recording from the same muscle." : "These sensory demonstrations are antidromic. Check a repeatable waveform above the noise. Divide cathode-to-G1 distance in millimetres by onset latency in milliseconds for velocity in metres per second. Keep peak and onset latencies distinct."}</p></details></section>
 <section class="card quiz"><div class="eyebrow">Placement check</div><h2>${s.question}</h2><div class="choices">${q.map((a) => `<button class="answer" onclick="gradePlacement(${a === s.answer})">${a}</button>`).join("")}</div><div id="guideAnswer" aria-live="polite"></div></section>
 <div class="row guideEnd"><button class="outline" onclick="${i ? "guidePage(" + (i - 1) + ")" : "introPage(2,true)"}">← ${i ? "Previous study" : "Fundamentals"}</button>
 ${[0, 1, 2].includes(i) ? `<button class="outline" onclick="start(${direct})">${label} →</button>` : ""}
 <button class="primary" onclick="${i === 20 ? "simulation()" : "guidePage(" + (i + 1) + ")"}">${i === 20 ? "Start simulator" : "Next study"} →</button></div>
 <details class="guideSources"><summary>Sources and scope</summary><p>These original teaching examples cover selected surface studies. They simplify the anatomy and do not show every variant or prescribe patient-specific settings. The four steps for each study describe the video steps. The simulator uses separate fictional cases.</p>
 <p>Preston DC and Shapiro BE, <a href="https://www.us.elsevierhealth.com/electromyography-and-neuromuscular-disorders-9780323661805.html" target="_blank" rel="noopener">Electromyography and Neuromuscular Disorders, 4th edition</a>. The grouping follows the published contents for chapters 10 and 11. <a href="https://www.us.elsevierhealth.com/media/wysiwyg/us/pdf/sample-chapter-20-9780323661805.pdf" target="_blank" rel="noopener">Chapter 20, Box 20.2</a> supports routine median, ulnar and superficial radial examples.</p>
 <p>Example distances and recording sites come from the methods of the open-access studies on <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8015621/" target="_blank" rel="noopener">motor conduction</a> and <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8015524/" target="_blank" rel="noopener">sensory conduction</a>. Other montages are illustrative and require local validation.</p></details>
 <footer>Educational models only · Practice on patients requires qualified clinical supervision</footer>`;
  const f = el("film");
  saveSound();
  updateCount();
  f.onloadedmetadata = guideClock;
  f.ontimeupdate = guideClock;
  f.onplay = () => {
    stopSpeech();
    el("playDemo").textContent = "Ⅱ Pause";
  };
  f.onpause = () => {
    el("playDemo").textContent = "▷ Play lesson";
  };
  f.onended = () => {
    el("playDemo").textContent = "↻ Replay";
  };
  f.onclick = toggleGuide;
  f.onfullscreenchange = () => {
    f.controls = !!document.fullscreenElement;
  };
  switchGuide(guideMode);
  guideClock();
  if (top) scrollTo(0, 0);
}
function updateCount() {
  el("doneCount").textContent =
    Object.keys(guideCompleted).length +
    " of " +
    nerveStudies.length +
    " checks passed";
}
function gradePlacement(ok) {
  const s = nerveStudies[guideNumber];
  sound(ok ? "ok" : "retry");
  if (ok) {
    const opt = el("studyChoice").selectedOptions[0];
    if (!opt.textContent.startsWith("✓"))
      opt.textContent = "✓ " + opt.textContent;
    guideCompleted[guideNumber] = true;
    try {
      localStorage.setItem(
        "nerveTechniqueChecks",
        JSON.stringify(guideCompleted),
      );
    } catch {}
    updateCount();
  }
  el("guideAnswer").innerHTML =
    `<div class="note ${ok ? "ok" : "error"}">${ok ? "Correct. " + s.answer + ". " + s.extra : "Review the recording and stimulus landmarks, then try again."}</div>`;
}
function guideClock() {
  const f = el("film");
  if (!f || !el("playStrip")) return;
  const t = f.currentTime,
    s = nerveStudies[guideNumber];
  el("guideTime").textContent =
    Math.floor(t) + " / " + Math.ceil(f.duration || s.times[3] + 6) + " s";
  el("playStrip").querySelector("input").value = f.duration
    ? (1000 * t) / f.duration
    : 0;
  const step = Math.max(
    0,
    s.times.findLastIndex((a) => t >= a),
  );
  if (guideMode === "model" && !f.paused && guideScene) {
    const progress =
      (t - s.times[step]) / ((s.times[step + 1] || f.duration) - s.times[step]);
    const pad =
      step === 1
        ? progress < 0.47
          ? 0
          : progress < 0.87
            ? 1
            : 2
        : step === 2
          ? 3 +
            Math.min(s.sites.length - 1, Math.floor(progress * s.sites.length))
          : 0;
    if (pad !== guideMarker) pickPad(pad, true);
  }
  if (guideMode === "video" || !f.paused) markStep(step);
}
function markStep(k) {
  guideStep = k;
  Array.from(el("guideSteps").children).forEach((b, j) =>
    b.setAttribute("aria-current", j === k ? "step" : "false"),
  );
}
function seekStep(k) {
  if (guideMode === "model") {
    pickPad([0, 0, 3, 0][k], true);
    markStep(k);
  }
  const f = el("film");
  f.currentTime = nerveStudies[guideNumber].times[k] + 0.02;
  f.play().catch(() => {});
}
function toggleGuide() {
  const f = el("film");
  if (f.paused) f.play().catch(() => {});
  else f.pause();
}
async function fullGuide() {
  const f = el("film");
  try {
    if (f.requestFullscreen) await f.requestFullscreen();
    else if (f.webkitEnterFullscreen) f.webkitEnterFullscreen();
    else f.controls = true;
  } catch {
    f.controls = true;
  }
}
function pickPad(k, auto = false) {
  if (!auto) el("film")?.pause();
  const s = nerveStudies[guideNumber];
  guideMarker = k;
  guideScene?.highlight(k);
  Array.from(document.querySelectorAll(".markerRow button")).forEach((b, j) =>
    b.setAttribute("aria-pressed", j === k),
  );
  const name = ["G1 · " + s.target, "G2 · Reference", "G · Ground", ...s.sites][
    k
  ];
  el("padInfo").textContent =
    name +
    ". " +
    (k === 2
      ? "Place between the stimulation and recording areas when practical."
      : s.lines[k < 2 ? 1 : 2]);
  markStep(k < 3 ? 1 : 2);
}
function switchGuide(next) {
  let f = el("film"),
    video = next === "video";
  f.pause();
  guideMode = next;
  f.style.display = video ? "block" : "none";
  el("placement").style.display = video ? "none" : "block";
  el("fullDemo").hidden = !video;
  el("modelStrip").hidden = video;
  Array.from(el("guideTools").querySelectorAll("button")).forEach((b, k) =>
    b.classList.toggle("current", k === (video ? 0 : 1)),
  );
  if (video) {
    guideClock();
    return;
  }
  try {
    guideScene ??= placementModel(
      el("placement"),
      guideNumber,
      nerveStudies[guideNumber],
      pickPad,
    );
    pickPad(guideMarker);
  } catch (e) {
    console.warn(e);
    switchGuide("video");
    show(
      "3D unavailable",
      "<p>Use a browser with WebGL enabled to rotate the model. Nova’s captioned video shows the same placement points.</p>",
    );
  }
}
async function guideVR() {
  let xr;
  try {
    if (!navigator.xr) throw Error();
    switchGuide("model");
    if (!guideScene) return;
    xr = await navigator.xr.requestSession("immersive-vr");
    const video = el("film");
    xr.addEventListener("end", () => video.pause());
    await guideScene.immerse(xr);
    video.currentTime = 0;
    video.play().catch(() => {});
  } catch {
    if (xr) await xr.end().catch(() => {});
    show(
      "View the electrode model in VR",
      '<p>Open this lesson in a WebXR headset browser over HTTPS and grant immersive access. Select VR and use the controller trigger to cycle through the active, reference, ground and stimulus markers. Use the headset controls to exit.</p><button class="primary" onclick="modal.close();switchGuide(\'model\')">Explore in 3D</button>',
    );
  }
}
