const q = new URLSearchParams(location.search),
  id = q.get("case"),
  t = (zh, en) => (q.get("lang") === "en" ? en : zh);
const K = Konva,
  bar = document.querySelector("header"),
  view = document.querySelector("#view"),
  hint = document.querySelector("#hint");
const stage = new K.Stage({ container: "scene" }),
  layer = new K.Layer(),
  root = new K.Group();
stage.add(layer);
layer.add(root);
const palette = ["#2877df", "#11ac97", "#ffb542", "#ec6781", "#8266dc"],
  color = (i) => palette[i % 5];
const add = (type, props, parent = root) => {
  const node = new K[type](props);
  parent.add(node);
  return node;
};
const rect = (x, y, width, height, fill, opts = {}, parent) =>
  add("Rect", { x, y, width, height, fill, cornerRadius: 9, ...opts }, parent);
const dot = (x, y, radius, fill, opts = {}, parent) => add("Circle", { x, y, radius, fill, ...opts }, parent);
const label = (x, y, text, fontSize = 24, opts = {}, parent) =>
  add("Text", { x, y, text, fontSize, fontFamily: "system-ui", fill: "#173251", ...opts }, parent);
const star = (x, y, r, fill, opts = {}) =>
  add("Star", { x, y, numPoints: 5, innerRadius: r * 0.52, outerRadius: r, fill, ...opts });
function control(tag, txt = "", parent = bar) {
  const e = document.createElement(tag);
  parent.append(e);
  e.textContent = txt;
  return e;
}
function button(txt, fn) {
  const b = control("button", txt);
  b.onclick = fn;
  return b;
}
function input(type, value, name, fn) {
  const e = control("input");
  e.type = type;
  e.value = value;
  e.setAttribute("aria-label", name);
  e.oninput = () => fn(e.value);
  return e;
}
function range(name, value, fn) {
  control("span", name);
  return input("range", value, name, (v) => fn(+v));
}
function select(names, fn) {
  const wrap = control("span");
  wrap.className = "select-control";
  const s = control("select", "", wrap);
  s.setAttribute("aria-label", names.join(" / "));
  names.forEach((n) => control("option", n, s));
  s.onchange = () => fn(s.selectedIndex);
  return s;
}
function fit() {
  const w = view.clientWidth,
    h = view.clientHeight,
    z = Math.min(w / 720, h / 450);
  stage.size({ width: w, height: h });
  root.scale({ x: z, y: z });
  root.position({ x: (w - 720 * z) / 2, y: (h - 450 * z) / 2 });
}
new ResizeObserver(fit).observe(view);
fit();
const pos = () => root.getRelativePointerPosition(),
  drag = { draggable: true },
  tap = "click tap",
  dbl = "dblclick dbltap";
function animate(fn) {
  new K.Animation((f) => fn(f.time / 1000, Math.min(f.timeDiff, 40) / 1000), layer).start();
}
function tip(node, msg) {
  node.on("pointermove pointerdown", () => {
    const p = stage.getPointerPosition();
    hint.hidden = false;
    hint.textContent = msg;
    hint.style.left = Math.max(0, Math.min(stage.width() - hint.offsetWidth, p.x + 10)) + "px";
    hint.style.top = Math.max(0, p.y - 38) + "px";
  });
  node.on("pointerleave dragstart", () => (hint.hidden = true));
}
function transform(nodes, opts = {}) {
  const tr = add("Transformer", { nodes, anchorSize: 16, anchorCornerRadius: 4, ...opts });
  return tr;
}
function save(url, name) {
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
}
function download(fn = () => stage.toDataURL({ pixelRatio: 2 })) {
  button(t("下载 PNG", "Save PNG"), () => save(fn(), "canvas.png"));
}
const picture = new Image();
picture.src = "landscape.svg";
await picture.decode();
function photo(x = 60, y = 38, width = 600, height = 375, opts = {}) {
  return add("Image", { image: picture, x, y, width, height, ...opts });
}
function shapes() {
  return [
    rect(75, 132, 174, 170, color(0), drag),
    dot(360, 220, 80, color(1), drag),
    star(565, 218, 98, color(2), drag),
  ];
}
function editor(nodes) {
  const tr = transform(id === "canvas-editor" || id === "hero" ? [nodes[0]] : []),
    box = rect(0, 0, 0, 0, "#378aff30", { visible: false, listening: false, stroke: color(0) });
  let start;
  stage.on("pointerdown", (e) => {
    if (e.target === stage) {
      start = pos();
      box.position(start);
      box.size({ width: 0, height: 0 });
      box.show();
      tr.nodes([]);
    } else if (nodes.includes(e.target)) {
      const a = tr.nodes();
      tr.nodes(
        e.evt.shiftKey || e.evt.ctrlKey || e.evt.metaKey
          ? a.includes(e.target)
            ? a.filter((n) => n !== e.target)
            : [...a, e.target]
          : [e.target],
      );
    }
  });
  stage.on("pointermove", () => {
    if (start) {
      const p = pos();
      box.setAttrs({
        x: Math.min(p.x, start.x),
        y: Math.min(p.y, start.y),
        width: Math.abs(p.x - start.x),
        height: Math.abs(p.y - start.y),
      });
    }
  });
  stage.on("pointerup", () => {
    if (start) {
      if (box.width() > 2)
        tr.nodes(nodes.filter((n) => K.Util.haveIntersection(box.getClientRect(), n.getClientRect())));
      box.hide();
      start = null;
    }
  });
  return tr;
}
switch (id) {
  case "quick-look":
    rect(50, 50, 120, 80, "#00a8e8", { ...drag, cornerRadius: 0 });
    break;
  case "basic-demo":
    editor([
      rect(60, 60, 100, 90, "red", { ...drag, cornerRadius: 0 }),
      rect(250, 100, 150, 90, "green", { ...drag, cornerRadius: 0 }),
    ]);
    break;
  case "hero": {
    const nodes = [
      rect(80, 83, 245, 163, "#0584ce", { ...drag, cornerRadius: 18 }),
      dot(463, 140, 68, "#f0a202", drag),
      star(385, 328, 68, "#7c5cff", { ...drag, innerRadius: 30 }),
      add("RegularPolygon", { x: 158, y: 335, sides: 3, radius: 63, fill: "#12b886", ...drag }),
      label(505, 310, t("拖动我", "Drag me"), 33, { ...drag, fontStyle: "bold" }),
    ];
    editor(nodes);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node, i) => {
        node.opacity(0);
        node.scale({ x: 0.86, y: 0.86 });
        setTimeout(
          () => node.to({ opacity: 1, scaleX: 1, scaleY: 1, duration: 0.45, easing: K.Easings.BackEaseOut }),
          i * 60,
        );
      });
    }
    break;
  }
  case "canvas-editor": {
    const nodes = shapes(),
      tr = editor(nodes);
    nodes.forEach((n, i) =>
      button([t("方形", "Square"), t("圆形", "Circle"), t("星形", "Star")][i], () => tr.nodes([n])),
    );
    button(t("换色", "Recolor"), () => tr.nodes().forEach((n) => n.fill(color(palette.indexOf(n.fill()) + 1))));
    break;
  }
  case "simple-window-frame":
  case "window-frame-designer": {
    let w = 410,
      h = 320;
    const group = add("Group", {});
    let current;
    function pane(x, y, width, height) {
      const n = rect(
        x,
        y,
        width,
        height,
        "#cde7f5",
        { stroke: "#37516a", strokeWidth: 9, cornerRadius: 1 },
        group,
      );
      function choose() {
        current?.fill("#cde7f5");
        current = n;
        n.fill("#95d3ef");
      }
      n.on(tap, choose);
      choose();
    }
    function draw() {
      group.destroyChildren();
      current = null;
      pane(360 - w / 2, 225 - h / 2, w, h);
    }
    draw();
    if (id === "simple-window-frame") {
      range(t("宽", "Width"), 50, (v) => {
        w = 190 + v * 4.4;
        draw();
      });
      range(t("高", "Height"), 60, (v) => {
        h = 170 + v * 2.5;
        draw();
      });
    } else {
      for (const horizontal of [true, false])
        button(horizontal ? t("左右分隔", "Columns") : t("上下分隔", "Rows"), () => {
          const { x, y, width, height } = current.attrs;
          const a = horizontal ? width / 2 : width,
            b = horizontal ? height : height / 2;
          if (Math.min(a, b) < 28) return;
          current.destroy();
          current = null;
          pane(x, y, a, b);
          pane(x + width - a, y + height - b, a, b);
        });
      button(t("重置", "Reset"), draw);
    }
    break;
  }
  case "seats-reservation": {
    const total = control("strong");
    let count = 0;
    const update = () => (total.textContent = count + t(" 席", " seats") + " · $" + count * 25);
    update();
    rect(132, 25, 456, 40, "#dae5ef");
    label(316, 32, t("舞台", "Stage"));
    for (let i = 0; i < 60; i++) {
      const taken = i % 7 === 2 || i % 13 === 0;
      let on = false;
      const n = rect(89 + (i % 10) * 55, 100 + Math.floor(i / 10) * 52, 40, 38, taken ? "#cad5df" : color(0));
      tip(n, String.fromCharCode(65 + Math.floor(i / 10)) + ((i % 10) + 1));
      if (!taken)
        n.on(tap, () => {
          on = !on;
          n.fill(on ? color(1) : color(0));
          count += on ? 1 : -1;
          update();
        });
    }
    break;
  }
  case "image-labeling": {
    photo(0, 0, 720, 450, { listening: false });
    const tr = transform([], { rotateEnabled: false });
    let start, n;
    stage.on("pointerdown", (e) => {
      if (e.target !== stage) {
        if (e.target instanceof K.Rect && e.target.draggable()) tr.nodes([e.target]);
        return;
      }
      start = pos();
      n = rect(start.x, start.y, 1, 1, "#ffe37235", {
        stroke: "#ffe372",
        strokeWidth: 4,
        ...drag,
        listening: false,
      });
      tr.nodes([]);
    });
    stage.on("pointermove", () => {
      if (start) {
        const p = pos();
        n.setAttrs({
          x: Math.min(start.x, p.x),
          y: Math.min(start.y, p.y),
          width: Math.abs(p.x - start.x),
          height: Math.abs(p.y - start.y),
        });
      }
    });
    stage.on("pointerup", () => {
      if (start) {
        start = null;
        if (n.width() < 8 || n.height() < 8) n.destroy();
        else {
          n.listening(true);
          tr.moveToTop();
          tr.nodes([n]);
        }
      }
    });
    break;
  }
  case "interactive-building-map": {
    const info = label(490, 212, "1F · Lobby");
    ["Lobby", "Studio", "Library", "Café", "Office", "Garden"].forEach((name, i) => {
      const n = rect(100, 355 - i * 57, 335, 50, "#b3c9dc");
      for (let j = 0; j < 6; j++) rect(120 + j * 52, 365 - i * 57, 33, 30, "#faffff", { listening: false });
      n.on("pointerenter pointerdown", () => {
        root
          .find("Rect")
          .filter((x) => x.listening())
          .forEach((x) => x.fill("#b3c9dc"));
        n.fill(color(0));
        info.text(i + 1 + "F · " + name);
      });
    });
    break;
  }
  case "signature-pad":
  case "free-drawing":
  case "heatmap-generator": {
    const heat = id === "heatmap-generator",
      sign = id === "signature-pad";
    rect(0, 0, 720, 450, heat ? "#122852" : "white");
    if (sign) add("Line", { points: [65, 345, 655, 345], stroke: "#b1bfd2", strokeWidth: 2, dash: [9, 8] });
    const ink = add("Group", { clipWidth: 720, clipHeight: 450 }),
      bitmap = document.createElement("canvas");
    bitmap.width = 720;
    bitmap.height = 450;
    const ctx = bitmap.getContext("2d");
    add("Image", { image: bitmap }, ink);
    let pixel = false,
      erase = false,
      hue = "#173251",
      size = sign ? 4 : 10,
      line,
      painting = false;
    function clear() {
      ink
        .getChildren()
        .slice(1)
        .forEach((x) => x.destroy());
      ctx.clearRect(0, 0, 720, 450);
      layer.batchDraw();
    }
    if (!heat) {
      if (!sign) {
        select([t("矢量", "Vector"), t("像素", "Pixels")], (i) => {
          pixel = !!i;
          clear();
        });
        select([t("画笔", "Brush"), t("橡皮", "Eraser")], (i) => (erase = !!i));
      }
      input("color", hue, t("墨色", "Ink"), (v) => (hue = v));
      range(t("粗细", "Width"), size * 3, (v) => (size = 1 + v / 3));
      if (sign)
        button(t("撤销", "Undo"), () => {
          if (ink.children.length > 1) ink.children.at(-1).destroy();
        });
      download();
    }
    button(t("清空", "Clear"), clear);
    function paint() {
      if (!painting) return;
      const { x, y } = pos();
      if (heat) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, 65);
        g.addColorStop(0, "#ff6a2740");
        g.addColorStop(0.45, "#1c873329");
        g.addColorStop(1, "#244aff00");
        ctx.fillStyle = g;
        ctx.fillRect(x - 65, y - 65, 130, 130);
        layer.batchDraw();
      } else if (pixel) {
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
        layer.batchDraw();
      } else line.points([...line.points(), x, y]);
    }
    stage.on("pointerdown", () => {
      painting = true;
      const { x, y } = pos(),
        mode = erase ? "destination-out" : "source-over";
      if (pixel) {
        Object.assign(ctx, {
          strokeStyle: hue,
          lineWidth: size,
          lineCap: "round",
          globalCompositeOperation: mode,
        });
        ctx.beginPath();
        ctx.moveTo(x, y);
      } else if (!heat)
        line = add(
          "Line",
          {
            points: [x, y],
            stroke: hue,
            strokeWidth: size,
            lineCap: "round",
            lineJoin: "round",
            globalCompositeOperation: mode,
          },
          ink,
        );
      paint();
    });
    stage.on("pointermove", paint);
    window.addEventListener("pointerup", () => (painting = false));
    break;
  }
  case "badge-maker": {
    const bg = rect(125, 77, 470, 296, color(0), { cornerRadius: 32 });
    star(360, 132, 36, "#fff");
    const name = label(235, 200, "Alex Chen", 52, { fill: "white", ...drag });
    label(265, 294, "DESIGN  ·  26", 26, { fill: "white", ...drag });
    select(["Ocean", "Forest", "Berry"], (i) => bg.fill([color(0), "#117568", "#a73867"][i]));
    input("text", name.text(), "Name", (v) => name.text(v));
    download();
    break;
  }
  case "rotate-flip-image":
  case "mirror-canvas-shape": {
    const group = add("Group", { x: 360, y: 225 });
    if (id === "rotate-flip-image") {
      const n = photo(-184, -115, 368, 230);
      n.moveTo(group);
      const upload = input("file", "", "Image", async () => {
        if (!upload.files[0]) return;
        const im = new Image();
        im.src = URL.createObjectURL(upload.files[0]);
        await im.decode();
        URL.revokeObjectURL(im.src);
        const z = 380 / Math.hypot(im.width, im.height);
        n.setAttrs({
          image: im,
          x: (-im.width * z) / 2,
          y: (-im.height * z) / 2,
          width: im.width * z,
          height: im.height * z,
        });
      });
      upload.accept = "image/*";
      button("↻ 90°", () => group.rotate(90));
      download();
    } else {
      shapes().forEach((n) => {
        n.moveTo(group);
        n.move({ x: -360, y: -225 });
      });
      label(-180, -165, "Konva", 42, {}, group);
    }
    button(t("水平翻转", "Flip X"), () => group.scaleX(-group.scaleX()));
    button(t("垂直翻转", "Flip Y"), () => group.scaleY(-group.scaleY()));
    break;
  }
  case "canvas-crop-image": {
    photo(0, 0, 720, 450);
    const box = rect(210, 65, 320, 270, "#ffffff18", {
      cornerRadius: 0,
      ...drag,
      stroke: "white",
      strokeWidth: 3,
    });
    transform([box], { rotateEnabled: false, keepRatio: false });
    button(t("裁剪并下载", "Crop & save"), () => {
      const c = document.createElement("canvas");
      c.width = box.width() * Math.abs(box.scaleX());
      c.height = box.height() * Math.abs(box.scaleY());
      c.getContext("2d").drawImage(
        picture,
        -Math.min(box.x(), box.x() + box.width() * box.scaleX()),
        -Math.min(box.y(), box.y() + box.height() * box.scaleY()),
      );
      save(c.toDataURL(), "crop.png");
    });
    break;
  }
  case "canvas-watermark":
  case "canvas-overlay":
  case "canvas-sticker": {
    photo(0, 0, 720, 450);
    if (id === "canvas-sticker") {
      const tr = transform([]);
      for (const symbol of ["🌻", "🍋", "🌈", "🤍"])
        button(symbol, () => {
          const n = label(310, 145, symbol, 96, drag);
          tr.moveToTop();
          tr.nodes([n]);
          n.on(tap, () => tr.nodes([n]));
        });
      button(t("删除", "Remove"), () => {
        tr.nodes()[0]?.destroy();
        tr.nodes([]);
      });
      stage.on(tap, (e) => {
        if (e.target instanceof K.Image) tr.nodes([]);
      });
    } else {
      const mark = id === "canvas-watermark",
        n = mark ? label(208, 205, "© Studio", 55, { fill: "white", ...drag }) : rect(0, 0, 720, 450, color(4));
      if (mark) input("text", n.text(), "Watermark", (v) => n.text(v));
      else ["Blue", "Rose", "Violet"].forEach((s, i) => button(s, () => n.fill(color([0, 3, 4][i]))));
      n.opacity(0.45);
      range(t("透明度", "Opacity"), 45, (v) => n.opacity(v / 100));
    }
    download();
    break;
  }
  case "multiplayer-whiteboard": {
    const channel = new BroadcastChannel("ui-lab-konva-notes");
    const notes = ["Explore", "Design", "Test"].map((s, i) => {
      const g = add("Group", { x: 55 + i * 212, y: 105 + (i % 2) * 65, ...drag });
      rect(0, 0, 182, 155, ["#fff090", "#abefdf", "#ffced7"][i], {}, g);
      label(20, 48, s, 32, {}, g);
      g.on("dragmove", () => channel.postMessage([i, g.position()]));
      return g;
    });
    channel.onmessage = (e) => {
      if (e.data === "hello") notes.forEach((n, i) => channel.postMessage([i, n.position()]));
      else notes[e.data[0]].position(e.data[1]);
    };
    channel.postMessage("hello");
    break;
  }
  case "wheel-of-fortune":
  case "star-spinner": {
    const wheel = id === "wheel-of-fortune",
      g = add("Group", { x: 360, y: 225 });
    if (wheel) {
      for (let i = 0; i < 12; i++) {
        add(
          "Wedge",
          { radius: 186, angle: 30, rotation: i * 30, fill: color(i), stroke: "white", strokeWidth: 2 },
          g,
        );
        const a = ((i + 0.5) * Math.PI) / 6;
        label(143 * Math.cos(a) - 12, 143 * Math.sin(a) - 11, "" + (i + 1), 24, { fill: "white" }, g);
      }
      add("RegularPolygon", {
        sides: 3,
        radius: 24,
        rotation: 180,
        x: 360,
        y: 36,
        fill: "#172c49",
        listening: false,
      });
    } else star(0, 0, 192, color(2), { stroke: "#c8771b", strokeWidth: 6 }).moveTo(g);
    let last,
      speed = 0;
    const angle = () => Math.atan2(pos().y - 225, pos().x - 360);
    g.on("pointerdown", () => {
      last = angle();
      speed = 0;
    });
    stage.on("pointermove", () => {
      if (last == null) return;
      const d = angle() - last;
      speed = (Math.atan2(Math.sin(d), Math.cos(d)) * 180) / Math.PI;
      g.rotate(speed);
      last = angle();
    });
    window.addEventListener("pointerup", () => (last = null));
    button(t("旋转", "Spin"), () => (speed = 18 + Math.random() * 12));
    animate((_, dt) => {
      if (last == null && Math.abs(speed) > 0.02) {
        g.rotate(speed * dt * 60);
        speed *= Math.exp(-1.6 * dt);
      }
    });
    break;
  }
  case "animals-on-the-beach-game": {
    rect(0, 0, 720, 450, "#9ce3ee");
    rect(0, 220, 720, 230, "#f9df9c");
    ["🐢", "🐙", "🐠"].forEach((s, i) => {
      const x = 80 + ((i + 1) % 3) * 215;
      const shadow = label(x, 292, s, 102);
      shadow.cache();
      shadow.filters([K.Filters.Brighten]);
      shadow.brightness(-1);
      shadow.opacity(0.5);
      const n = label(80 + i * 215, 65, s, 102, drag);
      n.on("dragend", () => {
        if (Math.hypot(n.x() - x, n.y() - 292) < 75) {
          n.position({ x, y: 292 });
          n.draggable(false);
          shadow.hide();
        } else n.to({ y: 65, duration: 0.25 });
      });
    });
    break;
  }
  case "planets-image-map": {
    rect(0, 0, 720, 450, "#101f3a");
    const planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter"].map((s, i) => {
      const n = dot(68 + i * 132, 215, [22, 41, 49, 30, 84][i], color(i), {
        stroke: "white",
        strokeEnabled: false,
        strokeWidth: 4,
      });
      tip(n, s);
      return n;
    });
    button(t("切换轮廓", "Toggle outlines"), () => planets.forEach((n) => n.strokeEnabled(!n.strokeEnabled())));
    break;
  }
  case "physics-simulator": {
    rect(0, 0, 720, 450, "#dce8f6");
    const n = dot(305, 80, 34, color(3), drag);
    let vx = 155,
      vy = 0,
      last;
    n.on("dragstart", () => (last = n.position()));
    n.on("dragmove", () => {
      vx = (n.x() - last.x) * 45;
      vy = (n.y() - last.y) * 45;
      last = n.position();
    });
    animate((_, dt) => {
      if (n.isDragging()) return;
      vy += 940 * dt;
      n.move({ x: vx * dt, y: vy * dt });
      if (n.x() < 34 || n.x() > 686) {
        n.x(Math.max(34, Math.min(686, n.x())));
        vx *= -0.82;
      }
      if (n.y() > 416 || n.y() < 34) {
        n.y(Math.max(34, Math.min(416, n.y())));
        vy *= -0.77;
        vx *= 0.96;
      }
    });
    break;
  }
  case "editable-text": {
    const n = label(135, 181, t("双击编辑文字", "Double-click to edit"), 43, drag);
    n.on(dbl, () => {
      const field = input("text", n.text(), "Text", () => {});
      field.focus();
      field.select();
      field.onblur = () => {
        n.text(field.value || n.text());
        field.remove();
      };
      field.onkeydown = (e) => {
        if (e.key === "Escape") field.value = n.text();
        if (["Enter", "Escape"].includes(e.key)) field.blur();
      };
    });
    break;
  }
  case "rich-text": {
    const { mountRichText } = await import("./rich-text.js");
    mountRichText({ bar, view, layer, button, control, t });
    break;
  }
  case "custom-font": {
    const n = label(98, 173, "Konva 012345", 66, { fontFamily: "serif" });
    const font = new FontFace("Custom", "url(../../assets/fonts/RobotoMono-Latin.woff2)");
    document.fonts.add(await font.load());
    button(t("切换字体", "Switch font"), () => n.fontFamily(n.fontFamily() === "Custom" ? "serif" : "Custom"));
    break;
  }
  case "gif-on-canvas":
  case "video-on-canvas": {
    const video = id === "video-on-canvas",
      media = document.createElement("video");
    media.muted = true;
    media.loop = true;
    media.playsInline = true;
    media.src = "wave.mp4";
    const n = add("Image", { x: 110, y: 75, width: 500, height: 300, ...drag });
    if (!video && window.ImageDecoder) {
      const d = new ImageDecoder({ data: await (await fetch("wave.gif")).arrayBuffer(), type: "image/gif" });
      await d.tracks.ready;
      let i = 0;
      async function next() {
        const { image } = await d.decode({ frameIndex: i++ % d.tracks.selectedTrack.frameCount });
        n.image()?.close();
        n.image(image);
        setTimeout(next, 50);
      }
      next();
    } else {
      await media.play();
      n.image(media);
      animate(() => {});
      button(t("播放 / 暂停", "Play / pause"), () => (media.paused ? media.play() : media.pause()));
    }
    break;
  }
  case "svg-on-canvas": {
    const im = new Image();
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(await (await fetch("landscape.svg")).text());
    await im.decode();
    photo(24, 125, 324, 202, drag);
    photo(372, 125, 324, 202, { image: im, ...drag });
    break;
  }
  case "canvas-background":
    view.style.background = "#75c894";
    rect(250, 80, 360, 280, "#ffe29b");
    shapes();
    download();
    break;
  case "transparent-group": {
    for (let i = 0; i < 2; i++) {
      const g = add("Group", { x: 178 + 360 * i, y: 225 });
      dot(-46, 0, 100, color(0), {}, g);
      dot(46, 0, 100, color(3), {}, g);
      if (i) g.cache();
      g.opacity(0.52);
    }
    break;
  }
  case "relative-pointer-position": {
    const g = add("Group", { x: 360, y: 225, rotation: -17, scaleX: 1.2 });
    rect(-202, -125, 404, 250, "#c9dff8", {}, g);
    dot(0, 0, 10, color(0), {}, g);
    stage.on(tap, () => {
      const p = g.getRelativePointerPosition();
      dot(p.x, p.y, 9, color(g.children.length), {}, g);
    });
    break;
  }
  case "drop-dom-element": {
    const b = button("🍀", () => label(310, 150, "🍀", 88, drag));
    b.draggable = true;
    b.ondragstart = (e) => e.dataTransfer.setData("text/plain", "leaf");
    view.ondragover = (e) => e.preventDefault();
    view.ondrop = (e) => {
      e.preventDefault();
      stage.setPointersPositions(e);
      label(pos().x - 40, pos().y - 40, "🍀", 88, drag);
    };
    rect(45, 25, 630, 400, "#e1f1e9", { stroke: "#63ac88", dash: [9, 8] });
    break;
  }
  case "objects-snapping":
  case "collision-detection": {
    const boxes = [
      rect(93, 80, 145, 150, color(0), drag),
      rect(324, 184, 140, 153, color(1), drag),
      rect(515, 55, 126, 149, color(2), drag),
    ];
    const guides = add("Group", { listening: false });
    boxes.forEach((n) => {
      n.on("dragmove", () => {
        guides.destroyChildren();
        if (id === "collision-detection") {
          boxes.forEach((b, i) =>
            b.fill(
              boxes.some((a) => a !== b && K.Util.haveIntersection(b.getClientRect(), a.getClientRect()))
                ? color(3)
                : color(i),
            ),
          );
          return;
        }
        for (const axis of ["x", "y"]) {
          const x = axis === "x",
            dim = x ? "width" : "height",
            size = x ? 720 : 450;
          const stops = [
            0,
            size / 2,
            size,
            ...boxes.filter((b) => b !== n).flatMap((b) => [0, 0.5, 1].map((k) => b[axis]() + b[dim]() * k)),
          ];
          for (const off of [0, n[dim]() / 2, n[dim]()]) {
            const s = stops.find((v) => Math.abs(n[axis]() + off - v) < 7);
            if (s == null) continue;
            n[axis](s - off);
            add(
              "Line",
              { points: x ? [s, 0, s, 450] : [0, s, 720, s], stroke: "#e83b77", strokeWidth: 2, dash: [6, 4] },
              guides,
            );
            break;
          }
        }
      });
      n.on("dragend", () => guides.destroyChildren());
    });
    break;
  }
  case "native-context-access":
    add("Shape", {
      x: 140,
      y: 220,
      stroke: color(0),
      strokeWidth: 32,
      lineCap: "round",
      ...drag,
      sceneFunc(c, n) {
        c.beginPath();
        c.moveTo(0, 0);
        c.bezierCurveTo(150, -370, 300, 370, 450, 0);
        c.fillStrokeShape(n);
      },
    });
    break;
  case "canvas-context-menu": {
    const menu = control("div", "", view);
    menu.style.cssText = "display:none;position:absolute;gap:8px";
    function circle(x, y) {
      const n = dot(x, y, 58, color(root.children.length), drag);
      n.on("contextmenu", (e) => {
        e.evt.preventDefault();
        const p = stage.getPointerPosition();
        Object.assign(menu.style, {
          display: "flex",
          left: Math.max(0, Math.min(p.x, stage.width() - 166)) + "px",
          top: Math.min(p.y, stage.height() - 48) + "px",
        });
        menu.replaceChildren();
        control("button", t("复制", "Copy"), menu).onclick = () => {
          circle(n.x() + 48, n.y() + 36);
          menu.style.display = "none";
        };
        control("button", t("删除", "Delete"), menu).onclick = () => {
          n.destroy();
          menu.style.display = "none";
        };
      });
    }
    circle(242, 211);
    circle(465, 258);
    stage.on("pointerdown", () => (menu.style.display = "none"));
    stage.on(dbl, (e) => {
      if (e.target === stage) circle(pos().x, pos().y);
    });
    break;
  }
  case "scale-image-to-fit": {
    const n = photo(142, 56, 436, 338, drag);
    let anchor = 0.5;
    function crop() {
      const ratio = n.width() / n.height(),
        w = Math.min(720, 450 * ratio),
        h = w / ratio;
      n.crop({ x: (720 - w) * anchor, y: (450 - h) * anchor, width: w, height: h });
    }
    select([t("居中", "Center"), t("左上", "Start"), t("右下", "End")], (i) => {
      anchor = [0.5, 0, 1][i];
      crop();
    });
    transform([n], { keepRatio: false, rotateEnabled: false, flipEnabled: false });
    n.on("transform", () => {
      n.size({ width: n.width() * n.scaleX(), height: n.height() * n.scaleY() });
      n.scale({ x: 1, y: 1 });
      crop();
    });
    crop();
    break;
  }
  case "limited-drag-and-resize": {
    const nodes = shapes();
    const tr = transform([nodes[0]], { flipEnabled: false });
    rect(0, 0, 720, 450, "transparent", { stroke: "#9bb4cf", strokeWidth: 4, listening: false }).moveToBottom();
    nodes.forEach((n) => {
      let prev;
      n.on("pointerdown", () => tr.nodes([n]));
      n.on("transformstart dragstart", () => (prev = { ...n.attrs }));
      n.on("transform dragmove", () => {
        const r = n.getClientRect({ relativeTo: root });
        if (r.x < 0 || r.y < 0 || r.x + r.width > 720 || r.y + r.height > 450) {
          n.setAttrs(prev);
          n.rotation(prev.rotation || 0);
          n.scale({ x: prev.scaleX || 1, y: prev.scaleY || 1 });
        } else prev = { ...n.attrs };
      });
    });
    break;
  }
  case "canvas-scrolling":
  case "scroll-by-edge-drag": {
    const group = add("Group", {}),
      edge = id === "scroll-by-edge-drag";
    for (let i = 0; i < 180; i++) {
      const x = 58 + (i % 18) * 108,
        y = 60 + Math.floor(i / 18) * 108;
      dot(x, y, 34, color(i), { draggable: edge }, group);
      label(x - 34, y - 10, "" + (i + 1), 21, { width: 68, align: "center", fill: "white", listening: false }, group);
    }
    if (edge) {
      let active;
      group.on("dragstart", (e) => (active = e.target));
      group.on("dragend", () => (active = null));
      animate(() => {
        if (!active) return;
        const p = pos();
        for (const a of ["x", "y"]) {
          const v = group[a](),
            d = p[a] < 48 ? 6 : p[a] > (a === "x" ? 672 : 402) ? -6 : 0;
          group[a](Math.min(0, Math.max(a === "x" ? -1200 : -630, v + d)));
          active[a](active[a]() + v - group[a]());
        }
      });
    } else {
      const bars = [rect(0, 429, 176, 19, "#193659", drag), rect(698, 0, 20, 148, "#193659", drag)];
      bars.forEach((b, i) =>
        b.on("dragmove", () => {
          if (i) {
            b.x(698);
            b.y(Math.max(0, Math.min(302, b.y())));
            group.y((-630 * b.y()) / 302);
          } else {
            b.y(429);
            b.x(Math.max(0, Math.min(544, b.x())));
            group.x((-1200 * b.x()) / 544);
          }
        }),
      );
      const spacer = control("div", "", view);
      spacer.style.cssText = "width:1900px;height:1100px;pointer-events:none";
      function mode(i) {
        group.position({ x: 0, y: 0 });
        group.draggable(i === 1);
        bars[0].x(0);
        bars[1].y(0);
        bars.forEach((b) => b.visible(i === 2));
        view.style.overflow = i === 0 || i === 3 ? "auto" : "hidden";
        view.style.touchAction = i === 0 || i === 3 ? "auto" : "none";
        view.scrollTo(0, 0);
        stage.container().style.position = i === 0 ? "absolute" : "sticky";
        stage.container().style.pointerEvents = i === 0 || i === 3 ? "none" : "auto";
        spacer.style.display = i === 3 ? "block" : "none";
        view.onscroll = () => {
          if (i === 3)
            group.position({
              x: (-1200 * view.scrollLeft) / Math.max(1, view.scrollWidth - view.clientWidth),
              y: (-630 * view.scrollTop) / Math.max(1, view.scrollHeight - view.clientHeight),
            });
        };
        if (i === 0) {
          stage.size({ width: 1944, height: 1100 });
          root.position({ x: 0, y: 0 });
          root.scale({ x: 1, y: 1 });
        } else fit();
      }
      const s = select(
        [t("原生", "Native"), t("拖动", "Drag"), t("模拟滚动条", "Bars"), t("视口", "Viewport")],
        mode,
      );
      mode(0);
      new ResizeObserver(() => {
        if (s.selectedIndex === 0) mode(0);
      }).observe(view);
    }
    break;
  }
  case "infinite-canvas":
  case "zooming-relative-to-pointer":
  case "constant-screen-size":
  case "gestures":
  case "multi-touch-scale-stage":
  case "multi-touch-scale-shape": {
    const g = add("Group", { draggable: true }),
      one = ["gestures", "multi-touch-scale-shape"].includes(id);
    const nodes = shapes();
    nodes.forEach((n) => n.moveTo(g));
    if (id === "gestures") {
      nodes.slice(1).forEach((n) => n.hide());
      nodes[0].position({ x: 273, y: 140 });
    }
    let target = one ? nodes[0] : g;
    if (one)
      nodes.forEach((node) =>
        node.on("pointerdown wheel", () => {
          target = node;
        }),
      );
    const labels =
      id === "constant-screen-size"
        ? nodes.map((n, i) => label(0, 0, "Node " + (i + 1), 23, { listening: false }))
        : [];
    function refresh() {
      labels.forEach((l, i) => {
        const p = nodes[i].getClientRect({ relativeTo: root });
        l.position({ x: p.x, y: p.y - 30 });
      });
    }
    refresh();
    stage.on("dragmove", refresh);
    if (!one) stage.draggable(true);
    function zoom(p, k, angle = 0, center = p) {
      const before = target.getAbsoluteTransform().copy().invert().point(p),
        z = Math.max(0.1, Math.min(16, target.scaleX() * k));
      target.scale({ x: z, y: z });
      target.rotate(angle);
      const after = target.getAbsoluteTransform().point(before),
        a = target.absolutePosition();
      target.absolutePosition({ x: a.x + center.x - after.x, y: a.y + center.y - after.y });
      refresh();
    }
    stage.on("wheel", (e) => {
      e.evt.preventDefault();
      zoom(stage.getPointerPosition(), e.evt.deltaY < 0 ? 1.12 : 1 / 1.12);
    });
    for (const k of [1.25, 0.8])
      button(k > 1 ? "+" : "−", () => zoom({ x: stage.width() / 2, y: stage.height() / 2 }, k));
    let last;
    view.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length !== 2) return;
        e.preventDefault();
        nodes.forEach((n) => n.stopDrag());
        stage.stopDrag();
        g.stopDrag();
        const [a, b] = e.touches,
          r = view.getBoundingClientRect(),
          x = a.clientX - b.clientX,
          y = a.clientY - b.clientY,
          p = { x: (a.clientX + b.clientX) / 2 - r.left, y: (a.clientY + b.clientY) / 2 - r.top },
          d = Math.hypot(x, y),
          angle = Math.atan2(y, x);
        if (last?.d) zoom(last.p, d / last.d, id === "gestures" ? ((angle - last.angle) * 180) / Math.PI : 0, p);
        last = { p, d, angle };
      },
      { passive: false },
    );
    view.ontouchend = () => (last = null);
    break;
  }
  case "drag-and-drop-stress-test":
  case "animation-stress-test":
  case "10000-shapes-with-tooltip":
  case "20000-nodes":
  case "resizing-stress-test": {
    const spin = id === "animation-stress-test",
      resize = id === "resizing-stress-test",
      count = spin ? 300 : id === "20000-nodes" ? 20000 : 10000;
    const nodes = Array.from({ length: count }, (_, i) => {
      const x = 10 + Math.random() * 700,
        y = 12 + Math.random() * 426;
      if (spin)
        return rect(x, y, 20 + Math.random() * 100, 20 + Math.random() * 100, color(i), {
          listening: false,
          opacity: 0.55,
          cornerRadius: 0,
        });
      if (resize) return dot(x, y, 10, color(i), drag);
      const n = dot(x, y, count > 5000 ? 3 : 6, color(i), drag);
      if (count >= 10000) tip(n, "#" + (i + 1));
      return n;
    });
    if (spin) animate((time) => nodes.forEach((n, i) => n.rotation(time * 100)));
    if (resize) editor(nodes);
    break;
  }
  case "jumping-bunnies":
  case "web-worker": {
    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 450;
    const n = add("Image", { image: canvas });
    const counter = control("strong");
    let count = 0;
    const worker = id === "web-worker" ? new Worker("rabbits.js") : null;
    let local;
    if (worker) {
      const off = canvas.transferControlToOffscreen();
      worker.postMessage(off, [off]);
    } else {
      await import("./rabbits.js");
      local = window.startRabbits(canvas);
    }
    function more() {
      count += 50;
      counter.textContent = "🐇 × " + count;
      if (worker) worker.postMessage(50);
      else local(50);
    }
    more();
    button("+ 50", more);
    stage.on(tap, more);
    animate(() => n.getLayer().batchDraw());
    break;
  }
  case "quantum-squiggle": {
    const blobs = Array.from({ length: 5 }, (_, i) =>
      add("Line", {
        x: 109 + i * 125,
        y: 125 + Math.random() * 190,
        tension: 0.55,
        closed: true,
        fill: color(i),
        opacity: 0.8,
        ...drag,
      }),
    );
    animate((time) =>
      blobs.forEach((n, i) =>
        n.points(
          Array.from({ length: 10 }, (_, j) => {
            const a = (j * Math.PI) / 5,
              r = 76 + 32 * Math.sin(time * 2 + j * 3 + i);
            return [Math.cos(a) * r, Math.sin(a) * r];
          }).flat(),
        ),
      ),
    );
    break;
  }
  case "connected-objects": {
    const nodes = [
      [90, 186],
      [319, 80],
      [319, 300],
      [531, 178],
    ].map(([x, y], i) => {
      const g = add("Group", { x, y, ...drag });
      rect(-50, -26, 144, 70, color(i), {}, g);
      label(-33, -4, ["Start", "Review", "Revise", "Publish"][i], 24, { fill: "white" }, g);
      return g;
    });
    for (const [i, j] of [
      [0, 1],
      [1, 2],
      [2, 0],
      [1, 3],
    ]) {
      const a = nodes[i],
        b = nodes[j],
        arrow = add("Arrow", {
          stroke: "#42607a",
          fill: "#42607a",
          strokeWidth: 4,
          pointerLength: 14,
          pointerWidth: 14,
        });
      arrow.moveToBottom();
      function update() {
        const x = b.x() - a.x(),
          y = b.y() - a.y(),
          k = 1 / Math.max(1, Math.abs(x) / 80, Math.abs(y) / 40);
        arrow.points([a.x() + 22, a.y() + 9, b.x() + 22 - x * k, b.y() + 9 - y * k]);
      }
      update();
      a.on("dragmove", update);
      b.on("dragmove", update);
    }
    break;
  }
  case "image-resize": {
    const n = photo(136, 88, 430, 269, drag);
    transform([n], {
      enabledAnchors: ["top-left", "top-right", "bottom-left", "bottom-right"],
      rotateEnabled: false,
    });
    break;
  }
  case "stage-preview": {
    const g = add("Group", {}),
      mini = add("Group", { x: 515, y: 14, scaleX: 0.26, scaleY: 0.26, listening: false });
    let live = true;
    function update() {
      mini.destroyChildren();
      rect(0, 0, 720, 450, "white", { stroke: "#94afc6", strokeWidth: 6 }, mini);
      if (live) mini.add(g.clone());
      else
        add(
          "Image",
          {
            image: g.toCanvas({
              x: root.x(),
              y: root.y(),
              width: 720 * root.scaleX(),
              height: 450 * root.scaleY(),
            }),
            width: 720,
            height: 450,
          },
          mini,
        );
    }
    function circle(x, y) {
      const n = dot(x, y, 38, color(g.children.length), drag, g);
      n.on("dragmove", () => {
        if (live) update();
      });
      n.on("dragend", update);
      update();
    }
    for (let i = 0; i < 9; i++) circle(86 + (i % 5) * 130, 190 + Math.floor(i / 5) * 130);
    select([t("实时", "Live"), t("快照", "Snapshot")], (i) => {
      live = !i;
      update();
    });
    stage.on(dbl, () => circle(pos().x, pos().y));
    break;
  }
  case "modify-curves-with-anchor-points": {
    const nodes = [
      [68, 346],
      [208, 42],
      [486, 377],
      [652, 85],
    ].map(([x, y]) => dot(x, y, 16, "white", { stroke: color(0), strokeWidth: 4, ...drag }));
    const curve = add("Line", { bezier: true, stroke: color(0), strokeWidth: 7 }),
      guide = add("Line", { stroke: "#94afc6", strokeWidth: 2, dash: [6, 5] });
    curve.moveToBottom();
    guide.moveToBottom();
    function update() {
      const pts = nodes.flatMap((n) => [n.x(), n.y()]);
      curve.points(pts);
      guide.points(pts);
    }
    nodes.forEach((n) => n.on("dragmove", update));
    update();
    break;
  }
  case "image-border":
  case "image-border-highlighting": {
    const icons = id === "image-border" ? ["🌵"] : ["🌵", "🍓", "🍋"];
    icons.forEach((s, i) => {
      const c = document.createElement("canvas");
      c.width = c.height = 320;
      const ctx = c.getContext("2d");
      ctx.font = "230px system-ui";
      ctx.textAlign = "center";
      ctx.fillText(s, 160, 243);
      const mask = document.createElement("canvas");
      mask.width = mask.height = 320;
      const m = mask.getContext("2d");
      for (let a = 0; a < 6.3; a += 0.1) m.drawImage(c, 12 * Math.cos(a), 12 * Math.sin(a));
      m.globalCompositeOperation = "source-in";
      m.fillStyle = color(i);
      m.fillRect(0, 0, 320, 320);
      const size = icons.length === 1 ? 320 : 220,
        g = add("Group", { x: icons.length === 1 ? 200 : 16 + i * 232, y: 225 - size / 2, ...drag });
      const border = add("Image", { image: mask, width: size, height: size }, g);
      add("Image", { image: c, width: size, height: size }, g);
      if (icons.length > 1) {
        g.on("pointerenter", () => border.hide());
        g.on("pointerleave", () => border.show());
      }
    });
    break;
  }
  case "elastic-stars":
    for (let i = 0; i < 5; i++) {
      const n = star(98 + i * 130, 160 + (i % 2) * 130, 66, color(i), drag);
      n.on("dragstart", () => n.to({ scaleX: 1.45, scaleY: 1.45, duration: 0.12 }));
      n.on("dragend", () => n.to({ scaleX: 1, scaleY: 1, easing: K.Easings.ElasticEaseOut, duration: 1.3 }));
    }
    break;
  case "shape-tango": {
    const a = shapes();
    button("Tango", () =>
      a.forEach((n, i) =>
        n.to({
          x: 120 + Math.random() * 420,
          y: 100 + Math.random() * 150,
          rotation: n.rotation() + 360,
          duration: 1 + i * 0.25,
          easing: K.Easings.ElasticEaseOut,
        }),
      ),
    );
    break;
  }
  case "zoom-layer-on-hover": {
    const image = photo(0, 0, 720, 450);
    root.clip({ x: 0, y: 0, width: image.width(), height: image.height() });
    const lens = dot(360, 225, 95, undefined, {
      visible: false,
      stroke: "white",
      strokeWidth: 6,
      fillPatternImage: picture,
      fillPatternRepeat: "no-repeat",
      fillPatternScale: { x: 2, y: 2 },
      listening: false,
    });
    image.on("pointerenter pointermove pointerdown", () => {
      const p = pos();
      lens.position(p);
      lens.fillPatternOffset(p);
      lens.show();
    });
    image.on("pointerleave pointercancel", () => lens.hide());
    stage.on("pointerup", (e) => {
      if (e.evt.pointerType === "touch") lens.hide();
    });
    break;
  }
  case "responsive-canvas":
    rect(0, 0, 720, 450, "#deeafa");
    shapes();
    break;
  case "modify-shape-color-on-click":
    shapes().forEach((n) => n.on(tap, () => n.fill(color(palette.indexOf(n.fill()) + 1))));
    break;
  case "expand-images-on-hover":
    for (let i = 0; i < 3; i++) {
      const n = photo(135 + i * 225, 225, 208, 195, {
        offsetX: 104,
        offsetY: 97,
        crop: { x: i * 222, y: 75, width: 270, height: 260 },
      });
      n.on("pointerenter", () => {
        n.moveToTop();
        n.to({ scaleX: 1.48, scaleY: 1.48, duration: 0.2 });
      });
      n.on("pointerleave", () => n.to({ scaleX: 1, scaleY: 1, duration: 0.2 }));
    }
    break;
  case "shape-tooltips":
    shapes().forEach((n, i) => tip(n, [t("矩形", "Rectangle"), t("圆形", "Circle"), t("星形", "Star")][i]));
    break;
  case "drag-and-drop-multiple-shapes":
    shapes().forEach((n) => n.on(dbl, () => n.destroy()));
    break;
  case "canvas-to-pdf": {
    shapes();
    button(t("保存 PDF", "Save PDF"), () => {
      const jpeg = atob(stage.toDataURL({ mimeType: "image/jpeg" }).split(",")[1]),
        w = stage.width(),
        h = stage.height(),
        ops = "q " + w + " 0 0 " + h + " 0 0 cm /Im Do Q";
      const parts = [
        "<< /Type /Catalog /Pages 2 0 R >>",
        "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " +
          w +
          " " +
          h +
          "] /Resources << /XObject << /Im 4 0 R >> >> /Contents 5 0 R >>",
        "<< /Type /XObject /Subtype /Image /Width " +
          w +
          " /Height " +
          h +
          " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " +
          jpeg.length +
          " >>\nstream\n" +
          jpeg +
          "\nendstream",
        "<< /Length " + ops.length + " >>\nstream\n" + ops + "\nendstream",
      ];
      let pdf = "%PDF-1.4\n",
        xref = "xref\n0 6\n0000000000 65535 f \n";
      parts.forEach((s, i) => {
        xref += String(pdf.length).padStart(10, "0") + " 00000 n \n";
        pdf += i + 1 + " 0 obj\n" + s + "\nendobj\n";
      });
      pdf += xref + "trailer\n<< /Root 1 0 R /Size 6 >>\nstartxref\n" + pdf.length + "\n%%EOF";
      save("data:application/pdf;base64," + btoa(pdf), "canvas.pdf");
    });
    break;
  }
  default:
    throw Error("Unknown demo " + id);
}
stage.draw();
