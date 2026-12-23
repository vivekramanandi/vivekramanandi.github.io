// Teaching coordinates are shared with the videos. They are intentionally not a measuring scale.
function placementModel(canvas, id, s, choose) {
  const T = THREE,
    render = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }),
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(36, 1, 0.01, 60),
    pivot = new T.Group(),
    body = new T.Group();
  render.setPixelRatio(Math.min(devicePixelRatio, 2));
  scene.add(pivot, new T.HemisphereLight(0xfffaff, 0xc2aaff, 1.85));
  pivot.add(body);
  const vec = (x, y, z = 0) =>
    new T.Vector3((x - 390) / 100, -y / 100, z / 100);
  function light(x, y, z, color, intensity) {
    const l = new T.DirectionalLight(color, intensity);
    l.position.set(x, y, z);
    scene.add(l);
  }
  light(-3, 5, 6, 0xfff6e6, 2.3);
  light(3, -3, -1, 0x918cff, 2.1);
  const mat = (color) =>
    new T.MeshStandardMaterial({ color, roughness: 0.56, side: T.DoubleSide });
  const skin = mat(0xf3ad82),
    ridge = mat(0xd78462),
    nail = mat(0xffdcb9),
    surface = [];
  function mesh(geo, m, p, part = true) {
    const o = new T.Mesh(geo, m);
    body.add(o);
    o.position.copy(p);
    if (part) surface.push(o);
    return o;
  }
  function bulb(x, y, z, a, b, d, m = skin, angle = 0) {
    let o = mesh(new T.SphereGeometry(1, 32, 20), m, vec(x, y, z));
    o.scale.set(a / 100, b / 100, d / 100);
    o.rotation.z = angle;
    return o;
  }
  function shape(sections) {
    const p = [],
      faces = [],
      N = 48;
    sections.forEach(([x, y, h, d], k) => {
      for (let j = 0; j < N; j++) {
        const a = (2 * Math.PI * j) / N;
        p.push(...vec(x, y + h * Math.sin(a), d * Math.cos(a)).toArray());
        if (k) {
          let b = k * N + j,
            e = k * N + ((j + 1) % N);
          faces.push(b - N, b, e, e, e - N, b - N);
        }
      }
    });
    let g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setIndex(faces);
    g.computeVertexNormals();
    mesh(g, skin, new T.Vector3());
  }
  function tube(pts, r, m) {
    return mesh(
      new T.TubeGeometry(new T.CatmullRomCurve3(pts), 48, r, 10, false),
      m,
      new T.Vector3(),
      false,
    );
  }
  if (id < 9) {
    shape([
      [0, 0, 0, 0],
      [4, 0, 74, 63],
      [105, 0, 82, 73],
      [195, 0, 62, 55],
      [221, 0, 63, 56],
      [269, 0, 78, 66],
      [318, 0, 76, 63],
      [412, 0, 55, 43],
      [488, 0, 45, 34],
      [544, 0, 64, 39],
      [600, 2, 67, 35],
      [631, 3, 57, 27],
      [651, 3, 0, 0],
    ]);
    for (let [x, y, w, ang] of [
      [739, -40, 15, 0.04],
      [770, -9, 16, 0],
      [746, 21, 15, -0.025],
      [708, 50, 13, -0.065],
    ]) {
      bulb((604 + x) / 2, y, 0, (x - 604) / 2 + 6, w, w, skin, ang);
      if (s.view === "Hand dorsum") bulb(x - 11, y, 9, 13, 9, 4, nail);
    }
    bulb(581, -64, 2, 74, 23, 21, skin, 0.65);
    bulb(625, -96, 1, 29, 18, 18, skin, 0.6);
    bulb(211, 53, 6, 27, 17, 21);
    if (s.view === "Palm up") bulb(548, -29, 22, 44, 28, 21, skin, 0.35);
  } else if (id === 9 || id === 10 || id === 19) {
    bulb(176, 30, -7, 151, 174, 99);
    bulb(178, -92, -4, 75, 103, 66);
    shape([
      [207, 0, 0, 0],
      [269, 0, 71, 66],
      [336, 8, 91, 83],
      [392, 13, 85, 76],
      [479, 24, 72, 69],
      [615, 32, 59, 49],
      [685, 33, 55, 48],
      [747, 33, 47, 40],
      [755, 33, 0, 0],
    ]);
    bulb(359, -5, 32, 89, 70, 61);
    bulb(492, 32, 37, 131, 52, 40);
  } else if (id <= 16) {
    shape([
      [0, 0, 0, 0],
      [5, 0, 91, 85],
      [124, 0, 80, 77],
      [203, 0, 65, 62],
      [276, 6, 78, 81],
      [316, 7, 82, 84],
      [398, 1, 65, 60],
      [479, 3, 43, 45],
      [530, 11, 51, 45],
      [578, 21, 49, 38],
      [651, 35, 59, 37],
      [701, 54, 53, 26],
      [729, 55, 0, 0],
    ]);
    bulb(209, 0, 42, 46, 48, 26);
    bulb(530, 26, 33, 22, 24, 21);
    for (let j = 0; j < 5; j++) {
      let x = 755 - 6 * j,
        y = 26 + j * 18;
      bulb(x - 28, y, 0, 43, j ? 10 : 15, 14, skin, -0.12);
      bulb(x + 1, y, 11, 10, 7, 4, nail);
    }
  } else if (id === 17) {
    shape([
      [40, 0, 0, 0],
      [50, 0, 137, 105],
      [190, 0, 121, 103],
      [360, 0, 98, 89],
      [514, 6, 88, 75],
      [610, 0, 68, 66],
      [711, 0, 53, 47],
      [748, 0, 0, 0],
    ]);
    bulb(376, 0, 60, 164, 57, 48, skin, 0);
    bulb(626, 0, 45, 40, 42, 28);
  } else if (id === 18) {
    bulb(474, 0, 0, 164, 154, 119);
    bulb(498, 60, 48, 110, 86, 52);
    bulb(496, 0, 106, 23, 39, 30);
    for (let k of [-1, 1]) {
      bulb(471 + k * 162, 6, 0, 24, 45, 23);
      bulb(488 + k * 59, -33, 111, 25, 7, 7, ridge);
    }
    bulb(499, 67, 102, 36, 6, 6, ridge);
  } else {
    bulb(390, -117, -20, 83, 92, 77);
    bulb(390, 59, 0, 280, 156, 108);
    for (let k of [-1, 1])
      bulb(390 + k * 151, -41, 4, 130, 43, 44, skin, -k * 0.18);
  }
  body.updateMatrixWorld(true);
  const ray = new T.Raycaster();
  function top(x, y, lift = 0) {
    let q = vec(x, y, 400);
    ray.set(q, new T.Vector3(0, 0, -1));
    let pt = ray.intersectObjects(surface, false)[0]?.point || vec(x, y);
    pt.z += lift;
    return pt;
  }
  function line(coords, m, r = 0.015, h = 0.01) {
    const samples = [];
    for (let i = 1; i < coords.length; i++) {
      const a = coords[i - 1],
        b = coords[i];
      for (let j = 0; j < 12; j++)
        samples.push(
          top(
            a[0] + ((b[0] - a[0]) * j) / 12,
            a[1] + ((b[1] - a[1]) * j) / 12,
            h,
          ),
        );
    }
    samples.push(top(...coords.at(-1), h));
    return tube(samples, r, m);
  }
  if (id < 9) {
    line(
      [
        [489, -33],
        [495, 0],
        [489, 33],
      ],
      ridge,
    );
    line(
      [
        [207, -36],
        [220, 0],
        [210, 36],
      ],
      ridge,
    );
  }
  if (id === 20) {
    line(
      [
        [218, 104],
        [393, 55],
        [570, 103],
      ],
      nail,
      0.035,
    );
    line(
      [
        [391, -56],
        [393, 55],
      ],
      nail,
      0.028,
    );
  }
  if (id === 9 || id === 10 || id === 19)
    line(
      [
        [145, -34],
        [232, -19],
        [341, -56],
      ],
      nail,
      0.034,
    );
  const route = [...s.points.slice(3).reverse(), s.points[0]];
  line(route, mat(0xffb331), 0.048, 0.035);
  const markers = [],
    hues = [
      "#58f6d1",
      "#efa2ff",
      "#a6cafc",
      "#ffcf53",
      "#ffcf53",
      "#ffcf53",
      "#ffcf53",
    ];
  function label(word, color, point, w, h) {
    let cv = document.createElement("canvas");
    cv.width = 512;
    cv.height = 100;
    let ctx = cv.getContext("2d");
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(0, 0, 512, 100, 25);
    ctx.fill();
    ctx.fillStyle = "#171634";
    ctx.textAlign = "center";
    ctx.font = "bold 53px Arial";
    ctx.fillText(word, 256, 69, 480);
    let texture = new T.CanvasTexture(cv);
    texture.colorSpace = T.SRGBColorSpace;
    let sprite = new T.Sprite(
      new T.SpriteMaterial({
        map: texture,
        depthTest: false,
        transparent: true,
      }),
    );
    sprite.scale.set(w, h, 1);
    sprite.position.copy(point);
    sprite.renderOrder = 6;
    body.add(sprite);
    return sprite;
  }
  s.points.forEach(([x, y], j) => {
    const p = top(x, y, 0.12);
    let pad = mesh(
      new T.CylinderGeometry(0.205, 0.215, 0.09, 32),
      mat(0x272443),
      p,
      false,
    );
    pad.rotation.x = Math.PI / 2;
    const cv = document.createElement("canvas");
    cv.width = cv.height = 128;
    const ctx = cv.getContext("2d");
    ctx.fillStyle = hues[j];
    ctx.beginPath();
    ctx.arc(64, 64, 63, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#181433";
    ctx.font = "bold 63px Arial";
    ctx.textAlign = "center";
    ctx.fillText(["G1", "G2", "G", "S1", "S2", "S3", "S4"][j], 64, 86);
    let texture = new T.CanvasTexture(cv);
    texture.colorSpace = T.SRGBColorSpace;
    let marker = new T.Sprite(
      new T.SpriteMaterial({ map: texture, transparent: true }),
    );
    marker.position.copy(p);
    marker.position.z += 0.07;
    marker.scale.set(0.4, 0.4, 1);
    marker.userData.index = j;
    body.add(marker);
    markers.push(marker);
  });
  const halo = mesh(
    new T.TorusGeometry(0.26, 0.027, 12, 48),
    new T.MeshBasicMaterial({ color: 0xffffff }),
    markers[0].position,
    false,
  );
  let tag,
    focus = 0,
    zoom = 1,
    vr = false,
    closed = false,
    session;
  function highlight(j) {
    focus = j;
    halo.position.copy(markers[j].position);
    halo.position.z -= 0.01;
    if (tag) {
      body.remove(tag);
      tag.material.map.dispose();
      tag.material.dispose();
    }
    tag = label(
      ["G1 · " + s.target, "G2 · Reference", "G · Ground", ...s.sites][j],
      hues[j],
      new T.Vector3(0, 1.79, 0.52),
      3.48,
      0.43,
    );
    paint();
  }
  function paint() {
    if (closed) return;
    if (!vr) {
      let w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      if (
        canvas.width !== Math.floor(w * render.getPixelRatio()) ||
        canvas.height !== Math.floor(h * render.getPixelRatio())
      )
        render.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = Math.max(6.9, 13.6 / camera.aspect) / zoom;
      camera.updateProjectionMatrix();
    }
    render.render(scene, camera);
  }
  function rotate(x, y) {
    pivot.rotation.y += x;
    pivot.rotation.x = Math.min(1.35, Math.max(-1.35, pivot.rotation.x + y));
    paint();
  }
  function adjust(k) {
    if (!k) {
      zoom = 1;
      pivot.rotation.set(id === 18 ? 0 : -0.18, id === 18 ? 0 : -0.14, 0);
    } else zoom = Math.min(1.9, Math.max(0.75, zoom * k));
    paint();
  }
  let down, prev;
  canvas.onpointerdown = (e) => {
    down = prev = [e.clientX, e.clientY];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!down) return;
    rotate((e.clientX - prev[0]) * 0.009, (e.clientY - prev[1]) * 0.009);
    prev = [e.clientX, e.clientY];
  };
  canvas.onpointercancel = () => {
    down = null;
  };
  canvas.onpointerup = (e) => {
    if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 7) {
      let b = canvas.getBoundingClientRect();
      ray.setFromCamera(
        {
          x: ((e.clientX - b.left) / b.width) * 2 - 1,
          y: 1 - ((e.clientY - b.top) / b.height) * 2,
        },
        camera,
      );
      let hit = ray.intersectObjects(markers)[0];
      if (hit) choose(hit.object.userData.index);
    }
    down = null;
  };
  canvas.onkeydown = (e) => {
    if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      rotate(
        e.key === "ArrowLeft" ? -0.15 : e.key === "ArrowRight" ? 0.15 : 0,
        e.key === "ArrowUp" ? -0.15 : e.key === "ArrowDown" ? 0.15 : 0,
      );
    }
  };
  const resize = new ResizeObserver(() => {
    if (!vr) paint();
  });
  resize.observe(canvas);
  adjust(0);
  highlight(0);
  return {
    adjust,
    highlight,
    async immerse(xr) {
      session = xr;
      render.xr.enabled = true;
      render.xr.setReferenceSpaceType("local");
      xr.addEventListener("end", () => {
        if (closed) return;
        vr = false;
        session = null;
        render.setAnimationLoop(null);
        render.xr.enabled = false;
        scene.background = null;
        pivot.position.set(0, 0, 0);
        pivot.scale.setScalar(1);
        adjust(0);
      });
      await render.xr.setSession(xr);
      vr = true;
      scene.background = new T.Color(0x15172e);
      camera.position.z = 0;
      pivot.position.set(0, -0.12, -1.75);
      pivot.scale.setScalar(0.25);
      pivot.rotation.set(0, 0, 0);
      xr.addEventListener("select", () => choose((focus + 1) % markers.length));
      render.setAnimationLoop(paint);
    },
    dispose() {
      closed = true;
      resize.disconnect();
      session?.end().catch(() => {});
      render.setAnimationLoop(null);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      render.dispose();
      render.forceContextLoss();
    },
  };
}
