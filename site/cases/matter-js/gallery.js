import { collection } from "./cases.js";

const params = new URLSearchParams(location.search);
const key = params.get("case");
const en = params.get("lang") === "en";
const t = (zh, english) => (en ? english : zh);
document.documentElement.lang = t("zh-CN", "en");
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const controls = document.querySelector("footer");
const item = collection.categories[1].items.find((entry) => entry.variant.endsWith("/" + key));
canvas.setAttribute("aria-label", item.title);
ctx.scale(2, 2);

const { Engine, Composite, Bodies, Body, Constraint, Query } = Matter;
const engine = Engine.create();
engine.gravity.y = 0;
const objects = [];
const ink = "#192125",
  paper = "#f8f4e9",
  red = "#fa5135",
  blue = "#4856ed";
const colors = [red, "#ffcb41", "#27b894", "#a099ff", "#ff91cc", blue, "#ff823e"];
const pointer = { x: 440, y: 180 };
let draw = () => {},
  tap = () => {},
  move = () => {};
let drag, start;

function button(label, action) {
  const el = document.createElement("button");
  el.className = "demo-trigger";
  el.textContent = label;
  el.onclick = action;
  controls.append(el);
  return el;
}

function add(body) {
  Composite.add(engine.world, body);
  return body;
}
function tile(x, y, w, h, paint, options = {}) {
  const b = add(h ? Bodies.rectangle(x, y, w, h, options) : Bodies.circle(x, y, w, options));
  objects.push({ b, paint });
  return b;
}
function spring(b, x, y, stiffness = 0.08) {
  return add(Constraint.create({ pointA: { x, y }, bodyB: b, length: 0, stiffness, damping: 0.16 }));
}
function bounds() {
  for (const [x, y, w, h] of [
    [400, 525, 900, 50],
    [400, -25, 900, 50],
    [-25, 250, 50, 600],
    [825, 250, 50, 600],
  ]) {
    add(Bodies.rectangle(x, y, w, h, { isStatic: true }));
  }
}
function box(x, y, w, h, color, r = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}
function dot(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
function text(str, x, y, size, color = ink, align = "center", weight = 700) {
  ctx.font = weight + " " + size + "px Arial, sans-serif";
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}
function line(a, b, width, color) {
  ctx.beginPath();
  ctx.lineCap = "round";
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
}
function poster(i, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(-w / 2, -h / 2, w, h);
  ctx.clip();
  box(-w / 2, -h / 2, w, h, colors[i]);
  ctx.rotate(i * 0.67);
  for (let j = -4; j <= 4; j++) {
    const c = j % 2 ? ink : paper;
    if (i % 3 === 0) dot((j * w) / 7, (Math.sin(j) * h) / 5, w / 6, c);
    if (i % 3 === 1) box((j * w) / 7, -h, w / 15, h * 2, c);
    if (i % 3 === 2) dot(0, 0, ((5 - j) * w) / 11, c);
  }
  ctx.restore();
}

function portfolio() {
  const titles = ["Jitter", "Jus Soulie", "Bon Iver", "Ouigo"];
  let active = 0;
  const card = tile(
    540,
    250,
    252,
    292,
    () => {
      poster(active, 252, 292);
      box(-115, 98, 230, 37, paper);
      text(titles[active], 0, 117, 22);
    },
    { frictionAir: 0.12 },
  );
  const anchor = spring(card, 540, 250, 0.035);
  move = ({ x, y }) => {
    anchor.pointA = { x: Math.max(420, Math.min(655, x + 115)), y: Math.max(163, Math.min(337, y)) };
    Body.setAngle(card, (x - 400) / 2400);
    if (x < 350) active = Math.max(0, Math.min(3, Math.floor((y - 88) / 92)));
  };
  tap = (p) => {
    if (p.x >= 350) active = (active + 1) % 4;
  };
  draw = () => {
    box(0, 0, 800, 500, "#e9eaeb");
    text("SELECTED WORK    /    2018–24", 38, 45, 19, ink, "left");
    titles.forEach((name, i) => text(name, 35, 134 + 92 * i, 57, i === active ? blue : ink, "left"));
  };
  button(t("下一个项目", "Next project"), () => (active = (active + 1) % 4));
}

function plastic() {
  let bottles = false;
  bounds();
  engine.gravity.y = 0.6;
  const brush = add(Bodies.circle(400, 210, 69, { isStatic: true }));
  move = (p) => Body.setPosition(brush, p, true);
  for (let i = 0; i < 60; i++) {
    tile(
      41 + (i % 12) * 65,
      40 + Math.floor(i / 12) * 82,
      50,
      74,
      () => {
        const c = i % 2 ? "#daf597" : "#88e8cd";
        if (bottles) {
          box(-11, -37, 22, 18, ink, 4);
          box(-21, -23, 42, 60, c, 11);
          box(-21, -5, 42, 24, ink);
        } else {
          ctx.fillStyle = c;
          ctx.fill(new Path2D("M-25 -29H25L17 35H-17Z"));
          box(-25, -36, 50, 10, ink, 3);
          dot(0, 0, 12, ink);
        }
      },
      { restitution: 0.55, angle: i * 0.08 },
    );
  }
  draw = () => {
    box(0, 0, 800, 500, "#ff683f");
    text("USE LESS", 400, 145, 135, ink);
    text(bottles ? "BOTTLES" : "CUPS", 400, 242, 41);
  };
  const swap = button(t("换成瓶子", "Use bottles"), () => {
    bottles = !bottles;
    swap.textContent = bottles ? t("换成杯子", "Use cups") : t("换成瓶子", "Use bottles");
    objects.forEach(({ b }) => Body.setVelocity(b, { x: Math.random() * 8 - 4, y: -14 }));
  });
}

function sleeves() {
  let selected = 0;
  const record = tile(
    310,
    188,
    135,
    0,
    () => {
      dot(0, 0, 135, "#151515");
      for (let r = 55; r < 132; r += 6) {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = "#393939";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      dot(0, 0, 46, colors[selected]);
      dot(0, 0, 7, paper);
    },
    { isSensor: true },
  );
  const target = spring(record, 528, 184, 0.025);
  const select = (i) => {
    selected = i;
    Body.setPosition(record, { x: 303, y: 184 });
    Body.setAngularVelocity(record, 0.24);
    target.pointA.x = 528;
  };
  tile(302, 184, 298, 298, () => poster(selected, 298, 298), { isStatic: true, isSensor: true });
  draw = () => {
    box(0, 0, 800, 500, "#eee8dd");
    for (let i = 0; i < 7; i++) {
      ctx.save();
      ctx.translate(94 + i * 102, 414);
      if (i === selected) box(-47, -47, 94, 94, ink);
      poster(i, 80, 80);
      ctx.restore();
    }
  };
  tap = ({ x, y }) =>
    select(y > 360 ? Math.max(0, Math.min(6, Math.floor((x - 43) / 102))) : (selected + 1) % 7);
  button(t("下一张封套", "Next sleeve"), () => select((selected + 1) % 7));
}

function studio() {
  let list = false,
    filter = 0;
  const projects = ["Forma", "Orbit", "Field", "Tempo", "Mono", "Offset"];
  const targets = projects.map((name, i) => {
    const card = tile(
      400,
      250,
      214,
      154,
      () => {
        if (list) {
          box(-350, -27, 700, 54, "#fff", 5);
          text(name, -330, 0, 32, ink, "left");
          text(i % 2 ? "Motion" : "Design", 330, 0, 23, ink, "right");
        } else {
          poster((i + 1) % 7, 214, 110);
          box(-107, 55, 214, 40, "white");
          text(name, -98, 75, 23, ink, "left");
        }
      },
      { isSensor: true },
    );
    return spring(card, 400, 250);
  });
  function layout() {
    let n = 0;
    targets.forEach((s, i) => {
      const visible = !filter || i % 2 === filter - 1;
      s.pointA = !visible
        ? { x: 1250, y: 250 }
        : list
          ? { x: 400, y: 102 + n * 65 }
          : { x: 156 + (n % 3) * 244, y: filter ? 250 : 153 + 202 * Math.floor(n / 3) };
      if (visible) n++;
    });
  }
  draw = () => {
    box(0, 0, 800, 500, "#dddeda");
    text("STUDIO INDEX", 37, 35, 25, ink, "left");
    text(["All", "Design", "Motion"][filter], 760, 35, 24, ink, "right");
  };
  const view = button(t("列表", "List"), () => {
    list = !list;
    view.textContent = list ? t("图片", "Images") : t("列表", "List");
    layout();
  });
  function cycle() {
    filter = (filter + 1) % 3;
    layout();
  }
  button(t("切换分类", "Change filter"), cycle);
  tap = cycle;
  layout();
}

function quiz() {
  const questions = [
    [t("什么使球落向地面？", "What pulls a ball down?"), t("重力", "Gravity"), t("摩擦", "Friction"), 0],
    [
      t("什么让滑块慢下来？", "What slows a sliding block?"),
      t("惯性", "Inertia"),
      t("摩擦", "Friction"),
      1,
    ],
    [
      t("弹簧拉长后会怎样？", "A stretched spring tends to…"),
      t("回缩", "Contract"),
      t("伸长", "Expand"),
      0,
    ],
  ];
  let round = 0,
    score = 0,
    choice = -1;
  const ball = tile(400, 210, 27, 0, () => dot(0, 0, 27, "#ffd348"));
  const anchor = spring(ball, 400, 210, 0.045);
  const answer = (i) => {
    if (choice !== -1) {
      round++;
      if (round === questions.length) {
        round = 0;
        score = 0;
      }
      choice = -1;
      anchor.pointA = { x: 400, y: 210 };
    } else {
      choice = i;
      if (i === questions[round][3]) score++;
      anchor.pointA = { x: 225 + i * 350, y: 253 };
    }
    buttons.forEach((el, j) => {
      el.hidden = choice !== -1 && j === 1;
      el.textContent =
        choice === -1
          ? questions[round][1 + j]
          : round === 2
            ? t("重新开始", "Restart")
            : t("下一题", "Next");
    });
  };
  const buttons = [0, 1].map((i) => button(questions[round][i + 1], () => answer(i)));
  draw = () => {
    box(0, 0, 800, 500, "#282256");
    text("0" + (round + 1) + " / 03", 58, 51, 24, paper, "left");
    text("SCORE   " + score, 740, 51, 24, paper, "right");
    text(questions[round][0], 400, 131, 42, paper);
    for (let i = 0; i < 2; i++) {
      box(
        60 + i * 350,
        300,
        330,
        114,
        choice < 0 ? paper : i === questions[round][3] ? "#8cf2ad" : red,
        19,
      );
      text(questions[round][i + 1], 225 + i * 350, 357, 38);
    }
    if (choice !== -1)
      text(
        choice === questions[round][3]
          ? t("答对了", "Correct")
          : t("绿色为正确答案", "Green marks the answer"),
        400,
        456,
        24,
        paper,
      );
  };
  tap = (p) => answer(Number(p.x > 400));
}

function bird() {
  const neck = [];
  let last = add(Bodies.circle(355, 334, 1, { isStatic: true, isSensor: true }));
  for (let i = 0; i < 10; i++) {
    const b = add(Bodies.circle(355 + 12 * i, 310 - 24 * i, 14, { isSensor: true, frictionAir: 0.06 }));
    add(Constraint.create({ bodyA: last, bodyB: b, length: 28, stiffness: 0.7 }));
    neck.push(b);
    last = b;
  }
  const head = spring(last, 480, 105, 0.05);
  move = (p) => {
    if (start) head.pointA = { x: Math.min(680, p.x), y: Math.max(54, p.y) };
  };
  const home = () => (head.pointA = { x: 480, y: 105 });
  canvas.addEventListener("pointerup", home);
  canvas.addEventListener("pointercancel", home);
  function bob() {
    Body.setVelocity(last, { x: -30, y: 28 });
  }
  button(t("点头", "Nod"), bob);
  tap = bob;
  draw = () => {
    box(0, 0, 800, 500, "#95dedb");
    dot(620, 111, 70, "#fff2ac");
    box(0, 363, 800, 137, "#56aece");
    for (let i = 0; i < 13; i++) box((i * 193) % 740, 388 + (i % 4) * 28, 56, 5, "#a4e8ec", 3);
    const plum = "#364779";
    for (let i = 1; i < neck.length; i++) line(neck[i - 1].position, neck[i].position, 44, plum);
    ctx.fillStyle = plum;
    ctx.beginPath();
    ctx.ellipse(302, 320, 137, 68, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#697cea";
    ctx.beginPath();
    ctx.ellipse(268, 323, 86, 41, 0.18, 0, Math.PI * 2);
    ctx.fill();
    const { x, y } = last.position;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#ff8d35";
    ctx.fill(new Path2D("M28 -5 L119 13 L28 27Z"));
    dot(0, 0, 52, plum);
    dot(13, -9, 16, paper);
    dot(18, -8, 8, ink);
    ctx.restore();
  };
}

function body() {
  let petals = false;
  const joints = Array.from({ length: 12 }, (_, i) => {
    const b = tile(
      400,
      250,
      16,
      0,
      () => {
        if (petals) box(-29, -60, 58, 120, colors[i % 7], 29);
        else dot(0, 0, 19, "#e1ff7a");
      },
      { isSensor: true },
    );
    return spring(b, 400, 250, 0.04);
  });
  move = ({ x, y }) => {
    const spread = Math.max(70, Math.min(250, x / 2));
    const lift = Math.max(-130, Math.min(140, y - 250));
    const pose = [
      [0, -154],
      [0, -78],
      [-spread / 2, -65 + lift / 2],
      [-spread, -70 + lift],
      [spread / 2, -65 + lift / 2],
      [spread, -70 + lift],
      [0, 30],
      [-70, 102],
      [-spread / 2, 188],
      [70, 102],
      [spread / 2, 188],
      [0, -20],
    ];
    joints.forEach((s, i) => {
      const [dx, dy] = pose[i];
      s.pointA = { x: 400 + dx, y: 250 + dy };
      Body.setAngle(s.bodyB, Math.atan2(-dx, dy));
    });
  };
  draw = () => {
    box(0, 0, 800, 500, "#16141e");
    for (const [a, b] of [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 4],
      [4, 5],
      [1, 6],
      [6, 7],
      [7, 8],
      [6, 9],
      [9, 10],
    ]) {
      line(joints[a].bodyB.position, joints[b].bodyB.position, 10, paper);
    }
  };
  tap = () => (petals = !petals);
  button(t("切换形态", "Morph"), tap);
  move(pointer);
}

function pins() {
  bounds();
  engine.gravity.y = 0.85;
  const pegs = [];
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 7 + (j % 2); i++) {
      const x = 100 + i * 100 - (j % 2) * 50,
        y = 125 + j * 63;
      pegs.push(add(Bodies.circle(x, y, 11, { isStatic: true })));
    }
  for (let i = 1; i < 8; i++) add(Bodies.rectangle(i * 100, 460, 6, 80, { isStatic: true }));
  function drop(x) {
    if (objects.length >= 26) Composite.remove(engine.world, objects.shift().b);
    const color = colors[objects.length % 7];
    tile(Math.max(22, Math.min(778, x)), 31, 17, 0, () => dot(0, 0, 17, color), { restitution: 0.65 });
  }
  tap = (p) => drop(p.x);
  button(t("投球", "Drop ball"), () => drop(80 + Math.random() * 640));
  draw = () => {
    box(0, 0, 800, 500, "#102637");
    pegs.forEach((p) => dot(p.position.x, p.position.y, 11, "#bfe2dc"));
    for (let i = 0; i < 8; i++) {
      box(i * 100 + 2, 417, 96, 83, "#244356", 8);
      text(i + 1, i * 100 + 50, 445, 21, "#98b4bc");
    }
    text("↓", Math.max(22, Math.min(778, pointer.x)), 45, 38, paper);
  };
  drop(370);
}

function stickers() {
  bounds();
  const words = ["NOPE!", "OH.", "WHY?", "OKAY", "!!!", "LATER"];
  words.forEach((word, i) => {
    const b = tile(
      145 + (i % 3) * 250,
      148 + Math.floor(i / 3) * 200,
      205,
      113,
      () => {
        const r = i % 2 ? 12 : 56;
        box(-104, -56, 208, 112, paper, r);
        box(-97, -49, 194, 98, colors[i], r);
        text(word, 0, 1, 44, i === 5 ? paper : ink);
      },
      { angle: Math.sin(i * 5) * 0.38, frictionAir: 0.12 },
    );
    Body.setAngularVelocity(b, 0.016);
  });
  tap = (p) => {
    const hit = Query.point(
      objects.map((o) => o.b),
      p,
    )[0];
    if (hit) Body.setAngularVelocity(hit, 0.095);
  };
  button(t("重新散开", "Shuffle"), () =>
    objects.forEach(({ b }) => {
      Body.setVelocity(b, { x: Math.random() * 60 - 30, y: Math.random() * 60 - 30 });
      Body.setAngularVelocity(b, Math.random() * 0.4 - 0.2);
    }),
  );
  draw = () => box(0, 0, 800, 500, "#e7ccec");
}

function index() {
  let active = 0;
  const names = ["Soft signals", "After hours", "Common ground", "Night shift", "Small wonders"];
  const links = names.map((name, i) => {
    const b = tile(
      212,
      84 + 82 * i,
      355,
      66,
      () => {
        box(-177, -33, 354, 66, i === active ? "#c6ff58" : paper, 33);
        text("0" + (i + 1), -145, 0, 20, ink, "left");
        text(name, -94, 0, 26, ink, "left");
      },
      { isSensor: true, frictionAir: 0.13 },
    );
    spring(b, 212, 84 + 82 * i, 0.035);
    return b;
  });
  function choose(i) {
    active = i;
    Body.setVelocity(links[i], { x: 26, y: -8 });
  }
  tap = (p) => {
    const i = links.indexOf(Query.point(links, p)[0]);
    if (i >= 0) choose(i);
  };
  button(t("下一篇", "Next article"), () => choose((active + 1) % 5));
  draw = () => {
    box(0, 0, 800, 500, ink);
    ctx.save();
    ctx.translate(604, 207);
    poster((active + 4) % 7, 310, 315);
    ctx.restore();
    text(names[active], 449, 408, 32, paper, "left");
    text(
      ["RADIO / 01", "CULTURE / 02", "PEOPLE / 03", "FILM / 04", "OBJECTS / 05"][active],
      449,
      451,
      18,
      "#c6ff58",
      "left",
    );
    for (let i = 1; i < links.length; i++) line(links[i - 1].position, links[i].position, 3, paper);
  };
}

function glyphs() {
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = t("星 / 箭头 / 圆点", "star / arrow / dot");
  input.setAttribute("aria-label", t("搜索字符", "Search symbols"));
  const code = document.createElement("output");
  controls.append(input, code);
  const groups = [
    ["★☆✦✧", "star 星"],
    ["↖↑→↗", "arrow 箭头"],
    ["●○◉◎", "circle dot 圆点"],
    ["±×÷∞", "math 数学"],
  ];
  const chars = groups.flatMap(([str, tags]) => Array.from(str, (char) => ({ char, tags })));
  function select(char) {
    code.value = char
      ? char + "   U+" + char.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")
      : t("无匹配", "No match");
  }
  const targets = chars.map(({ char }, i) => {
    const b = tile(
      400,
      250,
      102,
      97,
      () => {
        const active = code.value.startsWith(char);
        box(-51, -48, 102, 96, active ? blue : "white", 14);
        text(char, 0, 0, 51, active ? "white" : ink);
      },
      { isSensor: true },
    );
    return spring(b, 400, 250, 0.065);
  });
  function filter() {
    const q = input.value.trim().toLowerCase();
    const hits = chars.filter(({ char, tags }) => (char + tags).includes(q));
    select(hits[0]?.char);
    targets.forEach((s, i) => {
      const n = hits.indexOf(chars[i]);
      s.pointA =
        n < 0
          ? { x: 950, y: 250 }
          : {
              x: 400 + ((n % 4) - 1.5) * 114,
              y: 250 + (Math.floor(n / 4) - (Math.ceil(hits.length / 4) - 1) / 2) * 112,
            };
    });
  }
  input.oninput = filter;
  tap = (p) => {
    const hit = Query.point(
      objects.map((o) => o.b),
      p,
    )[0];
    if (hit) select(chars[objects.findIndex((o) => o.b === hit)].char);
  };
  draw = () => box(0, 0, 800, 500, "#e8eaf3");
  filter();
}

function week() {
  bounds();
  const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  let scattered = false;
  const anchors = days.map((name, i) => {
    const x = i < 4 ? 157 + 162 * i : 238 + (i - 4) * 162,
      y = i < 4 ? 164 : 328;
    const b = tile(
      x,
      y,
      146,
      146,
      () => {
        box(-73, -73, 146, 146, colors[i], 8);
        text(name, 0, 4, 42, i === 5 ? paper : ink);
      },
      { frictionAir: 0.09 },
    );
    return spring(b, x, y);
  });
  const toggle = button("", () => {
    scattered = !scattered;
    engine.gravity.y = scattered ? 0.92 : 0;
    anchors.forEach((s) => {
      s.stiffness = scattered ? 0 : 0.08;
      const b = s.bodyB;
      b.isSensor = !scattered;
      Body.setVelocity(b, scattered ? { x: Math.random() * 40 - 20, y: -12 } : { x: 0, y: 0 });
      Body.setAngularVelocity(b, scattered ? Math.random() - 0.5 : 0);
      if (!scattered) Body.setAngle(b, 0);
    });
    label();
  });
  function label() {
    toggle.textContent = scattered ? t("按顺序归位", "Restore order") : t("打散一周", "Scatter days");
  }
  label();
  tap = () => toggle.click();
  draw = () => {
    box(0, 0, 800, 500, "#eee8dd");
    text("MY WEEK", 80, 47, 24, ink, "left");
    text("POSTCARD    /    07", 720, 47, 19, ink, "right");
  };
}

// Use canvas coordinates even when the iframe changes width or enters fullscreen.
function point(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) * 800) / rect.width,
    y: ((e.clientY - rect.top) * 500) / rect.height,
  };
}
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  start = point(e);
  Object.assign(pointer, start);
  move(pointer);
  const hit = Query.point(
    objects.map((o) => o.b),
    start,
  ).find((b) => !b.isStatic);
  if (hit && ["stickers", "index", "week", "pins"].includes(key)) {
    drag = spring(hit, start.x, start.y, 0.34);
  }
};
canvas.onpointermove = (e) => {
  Object.assign(pointer, point(e));
  if (drag) drag.pointA = { ...pointer };
  move(pointer);
};
function release(e) {
  if (drag) Composite.remove(engine.world, drag);
  const p = point(e);
  if (start && e.type === "pointerup" && Math.hypot(p.x - start.x, p.y - start.y) < 9) tap(p);
  drag = start = null;
}
canvas.onpointerup = canvas.onpointercancel = release;
const scenes = {
  portfolio,
  plastic,
  sleeves,
  studio,
  quiz,
  bird,
  body,
  pins,
  stickers,
  index,
  glyphs,
  week,
};
scenes[key]();
button(t("重置", "Reset"), () => location.reload());

let previous = 0,
  elapsed = 0;
function frame(now) {
  elapsed += Math.min(50, now - previous);
  previous = now;
  while (elapsed >= 1000 / 60) {
    Engine.update(engine, 1000 / 60);
    elapsed -= 1000 / 60;
  }
  draw();
  for (const { b, paint } of objects) {
    ctx.save();
    ctx.translate(b.position.x, b.position.y);
    ctx.rotate(b.angle);
    paint();
    ctx.restore();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
