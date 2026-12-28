// Independent local studies for examples whose original media or host is unavailable.
const ink = "#202335",
  coral = "#ff5444",
  blue = "#4851e9",
  mint = "#00beab";
const palette = [coral, blue, mint, "#ffae2d", "#be6aec"];
const { sin, cos, PI, random } = Math;
const tau = PI * 2;
const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, en) => (english ? en : zh);

export async function run(id) {
  if (id === "particle-sandbox") return particles();
  const two = new Two({
    width: innerWidth,
    height: innerHeight,
    type:
      id === "starfield" && document.createElement("canvas").getContext("webgl")
        ? Two.Types.webgl
        : Two.Types.canvas,
  }).appendTo(document.body);
  const el = two.renderer.domElement;
  const pointer = { x: 520, y: 165, down: false };
  const resize = () => {
    two.renderer.setSize(innerWidth, innerHeight);
    two.scene.scale = Math.min(innerWidth / 760, innerHeight / 480);
    two.scene.position.set(innerWidth / 2 - 380 * two.scene.scale, innerHeight / 2 - 240 * two.scene.scale);
  };
  resize();
  window.addEventListener("resize", resize);
  function track(e) {
    pointer.x = (e.clientX - two.scene.position.x) / two.scene.scale;
    pointer.y = (e.clientY - two.scene.position.y) / two.scene.scale;
  }
  el.onpointerdown = (e) => {
    el.setPointerCapture(e.pointerId);
    pointer.down = true;
    track(e);
  };
  el.onpointermove = track;
  el.onpointerup = el.onpointercancel = () => (pointer.down = false);
  function fill(shape, color) {
    shape.noStroke();
    shape.fill = color;
    return shape;
  }
  function line(x, y, u, v, w = 4, color = ink) {
    let a = two.makeLine(x, y, u, v);
    a.stroke = color;
    a.linewidth = w;
    a.cap = "round";
    return a;
  }
  function text(str, x, y, size, color = ink) {
    return fill(two.makeText(str, x, y, { size, weight: 700, family: "system-ui" }), color);
  }
  function paper(c) {
    document.body.style.background = c;
  }
  function path(coords, c) {
    let p = new Two.Path(
      coords.map(([x, y]) => new Two.Anchor(x, y)),
      true,
    );
    two.add(p);
    return fill(p, c);
  }
  const circle = (x, y, r, c) => fill(two.makeCircle(x, y, r), c);
  const rect = (x, y, w, h, c, r = 0) => fill(two.makeRoundedRectangle(x, y, w, h, r), c);
  const each = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  let animate;
  switch (id) {
    case "interpret-svgs": {
      const paths = [
        "M0 80 L80 0 L160 80 L80 160 Z M40 80 L80 120 L120 80 L80 40 Z",
        "M0 0 H160 V40 H100 V160 H60 V40 H0 Z",
        "M0 0 H40 L80 80 L120 0 H160 L80 160 Z",
      ];
      const marks = paths.map((d, i) => {
        const node = new DOMParser().parseFromString(
          '<svg xmlns="http://www.w3.org/2000/svg"><path d="' + d + '"/></svg>',
          "image/svg+xml",
        );
        const g = two.interpret(node.documentElement);
        g.center();
        g.position.set(380, 240);
        g.fill = palette[i];
        g.noStroke();
        return g;
      });
      animate = (f) =>
        marks.forEach((g, i) => {
          g.visible = Math.floor(f / 96) % 3 === i;
          g.scale = 1.9 * (1 - Math.exp(-((f % 96) + 1) / 13));
          g.rotation = random() * 0.02;
        });
      break;
    }
    case "video-texture": {
      const video = document.createElement("video");
      video.muted = video.loop = video.playsInline = video.controls = true;
      video.style =
        "position:absolute;top:4%;left:50%;transform:translateX(-50%);height:auto;width:min(52vw,38vh);border-radius:8px";
      document.body.append(video);
      video.src = "./light.mp4";
      video.autoplay = true;
      video.addEventListener("canplaythrough", () => video.play().catch(() => {}), { once: true });
      const texture = new Two.Texture(video);
      const star = fill(two.makeStar(380, 336, 85, 210, 10), texture);
      const box = rect(624, 336, 144, 144, texture, 18);
      circle(136, 336, 78, texture);
      animate = (f) => {
        star.rotation = f / 60;
        box.rotation = -f / 60;
      };
      break;
    }
    case "animated-spritesheet":
    case "sprite-sheet-circle": {
      const bot = id === "animated-spritesheet",
        cols = bot ? 10 : 4,
        rows = bot ? 1 : 4;
      const sheet = document.createElement("canvas"),
        ctx = sheet.getContext("2d");
      sheet.width = cols * 168;
      sheet.height = rows * 168;
      paper(bot ? "#ffe0a2" : "#cbcdd2");
      each(cols * rows, (i) => {
        ctx.save();
        ctx.translate((i % cols) * 168 + 84, Math.floor(i / cols) * 168 + 84);
        const wave = sin((i * tau) / cols);
        if (bot) {
          ctx.fillStyle = ink;
          for (const x of [-39, 11]) ctx.fillRect(x, 40, 28, 25);
          ctx.translate(0, 6 * wave);
          ctx.fillStyle = coral;
          ctx.fillRect(-35, 0, 70, 52);
          ctx.fillStyle = ink;
          ctx.fillRect(-56, -50, 112, 63);
          ctx.fillRect(-3, -69, 6, 23);
          ctx.fillStyle = "#55ffee";
          for (const x of [-29, 16]) ctx.fillRect(x, -25, 13, i === 6 ? 3 : 18);
          ctx.fillStyle = coral;
          ctx.fillRect(-9, -74, 18, 13);
        } else {
          ctx.fillStyle = "white";
          ctx.beginPath();
          ctx.ellipse(0, 0, 38 + 32 * random(), 38 + 32 * random(), 0, 0, tau);
          ctx.fill();
        }
        ctx.restore();
      });
      const url = sheet.toDataURL();
      const sprite = two.makeSprite(url, bot ? 380 : 568, 240, cols, rows, 20);
      sprite.scale = bot ? 1.8 : 1.2;
      sprite.play();
      if (!bot) {
        const preview = two.makeSprite(url, 205, 240, 1, 1, 1);
        preview.scale = 0.48;
      }
      animate = () => {};
      break;
    }
    case "luniland": {
      paper("#111832");
      each(85, () => circle(random() * 760, random() * 440, random() * 1.8 + 0.5, "#dce4ff"));
      circle(612, 106, 60, "#ffa477");
      circle(632, 89, 54, "#111832");
      path(
        [
          [0, 480],
          [0, 389],
          [101, 340],
          [205, 401],
          [340, 435],
          [462, 411],
          [569, 388],
          [656, 317],
          [760, 362],
          [760, 480],
        ],
        "#394375",
      );
      let x = 270,
        y = 185,
        vx = 0.35,
        vy = 0;
      const fire = path(
        [
          [-8, 12],
          [0, 43],
          [8, 12],
        ],
        coral,
      );
      const ship = two.makeGroup(
        fire,
        path(
          [
            [0, -32],
            [24, 23],
            [0, 13],
            [-24, 23],
          ],
          "white",
        ),
        circle(0, -4, 7, blue),
      );
      animate = () => {
        ship.rotation = Math.atan2(pointer.y - y, pointer.x - x) + PI / 2;
        fire.visible = pointer.down;
        fire.scale = 0.6 + random() * 0.55;
        if (pointer.down) {
          vx += sin(ship.rotation) * 0.13;
          vy -= cos(ship.rotation) * 0.13;
        }
        x += vx *= 0.987;
        y += vy *= 0.987;
        if (x < 30 || x > 730) {
          vx *= -0.7;
          x = Math.max(30, Math.min(730, x));
        }
        if (y < 30 || y > 335) {
          vy *= -0.7;
          y = Math.max(30, Math.min(335, y));
        }
        ship.position.set(x, y);
      };
      break;
    }
    case "animated-flag": {
      paper("#f5f0e4");
      line(165, 64, 165, 426, 9);
      const strips = each(100, (i) =>
        rect(168 + i * 4.3, 200, 5.5, 220, i < 33 ? blue : i < 66 ? "white" : coral),
      );
      const sun = circle(379, 190, 38, "#ffb900");
      animate = (f) => {
        strips.forEach((s, i) => (s.position.y = 211 + sin(i * 0.086 - f * 0.07) * i * 0.36));
        sun.position.y = strips[49].position.y;
      };
      break;
    }
    case "arrow": {
      const a = two.makeGroup(
        line(0, 0, 100, 0, 10, blue),
        path(
          [
            [100, -8],
            [100, 8],
            [118, 0],
          ],
          blue,
        ),
      );
      a.position.set(185, 240);
      circle(185, 240, 14, ink);
      animate = () => {
        a.rotation = Math.atan2(pointer.y - 240, pointer.x - 185);
        a.scale = Math.max(0.2, Math.hypot(pointer.y - 240, pointer.x - 185) / 118);
      };
      break;
    }
    case "basic-angular-template": {
      const square = two.makeRectangle(380, 240, 50, 50);
      el.onwheel = (e) => {
        e.preventDefault();
        track(e);
        const old = square.scale;
        square.scale = Math.min(8, Math.max(0.06, old * Math.exp(-e.deltaY / 1000)));
        for (const k of ["x", "y"])
          square.position[k] = pointer[k] + ((square.position[k] - pointer[k]) * square.scale) / old;
      };
      animate = (f) => (square.rotation = f * 0.1);
      break;
    }
    case "basic-react-template": {
      paper("#171b36");
      const a = text("", 380, 80, 32, "white");
      const x = line(0, 0, 760, 0, 2, mint),
        y = line(0, 0, 0, 480, 2, mint),
        pt = circle(0, 0, 14, coral),
        label = text("", 380, 409, 27, "white");
      animate = () => {
        x.position.y = pointer.y;
        y.position.x = pointer.x;
        pt.position.set(pointer.x, pointer.y);
        a.value = innerWidth + " × " + innerHeight;
        label.value =
          "X " +
          Math.round(pointer.x * two.scene.scale + two.scene.position.x) +
          "    Y " +
          Math.round(pointer.y * two.scene.scale + two.scene.position.y);
      };
      break;
    }
    case "dashes": {
      const rings = each(6, (i) => {
        const c = two.makeCircle(380, 240, 48 + i * 30);
        c.noFill();
        c.stroke = palette[i % 5];
        c.linewidth = 14;
        c.dashes = [8 + i * 3, 12];
        return c;
      });
      animate = (f) => rings.forEach((c, i) => (c.rotation = f * 0.012 * (i % 2 ? -1 : 1)));
      break;
    }
    case "haiku-generator": {
      paper("#f2ecd8");
      const poems = english
        ? [
            ["Wind under the eaves", "A sparrow skips down the steps", "Rain fills a blue bowl"],
            ["Beyond the stone wall", "A bicycle bell rings twice", "Clouds cross the river"],
          ]
        : [
            ["檐下风又起", "麻雀一步跳下石阶", "蓝碗盛满雨"],
            ["石墙另一头", "车铃清脆地响两声", "云影过长河"],
          ];
      let n = 0;
      circle(534, 191, 117, "#f59670");
      const lines = poems[0].map((s, i) => text(s, 380, 150 + i * 80, english ? 37 : 43));
      el.onclick = () => {
        n = 1 - n;
        lines.forEach((l, i) => (l.value = poems[n][i]));
      };
      animate = () =>
        lines.forEach(
          (l, i) => (l.position.x += (380 + (i - 1) * (pointer.x - 380) * 0.17 - l.position.x) * 0.09),
        );
      break;
    }
    case "handshake": {
      const hands = [-1, 1].map((dir, i) => {
        const g = two.makeGroup(
          rect(dir * 120, 0, 177, 78, palette[i], 12),
          rect(0, 0, 114, 82, i ? "#d98958" : "#fcc294", 22),
        );
        for (let j = 0; j < 4; j++)
          g.add(rect(-dir * (14 + j * 18), 28, 17, 49, i ? "#ba704a" : "#eda979", 8));
        g.add(rect(-dir * 6, -30, 94, 32, i ? "#d98958" : "#fcc294", 16));
        return g;
      });
      animate = (f) =>
        hands.forEach((g, i) => {
          const gap = Math.max(0, cos(f * 0.042));
          g.position.set(380 + (i ? 1 : -1) * (45 + gap * 100), 240 + (1 - gap) * sin(f * 0.21) * 16);
          g.rotation = (i ? 1 : -1) * 0.14;
        });
      break;
    }
    case "insta-logo": {
      const g = two.makeLinearGradient(
        -120,
        120,
        120,
        -120,
        new Two.Stop(0, "#ffb52b"),
        new Two.Stop(0.5, "#f4216d"),
        new Two.Stop(1, "#6740ec"),
      );
      rect(380, 240, 300, 300, g, 72);
      const rim = two.makeRoundedRectangle(380, 240, 219, 219, 64);
      rim.noFill();
      rim.stroke = "white";
      rim.linewidth = 20;
      const lens = two.makeCircle(380, 240, 51);
      lens.noFill();
      lens.stroke = "white";
      lens.linewidth = 20;
      circle(446, 175, 14, "white");
      animate = () => {
        lens.scale = 0.8 + pointer.x / 1900;
        rim.rotation = (pointer.y - 240) * 0.0006;
      };
      break;
    }
    case "over-google-maps": {
      paper("#dfebdc");
      const roads = two.makeGroup();
      for (let i = -3; i < 12; i++) {
        roads.add(
          line(i * 105, -300, i * 105 + 140, 780, 13, "white"),
          line(-300, i * 87, 1120, i * 87 - 70, 14, "white"),
        );
      }
      roads.add(line(-130, 22, 940, 436, 45, "#a4dcec"));
      [
        [160, 289, "A"],
        [393, 141, "B"],
        [568, 339, "C"],
      ].forEach(([x, y, name], i) => roads.add(circle(x, y, 29, palette[i]), text(name, x, y, 28, "white")));
      let last;
      animate = () => {
        if (pointer.down && last)
          for (const k of ["x", "y"])
            roads.position[k] = Math.max(-140, Math.min(140, roads.position[k] + pointer[k] - last[k]));
        last = pointer.down ? { ...pointer } : null;
      };
      break;
    }
    case "points": {
      each(5, (i) => {
        each(11, j => {
          const dot = circle(85 + j * 59, 90 + i * 74, 4 + i * 4, i % 2 ? "white" : palette[i]);
          dot.stroke = palette[i];
          dot.linewidth = 4;
        });
      });
      break;
    }
    case "south-tirol": {
      let district = false;
      const levels = await Promise.all(
        ["municipalities", "districts"].map(async (name) => {
          const rings = await fetch("../" + name + ".json").then((r) => r.json());
          const group = two.makeGroup();
          for (const ring of rings) {
            const p = path(ring, "#fff");
            p.stroke = ink;
            p.linewidth = 1.5;
            group.add(p);
          }
          group.position.set(72, 40);
          return group;
        }),
      );
      const title = text("", 380, 447, 24);
      function show() {
        levels[0].visible = !district;
        levels[1].visible = district;
        title.value = district ? t("地区", "Districts") : t("市镇", "Municipalities");
        two.update();
      }
      el.onclick = () => {
        district = !district;
        show();
      };
      show();
      break;
    }
    case "spring-tree": {
      paper("#fff4dd");
      let bend = 0,
        v = 0;
      const pieces = [];
      function branch(x, y, length, angle, level) {
        const endX = x + sin(angle) * length,
          endY = y - cos(angle) * length;
        const segment = line(x, y, endX, endY, level * 2.2, level > 2 ? ink : "#007963");
        pieces.push({ segment, x, y, endX, endY });
        if (level > 1)
          for (const side of [-1, 1]) branch(endX, endY, length * 0.73, angle + side * 0.53, level - 1);
        else
          pieces.push({
            leaf: circle(endX, endY, 7 + random() * 8, random() > 0.25 ? mint : coral),
            x: endX,
            y: endY,
          });
      }
      branch(380, 431, 124, 0, 6);
      animate = () => {
        v = (v + ((pointer.down ? Math.min(165, Math.max(-165, pointer.x - 380)) : 0) - bend) * 0.045) * 0.94;
        bend += v;
        const warp = (x, y) => x + bend * ((431 - y) / 375) ** 2;
        for (const p of pieces) {
          if (p.leaf) {
            p.leaf.position.x = warp(p.x, p.y);
            continue;
          }
          p.segment.vertices[0].x = warp(p.x, p.y) - p.segment.position.x;
          p.segment.vertices[1].x = warp(p.endX, p.endY) - p.segment.position.x;
        }
      };
      break;
    }
    case "starfield": {
      paper("#131e29");
      const stars = each(200, () => {
        const s = circle(random() * 760, random() * 480, 1.5 + random() * 1.8, "ivory");
        s.stroke = "slateblue";
        s.linewidth = 2;
        s.speed = 0.5 + 2.8 * random();
        return s;
      });
      animate = () => stars.forEach((s) => (s.position.x = (s.position.x + 760 - s.speed) % 760));
      break;
    }
    case "swash-sword": {
      paper("#192343");
      const trail = each(26, (i) => {
        const l = line(0, 0, 0, 0, 2 + i * 0.54, mint);
        l.opacity = i / 30;
        return l;
      });
      const sword = two.makeGroup(
        path(
          [
            [-12, 0],
            [-10, -169],
            [0, -195],
            [10, -169],
            [12, 0],
          ],
          "#eeeefd",
        ),
        rect(0, 32, 16, 68, coral),
        rect(0, 0, 95, 14, "#ffda60", 6),
      );
      let x = 340,
        y = 300,
        a = 0;
      const points = each(27, () => [340, 100]);
      animate = () => {
        a += (Math.atan2(pointer.x - x, Math.abs(pointer.y - y) + 34) - a) * 0.16;
        x += (pointer.x - x) * 0.13;
        y += (pointer.y - y) * 0.13;
        sword.position.set(x, y);
        sword.rotation = a;
        points.shift();
        points.push([x + sin(a) * 191, y - cos(a) * 191]);
        trail.forEach((l, i) => {
          l.vertices[0].set(...points[i]);
          l.vertices[1].set(...points[i + 1]);
        });
      };
      break;
    }
    case "twisting-squares": {
      paper("#151223");
      const squares = each(32, (i) => {
        const s = two.makeRectangle(380, 240, 305 - i * 9, 305 - i * 9);
        s.noFill();
        s.stroke = "hsl(" + (i * 5 + 169) + ",90%,68%)";
        s.linewidth = 3;
        return s;
      });
      animate = (f) =>
        squares.forEach((s, i) => (s.rotation = f * 0.009 + sin(f * 0.021 + i * 0.095) * 0.64));
      break;
    }
    case "usa": {
      const letters = [
        [
          [0, 0],
          [0, 167],
          [24, 196],
          [99, 196],
          [122, 167],
          [122, 0],
        ],
        [
          [122, 0],
          [23, 0],
          [0, 18],
          [0, 78],
          [22, 97],
          [100, 97],
          [122, 117],
          [122, 175],
          [99, 196],
          [0, 196],
        ],
        [
          [0, 196],
          [58, 0],
          [65, 0],
          [122, 196],
          [95, 116],
          [25, 116],
        ],
      ];
      const marks = letters.map((pts, i) => {
        const p = new Two.Path(
          pts.map(([x, y]) => new Two.Anchor(x, y)),
          false,
        );
        two.add(p);
        p.position.set(135 + 183 * i, 142);
        p.noFill();
        p.stroke = ink;
        p.linewidth = 40;
        p.join = "round";
        return p;
      });
      animate = (f) => {
        if (f % 6 === 0)
          marks.forEach((p, i) =>
            p.vertices.forEach((v, j) =>
              v.set(letters[i][j][0] + random() * 9, letters[i][j][1] + random() * 9),
            ),
          );
      };
      break;
    }
  }
  if (animate) two.bind("update", animate).play();
  else {
    two.update();
    window.addEventListener("resize", () => two.update());
  }
}

function particles() {
  const controls = document.querySelector("form"),
    renderer = document.querySelector("select");
  const count = document.querySelector("output");
  let two;
  const shapes = ["triangle", "circle", "square", "pentagon", "star"];
  const options = [...shapes, "position", "rotation", "scale", "vertices"];
  const labels = ["三角", "圆形", "方形", "五边形", "星形", "移动", "旋转", "缩放", "顶点"];
  options.forEach((key, i) => {
    const label = document.createElement("label"),
      input = document.createElement("input");
    input.type = "checkbox";
    input.name = key;
    input.checked = i === 0;
    label.append(input, t(labels[i], key));
    controls.append(label);
  });
  const enabled = (k) => controls.elements.namedItem(k).checked;
  const canvas = document.querySelector("section");
  const prototypes = [
    new Two.Polygon(0, 0, 25, 3),
    new Two.Circle(0, 0, 25),
    new Two.Rectangle(0, 0, 50, 50),
    new Two.Polygon(0, 0, 25, 5),
    new Two.Star(0, 0, 12, 25, 6),
  ];
  const items = [];
  function add() {
    const types = prototypes.filter((_, i) => enabled(shapes[i]));
    if (!types.length) return;
    const p = Two.Path.prototype.clone.call(types[Math.floor(random() * types.length)]);
    p.fill = palette[Math.floor(random() * palette.length)];
    p.stroke = "white";
    p.position.set(random() * two.width, random() * two.height);
    p.rotation = random() * tau;
    p.vertices.forEach((v) => (v.origin = v.clone()));
    items.push(p);
    two.add(p);
  }
  function mount() {
    if (two) {
      two.pause();
      Two.Instances.splice(Two.Instances.indexOf(two), 1);
      canvas.replaceChildren();
    }
    const n = items.length || 12;
    items.length = 0;
    two = new Two({
      width: canvas.clientWidth,
      height: canvas.clientHeight,
      type: Two.Types[renderer.value],
    }).appendTo(canvas);
    for (let i = 0; i < n; i++) add();
    two
      .bind("update", (f) => {
        count.value = items.length;
        items.forEach((p, i) => {
          if (enabled("position")) p.position.x = (p.position.x + 2) % two.width;
          if (enabled("rotation")) p.rotation += 0.075;
          p.scale = enabled("scale") ? 1 + sin(f * 0.05 + i) * 0.45 : 1;
          if (enabled("vertices"))
            p.vertices.forEach((v) => v.set(v.origin.x + random() * 11, v.origin.y + random() * 11));
        });
      })
      .play();
  }
  renderer.onchange = mount;
  controls.onchange = (e) => {
    if (shapes.includes(e.target.name)) {
      if (!shapes.some(enabled)) e.target.checked = true;
      mount();
    }
  };
  controls.querySelectorAll("button").forEach(
    (button, i) =>
      (button.onclick = () => {
        if (i) add();
        else if (items.length) two.remove(items.pop());
      }),
  );
  mount();
  new ResizeObserver(() => two.renderer.setSize(canvas.clientWidth, canvas.clientHeight)).observe(canvas);
}
