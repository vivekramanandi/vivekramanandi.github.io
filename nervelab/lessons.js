function makeModel(canvas) {
  const T = THREE,
    r = new T.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    }),
    sc = new T.Scene(),
    cam = new T.PerspectiveCamera(37, 1, 0.01, 100),
    g = new T.Group();
  sc.add(g, new T.HemisphereLight(0xfffaff, 0xb9a5ed, 1.65));
  function light(x, y, z, c, i) {
    let l = new T.DirectionalLight(c, i);
    l.position.set(x, y, z);
    sc.add(l);
  }
  light(-4, 6, 3, 0xfff6ed, 2.35);
  light(0, 3, -3, 0x91bdff, 3);
  light(1, -3, 1, 0x9168ff, 0.6);
  const v = (x, y, z) => new T.Vector3(x, y, z),
    mat = (color, roughness = 0.32) =>
      new T.MeshStandardMaterial({ color, roughness }),
    gold = mat(0xf99130),
    violet = mat(0x7652e4),
    rim = mat(0xb798ff),
    dark = mat(0x5a39af),
    tip = mat(0xffbc45);
  function mesh(geo, material, x = 0, y = 0, z = 0) {
    let o = new T.Mesh(geo, material);
    o.position.set(x, y, z);
    g.add(o);
    return o;
  }
  function tube(points, a, m) {
    return mesh(
      new T.TubeGeometry(new T.CatmullRomCurve3(points), 32, a, 10, false),
      m,
    );
  }
  function ball(a, m, x, y, z) {
    return mesh(new T.SphereGeometry(a, 24, 16), m, x, y, z);
  }
  let coats = [],
    fibers = [],
    pulses = [];
  for (let j = 0; j < 1; j++) {
    let y = 0,
      z = 0;
    let f = tube(
      [
        v(-4.25, y * 1.5, z * 1.5),
        v(-3.45, y, z),
        v(0, y, z),
        v(3.35, y, z),
        v(3.9, y * 2, z * 2),
        v(4.28, y * 3.6, z * 3.6),
      ],
      0.276,
      j % 2 ? tip : gold,
    );
    fibers.push([f, ball(0.28, gold, 4.28, y * 3.6, z * 3.6)]);
    pulses.push(
      ball(0.114, new T.MeshBasicMaterial({ color: 0xfff8ab }), 0, y, z),
    );
  }
  for (let i = -2; i <= 2; i++) {
    let x = i * 1.48,
      coat = [];
    let shape = [
      [-0.64, 0.285],
      [-0.64, 0.39],
      [-0.625, 0.46],
      [-0.59, 0.505],
      [-0.52, 0.54],
      [-0.4, 0.555],
      [0.37, 0.555],
      [0.51, 0.54],
      [0.59, 0.51],
      [0.63, 0.47],
      [0.64, 0.4],
      [0.64, 0.285],
      [-0.64, 0.285],
    ];
    let body = mesh(
      new T.LatheGeometry(
        shape.map(([x, y]) => new T.Vector2(y, x)),
        64,
      ),
      violet,
      x,
    );
    body.rotation.z = Math.PI / 2;
    coat.push(body);
    for (let sign of [-1, 1]) {
      for (let [radius, dx, w, m] of [
        [0.318, 0.638, 0.022, rim],
        [0.37, 0.635, 0.022, dark],
        [0.417, 0.63, 0.023, rim],
        [0.482, 0.602, 0.019, violet],
        [0.524, 0.54, 0.019, rim],
        [0.553, 0.36, 0.008, dark],
      ]) {
        let ring = mesh(
          new T.TorusGeometry(radius, w, 8, 56),
          m,
          x + dx * sign,
        );
        ring.rotation.y = Math.PI / 2;
        coat.push(ring);
      }
    }
    coats.push(coat);
  }
  let bundle = [];
  for (let j of [-2, -1, 1, 2]) {
    let line = new T.Group();
    g.children
      .filter((o) => o.isMesh && o !== pulses[0])
      .forEach((o) => line.add(o.clone()));
    line.children.forEach((o) => (o.materialOriginal = o.material));
    line.position.y = j * 1.05;
    line.scale.set(1, 0.78, 0.78);
    g.add(line);
    bundle.push(line);
  }
  let cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  let ctx = cv.getContext("2d"),
    gradient = ctx.createRadialGradient(64, 64, 1, 64, 64, 64);
  for (let [p, c] of [
    [0, "#ffffeb"],
    [0.17, "#ffed7b"],
    [0.39, "#ffaf3655"],
    [1, "#ff9b2700"],
  ])
    gradient.addColorStop(p, c);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  let glow = new T.Sprite(
    new T.SpriteMaterial({
      map: new T.CanvasTexture(cv),
      blending: T.AdditiveBlending,
      transparent: true,
      depthTest: false,
    }),
  );
  g.add(glow);
  let dots = [];
  for (let i = 0; i < 540; i++)
    dots.push(
      Math.random() * 22 - 11,
      Math.random() * 14 - 7,
      -Math.random() * 6 - 2,
    );
  let stars = new T.BufferGeometry();
  stars.setAttribute("position", new T.Float32BufferAttribute(dots, 3));
  sc.add(
    new T.Points(
      stars,
      new T.PointsMaterial({
        size: 0.023,
        color: 0x9c93f9,
        opacity: 0.46,
        transparent: true,
      }),
    ),
  );
  let ghost = new T.MeshBasicMaterial({
    color: 0x827fa9,
    transparent: true,
    opacity: 0.065,
  });
  let rot = 0.31,
    pitch = 0.18,
    zoom = 0.92,
    condition = 0,
    vr = false;
  const ions = Array.from({ length: 12 }, () =>
    ball(0.046, new T.MeshBasicMaterial({ color: 0x59f5dc }), 0, 0, 0),
  );
  function draw(t, state = -1, time = 0) {
    ions.forEach((o, i) => {
      o.visible = state === 1 || state === 2;
      if (!o.visible) return;
      let a = i * 2.4,
        dist = (time * 4 + (i % 3) / 3) % 1;
      if (state === 1) dist = 1 - dist;
      o.material.color.set(state === 1 ? 0x59f5dc : 0xffb838);
      o.position.set(
        -0.74,
        (0.27 + dist * 0.96) * Math.cos(a),
        (0.27 + dist * 0.96) * Math.sin(a),
      );
    });
    let x = -4.2 + 8.4 * (t % 1),
      loss = condition === 1,
      blocked = condition === 3 && x > 0;
    bundle.forEach((o, i) => {
      o.visible = condition === 4 || loss;
      o.children.forEach((child) => {
        child.material =
          loss && i !== 1
            ? ghost
            : child.materialOriginal ||
              (child.materialOriginal = child.material);
      });
    });
    coats.forEach((coat, i) =>
      coat.forEach(
        (o) => (o.visible = !((condition === 2 || condition === 3) && i === 2)),
      ),
    );
    fibers.forEach((f, i) => {
      f.forEach((o) => (o.visible = !loss || i < 2));
      pulses[i].position.x = x;
      pulses[i].visible = state < 0 && (!loss || i < 2) && !blocked;
    });
    glow.position.x = x;
    glow.visible = !blocked && state < 0;
    let strength = Math.pow(Math.sin((x * Math.PI) / 1.48), 8);
    glow.scale.setScalar((loss ? 0.56 : 1) * (1 + 1.6 * strength));
    if (!vr) {
      let w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      if (w !== canvas.width || h !== canvas.height) r.setSize(w, h, false);
      cam.aspect = w / h;
      cam.position.z =
        Math.max(condition === 4 || loss ? 10 : 7.4, 14.8 / cam.aspect) / zoom;
      cam.updateProjectionMatrix();
      g.rotation.set(pitch, rot, 0.18, "ZXY");
    } else g.rotation.set(0.16, 0.25, 0.16);
    r.render(sc, cam);
  }
  function project(x, y, z) {
    let p = g.localToWorld(v(x, y, z)).project(cam);
    return [(1 + p.x) * 50, (1 - p.y) * 50];
  }
  return {
    draw,
    project,
    set mode(k) {
      condition = k;
    },
    rotate(dx, dy) {
      rot += dx;
      pitch += dy;
    },
    zoom(k) {
      zoom = Math.max(0.68, Math.min(2, zoom * k));
    },
    reset() {
      rot = 0.31;
      pitch = 0.18;
      zoom = 0.92;
    },
    dispose() {
      r.setAnimationLoop(null);
      sc.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      r.dispose();
      r.forceContextLoss();
    },
    async enter(session, frame, end) {
      r.xr.enabled = true;
      r.xr.setReferenceSpaceType("local");
      await r.xr.setSession(session);
      vr = true;
      sc.background = new T.Color(0x10102d);
      g.scale.setScalar(0.22);
      g.position.set(0, 0, -1.85);
      cam.position.z = 0;
      r.setAnimationLoop(frame);
      session.addEventListener("end", () => {
        vr = false;
        r.setAnimationLoop(null);
        r.xr.enabled = false;
        g.scale.setScalar(1);
        g.position.set(0, 0, 0);
        sc.background = null;
        end();
      });
    },
  };
}

const videos = [
  "video/anatomy.mp4",
  "video/conduction.mp4",
  "video/injury.mp4",
];
const lessons = [
  [
    "Nerve anatomy",
    "Inside a peripheral nerve",
    "A nerve is a bundle of axons. Each axon is a long extension of a neuron. Its membrane uses moving ions to send electrical signals.",
    ["Motor", "Sensory", "Fiber bundle"],
    [
      [
        "From spinal cord to muscle",
        "Follow the light toward the muscle end on the right. At the nerve terminal, acetylcholine triggers electrical activity in muscle fibers. A motor study records their combined response (CMAP) in mV.",
      ],
      [
        "From skin to spinal cord",
        "The light now travels from the receptor end on the right toward the spinal cord. Sensory studies record the much smaller combined nerve signal (SNAP) in µV.",
      ],
      [
        "Many fibers, one recording",
        "Each golden core represents an axon. Schwann cells form the purple myelin around it. The small gaps are nodes of Ranvier, where impulses are renewed.",
      ],
    ],
    "Which response comes from muscle fibers?",
    ["CMAP in mV", "SNAP in µV"],
    0,
    "M for motor, muscle and millivolts. A SNAP comes directly from sensory fibers.",
  ],
  [
    "Conduction",
    "How an impulse travels",
    "An action potential is a brief change in membrane voltage. Explore what happens at one node, then follow the signal to the next.",
    ["Rest", "Activation", "Recovery", "Propagation"],
    [
      [
        "Resting potential",
        "The inside is negative relative to the outside. Selective ion permeability and gradients maintained by the sodium–potassium pump make this possible.",
      ],
      [
        "Depolarization",
        "A stimulus that reaches threshold opens voltage-gated sodium channels. Sodium enters. The membrane voltage rises rapidly in an all-or-none response.",
      ],
      [
        "Repolarization",
        "Sodium channels inactivate and potassium leaves through open channels. The voltage falls. A brief refractory period limits how soon the node can fire again.",
      ],
      [
        "Saltatory conduction",
        "Current spreads rapidly beneath insulating myelin. At each exposed node it brings the membrane to threshold, regenerating the action potential. This is the apparent “jump” between nodes.",
      ],
    ],
    "What happens at the nodes of Ranvier?",
    ["Myelin releases sodium", "The impulse is regenerated"],
    1,
    "Nodes contain many voltage-gated sodium channels. Myelin limits current loss between nodes.",
  ],
  [
    "Injury patterns",
    "From injury to waveform",
    "Switch between patterns to compare two motor recordings, 220 mm apart. The model shows how an injury can change the response.",
    ["Healthy", "Axonal loss", "Myelin loss", "Block"],
    [
      [
        "Healthy conduction",
        "Many motor units respond together. The proximal trace begins later because the impulse travels farther.",
      ],
      [
        "Fewer functioning axons",
        "After distal degeneration, fewer motor units respond at either site. Amplitude falls. Surviving fast axons may still conduct at near-normal speed.",
      ],
      [
        "Damaged insulation",
        "Current leaks across exposed membrane. Segmental slowing lowers velocity. Distal involvement also prolongs latency here. Uneven arrival times can broaden the response.",
      ],
      [
        "Partial conduction block",
        "Some impulses fail at the lesion. Stimulation below it still activates those fibers. The proximal response drops from 8 to 3 mV. Check dispersion, technique and anatomical variants before concluding block.",
      ],
    ],
    "Both responses are small, but speed is preserved. Which pattern fits best after checking technique?",
    ["Myelin loss", "Partial block", "Axonal loss"],
    2,
    "Loss of motor axons reduces the number of muscle fibers contributing at both sites.",
  ],
];
let chapter = 0,
  choice = 0,
  model,
  raf,
  phase = 0.25,
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
  previous = 0,
  immersive = false,
  labels = true,
  showingIntro = false,
  mode = 3;
const el = (id) => document.getElementById(id);
nav.insertAdjacentHTML(
  "afterbegin",
  '<button onclick="introPage(chapter,true)">' +
    icon("book") +
    'Fundamentals</button><button onclick="guidePage()">' +
    icon("target") +
    "Techniques</button>",
);
function activeTab(i) {
  [...nav.children].forEach((b, j) => b.classList.toggle("active", i === j));
}
function teardown() {
  guideScene?.dispose();
  guideScene = null;
  stopSpeech();
  cancelAnimationFrame(raf);
  if (el("film")) {
    let f = el("film");
    f.onpause =
      f.onplay =
      f.onplaying =
      f.onended =
      f.ontimeupdate =
      f.onloadedmetadata =
      f.onseeked =
        null;
    f.pause();
  }
  if (model) model.dispose();
  model = null;
}
function leaveIntro() {
  showingIntro = false;
  teardown();
  activeTab(2);
}
function simulation() {
  leaveIntro();
  render();
  say(caseKey());
  scrollTo(0, 0);
}
function introPage(i, top = false) {
  teardown();
  showingIntro = true;
  activeTab(0);
  chapter = i;
  choice = i === 1 ? 3 : 0;
  labels = true;
  phase = 0.25;
  previous = 0;
  let q = lessons[i];
  app.innerHTML = `<div class="intro row lessonHead"><div><div class="eyebrow">NCS foundations</div><h1>How nerves carry signals</h1><p>Meet Nova, a motor neuron who explains how signals travel from nerve to muscle.</p></div><button class="primary" onclick="guidePage()">Explore techniques →</button></div>
<div class="chapters">${lessons.map((a, k) => `<button class="${i === k ? "current" : ""}" onclick="introPage(${k})"><b>0${k + 1}</b>${a[0]}</button>`).join("")}</div>
<div class="teach"><section class="card viewer"><div class="tools" id="tools"><button onclick="viewMode(0)">◇ 3D model</button><button onclick="viewMode(1)">▷ Video</button><button onclick="tryVR()">◉ VR</button><button id="novaTab" onclick="viewMode(3)">✦ Nova</button><small>Module 0${i + 1} / 03</small></div>
<div class="screen"><canvas id="nerve" aria-label="Rotate the myelinated axon with arrow keys" tabindex="0"></canvas><div id="tags"></div><video id="film" controls playsinline preload="metadata" aria-label="Captioned lesson on ${q[0]}" ></video></div>
<div id="novaBar"><button onclick="novaPlay()" id="novaPlay">▷ Play Nova</button><select id="sceneList" aria-label="Jump to a scene" onchange="goNova(+this.value)">${novaScenes.map(([t, s], j) => `<option value="${j}">${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")} · ${s}</option>`).join("")}</select></div><div class="bottom" id="bar"><small>Drag to rotate</small><button aria-label="Zoom out" onclick="adjust(.85)">−</button><button aria-label="Zoom in" onclick="adjust(1.18)">+</button><button aria-label="Reset view" onclick="model.reset();labels=true;paint()">${icon("reset")}</button><button id="run" onclick="toggleRun()">Pause</button></div></section>
<section class="card read"><div class="row"><div class="eyebrow">Module 0${i + 1}</div>${soundButton}</div><h2>${q[1]}</h2><p>${q[2]}</p><div class="options" id="options"></div><div id="detail" aria-live="polite"></div></section></div>
<section class="card quiz"><div class="row"><div><div class="eyebrow">Quick check</div><h2>${q[5]}</h2></div><button class="primary" style="white-space:nowrap" onclick="${i === 2 ? "guidePage()" : "introPage(" + (i + 1) + ",true)"}">${i === 2 ? "Explore techniques" : "Next module"} →</button></div><div class="choices">${q[6].map((s, k) => `<button class="answer" onclick="checkIntro(${k})">${s}</button>`).join("")}</div><div aria-live="polite" id="result"></div></section><footer>Schematic models · Timing and anatomy simplified for learning · Electrical stimulation can send impulses in both directions.</footer>`;
  setupMovie();
  let canvas = el("nerve");
  try {
    model = makeModel(canvas);
  } catch (e) {
    model = null;
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (canvas.hasPointerCapture(e.pointerId)) {
      labels = false;
      model.rotate(e.movementX * 0.012, e.movementY * 0.012);
      paint();
    }
  };
  canvas.onkeydown = (e) => {
    if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      labels = false;
      model.rotate(
        e.key === "ArrowRight" ? 0.12 : e.key === "ArrowLeft" ? -0.12 : 0,
        e.key === "ArrowUp" ? -0.12 : e.key === "ArrowDown" ? 0.12 : 0,
      );
      paint();
    }
  };
  selectPart(choice, false);
  viewMode(mode);
  if (top) scrollTo(0, 0);
}
function checkIntro(k) {
  let q = lessons[chapter],
    ok = k === q[7];
  sound(ok ? "ok" : "retry");
  el("result").innerHTML =
    '<div class="note ' +
    (ok ? "ok" : "error") +
    '">' +
    (ok ? "Correct. " : "Try again. ") +
    q[8] +
    "</div>";
}
function selectPart(k, user = true) {
  choice = k;
  let q = lessons[chapter],
    d = q[4][k];
  el("run").hidden = chapter === 1 && choice === 0;
  el("run").style.display = chapter === 1 && choice === 0 ? "none" : "";
  el("options").innerHTML = q[3]
    .map(
      (s, j) =>
        `<button class="${j === k ? "current" : ""}" aria-pressed="${j === k}" onclick="selectPart(${j})">${s}</button>`,
    )
    .join("");
  el("detail").innerHTML =
    `<h3>${d[0]}</h3><p>${d[1]}</p>` +
    (chapter === 2
      ? comparison(k)
      : chapter === 1
        ? voltage(k)
        : '<div class="note">Think of the axon as copper and myelin as insulation. Living axons renew their signal at each node.</div>');
  if (model) {
    model.mode =
      chapter === 2 ? [4, 1, 2, 3][k] : chapter === 0 && k === 2 ? 4 : 0;
    phase = 0.25;
    paint();
  }
  if (user && mode === 3) {
    if ((chapter === 0 && k === 2) || (chapter === 2 && k === 3)) {
      viewMode(model ? 0 : 1);
    } else
      goNova(
        [
          [0, 6, 0],
          [8, 9, 10, 11],
          [4, 14, 13, 13],
        ][chapter][k],
      );
  }
  if (user && mode === 0) {
    sound("tap");
    say("part" + chapter + "_" + k);
  }
  if (user && mode === 1) {
    el("film").currentTime =
      chapter === 0 ? [10, 5, 0][k] : chapter === 1 ? [0, 5, 15, 10][k] : 5 * k;
    el("film")
      .play()
      .catch(() => {});
  }
}
function voltage(k) {
  return `<svg viewBox="0 0 360 100" width="100%" role="img" aria-label="Membrane voltage rises rapidly then falls back to rest"><path d="M12 70H346" stroke="#c8c6dc" stroke-dasharray="4"/><path d="M12 70H86 C110 70 102 12 135 12 S166 90 212 83 S247 70 275 70 H346" stroke="#714be2" stroke-width="3" fill="none"/>${k < 3 ? `<circle cx="${[55, 119, 183][k]}" cy="${[70, 20, 70][k]}" r="6" fill="#ee912e"/>` : ""}<g fill="#696683" font-size="12"><text x="10" y="18">Voltage</text><text x="288" y="90">Time →</text></g></svg>`;
}
function comparison(k) {
  let [a, b, l, v] = [
    [8, 7.8, 3.4, 55],
    [2, 1.9, 3.4, 55],
    [8, 7, 5.8, 32],
    [8, 3, 3.4, 55],
  ][k];
  function line(x, h, col) {
    return `<path d="M10 62H${x}c11 0 9 ${-h} 23 ${-h}s18 ${h * 1.3} 36 ${h * 1.3}s15 ${-h * 0.3} 42 ${-h * 0.3}H354" fill="none" stroke="${col}" stroke-width="2.5"/>`;
  }
  return `<svg width="100%" viewBox="0 0 360 102" role="img" aria-label="Wrist ${a} mV, elbow ${b} mV"><rect width="360" height="102" rx="9" fill="#191935"/>${line(10 + l * 17, a * 6, "#57edcc")}${line(10 + (l + 220 / v) * 17, b * 6, "#b197ff")}<text x="14" y="95" fill="#57edcc" font-size="12">Wrist · ${a} mV</text><text x="180" y="95" fill="#b197ff" font-size="12">Elbow · ${b} mV</text></svg><div class="metrics"><div>Wrist height<br><strong>${a}</strong>mV</div><div>Wrist onset<br><strong>${l}</strong>ms</div><div>Velocity<br><strong>${v}</strong>m/s</div></div>`;
}
function paint() {
  if (!model || mode !== 0) return;
  let t = chapter === 0 && choice === 1 ? 1 - phase : phase;
  if (chapter === 1 && choice < 3) t = [0.02, 0.412, 0.46][choice];
  model.draw(t, chapter === 1 && choice < 3 ? choice : -1, phase);
  if (immersive) return;
  let tags = el("tags");
  if (
    !labels ||
    (chapter === 2 && choice < 2) ||
    (chapter === 0 && choice === 2)
  ) {
    tags.innerHTML = "";
    return;
  }
  let names = [
    [-1.48, 0.55, "Myelin"],
    [0.74, -0.22, "Node of Ranvier"],
    [3.85, 0.25, "Axon"],
  ];
  if (chapter === 2)
    names[1] = [0, -0.25, choice === 2 ? "Myelin loss" : "Block"];
  if (chapter === 1 && choice < 3)
    names[1] = [-0.74, -0.25, ["At rest", "Na⁺ enters", "K⁺ exits"][choice]];
  tags.innerHTML = names
    .map(([x, y, s]) => {
      let [left, top] = model.project(x, y, 0);
      return `<span class="tag ${y < 0 ? "down" : ""}" style="left:${left}%;top:${top}%">${s}</span>`;
    })
    .join("");
}
function adjust(k) {
  labels = false;
  model.zoom(k);
  paint();
}
function toggleRun() {
  paused = !paused;
  el("run").textContent = paused ? "Play" : "Pause";
  previous = 0;
}
function tick(now) {
  if (!showingIntro || mode !== 0 || !model) return;
  if (immersive || (!paused && now - previous >= 32)) {
    phase =
      (phase +
        Math.min(now - previous, 90) /
          (chapter === 2 && choice === 2 ? 7400 : 4200)) %
      1;
    previous = now;
    paint();
  }
  if (!immersive) raf = requestAnimationFrame(tick);
}
function viewMode(k) {
  stopSpeech();
  cancelAnimationFrame(raf);
  mode = k === 0 && !model ? 1 : k;
  let movie = mode === 1 || mode === 3;
  const f = el("film"),
    isNova = mode === 3;
  f.pause();
  el("novaBar").style.display = isNova ? "flex" : "none";
  f.parentNode.style.aspectRatio = movie ? "16 / 9" : "1.84";
  if (movie && f.dataset.mode !== String(mode)) {
    f.dataset.mode = mode;
    f.src = isNova ? novaUrl : videos[chapter];
    f.setAttribute(
      "aria-label",
      isNova
        ? "Nova explains nerve function and conduction"
        : lessons[chapter][0],
    );
    f.onloadedmetadata = () => {
      if (isNova) goNova([0, 7, 13][chapter], false);
    };
  }
  f.onpause = () => {
    if (isNova) {
      el("novaPlay").textContent = "▷ Play Nova";
      if (!document.fullscreenElement) f.controls = false;
    }
  };
  f.onplaying = () => (el("novaPlay").textContent = "Ⅱ Pause");
  f.controls = !isNova || !f.paused;
  f.addEventListener(
    "play",
    () => {
      f.controls = true;
    },
    { once: true },
  );
  f.onended = () => {
    if (isNova) {
      f.controls = false;
      el("novaPlay").textContent = "↻ Replay";
    }
  };

  el("nerve").style.display = movie ? "none" : "block";
  el("tags").hidden = movie;
  el("film").style.display = movie ? "block" : "none";
  el("bar").style.display = movie ? "none" : "flex";
  Array.from(el("tools").children).forEach((b, j) =>
    b.classList.toggle("current", j === mode),
  );
  if (!model) {
    el("tools").firstChild.textContent = "3D unavailable";
    el("tools").firstChild.disabled = true;
    el("tools").lastChild.innerText = "Offline lessons";
  }
  if (!movie) {
    el("film").pause();
    el("run").textContent = paused ? "Play" : "Pause";
    paint();
    raf = requestAnimationFrame(tick);
  }
}
window.addEventListener("resize", () => {
  if (showingIntro && !immersive) paint();
});
async function tryVR() {
  let session;
  try {
    if (!navigator.xr || !model) throw Error();
    session = await navigator.xr.requestSession("immersive-vr");
    viewMode(0);
    cancelAnimationFrame(raf);
    immersive = true;
    paused = false;
    await model.enter(session, tick, () => {
      immersive = false;
      viewMode(0);
    });
  } catch (e) {
    if (session) await session.end().catch(() => {});
    immersive = false;
    viewMode(0);
    show(
      "Explore in VR",
      '<p>Immersive mode needs WebGL, a WebXR headset browser, a secure context (usually HTTPS) and headset permission. This browser could not start a VR session.</p><p>On a supported headset, choose a lesson and pattern, then select VR to see it in front of you. Use the headset’s exit control to return.</p><button class="primary" onclick="modal.close();viewMode(0)">' +
        (model ? "Explore in 3D" : "Watch video") +
        "</button>",
    );
  }
}
const speechFiles = {
  case1: "audio/case1.mp3",
  case7: "audio/case7.mp3",
  speed2: "audio/speed2.mp3",
  height6: "audio/height6.mp3",
  speed0: "audio/speed0.mp3",
  speed4: "audio/speed4.mp3",
  read0: "audio/read0.mp3",
  end4: "audio/end4.mp3",
  warm: "audio/warm.mp3",
  again: "audio/again.mp3",
  low: "audio/low.mp3",
  part0_0: "audio/part0_0.mp3",
  read1: "audio/read1.mp3",
  part2_3: "audio/part2_3.mp3",
  height7: "audio/height7.mp3",
  end5: "audio/end5.mp3",
  part0_2: "audio/part0_2.mp3",
  end0: "audio/end0.mp3",
  time1: "audio/time1.mp3",
  height2: "audio/height2.mp3",
  speed3: "audio/speed3.mp3",
  read6: "audio/read6.mp3",
  part2_1: "audio/part2_1.mp3",
  read5: "audio/read5.mp3",
  read7: "audio/read7.mp3",
  case6: "audio/case6.mp3",
  time6: "audio/time6.mp3",
  read3: "audio/read3.mp3",
  case3: "audio/case3.mp3",
  read2: "audio/read2.mp3",
  speed5: "audio/speed5.mp3",
  speed6: "audio/speed6.mp3",
  part0_1: "audio/part0_1.mp3",
  height3: "audio/height3.mp3",
  part1_3: "audio/part1_3.mp3",
  end1: "audio/end1.mp3",
  end7: "audio/end7.mp3",
  cold: "audio/cold.mp3",
  speed1: "audio/speed1.mp3",
  end3: "audio/end3.mp3",
  time0: "audio/time0.mp3",
  time4: "audio/time4.mp3",
  end6: "audio/end6.mp3",
  height0: "audio/height0.mp3",
  case4: "audio/case4.mp3",
  wrist: "audio/wrist.mp3",
  part1_0: "audio/part1_0.mp3",
  time7: "audio/time7.mp3",
  elbow: "audio/elbow.mp3",
  case5: "audio/case5.mp3",
  speed7: "audio/speed7.mp3",
  part2_0: "audio/part2_0.mp3",
  above: "audio/above.mp3",
  time3: "audio/time3.mp3",
  case0: "audio/case0.mp3",
  part1_2: "audio/part1_2.mp3",
  time5: "audio/time5.mp3",
  read4: "audio/read4.mp3",
  time2: "audio/time2.mp3",
  part2_2: "audio/part2_2.mp3",
  height4: "audio/height4.mp3",
  height1: "audio/height1.mp3",
  height5: "audio/height5.mp3",
  case2: "audio/case2.mp3",
  end2: "audio/end2.mp3",
  part1_1: "audio/part1_1.mp3",
};
const movieCues = [
  [
    [1.17, 392, 0.042],
    [2.06, 494, 0.042],
    [2.94, 587, 0.042],
    [3.82, 784, 0.042],
    [6.17, 784, 0.042],
    [7.0600000000000005, 587, 0.042],
    [7.9399999999999995, 494, 0.042],
    [8.82, 392, 0.042],
    [11.17, 392, 0.042],
    [12.06, 494, 0.042],
    [12.94, 587, 0.042],
    [13.82, 784, 0.042],
    [16.17, 392, 0.042],
    [17.06, 494, 0.042],
    [17.94, 587, 0.042],
    [18.82, 784, 0.042],
  ],
  [
    [0.25, 392, 0.042],
    [6.17, 392, 0.042],
    [7.0600000000000005, 494, 0.042],
    [7.9399999999999995, 587, 0.042],
    [8.82, 784, 0.042],
    [11.17, 392, 0.042],
    [12.06, 494, 0.042],
    [12.94, 587, 0.042],
    [13.82, 784, 0.042],
    [16.17, 784, 0.042],
    [17.06, 587, 0.042],
    [17.94, 494, 0.042],
    [18.82, 392, 0.042],
  ],
  [
    [1.17, 392, 0.042],
    [2.06, 494, 0.042],
    [2.94, 587, 0.042],
    [3.82, 784, 0.042],
    [6.17, 392, 0.021],
    [7.0600000000000005, 494, 0.021],
    [7.9399999999999995, 587, 0.021],
    [8.82, 784, 0.021],
    [11.629999999999999, 392, 0.042],
    [12.9, 494, 0.042],
    [14.1, 587, 0.042],
    [16.17, 392, 0.042],
    [17.06, 494, 0.042],
    [17.5, 220, 0.042],
  ],
];
let settings = { speech: true, fx: true, volume: 0.8 };
try {
  Object.assign(settings, JSON.parse(localStorage.getItem("nerveSound")) || {});
} catch {}
const speaker = new Audio();
let context,
  playing = "",
  lastCue = 0;
const soundButton = '<button class="listen" onclick="readStep()"></button>';
function refreshSound() {
  document.querySelectorAll(".listen").forEach((b) => {
    b.textContent = playing ? "■ Stop" : "▷ Listen";
    b.setAttribute(
      "aria-label",
      playing ? "Stop narration" : "Listen to description",
    );
  });
  el("sound").innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4L5 9H2v6h3l6 5z"/><path d="' +
    (settings.volume && (settings.speech || settings.fx)
      ? "M15 8q4 4 0 8M18 4q8 8 0 16"
      : "M16 9l6 6M16 15l6-6") +
    '"/></svg><span>Audio</span>';
}
function saveSound() {
  try {
    localStorage.setItem("nerveSound", JSON.stringify(settings));
  } catch {}
  speaker.volume = settings.volume;
  let film = el("film");
  if (film) {
    film.volume = settings.volume;
    film.muted = !settings.speech;
  }
  if (!settings.speech || !settings.volume) stopSpeech();
  refreshSound();
}
function audioPanel() {
  show(
    "Audio settings",
    `<p>Choose what you hear in the lessons and simulator.</p>
 <label class="soundOption"><input type="checkbox" ${settings.speech ? "checked" : ""} onchange="settings.speech=this.checked;saveSound()"> Spoken descriptions</label>
 <label class="soundOption"><input type="checkbox" ${settings.fx ? "checked" : ""} onchange="settings.fx=this.checked;saveSound();sound('ok')"> Sound effects</label>
 <label class="row" style="margin-top:18px">Volume <output id="pct">${Math.round(settings.volume * 100)}%</output></label><input aria-label="Audio volume" type="range" min="0" max="100" value="${Math.round(settings.volume * 100)}" oninput="settings.volume=+this.value/100;el('pct').textContent=this.value+'%';saveSound()" onchange="sound('tap')">
 <p style="margin-top:22px">Use Listen to hear the current model or case step. Video narration plays with the clip. Simulator tones mark stimulation, response and feedback. They are teaching cues, not recorded nerve sounds.</p>
 <button class="primary" onclick="modal.close()">Done</button>`,
  );
}
function stopSpeech() {
  speaker.pause();
  playing = "";
  refreshSound();
}
speaker.onended = stopSpeech;
function say(key) {
  stopSpeech();
  if (!settings.speech || !settings.volume || !speechFiles[key]) return;
  speaker.src = speechFiles[key];
  speaker.volume = settings.volume;
  playing = key;
  refreshSound();
  speaker.play().catch(() => {
    if (playing === key) stopSpeech();
  });
}
function caseKey() {
  if (stage > 0)
    return ["", "height", "time", "speed", "read", "end"][stage] + n;
  if (!dist || (amp !== c[2] && !cold)) return "wrist";
  if (prox && pa !== c[5]) return ul ? "above" : "elbow";
  if (n === 4 && !cold) return "elbow";
  return "case" + n;
}
function readStep() {
  if (playing) {
    stopSpeech();
    return;
  }
  if (!settings.speech || settings.volume === 0) {
    audioPanel();
    return;
  }
  if (showingIntro) el("film").pause();
  say(showingIntro ? "part" + chapter + "_" + choice : caseKey());
}
function initAudio() {
  try {
    context ??= new (window.AudioContext || window.webkitAudioContext)();
    if (context.state === "suspended") context.resume().catch(() => {});
  } catch {}
}
function tone(freq, delay = 0, volume = 0.07, duration = 0.19) {
  if (!settings.fx || !settings.volume || !context) return;
  let t = context.currentTime + delay,
    o = context.createOscillator(),
    g = context.createGain();
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(settings.volume * volume, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  o.connect(g).connect(context.destination);
  o.start(t);
  o.stop(t + duration + 0.01);
}
function sound(k) {
  if (!settings.fx) return;
  initAudio();
  if (k === "tap") tone(545, 0, 0.05, 0.09);
  if (k === "ok") {
    tone(523);
    tone(784, 0.1);
  }
  if (k === "retry") {
    tone(330);
    tone(262, 0.1, 0.045);
  }
  if (k === "win")
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.115, 0.07, 0.32));
  if (k === "stim") {
    tone(1050, 0, 0.06, 0.075);
    if (ma > 4) {
      let a = site ? pa : amp;
      tone(
        440,
        Math.min(0.57, (lat + (site ? delay : 0)) * 0.035),
        0.025 + 0.065 * Math.min(1, a / (sens ? 26 : 8)),
        0.26,
      );
    }
  }
}
function setupMovie() {
  const film = el("film");
  saveSound();
  film.onplay = () => {
    stopSpeech();
    initAudio();
    lastCue = film.currentTime;
  };
  film.onseeked = () => (lastCue = film.currentTime);
  film.ontimeupdate = () => {
    const now = film.currentTime;
    if (mode === 3) {
      const j = novaScenes.findLastIndex((l) => l[0] <= now);
      if (j >= 0 && document.activeElement !== el("sceneList"))
        el("sceneList").value = j;
      lastCue = now;
      return;
    }
    if (
      !film.paused &&
      !film.seeking &&
      (!film.muted || !settings.speech) &&
      now - lastCue < 0.65
    ) {
      for (let [t, f, v] of movieCues[chapter])
        if (lastCue < t && t <= now) tone(f, 0, v * film.volume, 0.23);
    }
    lastCue = now;
  };
}
document.addEventListener(
  "click",
  (e) => {
    if (!e.target.closest(".listen,#sound,dialog") && playing) stopSpeech();
  },
  true,
);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopSpeech();
    el("film")?.pause();
  }
});

const novaScenes = [
  [
    0.0,
    "Meet Nova",
    "Hi, I\u2019m Nova, a motor neuron! See these branches around my face?",
  ],
  [
    4.729833333333334,
    "Dendrites",
    "They\u2019re my dendrites. They receive messages from other neurons.",
  ],
  [
    8.548708333333334,
    "Cell body",
    "My cell body combines those signals. Some encourage me to fire. Others hold me back.",
  ],
  [
    13.880875,
    "Axon",
    "If the signal reaches threshold near the start of my axon, I fire an action potential.",
  ],
  [
    19.12575,
    "Motor output",
    "Watch that bright pulse race down my axon toward a muscle.",
  ],
  [
    22.65675,
    "At the muscle",
    "At my terminals, I release acetylcholine. It activates the muscle fibers, helping them contract.",
  ],
  [
    29.024125,
    "Sensory input",
    "Sensory neurons work the other way. They carry information from your body toward the spinal cord.",
  ],
  [
    34.58679166666667,
    "Inside the axon",
    "How does my signal travel? Let\u2019s zoom in on a gap between my purple myelin wraps.",
  ],
  [
    39.85729166666667,
    "Resting potential",
    "At rest, the inside of my axon is electrically negative compared with the outside.",
  ],
  [
    45.16158333333333,
    "Depolarization",
    "At threshold, sodium channels open. Positive sodium ions rush in, making the inside more positive.",
  ],
  [
    52.17579166666667,
    "Repolarization",
    "Then sodium channels inactivate. Potassium ions move out, bringing the voltage back down.",
  ],
  [
    58.25125,
    "Myelin",
    "Myelin acts like insulation. It helps current spread quickly to the next gap, called a node of Ranvier.",
  ],
  [
    64.587625,
    "Saltatory conduction",
    "Each node regenerates the action potential. That\u2019s why the impulse seems to jump from node to node.",
  ],
  [
    70.3385,
    "Conduction studies",
    "If myelin is damaged, the signal may slow down. That can mean a later response and lower conduction velocity.",
  ],
  [
    77.20779166666667,
    "Reading the wave",
    "If fewer motor axons work, fewer muscle fibers respond. Look for a smaller wave in the simulator!",
  ],
];
const novaUrl = "video/nova.mp4";
function goNova(j, autoplay = true) {
  const f = el("film");
  f.currentTime = novaScenes[j][0] + 0.015;
  el("sceneList").value = j;
  if (autoplay) f.play().catch(() => {});
}
function novaPlay() {
  let f = el("film");
  if (!f.paused) f.pause();
  else f.play().catch(() => {});
}
start(0);
introPage(0);
