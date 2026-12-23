const icons = {
  sim: "M2 12h5l3-9 4 18 3-12 2 3h3",
  cases: "M3 7h18v14H3z M8 7V4q0-1 1-1h6q1 0 1 1v3M3 12q9 4 18 0M12 12v3",
  book: "M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15",
  reset: "M3 11a9 9 0 1 1 2 7M3 4v7h7",
  bolt: "M14 2L4 14h7l-1 8 10-12h-7z",
  temp: "M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0M12 10v8",
  target: "M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l9-9M17 3v4h4",
  hint: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4",
  close: "M6 6l12 12M6 18L18 6",
  check: "M4 12l5 5L20 5",
  hand: "M6 13V6a1.5 1.5 0 0 1 3 0v6-9a1.5 1.5 0 0 1 3 0v9-8a1.5 1.5 0 0 1 3 0v8-5a1.5 1.5 0 0 1 3 0v9a6 6 0 0 1-6 6h-1q-3 0-5-3l-4-6q0-3 4 0z",
};
function icon(k, c = "none") {
  return (
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="' +
    c +
    '" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    icons[k] +
    '"/></svg>'
  );
}
nav.innerHTML =
  '<button onclick="simulation()">' +
  icon("sim") +
  'Simulator</button><button onclick="library()">' +
  icon("cases") +
  'Case library</button><button onclick="guide()">' +
  icon("book") +
  "Study guide</button>";
const cases = [
  [
    "Median nerve study",
    "A healthy volunteer is here for a routine motor study of the right hand.",
    8.4,
    3.4,
    4,
    8.1,
    "Normal motor pattern",
    "Both amplitudes are preserved. Distal onset is prompt and forearm conduction is within the teaching range.",
  ],
  [
    "Weak grip",
    "A patient reports progressive hand weakness and distal numbness in both feet.",
    2.1,
    3.7,
    4.4,
    2,
    "Axonal loss pattern",
    "Low responses at both sites with relatively preserved speed suggest fewer functioning motor axons. Verify recording placement and adequate stimulation first.",
  ],
  [
    "Night-time tingling",
    "Thumb and index finger tingling wakes a patient at night.",
    7.5,
    5.9,
    4,
    7.2,
    "Distal median slowing",
    "Delayed distal onset with preserved forearm speed suggests median neuropathy at the wrist. Confirm with sensory comparisons and clinical findings.",
  ],
  [
    "Progressive weakness",
    "A patient has symmetrical weakness and reduced reflexes.",
    7.8,
    6,
    7,
    7.1,
    "Demyelinating pattern",
    "Marked slowing and prolonged latency suggest myelin dysfunction. Multiple nerves and clinical criteria are needed to evaluate conditions such as CIDP.",
  ],
  [
    "Winter commute",
    "A volunteer has just arrived from outdoors. Check the conditions before interpreting.",
    8,
    3.5,
    4.2,
    7.8,
    "Temperature effect",
    "Warming restored timing and reduced the exaggerated amplitude. Always control temperature before attributing slowing to disease.",
  ],
  [
    "Neck and arm pain",
    "Neck pain radiates into the index finger. Test the median sensory response.",
    26,
    2.6,
    0,
    0,
    "Compatible with a root lesion",
    "A lesion proximal to the dorsal root ganglion usually spares the distal SNAP. A preserved response can fit radiculopathy but cannot establish it.",
  ],
  [
    "Elbow symptoms",
    "The little finger tingles during sustained elbow flexion. Compare ulnar responses.",
    9,
    3,
    5,
    3.4,
    "Possible conduction block",
    "The proximal CMAP falls by 62%. Check stimulation, dispersion, area and anatomical variants. Localize with short segments across the elbow before diagnosing block.",
  ],
  [
    "Unexpected amplitude drop",
    "Ulnar motor testing shows a surprising result despite normal hand strength.",
    9.6,
    3.1,
    5,
    4.2,
    "Martin–Gruber crossover",
    "Median stimulation at the elbow recruits extra fibers to the ulnar muscle. These fibers cross in the forearm, mimicking ulnar block.",
  ],
];
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem("nerveLab1")) || {};
} catch {}
let n,
  c,
  sens,
  ul,
  cold,
  site,
  ma,
  stage,
  dist,
  prox,
  amp,
  lat,
  delay,
  pa,
  points,
  hinted,
  feedback,
  hintOpen;
function start(i) {
  leaveIntro();
  modal.close();
  n = i;
  c = cases[i];
  sens = i === 5;
  ul = i >= 6;
  cold = i === 4;
  amp = cold ? 9.6 : c[2];
  lat = cold ? 4.8 : c[3];
  delay = c[4];
  pa = 0;
  site = 0;
  ma = 30;
  stage = 0;
  dist = true;
  prox = false;
  points = 100;
  hinted = {};
  feedback = "";
  hintOpen = false;
  render();
  if (navigator.userActivation?.isActive) say(caseKey());
  scrollTo(0, 0);
}
function focusLab() {
  document
    .querySelector(".lab")
    .scrollIntoView({ behavior: "smooth", block: "center" });
}
function anatomy() {
  let y = ul ? 208 : 171,
    rx = sens ? 548 : ul ? 462 : 442,
    ry = sens ? 135 : ul ? 222 : 143;
  function pad(x, y, color = "#f7f7ff") {
    return (
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')" filter="url(#shadow)"><rect x="-13" y="-17" width="26" height="34" rx="8" fill="' +
      color +
      '" stroke="#a49db1"/><circle r="9" fill="#a9afc2" stroke="white" stroke-width="2"/><circle r="5" fill="#333550"/></g>'
    );
  }
  function stim(i, x, t) {
    let on = site === i;
    return `<g tabindex="0" role="button" aria-label="Select ${t}" aria-pressed="${on}" class="site" onclick="selectSite(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectSite(${i})}"><path d="M${x} 82V${y}" stroke="${on ? "#6543df" : "#787290"}" stroke-dasharray="4 3" stroke-width="2"/><rect x="${x - 48}" y="51" width="96" height="34" rx="17" fill="${on ? "#6543df" : "white"}" stroke="#cdc9e8"/><text x="${x}" y="73" text-anchor="middle" font-size="${t.length > 8 ? 13 : 16}" font-weight="600" fill="${on ? "white" : "#33314a"}">${t}</text><circle cx="${x}" cy="${y}" r="23" fill="${on ? "#6847e63b" : "#ffffff44"}" stroke="${on ? "#6644df" : "#fff"}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="15" fill="${on ? "#6543df" : "white"}" stroke="white" stroke-width="3"/><path transform="translate(${x - 12} ${y - 12})" fill="${on ? "white" : "#6644df"}" d="${icons.bolt}"/></g>`;
  }
  return `<svg width="100%" viewBox="0 0 660 320" aria-label="Simulated right upper limb, palm up">
<defs><linearGradient id="skin" x2=".15" y2="1"><stop stop-color="#ffe4c9"/><stop offset=".42" stop-color="#ffcca7"/><stop offset=".78" stop-color="#f7b58e"/><stop offset="1" stop-color="#e49778"/></linearGradient><filter id="shadow" x="-50%" y="-50%" width="220%" height="220%"><feDropShadow dx="1" dy="4" stdDeviation="3" flood-opacity=".2"/></filter></defs>
<path fill="url(#skin)" stroke="#cc866b" stroke-width="1.6" d="M-10 105C91 82 170 107 242 121Q351 142 390 125C425 112 436 90 459 79L510 52C531 42 543 60 527 77L480 113Q475 123 493 123L587 116C615 115 615 140 594 143L514 151L617 149C644 149 645 175 619 177L516 181L602 185C627 186 628 210 603 211L509 210L572 218C597 222 592 244 571 244L492 239C449 246 417 232 386 224Q344 215 244 239C132 265 90 278-10 252Z"/>
<path fill="#da83664d" d="M-5 227Q83 266 248 227L355 211Q377 208 403 219Q459 239 503 229L579 239L486 238Q451 245 389 224Q346 212 236 240Q92 281-5 251Z"/>
<path d="M-3 121Q72 100 173 121T333 142" stroke="#fff5d866" stroke-width="9" fill="none" stroke-linecap="round"/>
<g stroke="#bb7156" opacity=".55" stroke-width="1.7" stroke-linecap="round" fill="none"><path d="M96 130Q126 168 103 213M110 125Q129 149 123 175M354 143Q365 165 355 207M365 143Q376 162 366 198M392 141Q454 88 471 155Q473 179 411 203M473 220Q485 194 474 172M492 144Q495 182 488 194M507 124l2 14M545 126l1 12M563 156v14M551 190v12M533 220l-2 12M496 73l10 10M499 160l-1 13M496 189l-2 10"/></g>
<g fill="none" stroke-linecap="round">${["#ac641a", "#ffc129", "#ffec77"].map((color, j) => `<g stroke="${color}" stroke-width="${[10, 7, 3][j]}"><path d="${ul ? "M-5 203Q75 198 110 208C194 224 274 201 350 208Q420 203 461 221" : "M-5 162Q56 153 110 171C199 192 263 166 350 171Q403 178 450 161"}"/><path stroke-width="${[5, 3.5, 1.4][j]}" d="${ul ? "M416 211Q465 201 496 200L589 199M460 221L563 231M441 215L460 186" : "M405 173Q421 139 448 144L509 71M437 166Q469 139 495 136L584 129M444 163Q495 162 606 163M423 171Q459 187 493 189L576 195M462 151L483 132"}"/></g>`).join("")}</g>
<g fill="none" stroke-width="4"><path stroke="#44425f" d="M${rx} ${ry}C${rx - 44} 250 555 265 517 344"/><path stroke="#cf4859" d="M${sens ? 590 : ul ? 532 : 492} ${sens ? 130 : ul ? 230 : 88}C475 200 611 269 559 350"/><path stroke="#407d84" d="M393 187Q351 255 369 338"/></g>
${pad(393, 187, "#b6eddf")}${pad(rx, ry)}${pad(sens ? 590 : ul ? 532 : 492, sens ? 130 : ul ? 230 : 88, "#ffd8d7")}
${sens ? "" : stim(1, 110, ul ? "Above elbow" : "Elbow")}${stim(0, 350, "Wrist")}
<g font-size="14" font-weight="600" fill="#504c70"><path d="M240 ${y + 6}V275h-19" stroke="#73698b" fill="none" stroke-dasharray="4 3"/><circle cx="240" cy="${y + 4}" r="3" fill="#a65d17"/><text x="213" y="280" text-anchor="end">${ul ? "Ulnar" : "Median"} nerve</text><text x="483" y="299" text-anchor="end">${sens ? "Digit II" : ul ? "ADM" : "APB"} recording</text><path d="M486 293h8V${ry + 24}L${rx + 4} ${ry + 17}" stroke="#73698b" stroke-dasharray="3" fill="none"/></g></svg>`;
}
function graph(animate) {
  let scale = sens ? 3 : 10,
    limit = sens ? 8 : 20,
    unit = sens ? "µV" : "mV",
    step = sens ? 10 : 3;
  function wave(a, l, color, offset) {
    let d = "";
    for (let i = 0; i <= 880; i++) {
      let t = (i * limit) / 880,
        u = (t - l) * (sens ? 2.3 : 1),
        v =
          u <= 0
            ? 0
            : u < 1.5
              ? Math.sin((u * Math.PI) / 3) ** 2
              : Math.exp(-((u - 1.5) ** 2) / 0.99) -
                0.35 * Math.exp(-((u - 3.55) ** 2) / 1.8) +
                0.06 * Math.exp(-((u - 5.7) ** 2) / 1.5);
      let noise =
        0.57 * Math.sin(i * 0.51) +
        0.36 * Math.cos(i * 1.9) +
        0.65 * Math.cos(i * 0.11);
      d +=
        (i ? "L" : "M") +
        (40 + i * 0.5) +
        " " +
        (
          140 -
          scale * a * v +
          noise +
          offset +
          (i == 6 ? -15 : i == 8 ? 10 : 0)
        ).toFixed(1);
    }
    return (
      '<path class="' +
      (animate ? "sweep" : "") +
      '" d="' +
      d +
      '" fill="none" stroke="' +
      color +
      '" stroke-width="2.5" stroke-linejoin="round"/>'
    );
  }
  let x = 40 + (lat * 440) / limit,
    peak = x + (1.5 * 440) / limit / (sens ? 2.3 : 1),
    y = 140 - scale * amp;
  let marker =
    stage === 1
      ? `<path d="M${peak} ${y}h13v${140 - y}h-13" stroke="#ffdc84" fill="none"/><circle cx="${peak}" cy="${y}" r="3" fill="#ffdc84"/>`
      : stage === 2 || stage === 3
        ? `<path d="M${x} 36V184 ${stage === 3 && !sens ? "M" + (x + (delay * 440) / limit) + " 36V184" : ""}" stroke="#ffdc84" stroke-dasharray="4 4"/><circle cx="${x}" cy="140" r="3" fill="#ffdc84"/>`
        : "";
  return `<svg viewBox="0 0 500 225" width="100%" role="img" aria-label="Response amplitude in ${unit} plotted against milliseconds, negative up"><defs><pattern id="grid" width="22" height="15" x="40" y="20" patternUnits="userSpaceOnUse"><path stroke="#ffffff13" d="M22 0H0V15" fill="none"/></pattern></defs><rect x="40" y="20" width="440" height="180" fill="url(#grid)"/><g font-size="11" fill="#b3b6d4" text-anchor="middle"><text x="17" y="12">${unit}</text>${Array.from({ length: 7 }, (_, i) => `<path d="M40 ${20 + i * 30}h440" stroke="#ffffff1a"/><text x="19" y="${24 + i * 30}">${(i - 4) * step}</text>`).join("")}${Array.from({ length: 11 }, (_, i) => `<path d="M${40 + 44 * i} 20v180" stroke="#ffffff17"/><text x="${40 + 44 * i}" y="218">${((limit * i) / 10).toFixed(sens ? 1 : 0)}</text>`).join("")}<text x="493" y="204">ms</text></g>${prox ? wave(pa, lat + delay, "#b099ff", 1.5) : ""}${dist ? wave(amp, lat, "#4ceac4", 0) : ""}${marker}</svg>`;
}
function render(animate = false) {
  let unit = sens ? "µV" : "mV",
    has = dist && amp > 0,
    ready = has && ((prox && pa > 0) || sens);
  score.innerHTML =
    '<span style="color:#efa30c">' +
    icon("bolt", "#ffbf28") +
    "</span>" +
    Object.values(saved).reduce((a, b) => a + b, 0) +
    " XP";
  app.innerHTML = `<div class="row intro"><div><div class="flex eyebrow">Case 0${n + 1} / 08 <span class="bars">${cases.map((_, i) => '<i style="background:' + (n === i ? "#6543df" : saved[i] ? "#52c5a3" : "") + '"></i>').join("")}</span></div><h1>${c[0]}</h1><p>${c[1]}</p></div><button class="outline" onclick="start(n)">${icon("reset")} Reset case</button></div>
<div class="grid"><section class="card lab"><div class="scene"><div class="row top"><span class="badge flex">${icon("hand")} Right arm</span><button class="badge" onclick="temperature()" style="color:${cold ? "#b15415" : "#236857"}">${icon("temp")} ${cold ? "29.0" : "33.0"} °C ${cold ? "· Warm hand" : ""}</button></div>${anatomy()}</div>
<div class="row controls"><div><div class="row"><b>Stimulus intensity</b><span class="value" id="val">${ma} mA</span></div><input type="range" aria-label="Stimulus intensity in milliamps" min="0" max="50" value="${ma}" oninput="ma=+this.value;val.textContent=ma+' mA'"></div><button class="primary" onclick="fire()">${icon("bolt", "white")} Stimulate</button></div></section>
<section class="card monitor"><div class="scope"><div class="row"><h2>${sens ? "Sensory" : "Motor"} response · ${sens ? "SNAP" : "CMAP"}</h2><span class="live flex">LIVE</span></div>${graph(animate)}<div class="flex legend"><span><i style="background:#4ceac4"></i>Wrist${dist ? "" : " (pending)"}</span>${sens ? "" : `<span style="opacity:${prox ? 1 : 0.68}"><i style="background:#b099ff"></i>${ul ? "Above elbow" : "Elbow"}${prox ? "" : " (pending)"}</span>`}</div></div><div class="metrics">${[
    ["Amplitude", dist ? amp.toFixed(1) : "—", unit],
    ["Distal latency", has ? lat.toFixed(1) : "—", "ms"],
    ["Velocity", ready && stage >= 4 ? speed() : "—", "m/s"],
  ]
    .map(([k, v, u]) => `<div>${k}<br><strong>${v}</strong> ${u}</div>`)
    .join("")}</div></section></div>
<section id="task" class="card task" aria-live="polite"></section>${citations("simulation", n)}`;
  taskView();
}
function speed() {
  return ((sens ? 140 : ul ? 300 : 220) / (sens ? lat : delay)).toFixed(1);
}
function selectSite(i) {
  stopSpeech();
  sound("tap");
  site = i;
  if (stage === 0) feedback = "";
  render();
}
function temperature() {
  if (!cold)
    return show(
      "Limb temperature",
      "<p>Skin temperature is 33 °C, above this lab’s 32 °C minimum for the hand. Cooling can prolong latency, slow conduction and increase response amplitude.</p>",
    );
  cold = false;
  lat = c[3];
  dist = prox = false;
  feedback =
    "Hand warmed to 33 °C. The cold wrist response was 9.6 mV at 4.8 ms. Repeat the wrist recording.";
  site = 0;
  render();
  sound("tap");
  say("warm");
}
function fire() {
  if (stage > 0) {
    stage = 0;
    hintOpen = false;
  }
  let f = Math.max(0, Math.min(1, (ma - 4) / 21));
  if (site === 0) {
    amp = (cold ? 9.6 : c[2]) * f;
    dist = true;
  } else {
    pa = c[5] * f;
    prox = true;
  }
  feedback =
    f < 1
      ? "Only part of the nerve may be recruited. Increase the intensity and repeat at this site. In this model the response plateaus at 25 mA."
      : cold
        ? "Cooling changes the response. Warm the hand and repeat the study."
        : (site ? (ul ? "Above elbow" : "Elbow") : "Wrist") +
          " response recorded at " +
          ma +
          " mA.";
  if (!cold && dist && amp === c[2] && (sens || (prox && pa === c[5]))) {
    stage = 1;
    hintOpen = false;
  }
  render(true);
  sound("stim");
  say(
    f < 1
      ? "low"
      : cold
        ? "cold"
        : stage === 1
          ? caseKey()
          : site
            ? "wrist"
            : ul
              ? "above"
              : "elbow",
  );
}
function questions() {
  let low = c[2] < 4,
    late = c[3] > 4.2,
    slot = (n + 2) % 3,
    answers = [+speed() + 14, +speed() - 11];
  answers.splice(slot, 0, +speed());
  return [
    [
      "Record the response",
      cold
        ? "The wrist trace is delayed. Check the skin temperature before interpreting it."
        : sens
          ? "Repeat the wrist stimulus to confirm the sensory response at digit II."
          : !dist || amp !== c[2]
            ? "Select Wrist and record a full response."
            : prox && pa !== c[5]
              ? "Repeat the proximal stimulus at a higher intensity."
              : `A wrist response is already recorded. Select ${ul ? "Above elbow" : "Elbow"} on the arm, then press Stimulate to compare both sites.`,
      [],
      0,
      "Use the temperature badge to warm a cold hand. Select a site using its label or lightning bolt. Try 30 mA for full recruitment in this model.",
    ],
    [
      "Check the height",
      `Is the wrist amplitude of ${amp.toFixed(1)} ${sens ? "µV" : "mV"} reduced? This lab uses a lower limit of ${sens ? "15 µV" : "4 mV"}.`,
      ["Reduced", "Preserved"],
      low ? 0 : 1,
      "Measure from baseline to the negative peak, drawn upward. A smaller peak may mean fewer active fibers. Check technique first.",
    ],
    [
      "Check the start time",
      `The wrist response begins at ${lat.toFixed(1)} ms. The upper limit here is ${sens ? "3.0" : "4.2"} ms. How would you classify it?`,
      ["Within range", "Prolonged"],
      late ? 1 : 0,
      "Latency runs from the stimulus to the first deflection, before the peak. A late start can reflect distal slowing or cooling.",
    ],
    [
      "Calculate conduction velocity",
      sens
        ? `The recording electrode is 140 mm from the stimulus. Onset is at ${lat} ms. What is the sensory velocity?`
        : `The sites are ${ul ? 300 : 220} mm apart. Wrist onset is ${lat.toFixed(1)} ms and proximal onset is ${(lat + delay).toFixed(1)} ms. What is the motor velocity?`,
      answers.map((x) => x.toFixed(1) + " m/s"),
      slot,
      sens
        ? "Divide distance in mm by onset time in ms. One mm/ms equals one m/s."
        : "Divide the distance between stimuli in mm by the difference in onset times in ms. Subtraction removes the common distal, junction and muscle times.",
    ],
    [
      "Interpret the study",
      `${sens ? "The SNAP is preserved." : "Wrist CMAP " + amp.toFixed(1) + " mV · Proximal CMAP " + pa.toFixed(1) + " mV."} Velocity is ${speed()} m/s (lab minimum 50 m/s).${n === 4 ? " Before warming, wrist onset was 4.8 ms." : ""}${n === 7 ? " Additional testing shows a 5.4 mV ADM response with median stimulation at the elbow, absent at the wrist." : ""} Which interpretation fits best?`,
      [
        [0, 1, 3],
        [3, 1, 2],
        [0, 3, 2],
        [3, 2, 1],
        [1, 4, 3],
        [3, 1, 5],
        [6, 0, 1],
        [1, 7, 3],
      ][n].map((i) => cases[i][6]),
      [0, 1, 2, 0, 1, 2, 0, 1][n],
      c[7],
    ],
  ];
}
function taskView() {
  let done = stage === 5,
    q = questions()[stage],
    title = done ? "Case complete · " + points + " XP" : q[0];
  task.innerHTML = `<div class="row"><div class="flex"><div class="symbol">${icon(done ? "check" : "target")}</div><div><div class="eyebrow">${done ? "Debrief" : "Step " + (stage + 1) + " of 5"}</div><h2>${title}</h2></div></div>${soundButton}${done ? "" : `<button class="hint" onclick="hintOpen=!hintOpen;taskView()">${icon("hint")}${hintOpen ? "Hide hint" : "Hint"}</button>`}</div><p style="margin-top:14px">${done ? "<b>" + c[6] + ".</b> " + c[7] : q[1]}</p>
${done ? `<div class="choices"><button class="primary" onclick="${n === 7 ? "library()" : "start(n+1)"}">${n === 7 ? "Review cases" : "Next case →"}</button><button class="outline" onclick="start(n)">Replay case</button></div>` : stage ? `<div class="choices">${q[2].map((v, i) => `<button class="answer" onclick="answer(${i})">${v}</button>`).join("")}</div>` : ""}
${hintOpen && !done ? '<div class="note">' + q[4] + "</div>" : ""}${feedback ? '<div class="note ' + (feedback.startsWith("Try") ? "error" : "ok") + '">' + feedback + "</div>" : ""}`;
  refreshSound();
}
function answer(i) {
  let q = questions()[stage];
  if (i !== q[3]) {
    let first = !hinted[stage];
    hinted[stage] = true;
    if (first) points -= 10;
    feedback = "Try again. " + q[4] + (first ? " (−10 XP)" : "");
    taskView();
    sound("retry");
    say("again");
    return;
  }
  feedback = [
    "",
    "Correct. " +
      q[2][i] +
      " amplitude. " +
      (sens
        ? "SNAPs are recorded directly from sensory fibers in µV."
        : "CMAPs are muscle responses measured in mV."),
    "Correct. " + q[2][i] + " onset. " + q[4],
    "Correct. " +
      (sens ? "140 ÷ " + lat : (ul ? 300 : 220) + " ÷ " + delay) +
      " = " +
      speed() +
      " m/s. " +
      (+speed() < 50 ? "This is slow." : "This is within range."),
    "",
  ][stage];
  stage++;
  hintOpen = false;
  if (stage === 5) {
    saved[n] = Math.max(saved[n] || 0, points);
    try {
      localStorage.setItem("nerveLab1", JSON.stringify(saved));
    } catch {}
    render();
  } else render();
  sound(stage === 5 ? "win" : "ok");
  say(caseKey());
}
function show(title, html) {
  stopSpeech();
  el("film")?.pause();
  modal.innerHTML =
    '<div class="row"><h2>' +
    title +
    '</h2><button aria-label="Close" onclick="modal.close()">' +
    icon("close") +
    "</button></div>" +
    html +
    (title === "Case library"
      ? citations("library")
      : title === "Study guide"
        ? citations("guide")
        : "");
  modal.showModal();
  modal.scrollTop = 0;
}
function library() {
  show(
    "Case library",
    "<p>" +
      Object.keys(saved).length +
      " of 8 completed · Earn up to 100 XP per case. Each missed question costs 10 XP once. Your best score counts. Selecting a case starts it from the beginning.</p>" +
      cases
        .map(
          (x, i) =>
            `<button class="outline" onclick="start(${i})"><span class="eyebrow">0${i + 1}</span> ${x[0]} <span style="margin-left:auto;color:var(--p)">${saved[i] ? saved[i] + " XP" : "→"}</span></button>`,
        )
        .join(""),
  );
}
function guide() {
  show(
    "Study guide",
    `<h3>Think of an insulated wire</h3><p>The axon carries the impulse like copper. Myelin insulates it and helps impulses travel rapidly between nodes. Losing axons often lowers amplitude. Myelin damage can slow conduction, prolong latency, disperse a response or block it. Patterns can overlap.</p>
<h3>Set up the recording</h3><p>The pads are pre-positioned in this schematic. White is active, pink is reference and green is ground. For median motor studies record over abductor pollicis brevis (APB) at the thumb base. For ulnar studies use abductor digiti minimi (ADM) on the little-finger side. Place the reference distally and the ground between stimulus and recording sites.</p>
<p>Motor studies record the compound muscle action potential (CMAP) in millivolts. Sensory studies record the smaller sensory nerve action potential (SNAP) in microvolts, here at the index finger after wrist stimulation.</p>
<h3>Check technique</h3><p>Check hand temperature (≥32 °C here). A cold hand can give taller, slower responses. Compare successive stimuli until amplitude plateaus and confirm full recruitment. Try 10, 25 and 30 mA in the simulation. These settings are fictional and do not prescribe patient stimulation.</p>
<h3>1 · Height</h3><p>Read baseline to negative peak (up). This game uses wrist thresholds of 4 mV for CMAP and 15 µV for SNAP. Low amplitude can reflect axon loss, poor contact or insufficient stimulus.</p>
<h3>2 · Start time</h3><p>Read onset from the initial stimulus to the first sustained deflection. This lab uses upper limits of 4.2 ms for motor and 3 ms for sensory responses. Distal median slowing can occur in carpal tunnel syndrome.</p>
<h3>3 · Speed</h3><p>Motor velocity = distance between sites ÷ (proximal − distal onset). Sensory velocity = stimulus-to-recording distance ÷ onset. Divide mm by ms to get m/s. This game uses 50 m/s as the lower limit.</p>
<h3>Common traps</h3><p>A proximal amplitude drop over 50% raises concern for conduction block. Confirm technical adequacy and assess duration and area. Median-to-ulnar crossover (Martin–Gruber anastomosis) may mimic block. In radiculopathy the lesion is usually proximal to the dorsal root ganglion, so distal SNAPs often remain normal.</p>
<p>These simplified thresholds are for the cases here. Actual reference limits depend on nerve, distance, age, temperature and laboratory protocol. Clinical studies require supervised training.</p>`,
  );
}
