// Independent studies of individual interactions, with local sample data.
export function renderStudy(
  scene,
  {
    F,
    c,
    t,
    btn,
    field,
    select,
    check,
    range,
    box,
    dot,
    txt,
    add,
    focus,
    draw,
    fixed,
    colors,
    picture,
    src,
    log,
    save,
    addStar,
    tile,
  },
) {
  const ink = "#1e344b",
    paper = "#f9f6ef",
    blue = "#226cca",
    rose = "#c05962",
    sage = "#428578";
  const bg = (x, y, w, h, color, r = 0) => box(x, y, w, h, color, { ...fixed, rx: r, ry: r });
  const note = (s, x, y, size = 24, fill = ink, opts = {}) => txt(s, x, y, size, { ...fixed, fill, ...opts });
  const edit = (s, x, y, size = 25, opts = {}) =>
    add(new F.IText(s, { left: x, top: y, fontFamily: "Arial", fontSize: size, fill: ink, ...opts }));
  const path = (d, x, y, fill, opts = {}) => add(new F.Path(d, { left: x, top: y, fill, ...opts }));
  const color = (v, fn) =>
    field(t("颜色", "Color"), "color", v, (x) => {
      fn(x);
      draw();
    });
  const line = (a, b, opts = {}) =>
    add(new F.Line([a.left, a.top, b.left, b.top], { stroke: "#93a7b7", strokeWidth: 4, ...fixed, ...opts }));
  const connect = (a, b, l) => l.set({ x1: a.left, y1: a.top, x2: b.left, y2: b.top });
  const tag = (s, x, y, w = 152, fill = blue) =>
    add(
      new F.Group(
        [
          new F.Rect({ width: w, height: 62, rx: 12, ry: 12, fill }),
          new F.FabricText(s, { fontSize: 22, fill: "white", fontFamily: "Arial" }),
        ],
        { left: x, top: y, hasControls: false },
      ),
    );
  const photo = (left, top, w, opts = {}) => picture({ left, top, scaleX: w / 720, scaleY: w / 720, ...opts });
  const title = (s) => note(s, 360, 44, 20, ink, { charSpacing: 140, fontWeight: 700 });
  const set = (o, v) => {
    o.set(v);
    o.setCoords();
    draw();
  };
  const movable = { hasControls: false, lockMovementY: true, lockMovementX: true, hoverCursor: "pointer" };
  c.backgroundColor = "#f0f4fa";
  switch (scene) {
    case "bridal": {
      c.backgroundColor = "#fbf6f1";
      title(t("婚礼配色预览", "BRIDAL PARTY"));
      const dresses = [],
        notes = [];
      let active = 0;
      const palette = ["#9277a1", "#eee3d1", "#79978a"];
      const names = ["Mia", "Ada", "Lily"];
      function choose(i) {
        active = i;
        picker.value = dresses[i].fill;
        comment.value = notes[i].text;
        focus(dresses[i]);
      }
      const picker = color(palette[0], (v) => set(dresses[active], { fill: v }));
      const comment = field(t("建议", "Note"), "text", "", (v) => set(notes[active], { text: v }));
      comment.maxLength = 16;
      btn(t("统一配色", "Match dresses"), () => dresses.forEach((n) => set(n, { fill: picker.value })));
      for (let i = 0; i < 3; i++) {
        const x = 144 + 216 * i;
        dot(x, 111, 33, ["#523f3a", "#422d26", "#735348"][i], fixed);
        dot(x, 117, 24, ["#edc19d", "#be8468", "#e5ad8b"][i], fixed);
        const n = path(
          "M 48 0 L 73 21 L 98 0 L 112 10 L 99 62 Q 142 158 146 191 Q 74 218 0 191 Q 12 133 47 62 L 34 10 Z",
          x,
          248,
          palette[i],
          { ...movable, stroke: "#96746e", strokeWidth: 1.4 },
        );
        dresses.push(n);
        n.on("mousedown", () => choose(i));
        bg(x, 208, 54, 5, "#d9b373", 2);
        note(names[i], x, 376, 22, ink, { fontWeight: 700 });
        notes.push(note("", x, 409, 17, "#7a4e52"));
      }
      choose(0);
      break;
    }
    case "memory": {
      c.backgroundColor = "#f6ecd9";
      function print(x, y, angle, caption) {
        const frame = bg(x, y, 248, 219, "white");
        frame.shadow = new F.Shadow({ blur: 16, offsetY: 5, color: "#32211326" });
        const image = photo(x, y - 20, 220);
        const label = edit(caption, x, y + 78, 22, { fontStyle: "italic" });
        c.remove(frame, image, label);
        const g = add(new F.Group([frame, image, label], { angle, subTargetCheck: true }));
        g.on("mousedblclick", () => {
          input.value = label.text;
          input.focus();
          input.select();
        });
        g.on("selected", () => (input.value = label.text));
        g.caption = label;
        return g;
      }
      const input = field(t("题注", "Caption"), "text", "", (v) => {
        const g = c.getActiveObject();
        if (g?.caption) {
          g.caption.set("text", v);
          g.dirty = true;
          draw();
        }
      });
      input.maxLength = 19;
      title("SUMMER  /  2026");
      print(199, 211, -9, "Day 01");
      focus(print(499, 252, 8, "Sunset"));
      btn(t("加照片", "Add print"), () => focus(print(345, 224, -3, "New memory")));
      break;
    }
    case "commands": {
      const n = photo(360, 225, 498);
      const op = select(
        [t("向右转 90°", "Rotate 90°"), t("水平翻转", "Flip X"), t("缩小", "Shrink"), t("居中", "Center")],
        () => {},
      );
      btn(t("执行", "Apply"), () => {
        [
          () => {
            n.rotate(n.angle + 90);
            n.scaleToHeight(340);
          },
          () => n.toggle("flipX"),
          () => n.scale(n.scaleX * 0.8),
          () => c.centerObject(n),
        ][op.selectedIndex]();
        focus(n);
        n.setCoords();
      });
      focus(n);
      break;
    }
    case "brand": {
      const blocks = [bg(178, 226, 292, 168, blue, 14), bg(526, 226, 283, 381, blue, 14)];
      const labels = [note("Luma", 178, 226, 47, "white"), note("Luma", 526, 346, 48, "white")];
      for (let i = 0; i < 5; i++)
        dot(526, 182, 104 - i * 19, "transparent", { ...fixed, stroke: "white", strokeWidth: 7 });
      field(t("品牌", "Brand"), "text", "Luma", (v) => labels.forEach((o) => set(o, { text: v }))).maxLength = 9;
      color(blue, (v) => blocks.forEach((o) => o.set("fill", v)));
      break;
    }
    case "pins": {
      bg(360, 225, 590, 365, "white", 16);
      photo(240, 224, 298, fixed);
      note("Sea glass", 504, 127, 30);
      note("$ 48", 504, 182);
      bg(508, 289, 193, 56, blue, 10);
      note(t("加入购物车", "Add to bag"), 508, 289, 20, "white");
      const input = field(t("意见", "Note"), "text", t("调整间距", "Check spacing"), () => {});
      input.maxLength = 26;
      let num = 0;
      function pin(x, y) {
        const msg = input.value;
        const n = tag(String(++num), x, y, 49, rose);
        n.scale(0.8);
        n.on("mousedown", () => (log.textContent = msg));
        log.textContent = msg;
      }
      c.on("mouse:down", (e) => {
        if (!e.target) pin(e.scenePoint.x, e.scenePoint.y);
      });
      pin(412, 251);
      break;
    }
    case "align":
    case "template": {
      bg(360, 225, 551, 408, "white");
      const stamp = tag("STUDIO", 201, 80, 149, ink);
      const h = edit(t("项目简报", "Project brief"), 294, 171, 42, { fontWeight: 700 });
      edit("Spring  /  2026", 244, 239, 26);
      box(345, 313, 390, 12, "#b7d7db");
      if (scene === "template") {
        function lock(v) {
          c.discardActiveObject();
          set(stamp, { selectable: !v, evented: !v, opacity: v ? 0.64 : 1 });
          log.textContent = v ? t("页眉已锁定", "Header locked") : t("可移动页眉", "Header unlocked");
        }
        check(t("锁定页眉", "Lock header"), true, lock);
        lock(true);
      } else {
        let grid = false;
        check(t("网格", "Grid"), false, (v) => {
          grid = v;
          draw();
        });
        c.on("after:render", ({ ctx }) => {
          if (!grid) return;
          ctx.save();
          ctx.fillStyle = "#166cc750";
          for (let x = 90; x < 640; x += 30) for (let y = 30; y < 430; y += 30) ctx.fillRect(x, y, 2, 2);
          ctx.restore();
        });
        for (const [i, s] of [t("左对齐", "Left"), t("居中", "Center")].entries())
          btn(s, () => {
            const n = c.getActiveObject();
            if (n) set(n, { left: i ? 360 : 118 + n.getScaledWidth() / 2 });
          });
      }
      focus(h);
      break;
    }
    case "comic": {
      function layout(i) {
        c.clear();
        const cols = i + 2,
          w = 660 / cols;
        for (let j = 0; j < cols; j++) {
          const x = 30 + w * (j + 0.5);
          bg(x, 225, w - 8, 366, ink);
          bg(x, 225, w - 18, 356, [colors[1], "#7fced6", "#e794ae"][j]);
          addStar(x, 277, 74, { fill: ink });
          box(x, 135, w - 58, 80, "white", { rx: 35, ry: 35 });
          edit(["Oh!", "Wow!", "Yes!"][j], x, 135, 29, { fontWeight: 700 });
        }
      }
      select([t("两格", "Two panels"), t("三格", "Three panels")], (_, i) => layout(i));
      layout(0);
      break;
    }
    case "board":
    case "shared": {
      const channel = new BroadcastChannel("fabric-study-" + scene);
      if (scene === "board") {
        c.isDrawingMode = true;
        c.freeDrawingBrush = new F.PencilBrush(c);
        c.freeDrawingBrush.width = 6;
        c.freeDrawingBrush.color = blue;
        const history = [];
        async function receive(stroke) {
          history.push(stroke);
          add(await F.Path.fromObject(stroke));
        }
        c.on("path:created", ({ path }) => {
          const stroke = path.toObject();
          history.push(stroke);
          channel.postMessage({ stroke });
        });
        const clear = () => {
          history.length = 0;
          c.clear();
        };
        btn(t("清空两页", "Clear both"), () => {
          clear();
          channel.postMessage({ clear: true });
        });
        color(blue, (v) => (c.freeDrawingBrush.color = v));
        channel.onmessage = ({ data }) => {
          if (data.clear) clear();
          else if (data.stroke) receive(data.stroke);
          else if (data.ask) channel.postMessage({ history });
          else if (!history.length) data.history.forEach(receive);
        };
        log.textContent = t("打开另一个标签页，试着在这里画线。", "Open another tab and draw here.");
      } else {
        const nodes = [box(186, 222, 146, 146, blue), dot(368, 228, 73, rose), addStar(540, 220, 89)];
        const send = () =>
          channel.postMessage(
            nodes.map(({ left, top, angle, scaleX, scaleY }) => ({ left, top, angle, scaleX, scaleY })),
          );
        c.selection = false;
        c.on({ "object:moving": send, "object:scaling": send, "object:rotating": send });
        channel.onmessage = ({ data }) => (data.ask ? send() : data.forEach((v, i) => set(nodes[i], v)));
      }
      channel.postMessage({ ask: true });
      window.addEventListener("pagehide", () => channel.close());
      break;
    }
    case "collage":
    case "vision": {
      if (scene === "collage") {
        const a = [photo(232, 191, 373, { angle: -12 }), photo(475, 264, 360, { angle: 13, flipX: true })];
        select([t("矩形", "Rectangle"), t("圆形", "Circle"), t("三角形", "Triangle")], (_, i) => {
          const n = c.getActiveObject();
          if (a.includes(n))
            set(n, {
              clipPath:
                i === 1
                  ? new F.Circle({ radius: 220 })
                  : i === 2
                    ? new F.Triangle({ width: 500, height: 430 })
                    : undefined,
            });
        });
        btn(t("置顶", "Bring to front"), () => {
          if (c.getActiveObject()) c.bringObjectToFront(c.getActiveObject());
          draw();
        });
        focus(a[0]);
      } else {
        ["IDEAS", "NOW", "LATER"].forEach((name, i) => {
          bg(132 + i * 228, 224, 211, 392, "white", 16);
          note(name, 132 + i * 228, 71, 21);
        });
        function sticky(s, x, y) {
          return edit(s, x, y, 22, { backgroundColor: "#ffe394", padding: 10, fontWeight: 600 });
        }
        sticky("  Explore  ", 130, 149);
        sticky("  Build  ", 355, 214);
        btn(t("添加便签", "New note"), () =>
          focus(sticky("  " + t("想法", "Idea") + "  ", 350, 130 + Math.random() * 200)),
        );
      }
      break;
    }
    case "ad": {
      function format(i) {
        c.clear();
        const w = [620, 376, 268][i],
          h = [278, 376, 402][i];
        bg(360, 225, w, h, "#1b5149", 16);
        const x = i ? 360 : 512,
          y = i ? 169 : 225;
        box(x, y, 103, 145, "#ffe5b9", { rx: 24, ry: 24 });
        box(x, y - 85, 65, 32, "#e8a064");
        txt("SUN", x, y, 24, { fontWeight: 700 });
        edit("Summer", i ? 360 : 220, i ? 302 : 203, 42, { fill: paper, fontWeight: 700 });
        txt("SPF 50  /  100 ml", i ? 360 : 216, i ? 352 : 263, 19, { fill: paper });
      }
      select(["16:9", "1:1", "2:3"], (_, i) => format(i));
      format(0);
      break;
    }
    case "prompt":
    case "pen":
    case "crayon": {
      c.isDrawingMode = true;
      const brush = (c.freeDrawingBrush = new F.PencilBrush(c));
      brush.color = blue;
      brush.width = scene === "crayon" ? 22 : 5;
      color(blue, (v) => (brush.color = v));
      const strokes = [];
      c.on("path:created", ({ path }) => {
        strokes.push(path);
        if (scene === "crayon") {
          const d = tile(54),
            g = d.getContext("2d");
          g.fillStyle = brush.color;
          for (let i = 0; i < 1400; i++) {
            g.globalAlpha = Math.random();
            g.fillRect(54 * Math.random(), 54 * Math.random(), 2, 2);
          }
          path.set({ stroke: new F.Pattern({ source: d, repeat: "repeat" }) });
          draw();
        }
      });
      if (scene === "prompt") {
        function start(i) {
          c.clear();
          strokes.length = 0;
          const props = { stroke: "#b25561", strokeWidth: 7, ...fixed };
          if (i) addStar(360, 225, 96, { ...props, fill: "transparent" });
          else dot(360, 225, 70, "transparent", props);
        }
        select([t("圆环", "Circle"), t("星星", "Star")], (_, i) => start(i));
        start(0);
      } else if (scene === "pen") {
        for (let i = 0; i < 11; i++) bg(360, 23 + i * 40, 680, 1, "#c1d4e4");
        select(t(["细笔", "荧光笔", "擦除"], ["Pen", "Marker", "Erase"]), (_, i) => {
          brush.width = [4, 31, 38][i];
          brush.color = [blue, "#ffc00068", "white"][i];
        });
      } else {
        note(t("涂一笔试试", "Try a stroke"), 360, 75);
        range(t("粗细", "Size"), 6, 55, 22, (v) => (brush.width = v));
      }
      btn(t("撤销", "Undo"), () => {
        if (strokes.length) c.remove(strokes.pop());
      });
      break;
    }
    case "invite": {
      c.backgroundColor = "#e9e7dc";
      bg(360, 225, 367, 414, "#fffdf5");
      const edge = box(360, 225, 337, 382, "transparent", { ...fixed, stroke: sage, strokeWidth: 2 });
      const star = addStar(360, 106, 33, { fill: sage, ...fixed });
      const names = note("Mia & Leo", 360, 210, 46, sage, { fontFamily: "Georgia", fontStyle: "italic" });
      const date = note("12 · 06 · 2027", 360, 289, 24, sage);
      note("SAVE THE DATE", 360, 360, 16, ink, { charSpacing: 180 });
      for (const [name, o] of [
        [t("姓名", "Names"), names],
        [t("日期", "Date"), date],
      ])
        field(name, "text", o.text, (v) => set(o, { text: v })).maxLength = 15;
      select([t("松绿", "Sage"), t("蔷薇", "Rose")], (_, i) => {
        const v = i ? rose : sage;
        for (const o of [star, names, date]) o.set("fill", v);
        set(edge, { stroke: v });
      });
      break;
    }
    case "flow":
    case "caption": {
      let prev;
      if (scene === "caption") {
        photo(360, 225, 720, fixed);
        const point = dot(417, 302, 11, rose, { stroke: "white", strokeWidth: 4, hasControls: false }),
          label = edit(t("帆船", "Sailboat"), 193, 174, 27, { backgroundColor: "white" });
        const l = line(point, label, { stroke: rose });
        c.moveObjectTo(l, 1);
        c.on("object:moving", () => connect(point, label, l));
        field(t("标签", "Label"), "text", label.text, (v) => set(label, { text: v }));
        focus(label);
      } else {
        function step(s, x, y) {
          const n = tag(s, x, y, 131, colors[c.size() % 5]);
          if (prev) {
            const a = prev,
              l = line(a, n);
            c.sendObjectToBack(l);
            c.on("object:moving", () => connect(a, n, l));
          }
          prev = n;
        }
        step("Input", 110, 150);
        step("Filter", 335, 249);
        btn(t("追加步骤", "Add step"), () =>
          step("Step " + Math.ceil((c.size() + 2) / 2), 540, 103 + Math.random() * 231),
        );
      }
      break;
    }
    case "report": {
      title(t("月度报表", "Monthly report"));
      for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) bg(160 + i * 200, 126 + j * 82, 195, 77, "white", 6);
      const names = t(["日期", "客户", "金额", "合计"], ["Date", "Client", "Amount", "Total"]);
      function insert(i) {
        focus(tag(names[i], 160 + (i % 3) * 200, i < 3 ? 126 : 208, 160, colors[i]));
      }
      names.forEach((s, i) => btn(s, () => insert(i)));
      insert(0);
      insert(1);
      c.on("object:modified", ({ target: n }) =>
        set(n, {
          left: 160 + 200 * Math.max(0, Math.min(2, Math.round((n.left - 160) / 200))),
          top: 126 + 82 * Math.max(0, Math.min(3, Math.round((n.top - 126) / 82))),
        }),
      );
      break;
    }
    case "shirt": {
      const n = path(
        "M0 60 L98 0 Q159 74 220 0 L318 60 L277 132 L245 112 L245 339 L73 339 L73 112 L41 132 Z",
        360,
        225,
        ink,
        fixed,
      );
      focus(addStar(360, 202, 58));
      color(ink, (v) => n.set("fill", v));
      break;
    }
    case "topics": {
      const names = t(["排版", "网格", "色彩"], ["Type", "Grid", "Color"]);
      const list = ["Editorial", "Spacing", "Palette", "Identity", "Layout"];
      const docs = list.map((s, i) => tag(s, 525, 68 + 78 * i, 205, ink));
      const topics = names.map((s, i) => tag(s, 148, 113 + i * 112, 150, colors[i]));
      const edges = [
        [0, 3],
        [0, 1, 4],
        [2, 3],
      ].map((a, i) =>
        a.map((j) => {
          const l = line(topics[i], docs[j]);
          c.sendObjectToBack(l);
          return l;
        }),
      );
      function activate(i) {
        edges.forEach((aa, k) => aa.forEach((l) => l.set("stroke", k === i ? blue : "#d8dfe9")));
        docs.forEach(
          (o, j) =>
            (o.opacity = [
              [0, 3],
              [0, 1, 4],
              [2, 3],
            ][i].includes(j)
              ? 1
              : 0.25),
        );
        draw();
      }
      topics.forEach((n, i) => {
        n.set(movable);
        n.on("mousedown", () => activate(i));
        btn(names[i], () => activate(i));
      });
      docs.forEach((n) => n.set(movable));
      activate(0);
      break;
    }
    case "poster": {
      photo(360, 225, 720, fixed);
      const shade = bg(360, 225, 720, 450, "#071633");
      shade.opacity = 0.35;
      const head = edit("ISLANDS", 360, 225, 73, { fontWeight: 700, fill: "white", charSpacing: 120 });
      field(t("标题", "Title"), "text", head.text, (v) => set(head, { text: v })).maxLength = 12;
      range(t("遮色", "Shade"), 0, 92, 35, (v) => set(shade, { opacity: v / 100 }));
      break;
    }
    case "motif": {
      const grid = [],
        d = tile(80),
        ctx = d.getContext("2d");
      const result = bg(518, 225, 320, 320, "white");
      function paint() {
        grid.forEach((n, i) => {
          ctx.fillStyle = n.fill;
          ctx.fillRect((i % 8) * 10, Math.floor(i / 8) * 10, 10, 10);
        });
        set(result, { fill: new F.Pattern({ source: d, repeat: "repeat" }) });
      }
      for (let i = 0; i < 64; i++) {
        const x = i % 8,
          y = Math.floor(i / 8),
          n = box(54 + x * 37, 95 + y * 37, 33, 33, x === y || x + y === 7 ? rose : "white", {
            ...movable,
            selectable: false,
          });
        n.on("mousedown", () => {
          n.set("fill", n.fill === rose ? "white" : rose);
          paint();
        });
        grid.push(n);
      }
      btn(t("反转", "Invert"), () => {
        grid.forEach((n) => n.set("fill", n.fill === rose ? "white" : rose));
        paint();
      });
      paint();
      break;
    }
    case "compare": {
      photo(360, 225, 720, fixed);
      const mask = new F.Rect({ width: 360, height: 450, left: -180 }),
        n = photo(360, 225, 720, { clipPath: mask, ...fixed }),
        bar = bg(360, 225, 4, 450, "white");
      const filter = (v) => {
        n.filters = [new F.filters.Saturation({ saturation: v / 100 })];
        n.applyFilters();
        n.dirty = true;
        draw();
      };
      filter(-100);
      range(t("饱和度", "Saturation"), -100, 100, -100, filter);
      range(t("分界", "Divider"), 1, 719, 360, (v) => {
        mask.set({ left: v / 2 - 360, width: v });
        n.dirty = true;
        set(bar, { left: v });
      });
      break;
    }
    case "vector": {
      const points = [
        { x: 135, y: 311 },
        { x: 268, y: 90 },
        { x: 440, y: 194 },
      ];
      let closed = false;
      function paint() {
        c.clear();
        add(
          new (closed ? F.Polygon : F.Polyline)(points, {
            stroke: blue,
            strokeWidth: 5,
            fill: closed ? "#aad7ee" : "transparent",
            ...fixed,
          }),
        );
        points.forEach((p) => dot(p.x, p.y, 9, ink, fixed));
      }
      c.on("mouse:down", (e) => {
        if (!closed) {
          points.push(e.scenePoint);
          paint();
        }
      });
      btn(t("闭合", "Close path"), () => {
        closed = true;
        paint();
      });
      btn(t("重置", "Reset"), () => {
        points.splice(3);
        closed = false;
        paint();
      });
      btn("SVG", () => save("data:image/svg+xml;charset=utf-8," + encodeURIComponent(c.toSVG()), "path.svg"));
      paint();
      break;
    }
    case "traffic": {
      const nodes = [];
      for (let i = 0; i < 6; i++) {
        const x = 156 + (i % 3) * 204,
          y = 129 + Math.floor(i / 3) * 191;
        bg(x, y, 188, 173, "white", 12);
        nodes.push([dot(x, y, 42, blue, fixed), note("", x, y, 22, "white")]);
      }
      function show(i) {
        nodes.forEach(([n, l], j) => {
          const v = [
            [15, 61, 35, 22, 39, 92],
            [76, 30, 85, 17, 49, 26],
            [34, 75, 24, 81, 65, 39],
          ][i][j];
          n.set({ radius: 17 + v * 0.65, fill: v > 60 ? rose : blue });
          l.set("text", String(v));
        });
        draw();
      }
      ["09:00", "13:00", "18:00"].forEach((s, i) => btn(s, () => show(i)));
      show(0);
      break;
    }
    case "data": {
      const circles = colors.slice(0, 3).map((fill, i) => dot(130 + i * 230, 206, 70, fill, fixed)),
        labels = circles.map((n) => note("", n.left, 365));
      let area = true;
      function update(v) {
        [20, v, 100].forEach((x, i) => {
          circles[i].set("radius", 103 * (area ? Math.sqrt(x / 100) : x / 100));
          labels[i].set("text", String(x));
        });
        draw();
      }
      const r = range(t("数值", "Value"), 1, 100, 53, update);
      check(t("按面积", "By area"), true, (v) => {
        area = v;
        update(+r.value);
      });
      update(53);
      break;
    }
    case "scan": {
      const pages = [0, 1].map((i) =>
        add(
          new F.Group(
            [
              new F.Rect({ width: 235, height: 291, fill: "white" }),
              new F.FabricText(i ? "B" : "A", { top: -73, fontSize: 54, fill: blue }),
              ...Array.from(
                { length: 5 },
                (_, j) => new F.Rect({ top: 6 + j * 21, width: j % 2 ? 140 : 166, height: 7, fill: ink }),
              ),
            ],
            { left: 185 + i * 350, top: 210, hasControls: false, lockMovementX: true, lockMovementY: true },
          ),
        ),
      );
      focus(pages[0]);
      note("01", 185, 397);
      note("02", 535, 397);
      btn(t("旋转", "Rotate"), () => {
        const n = c.getActiveObject();
        if (n) {
          n.rotate(n.angle + 90);
          draw();
        }
      });
      btn(t("交换", "Swap"), () => {
        pages.reverse();
        pages.forEach((n, i) => set(n, { left: 185 + i * 350 }));
      });
      break;
    }
    case "frames": {
      const frames = [0, 1, 2, 3].map((i) => ({ y: [234, 102, 83, 174][i], fill: colors[i] }));
      let current = 0,
        delay = 400,
        timer;
      const ball = dot(360, 100, 56, blue, fixed);
      function show() {
        c.getObjects()
          .slice(1)
          .forEach((o) => c.remove(o));
        frames.forEach((f, i) => {
          bg(174 + i * 124, 360, 106, 103, i === current ? "#bacfe4" : "white", 8);
          dot(174 + i * 124, 305 + f.y * 0.36, 14, f.fill, fixed);
        });
        set(ball, { top: frames[current].y, fill: frames[current].fill });
      }
      const play = btn(t("播放", "Play"), () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
          play.textContent = t("播放", "Play");
        } else {
          play.textContent = t("暂停", "Pause");
          timer = setInterval(() => {
            current = (current + 1) % 4;
            show();
          }, delay);
        }
      });
      btn(t("交换前两帧", "Swap first pair"), () => {
        [frames[0], frames[1]] = [frames[1], frames[0]];
        show();
      });
      range(t("帧间隔", "Delay"), 100, 950, 400, (v) => {
        delay = v;
        if (timer) {
          play.click();
          play.click();
        }
      });
      show();
      break;
    }
    case "type": {
      let word = "ATLAS",
        gap = 70,
        arc = 35;
      function paint() {
        c.clear();
        const n = Array.from(word);
        n.forEach((ch, i) => {
          const x = i - (n.length - 1) / 2,
            d = x / Math.max(1, (n.length - 1) / 2);
          note(ch, 360 + x * gap, 216 + arc * (d * d - 0.5), 60, ink, { angle: d * arc * 0.48, fontWeight: 800 });
        });
      }
      field(t("短标题", "Text"), "text", word, (v) => {
        word = v;
        paint();
      }).maxLength = 8;
      range(t("字距", "Spacing"), 48, 88, 70, (v) => {
        gap = v;
        paint();
      });
      range(t("弧度", "Curve"), -90, 90, 35, (v) => {
        arc = v;
        paint();
      });
      paint();
      break;
    }
    case "mail": {
      let mobile = false;
      const parts = ["WEEKLY", t("新一期已上线", "Fresh stories"), t("阅读更多", "Read more")];
      function paint() {
        c.clear();
        const w = mobile ? 300 : 532;
        bg(360, 225, w, 396, "white", 14);
        parts.forEach((s, i) => {
          const y = 108 + 118 * i;
          bg(360, y, w - 40, 98, [ink, "#dfeee9", blue][i], 8);
          note(s, 360, y, 26, i === 1 ? ink : "white");
        });
      }
      btn(t("首块移到底部", "Move first to end"), () => {
        parts.push(parts.shift());
        paint();
      });
      check(t("手机预览", "Mobile"), false, (v) => {
        mobile = v;
        paint();
      });
      paint();
      break;
    }
    case "room": {
      const wall = bg(360, 158, 720, 316, "#dfd9cf");
      bg(360, 384, 720, 132, "#cda984");
      bg(360, 309, 720, 16, paper);
      photo(190, 129, 205, fixed);
      const seat = add(
        new F.Group(
          [
            [0, -50, 154, 143, rose],
            [0, 30, 207, 57, rose],
            [-72, 90, 15, 68, ink],
            [72, 90, 15, 68, ink],
          ].map(
            ([left, top, width, height, fill]) => new F.Rect({ left, top, width, height, fill, rx: 12, ry: 12 }),
          ),
          { left: 465, top: 257 },
        ),
      );
      range(t("比例", "Scale"), 40, 140, 100, (v) => {
        seat.scale(v / 100);
        draw();
      });
      color(wall.fill, (v) => wall.set("fill", v));
      break;
    }
    case "puzzle": {
      const polys = [
        [
          [0, 0],
          [4, 0],
          [2, 2],
        ],
        [
          [0, 0],
          [2, 2],
          [0, 4],
        ],
        [
          [4, 0],
          [4, 2],
          [3, 1],
        ],
        [
          [2, 2],
          [3, 1],
          [4, 2],
          [3, 3],
        ],
        [
          [0, 4],
          [1, 3],
          [3, 3],
          [2, 4],
        ],
        [
          [1, 3],
          [2, 2],
          [3, 3],
        ],
        [
          [4, 2],
          [4, 4],
          [2, 4],
        ],
      ];
      bg(190, 225, 288, 288, "#dde6ef");
      const pieces = polys.map((ps, i) => {
        const n = add(
          new F.Polygon(
            ps.map(([x, y]) => ({ x: 46 + x * 72, y: 81 + y * 72 })),
            { fill: [...colors, "#e99583", "#304766"][i], stroke: "white", strokeWidth: 2 },
          ),
        );
        n.home = n.getCenterPoint();
        return n;
      });
      function shuffle() {
        pieces.forEach((n, i) =>
          set(n, { left: 152 + (i % 3) * 211, top: 99 + Math.floor(i / 3) * 142, angle: 45 * i }),
        );
        focus(pieces[2]);
      }
      btn(t("转 45°", "Turn 45°"), () => {
        const n = c.getActiveObject();
        if (n) {
          n.rotate(n.angle + 45);
          draw();
        }
      });
      btn(t("拼回方形", "Solve"), () =>
        pieces.forEach((n) => set(n, { left: n.home.x, top: n.home.y, angle: 0 })),
      );
      btn(t("打散", "Shuffle"), shuffle);
      shuffle();
      break;
    }
    default:
      throw Error("Missing Fabric study: " + scene);
  }
}
