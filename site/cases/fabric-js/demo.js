import * as F from "./fabric.mjs";
const params = new URLSearchParams(location.search),
  id = params.get("case"),
  en = params.get("lang") === "en",
  t = (zh, eng) => (en ? eng : zh);
document.documentElement.lang = en ? "en" : "zh-CN";
const get = (x) => document.getElementById(x),
  tools = get("tools"),
  view = get("view"),
  drawing = get("drawing"),
  log = get("log");
const W = 720,
  H = 450,
  C = id === "static-canvas" ? F.StaticCanvas : F.Canvas;
const c = new C("art", {
  width: W,
  height: H,
  preserveObjectStacking: true,
  enableRetinaScaling: true,
  uniformScaling: true,
});
F.FabricObject.ownDefaults.cornerColor = "#176baf";
F.FabricObject.ownDefaults.cornerSize = 16;
F.FabricObject.ownDefaults.transparentCorners = false;
function fit() {
  const z = Math.min(view.clientWidth / W, view.clientHeight / H);
  drawing.style.transform = "scale(" + z + ") translate(-50%,-50%)";
  c.calcOffset();
}
new ResizeObserver(fit).observe(view);
fit();
function el(tag, text = "", parent = tools) {
  const e = document.createElement(tag);
  e.textContent = text;
  parent.append(e);
  return e;
}
function btn(label, fn, parent) {
  const e = el("button", label, parent);
  e.className = "demo-trigger";
  e.onclick = fn;
  return e;
}
function field(label, type, value, fn) {
  const group = el("label", label),
    e = el("input", "", group);
  e.type = type;
  e.value = value;
  e.oninput = () => fn(e.value);
  return e;
}
function range(label, min, max, value, fn) {
  const e = field(label, "range", value, (x) => fn(+x));
  e.min = min;
  e.max = max;
  e.value = value;
  return e;
}
function check(label, value, fn) {
  const e = field(label, "checkbox", "", () => fn(e.checked));
  e.checked = value;
  return e;
}
function select(list, fn) {
  const wrap = el("span");
  wrap.className = "select-control";
  const e = el("select", "", wrap);
  e.setAttribute("aria-label", list.join(" / "));
  for (const v of list) el("option", v, e);
  e.onchange = () => fn(e.value, e.selectedIndex);
  return e;
}
function add(n) {
  c.add(n);
  return n;
}
const draw = () => c.requestRenderAll(),
  focus = (n) => {
    c.setActiveObject(n);
    draw();
    return n;
  };
const colors = ["#147abe", "#ffb342", "#eb5366", "#27b496", "#8856c7"];
const box = (left, top, width, height, fill, opts = {}) =>
  add(new F.Rect({ left, top, width, height, fill, ...opts }));
const dot = (left, top, radius, fill, opts = {}) => add(new F.Circle({ left, top, radius, fill, ...opts }));
const txt = (text, left, top, fontSize = 24, opts = {}) =>
  add(new F.FabricText(text, { left, top, fontSize, fontFamily: "Arial", fill: "#20384d", ...opts }));
const fixed = { selectable: false, evented: false };
function shapes() {
  return [
    box(147, 221, 143, 125, colors[0], { angle: 12 }),
    dot(354, 215, 71, colors[1]),
    add(new F.Triangle({ left: 555, top: 215, width: 148, height: 157, fill: colors[2] })),
  ];
}
function loop(fn) {
  const start = performance.now();
  function frame(now) {
    fn((now - start) / 1000);
    draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function tile(w = 80, h = w) {
  const d = document.createElement("canvas");
  d.width = w;
  d.height = h;
  return d;
}
const src = new Image();
src.src = "../konva/landscape.svg";
await src.decode();
const picture = (opts = {}) =>
  add(new F.FabricImage(src, { left: 360, top: 225, scaleX: 0.72, scaleY: 0.72, ...opts }));
function save(data, name) {
  const a = document.createElement("a");
  a.href = data;
  a.download = name;
  a.click();
}
function exportPNG() {
  btn(t("导出 PNG", "Export PNG"), () => save(c.toDataURL({ multiplier: 2 }), "fabric.png"));
}
const remove = () => {
  const a = c.getActiveObjects();
  c.discardActiveObject();
  c.remove(...a);
  draw();
};
function pattern(k = 0, size = 48) {
  const d = tile(size),
    g = d.getContext("2d");
  g.fillStyle = ["#1677b8", "#cf4962", "#017565", "#6245b3"][k];
  g.fillRect(0, 0, size, size);
  g.fillStyle = "#ffffff9f";
  g.translate(size / 2, size / 2);
  if (k === 0) {
    g.beginPath();
    g.arc(0, 0, size * 0.27, 0, Math.PI * 2);
    g.fill();
  } else {
    g.rotate((k * Math.PI) / 4);
    g.fillRect(-size / 7, -size, size / 3, size * 2);
  }
  return new F.Pattern({ source: d, repeat: "repeat" });
}
function addStar(x, y, r, opts = {}) {
  return add(
    new F.Polygon(
      Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5,
          radius = i % 2 ? r * 0.47 : r;
        return { x: Math.sin(a) * radius, y: -Math.cos(a) * radius };
      }),
      { left: x, top: y, fill: colors[1], ...opts },
    ),
  );
}
if (id.startsWith("devpost-")) {
  const { galleryScenes } = await import("./cases.js");
  const { renderStudy } = await import("./studies.js");
  renderStudy(galleryScenes[id], {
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
  });
} else
  switch (id) {
    case "quick-start":
      box(345, 210, 60, 70, "red");
      break;
    case "node-export": {
      const out = new F.StaticCanvas(tile(100), { width: 100, height: 100, enableRetinaScaling: false });
      out.add(
        new F.Rect({ width: 20, height: 50, fill: "red", left: 0, top: 0, originX: "left", originY: "top" }),
        new F.FabricText("fabric.js", {
          fill: "blue",
          fontSize: 24,
          originX: "left",
          originY: "top",
          left: 0,
          top: 0,
        }),
      );
      out.renderAll();
      add(new F.FabricImage(out.getElement(), { left: 360, top: 225, scaleX: 3, scaleY: 3, ...fixed }));
      btn(t("下载原尺寸 PNG", "Download 100 × 100 PNG"), () => save(out.toDataURL(), "fabric.png"));
      break;
    }
    case "banner": {
      box(100, 105, 105, 104, "#f06561", { angle: -18 });
      dot(229, 94, 53, "#7dccae");
      add(new F.Triangle({ width: 92, height: 112, left: 342, top: 94, fill: "#448add", angle: 18 }));
      picture({ left: 175, top: 296, angle: 9, scaleX: 0.42, scaleY: 0.42 });
      add(
        new F.Group(
          [
            new F.FabricText("Fabric", { fontSize: 66, fontWeight: "bold", fill: "#0475a6", left: 0, top: 0 }),
            new F.FabricText("multiline text", { fontSize: 27, underline: true, top: 54, left: 0 }),
          ],
          { left: 535, top: 115, angle: -8 },
        ),
      );
      focus(
        add(
          new F.Group(
            [
              new F.Ellipse({ rx: 132, ry: 62, fill: "#f0d764" }),
              new F.FabricText("I am a group!", { fontSize: 29 }),
            ],
            { left: 525, top: 310, angle: 9 },
          ),
        ),
      );
      break;
    }
    case "animating-crosses": {
      const crosses = Array.from({ length: 6 }, (_, i) =>
        add(
          new F.Group(
            [
              new F.Rect({ width: 106, height: 29, fill: "#111" }),
              new F.Rect({ height: 106, width: 29, fill: "#111" }),
            ],
            { left: 130 + (i % 3) * 230, top: 117 + Math.floor(i / 3) * 205, angle: i * 7 },
          ),
        ),
      );
      loop((s) =>
        crosses.forEach((g, i) => {
          const v = Math.sin(s * 4 + i);
          g.item(0).set("width", 68 + 38 * v);
          g.item(1).set("height", 68 - 38 * v);
          g.dirty = true;
        }),
      );
      break;
    }
    case "animation-easing": {
      const n = box(115, 212, 60, 60, "#faa", { stroke: "#aaf", strokeWidth: 5, ...fixed }),
        ease = select(Object.keys(F.util.ease), () => {});
      ease.value = "easeInOutCubic";
      const b = btn(t("播放", "Animate"), () => {
        b.disabled = true;
        n.animate(
          { left: n.left < 360 ? 605 : 115 },
          {
            duration: 1000,
            easing: F.util.ease[ease.value],
            onChange: draw,
            onComplete: () => (b.disabled = false),
          },
        );
      });
      break;
    }
    case "clipping": {
      const mask = new F.Circle({ radius: 180, objectCaching: false }),
        n = picture({ angle: -15, clipPath: mask, scaleX: 0.88, scaleY: 0.88 });
      loop((s) => {
        mask.set("radius", 144 + 91 * Math.cos(s * Math.PI));
        n.dirty = true;
      });
      break;
    }
    case "copy-and-paste":
    case "managing-selection":
    case "kitchensink": {
      const initial = shapes();
      focus(initial[0]);
      const many = () => {
        c.discardActiveObject();
        if (c.size()) focus(new F.ActiveSelection(c.getObjects(), { canvas: c }));
        draw();
      };
      let clipboard;
      const copy = async () => {
        if (c.getActiveObject()) {
          clipboard = await c.getActiveObject().clone();
          log.textContent = t("已复制", "Copied");
        }
      };
      const paste = async () => {
        if (!clipboard) return;
        let obj = await clipboard.clone();
        c.discardActiveObject();
        obj.set({ left: (clipboard.left += 18), top: (clipboard.top += 18) });
        if (obj instanceof F.ActiveSelection) {
          obj.canvas = c;
          obj.forEachObject((x) => c.add(x));
          obj.setCoords();
        } else add(obj);
        focus(obj);
      };
      if (id !== "managing-selection") {
        btn(t("复制", "Copy"), copy);
        btn(t("粘贴", "Paste"), paste);
        document.addEventListener("keydown", (e) => {
          if (c.getActiveObject()?.isEditing || !(e.metaKey || e.ctrlKey)) return;
          const fn = { c: copy, v: paste }[e.key];
          if (fn) {
            e.preventDefault();
            fn();
          }
        });
      }
      if (id !== "copy-and-paste") {
        btn(t("全选", "Select all"), many);
        btn(t("编组", "Group"), () => {
          const a = c.getActiveObjects();
          if (a.length < 2) return;
          c.discardActiveObject();
          c.remove(...a);
          focus(add(new F.Group(a)));
        });
        btn(t("解组", "Ungroup"), () => {
          const g = c.getActiveObject();
          if (!(g instanceof F.Group) || g instanceof F.ActiveSelection) return;
          c.discardActiveObject();
          const a = g.removeAll();
          c.remove(g);
          c.add(...a);
          focus(new F.ActiveSelection(a, { canvas: c }));
        });
        btn(t("取消选择", "Deselect"), () => {
          c.discardActiveObject();
          draw();
        });
        btn(t("添加图形", "Add shape"), () =>
          focus(box(265 + Math.random() * 165, 86 + Math.random() * 220, 98, 82, colors[c.size() % 5])),
        );
      }
      if (id === "kitchensink") {
        btn(t("文字", "Text"), () => focus(add(new F.IText("Fabric.js", { left: 350, top: 91, fontSize: 48 }))));
        field(t("填色", "Fill"), "color", colors[0], (v) => {
          c.getActiveObjects().forEach((o) => o.set("fill", v));
          draw();
        });
        btn(t("加粗", "Bold"), () => {
          const o = c.getActiveObject();
          if (o instanceof F.IText) o.set("fontWeight", o.fontWeight === "bold" ? "normal" : "bold");
          draw();
        });
        btn(t("置顶", "Bring forward"), () => {
          const o = c.getActiveObject();
          if (o) c.bringObjectToFront(o);
          draw();
        });
        btn(t("删除", "Remove"), remove);
        exportPNG();
        btn("SVG", () => save("data:image/svg+xml;charset=utf-8," + encodeURIComponent(c.toSVG()), "fabric.svg"));
      }
      break;
    }
    case "cropping-controls": {
      function show(i) {
        c.clear();
        if (i === 1) {
          const n = picture({ cropX: 180, cropY: 65, width: 360, height: 314, scaleX: 1, scaleY: 1 });
          n.once("mousedblclick", F.enterCropMode);
          focus(n);
          return;
        }
        for (const [j, title] of [t("裁剪", "Crop"), t("缩放填满", "Cover")].entries()) {
          const left = 183 + j * 352;
          txt(title, left, 45, 22, fixed);
          const n = picture({
            left,
            top: 248,
            width: 330,
            height: 330,
            cropX: 190,
            cropY: 60,
            scaleX: 0.8,
            scaleY: 0.8,
            padding: 0,
          });
          if (!j) {
            n.controls = F.createImageCroppingControls();
            focus(n);
          } else {
            const r = F.createImageResizeControlsWithScaleToCover();
            Object.assign(n.controls, { ml: r.mle, mr: r.mre, mt: r.mte, mb: r.mbe });
          }
        }
      }
      select([t("两种手柄", "Compare handles"), t("双击裁剪", "Double-click crop")], (_, i) => show(i));
      show(0);
      break;
    }
    case "custom-controls": {
      function make(x = 357, y = 230) {
        const n = box(x, y, 170, 116, colors[c.size() % 5]);
        for (const clone of [false, true]) {
          n.controls[clone ? "copy" : "delete"] = new F.Control({
            x: clone ? -0.5 : 0.5,
            y: -0.5,
            offsetY: -19,
            cornerSize: 32,
            cursorStyle: "pointer",
            render(ctx, x, y) {
              ctx.save();
              ctx.fillStyle = clone ? "#087bb8" : "#db3957";
              ctx.beginPath();
              ctx.arc(x, y, 16, 0, 2 * Math.PI);
              ctx.fill();
              ctx.fillStyle = "white";
              ctx.font = "bold 23px Arial";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(clone ? "+" : "×", x, y);
              ctx.restore();
            },
            mouseUpHandler() {
              if (clone) {
                const m = make(n.left + 25, n.top + 25);
                m.set({ angle: n.angle, scaleX: n.scaleX, scaleY: n.scaleY, fill: n.fill });
                m.setCoords();
              } else c.remove(n);
              draw();
              return true;
            },
          });
        }
        return focus(n);
      }
      btn(t("添加矩形", "Add rectangle"), () => make(210 + Math.random() * 270, 195));
      make();
      break;
    }
    case "custom-filter-swap-color":
    case "duotone-filter":
    case "image-filters": {
      const swap = id === "custom-filter-swap-color",
        duo = id === "duotone-filter";
      const source = tile(720, 450),
        ctx = source.getContext("2d");
      ctx.drawImage(src, 0, 0);
      const buffer = tile(720, 450),
        paint = buffer.getContext("2d");
      const image = add(
        new F.FabricImage(buffer, { left: 360, top: 225, scaleX: 0.87, scaleY: 0.87, objectCaching: false }),
      );
      if (swap || duo) {
        const a = field(
            swap ? t("源色", "From") : t("亮部", "Light"),
            "color",
            swap ? "#65b8bc" : "#ffd670",
            apply,
          ),
          b = field(swap ? t("替换色", "To") : t("暗部", "Dark"), "color", swap ? "#bb527b" : "#302769", apply);
        function apply() {
          const pixels = ctx.getImageData(0, 0, 720, 450),
            d = pixels.data,
            A = new F.Color(a.value).getSource(),
            B = new F.Color(b.value).getSource();
          for (let i = 0; i < d.length; i += 4) {
            if (swap && Math.abs(d[i] - A[0]) + Math.abs(d[i + 1] - A[1]) + Math.abs(d[i + 2] - A[2]) > 25)
              continue;
            const v = swap ? 0 : (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
            for (let j = 0; j < 3; j++) d[i + j] = v * A[j] + (1 - v) * B[j];
          }
          paint.putImageData(pixels, 0, 0);
          draw();
        }
        apply();
      } else {
        paint.drawImage(source, 0, 0);
        const effects = new Map();
        function update(k, v) {
          if (v) effects.set(k, v);
          else effects.delete(k);
          image.filters = [...effects.values()];
          image.applyFilters();
          draw();
        }
        for (const k of ["Grayscale", "Invert", "Sepia", "Pixelate", "Noise", "Vintage"])
          check(k, false, (v) => update(k, v ? new F.filters[k]() : null));
        range(t("亮度", "Brightness"), -100, 100, 0, (v) =>
          update("light", new F.filters.Brightness({ brightness: v / 100 })),
        );
        range(t("模糊", "Blur"), 0, 100, 0, (v) => update("blur", new F.filters.Blur({ blur: v / 100 })));
        btn(t("还原", "Reset"), () => location.reload());
      }
      break;
    }
    case "dynamic-patterns":
    case "patterns": {
      const shape = box(360, 215, 540, 317, pattern(), { rx: 22, ry: 22 });
      if (id === "patterns") {
        shape.set({ top: 300, height: 175 });
        const a = txt("FABRIC", 360, 116, 135, { fontWeight: "bold", fill: pattern() });
        select([t("圆点", "Dots"), t("斜线", "Diagonal"), t("横线", "Lines"), t("反斜线", "Reverse")], (_, i) => {
          shape.set("fill", pattern(i));
          a.set("fill", pattern(i));
          draw();
        });
      } else {
        let width = 120,
          x = 0,
          y = 0,
          padding = 0,
          repeat = true;
        function paint() {
          const bitmap = tile(Math.max(1, width + padding), Math.max(1, width * 0.625 + padding));
          bitmap.getContext("2d").drawImage(src, 0, 0, width, width * 0.625);
          shape.set(
            "fill",
            new F.Pattern({ source: bitmap, repeat: repeat ? "repeat" : "no-repeat", offsetX: x, offsetY: y }),
          );
          draw();
        }
        check(t("重复", "Repeat"), true, (v) => {
          repeat = v;
          paint();
        });
        range(t("宽度", "Width"), 10, 300, width, (v) => {
          width = v;
          paint();
        });
        range("X", 0, 300, 0, (v) => {
          x = v;
          paint();
        });
        range("Y", 0, 300, 0, (v) => {
          y = v;
          paint();
        });
        range(t("间距", "Gap"), -50, 50, 0, (v) => {
          padding = v;
          paint();
        });
        range(t("角度", "Angle"), -90, 90, 0, (v) => {
          shape.rotate(v);
          draw();
        });
        paint();
      }
      break;
    }
    case "events-inspector":
    case "touch-events": {
      const a = shapes(),
        events = [];
      function record(s) {
        if (events.at(-1) !== s) events.push(s);
        log.textContent = events.slice(-5).join(" → ");
      }
      for (const k of [
        "mouse:down",
        "mouse:up",
        "selection:created",
        "selection:cleared",
        "object:moving",
        "object:rotating",
        "object:scaling",
        "object:modified",
      ])
        c.on(k, () => record(k));
      btn(t("清空记录", "Clear log"), () => {
        events.length = 0;
        log.textContent = "";
      });
      if (id === "touch-events") {
        let last, timer;
        const el = c.upperCanvasEl;
        el.addEventListener("touchstart", () => {
          clearTimeout(timer);
          timer = setTimeout(() => record("Long press"), 620);
        });
        el.addEventListener("touchmove", (e) => {
          clearTimeout(timer);
          if (e.touches.length !== 2) return;
          const [p, q] = e.touches,
            x = q.clientX - p.clientX,
            y = q.clientY - p.clientY,
            d = Math.hypot(x, y),
            r = Math.atan2(y, x),
            o = c.getActiveObject() || a[1];
          if (last?.d) {
            o.scale(Math.max(0.25, Math.min(3, (o.scaleX * d) / last.d)));
            o.rotate(o.angle + ((r - last.r) * 180) / Math.PI);
            o.setCoords();
            record("Pinch / Rotate");
            draw();
          }
          last = { d, r };
        });
        el.addEventListener("touchend", () => {
          clearTimeout(timer);
          last = null;
        });
      }
      break;
    }
    case "free-drawing":
    case "erasing": {
      const erase = id === "erasing";
      if (erase) shapes();
      else log.textContent = t("在画布上拖动以绘画", "Drag on the canvas to draw");
      const modes = erase
        ? [t("擦除", "Erase"), "Pencil", "Spray"]
        : ["Pencil", "Circle", "Spray", "Pattern", "hline", "vline", "square", "diamond", "texture"];
      let current = 0;
      const toggle = btn("", () => mode(!c.isDrawingMode));
      select(modes, (_, i) => {
        current = i;
        mode(true);
      });
      const ink = field(t("颜色", "Color"), "color", "#245bb0", brush),
        width = range(t("线宽", "Width"), 1, 100, erase ? 38 : 12, brush),
        shadow = range(t("阴影", "Shadow"), 0, 50, 0, brush),
        offset = range(t("偏移", "Offset"), 0, 50, 0, brush);
      function brush() {
        const k = modes[current],
          b =
            k === "Circle"
              ? new F.CircleBrush(c)
              : k === "Spray"
                ? new F.SprayBrush(c)
                : current >= 3
                  ? new F.PatternBrush(c)
                  : new F.PencilBrush(c);
        b.width = +width.value;
        b.color = erase && !current ? "#ffffff" : ink.value;
        if (+shadow.value)
          b.shadow = new F.Shadow({
            blur: +shadow.value,
            offsetX: +offset.value,
            offsetY: +offset.value,
            color: "#23365377",
          });
        if (b instanceof F.PatternBrush) {
          const d = tile(24),
            g = d.getContext("2d");
          g.fillStyle = ink.value;
          g.translate(12, 12);
          if (k === "diamond") g.rotate(Math.PI / 4);
          if (k === "texture") g.drawImage(src, -12, -12, 24, 24);
          else if (k === "Pattern") {
            g.beginPath();
            g.arc(0, 0, 8, 0, 7);
            g.fill();
          } else if (k === "hline") g.fillRect(-12, -3, 24, 6);
          else if (k === "vline") g.fillRect(-3, -12, 6, 24);
          else g.fillRect(-7, -7, 14, 14);
          b.source = d;
        }
        c.freeDrawingBrush = b;
      }
      function mode(v) {
        c.isDrawingMode = v;
        toggle.textContent = v ? t("选择对象", "Select") : t("绘制", "Draw");
        brush();
      }
      const undo = [];
      c.on("path:created", ({ path }) => {
        if (erase && !current)
          path.set({ globalCompositeOperation: "destination-out", selectable: false, evented: false });
        undo.push(path);
        draw();
      });
      btn(t("撤销", "Undo"), () => {
        if (undo.length) c.remove(undo.pop());
      });
      btn(t("清空", "Clear"), () => {
        c.clear();
        undo.length = 0;
      });
      mode(true);
      break;
    }
    case "import-pdf": {
      const picker = el("div");
      picker.className = "pdf-picker";
      const file = el("input", "", picker);
      file.type = "file";
      file.hidden = true;
      file.onchange = () => {
        const selected = file.files[0];
        file.value = "";
        load(selected);
      };
      btn(t("选择 PDF", "Choose PDF"), () => file.click(), picker);
      const filename = el("span", "", picker);
      filename.setAttribute("role", "status");
      file.accept = "application/pdf";
      let doc;
      async function page(n) {
        const page = await doc.getPage(n),
          raw = page.getViewport({ scale: 1 }),
          z = Math.min(600 / raw.width, 365 / raw.height),
          viewport = page.getViewport({ scale: z * 2 }),
          d = tile(Math.ceil(viewport.width), Math.ceil(viewport.height));
        await page.render({ canvas: d, viewport }).promise;
        focus(
          add(
            new F.FabricImage(d, {
              left: 360 + (c.size() % 4) * 12,
              top: 220 + (c.size() % 4) * 10,
              scaleX: 0.5,
              scaleY: 0.5,
              shadow: new F.Shadow({ color: "#142f422e", blur: 16, offsetY: 4 }),
            }),
          ),
        );
        log.textContent = n + " / " + doc.numPages;
      }
      async function load(f) {
        if (!f) return;
        try {
          const pdf = await import("./pdf.min.mjs");
          pdf.GlobalWorkerOptions.workerSrc = new URL("pdf.worker.min.mjs", import.meta.url).href;
          doc = await pdf.getDocument({
            data: await f.arrayBuffer(),
            isEvalSupported: false,
            useSystemFonts: true,
            cMapPacked: true,
            cMapUrl: new URL("cmaps/", import.meta.url).href,
            standardFontDataUrl: new URL("standard_fonts/", import.meta.url).href,
            wasmUrl: new URL("wasm/", import.meta.url).href,
          }).promise;
          c.clear();
          c.backgroundColor = "#edf3f7";
          tools.querySelector(".select-control")?.remove();
          await page(1);
          filename.title = f.name || "";
          filename.replaceChildren();
          if (f.name) {
            const extension = f.name.match(/\.pdf$/i)?.[0] || "";
            el("span", f.name.slice(0, f.name.length - extension.length), filename);
            filename.append(extension);
          }
          if (doc.numPages > 1) {
            select(
              Array.from({ length: doc.numPages }, (_, i) => String(i + 1)),
              (v) => page(+v),
            );
          }
        } catch {
          log.textContent = t("无法打开此 PDF，请选择未加密的文件。", "Choose a readable, unlocked PDF.");
        }
      }
      btn(t("示例 PDF", "Sample PDF"), async () => load(await fetch("./sample.pdf")));
      await load(await fetch("./sample.pdf"));
      break;
    }
    case "intersection":
    case "bounding-rectangle": {
      const a = shapes();
      a[1].left = 254;
      a[1].setCoords();
      if (id === "intersection") {
        const update = () => {
          for (const n of a)
            n.set({
              stroke: a.some((o) => o !== n && o.intersectsWithObject(n)) ? "#d11248" : "transparent",
              strokeWidth: 5,
            });
          draw();
        };
        c.on({ "object:moving": update, "object:scaling": update, "object:rotating": update });
        update();
      } else
        c.on("after:render", ({ ctx }) => {
          ctx.save();
          ctx.strokeStyle = "#dc315e";
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 4]);
          for (const o of a) {
            const { left, top, width, height } = o.getBoundingRect();
            ctx.strokeRect(left, top, width, height);
          }
          ctx.restore();
        });
      focus(a[0]);
      break;
    }
    case "lanczos-webgl": {
      const d = tile(720, 450),
        g = d.getContext("2d");
      g.drawImage(src, 0, 0);
      g.lineWidth = 1;
      g.strokeStyle = "white";
      for (let i = -90; i <= 90; i += 4) {
        g.beginPath();
        g.moveTo(360, 225);
        g.lineTo(360 + 2 * i, 66);
        g.stroke();
      }
      const clips = [false, true].map((v, i) => {
        txt(v ? "Lanczos" : t("普通缩放", "Standard"), 182 + i * 352, 250, 19, fixed);
        return add(
          new F.FabricImage(tile(320, 164), { left: 182 + i * 352, top: 355, objectCaching: false, ...fixed }),
        );
      });
      const preview = add(new F.FabricImage(d, { left: 360, top: 118, ...fixed })),
        mark = box(360, 118, 38, 22, "transparent", { stroke: "#ff4266", strokeWidth: 2, ...fixed });
      let u = 0.5,
        v = 0.5;
      function update(percent) {
        const z = percent / 100;
        preview.scale(z);
        mark.set({ left: 360 + (u - 0.5) * 720 * z, top: 118 + (v - 0.5) * 450 * z });
        const a = tile(Math.round(720 * z), Math.round(450 * z));
        a.getContext("2d").drawImage(d, 0, 0, a.width, a.height);
        const temp = new F.FabricImage(d);
        temp.filters = [new F.filters.Resize({ resizeType: "lanczos", scaleX: z, scaleY: z, lanczosLobes: 3 })];
        temp.applyFilters();
        clips.forEach((n, i) => {
          const ctx = n.getElement().getContext("2d");
          ctx.imageSmoothingEnabled = false;
          ctx.clearRect(0, 0, 320, 164);
          ctx.drawImage(i ? temp.getElement() : a, a.width * u - 19, a.height * v - 11, 38, 22, 0, 0, 320, 164);
        });
        draw();
      }
      const r = range(t("缩放", "Scale"), 10, 48, 40, update);
      update(40);
      c.upperCanvasEl.oncontextmenu = (e) => {
        e.preventDefault();
        const p = c.getScenePoint(e);
        u = Math.min(1, Math.max(0, 0.5 + (p.x - 360) / (720 * preview.scaleX)));
        v = Math.min(1, Math.max(0, 0.5 + (p.y - 118) / (450 * preview.scaleY)));
        update(+r.value);
      };
      break;
    }
    case "linear-gradient-controls": {
      const fill = new F.Gradient({
        type: "linear",
        coords: { x1: 52, y1: 40, x2: 376, y2: 220 },
        colorStops: ["#7c3aed", "#0284c7", "#059669", "#fbbf24"].map((color, i) => ({
          offset: [0.1, 0.4, 0.7, 0.9][i],
          color,
        })),
      });
      const n = box(360, 225, 430, 260, fill, { cornerStyle: "circle" });
      Object.assign(n.controls, F.createLinearGradientControls(fill));
      focus(n);
      break;
    }
    case "loading-custom-fonts": {
      await Promise.all(
        ["400 44px Mono", "300 44px DemoInter", "850 44px DemoInter"].map((f) => document.fonts.load(f)),
      );
      [
        ["DemoInter", 300],
        ["DemoInter", 850],
        ["Mono", 400],
      ].forEach(([fontFamily, fontWeight], i) =>
        add(
          new F.IText("Fabric.js  •  " + (i < 2 ? "Inter " + fontWeight : "Mono"), {
            left: 360,
            top: 108 + 115 * i,
            fontFamily,
            fontWeight,
            fontSize: 49,
            fill: colors[i * 2],
          }),
        ),
      );
      break;
    }
    case "poly-controls": {
      const n = addStar(360, 228, 164, { stroke: "#6d4713", strokeWidth: 2, objectCaching: false });
      let editing = false;
      function toggle() {
        editing = !editing;
        n.set({ hasBorders: !editing, cornerStyle: editing ? "circle" : "rect" });
        n.controls = editing
          ? F.controlsUtils.createPolyControls(n)
          : F.controlsUtils.createObjectDefaultControls();
        n.setCoords();
        focus(n);
      }
      n.on("mousedblclick", toggle);
      btn(t("切换编辑模式", "Toggle editing"), toggle);
      focus(n);
      break;
    }
    case "shadows": {
      const n = addStar(360, 207, 146, {
        fill: "#087d91",
        shadow: new F.Shadow({ offsetX: 18, offsetY: 22, blur: 16, color: "#0e284c66" }),
      });
      range(t("模糊", "Blur"), 0, 60, 16, (v) => (n.shadow.blur = v));
      loop((s) => {
        n.rotate(30 * Math.sin((s * Math.PI) / 2));
        n.dirty = true;
      });
      break;
    }
    case "stroke-uniform-property": {
      const opt = { stroke: "#145e86", strokeWidth: 10, strokeUniform: true },
        a = box(200, 226, 166, 153, "#afdcec", opt),
        b = dot(508, 225, 91, "#ffc672", { ...opt, strokeUniform: false });
      btn(t("切换固定描边", "Toggle uniform stroke"), () => {
        for (const n of [a, b]) n.set("strokeUniform", !n.strokeUniform);
        draw();
      });
      focus(a);
      break;
    }
    case "super-sub-script": {
      const a = add(new F.IText("E = mc2", { left: 360, top: 130, fontSize: 74, fill: colors[0] })),
        b = add(
          new F.Textbox("H2O + CO2", {
            width: 540,
            textAlign: "center",
            left: 360,
            top: 300,
            fontSize: 68,
            fill: "#273b56",
          }),
        );
      for (const [label, op] of [
        [t("上标", "Superscript"), "setSuperscript"],
        [t("下标", "Subscript"), "setSubscript"],
        [t("还原", "Clear"), "clear"],
      ]) {
        const k = btn(label, () => {
          const n = c.getActiveObject();
          if (![a, b].includes(n)) return;
          const i = n.selectionStart,
            j = n.selectionEnd;
          if (i === j) return;
          if (op === "clear") n.setSelectionStyles({ fontSize: n.fontSize, deltaY: 0 }, i, j);
          else n[op](i, j);
          draw();
        });
        k.onmousedown = (e) => e.preventDefault();
      }
      focus(a);
      a.selectionStart = 6;
      a.selectionEnd = 7;
      break;
    }
    case "svg-caching":
    case "svg-rendering": {
      let cache = true,
        model;
      async function load(i) {
        c.clear();
        const dots = Array.from(
          { length: 96 },
          (_, k) =>
            '<ellipse rx="14" ry="60" cx="140" cy="60" stroke="white" stroke-width=".8" fill="hsl(' +
            k * 3 +
            ',72%,47%)" transform="rotate(' +
            k * 3.75 +
            ' 140 140)"/>',
        ).join("");
        const svg =
          '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="280">' +
          (i
            ? '<path d="M140 5L270 252H10Z" fill="#1085aa"/><circle cx="140" cy="168" r="59" fill="#ffd071"/>'
            : dots) +
          "</svg>";
        const { objects, options } = await F.loadSVGFromString(svg);
        model = add(F.util.groupSVGElements(objects, options));
        model.set({ left: 360, top: 225, objectCaching: cache });
        model.setCoords();
        draw();
      }
      await load(0);
      if (id === "svg-rendering") select([t("花瓣", "Petals"), t("三角形", "Triangle")], (_, i) => load(i));
      else {
        check(t("缓存", "Cache"), true, (v) => {
          model.set("objectCaching", v);
          model.dirty = true;
        });
        let last = 0,
          count = 0;
        loop((s) => {
          model.rotate(s * 120);
          count++;
          if (s - last > 0.6) {
            log.textContent = Math.round(count / (s - last)) + " FPS";
            last = s;
            count = 0;
          }
        });
      }
      break;
    }
    case "text-on-path": {
      c.isDrawingMode = true;
      c.freeDrawingBrush = new F.PencilBrush(c);
      c.freeDrawingBrush.width = 3;
      c.freeDrawingBrush.color = "#c3d9e8";
      const words = field(t("文字", "Text"), "text", "Follow the curve", () => {});
      function along(path) {
        const length = F.util.getPathSegmentsInfo(path.path).at(-1).length;
        if (length < 8) return;
        const n = new F.FabricText(words.value, {
          path,
          fontSize: Math.max(12, Math.min(66, (length / Math.max(1, words.value.length)) * 1.6)),
          fill: "#126f91",
          fontFamily: "Arial",
        });
        n.set({ left: path.left, top: path.top });
        add(n);
      }
      const p = add(
        new F.Path("M 76 250 Q 206 63 354 222 T 650 189", { stroke: "#c3d9e8", fill: null, strokeWidth: 3 }),
      );
      along(p);
      c.on("path:created", ({ path }) => along(path));
      btn(t("清空", "Clear"), () => c.clear());
      btn(t("绘制 / 选择", "Draw / select"), () => (c.isDrawingMode = !c.isDrawingMode));
      break;
    }
    case "video-element": {
      const videos = [];
      for (const [i, url] of ["../konva/wave.mp4", "../pixijs/assets/video.mp4"].entries()) {
        const v = document.createElement("video");
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.preload = "auto";
        await new Promise((res, rej) => {
          v.onloadeddata = res;
          v.onerror = rej;
          v.src = url;
          v.load();
        });
        if (i === 1) {
          await new Promise((res) => {
            v.onseeked = res;
            v.currentTime = Math.min(2, v.duration / 2);
          });
        }
        v.width = v.videoWidth;
        v.height = v.videoHeight;
        const n = add(
          new F.FabricImage(v, {
            left: 211 + i * 300,
            top: 176 + i * 96,
            angle: i ? 11 : -12,
            objectCaching: false,
          }),
        );
        n.scaleToWidth(335);
        n.setCoords();
        videos.push(v);
      }
      btn(t("播放 / 暂停", "Play / pause"), () => {
        for (const v of videos) v.paused ? v.play() : v.pause();
      });
      loop(() => {});
      break;
    }
    case "build-minimap": {
      for (let j = 0; j < 6; j++)
        for (let i = 0; i < 9; i++)
          box(70 + i * 130, 55 + j * 116, 90, 76, colors[(i + j) % 5], { rx: 12, ry: 12 });
      const mini = el("canvas", "", drawing);
      mini.style.cssText =
        "position:absolute;bottom:12px;right:12px;box-shadow:0 2px 9px #1445;background:white;cursor:move;touch-action:none";
      mini.width = 234;
      mini.height = 140;
      const ctx = mini.getContext("2d");
      function refresh() {
        const a = c.viewportTransform;
        ctx.clearRect(0, 0, 234, 140);
        for (const o of c.getObjects()) {
          ctx.fillStyle = o.fill;
          ctx.fillRect((o.left - 45) / 5, (o.top - 38) / 5, 18, 15);
        }
        ctx.strokeStyle = "#10263f";
        ctx.lineWidth = 3;
        ctx.strokeRect(-a[4] / a[0] / 5, -a[5] / a[0] / 5, W / a[0] / 5, H / a[0] / 5);
      }
      function pan(e) {
        const r = mini.getBoundingClientRect(),
          z = c.getZoom(),
          x = (1170 * (e.clientX - r.left)) / r.width,
          y = (700 * (e.clientY - r.top)) / r.height;
        c.setViewportTransform([
          z,
          0,
          0,
          z,
          Math.min(0, Math.max(W - z * 1170, W / 2 - x * z)),
          Math.min(0, Math.max(H - z * 700, H / 2 - y * z)),
        ]);
        refresh();
      }
      mini.onpointerdown = (e) => {
        mini.setPointerCapture(e.pointerId);
        pan(e);
      };
      mini.onpointermove = (e) => {
        if (e.buttons) pan(e);
      };
      c.on("mouse:wheel", ({ e, viewportPoint }) => {
        e.preventDefault();
        c.zoomToPoint(viewportPoint, Math.min(4, Math.max(0.65, c.getZoom() * Math.exp(-e.deltaY * 0.002))));
        refresh();
      });
      c.on("object:moving", refresh);
      refresh();
      break;
    }
    case "controls":
    case "matrix-transformation": {
      const n = focus(box(360, 225, 190, 138, colors[0], { angle: 15 }));
      const matrix = id === "matrix-transformation";
      const controls = {};
      function update() {
        for (const k of Object.keys(controls)) controls[k].value = n[k];
        if (matrix)
          log.textContent =
            "[ " +
            n
              .calcTransformMatrix()
              .map((v) => v.toFixed(2))
              .join("   ") +
            " ]";
        draw();
      }
      for (const [k, name, min, max] of [
        ["angle", t("角度", "Angle"), -180, 360],
        ["left", "X", 0, 720],
        ["top", "Y", 0, 450],
        ["scaleX", t("缩放", "Scale"), 0.2, 2],
        ["skewX", t("横斜切", "Skew X"), -65, 65],
        ["skewY", t("纵斜切", "Skew Y"), -65, 65],
      ]) {
        controls[k] = range(name, min, max, n[k], (v) => {
          n.set(k, v);
          if (k === "scaleX") n.set("scaleY", v);
          n.setCoords();
          update();
        });
        controls[k].step = 0.01;
      }
      if (matrix)
        btn(t("合并变换", "Merge transform"), () => {
          F.util.applyTransformToObject(
            n,
            F.util.multiplyTransformMatrices(n.calcTransformMatrix(), [1, 0.12, 0.23, 1, 12, 0]),
          );
          n.setCoords();
          update();
        });
      c.on({ "object:moving": update, "object:scaling": update, "object:rotating": update });
      update();
      break;
    }
    case "controls-customization":
    case "customization": {
      const n = focus(box(360, 225, 222, 166, colors[2]));
      if (id === "controls-customization") {
        for (const [key, label] of [
          ["hasControls", t("控制柄", "Handles")],
          ["hasBorders", t("边框", "Borders")],
          ["lockMovementX", t("锁定 X", "Lock X")],
          ["lockMovementY", t("锁定 Y", "Lock Y")],
          ["lockRotation", t("锁定旋转", "Lock rotation")],
        ])
          check(label, n[key], (v) => {
            n.set(key, v);
            draw();
          });
        for (const k of Object.keys(n.controls))
          check(k, true, (v) => {
            n.setControlVisible(k, v);
            draw();
          });
        range(t("控制柄大小", "Handle size"), 8, 38, 16, (v) => {
          n.set("cornerSize", v);
          n.setCoords();
          draw();
        });
      } else {
        select([t("方形", "Square"), t("圆形", "Circle"), t("空心", "Hollow"), t("虚线", "Dashed")], (_, i) => {
          n.set({
            cornerStyle: i === 1 ? "circle" : "rect",
            transparentCorners: i === 2,
            borderDashArray: i === 3 ? [8, 5] : null,
          });
          focus(n);
        });
        field(t("边框", "Border"), "color", "#2347a3", (v) => {
          n.set({ borderColor: v, cornerColor: v });
          focus(n);
        });
        range(t("留白", "Padding"), 0, 48, 0, (v) => {
          n.set("padding", v);
          n.setCoords();
          focus(n);
        });
        n.on("mousedown", () => {
          n.set("opacity", 0.45);
          draw();
        });
        n.on("mouseup", () => {
          n.set("opacity", 1);
          draw();
        });
      }
      break;
    }
    case "solar-system": {
      c.backgroundColor = "#091a36";
      for (let i = 0; i < 140; i++)
        dot(Math.random() * W, Math.random() * H, Math.random() * 1.4, "#ffffff99", fixed);
      dot(360, 225, 36, "#ffc740", { shadow: new F.Shadow({ blur: 34, color: "#ff8e20" }), ...fixed });
      const orbits = [67, 101, 133, 170, 209].map((r) =>
        dot(360, 225, r, "transparent", { stroke: "#527694", ...fixed }),
      );
      const planets = orbits.map((_, i) => dot(360, 225, [5, 9, 12, 8, 15][i], colors[i], fixed));
      check(t("显示轨道", "Orbits"), true, (v) => orbits.forEach((o) => (o.visible = v)));
      loop((s) =>
        planets.forEach((o, i) => {
          const a = (s * 2.1) / (i + 1) + i * 1.7,
            r = orbits[i].radius;
          o.set({ left: 360 + Math.cos(a) * r, top: 225 + Math.sin(a) * r });
        }),
      );
      break;
    }
    case "polygon-animation": {
      const n = addStar(360, 225, 161, { fill: colors[3], objectCaching: false });
      loop((s) => {
        n.points.forEach((p, i) => {
          const a = (i * Math.PI) / 5,
            r = 160 * (i % 2 ? 0.63 + 0.33 * Math.cos(s * 2) : 1);
          p.x = Math.sin(a) * r;
          p.y = -Math.cos(a) * r;
        });
        n.dirty = true;
      });
      break;
    }
    case "particles": {
      c.backgroundColor = "#101a31";
      let x = 360,
        y = 225;
      c.on("mouse:move", (e) => ({ x, y } = e.scenePoint));
      const particles = Array.from({ length: 1000 }, (_, i) =>
        dot(Math.random() * W, Math.random() * H, 1 + (i % 3), colors[i % 5], { ...fixed, objectCaching: false }),
      );
      loop((s) =>
        particles.forEach((o, i) => {
          const a = i * 2.4 + s * (0.3 + (i % 5) * 0.1),
            r = Math.sqrt(i) * 6;
          o.left += 0.06 * (x + Math.sin(a) * r - o.left);
          o.top += 0.06 * (y + Math.cos(a) * r - o.top);
        }),
      );
      break;
    }
    case "many-objects": {
      const count = range(t("每侧数量", "Count per side"), 100, 3000, 1200, render);
      count.step = 100;
      function render(n) {
        c.clear();
        const start = performance.now(),
          d = tile(350, 450),
          ctx = d.getContext("2d");
        c.renderOnAddRemove = false;
        const points = Array.from({ length: n }, (_, i) => [
          10 + Math.random() * 330,
          20 + Math.random() * 410,
          colors[i % 5],
        ]);
        for (const [x, y, color] of points) dot(x, y, 4, color, { ...fixed, objectCaching: false });
        c.renderAll();
        const mid = performance.now();
        for (const [x, y, color] of points) {
          ctx.beginPath();
          ctx.fillStyle = color;
          ctx.arc(x, y, 4, 0, 7);
          ctx.fill();
        }
        add(new F.FabricImage(d, { left: 545, top: 225, ...fixed }));
        const end = performance.now();
        draw();
        log.textContent =
          t("对象", "Objects") +
          " " +
          (mid - start).toFixed(1) +
          " ms · " +
          t("合并", "Flattened") +
          " " +
          (end - mid).toFixed(1) +
          " ms";
      }
      render(1200);
      break;
    }
    case "interaction-with-objects-outside-canvas": {
      const n = picture({ scaleX: 0.5, scaleY: 0.5, angle: 13 }),
        b = btn(
          t("复位", "Reset"),
          () => {
            n.set({ left: 360, top: 225, angle: 0, scaleX: 0.5, scaleY: 0.5 });
            n.setCoords();
            place();
            draw();
          },
          drawing,
        );
      function place() {
        const r = n.getBoundingRect();
        b.style.left = Math.min(640, Math.max(0, r.left + r.width - 18)) + "px";
        b.style.top = Math.max(0, Math.min(410, r.top - 15)) + "px";
      }
      c.on({ "object:moving": place, "object:scaling": place, "object:rotating": place });
      place();
      break;
    }
    case "quadratic-curve": {
      const line = add(
        new F.Path("M 94 330 Q 330 64 622 310", { fill: null, stroke: colors[0], strokeWidth: 7, ...fixed }),
      );
      const coords = [
          [94, 330],
          [330, 64],
          [622, 310],
        ],
        p = coords.map(([x, y], i) => dot(x, y, 17, colors[i], { hasControls: false, hasBorders: false }));
      c.on("object:moving", () => {
        line.set({
          path: [
            ["M", p[0].left, p[0].top],
            ["Q", p[1].left, p[1].top, p[2].left, p[2].top],
          ],
        });
        line.dirty = true;
      });
      c.on("after:render", ({ ctx }) => {
        ctx.save();
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        p.forEach((n) => ctx.lineTo(n.left, n.top));
        ctx.strokeStyle = "#265475";
        ctx.stroke();
        ctx.restore();
      });
      break;
    }
    case "static-canvas": {
      const square = box(118, 68, 46, 46, "#f55");
      dot(289, 163, 68, "green");
      add(new F.Triangle({ left: 270, top: 333, width: 92, height: 92, fill: "blue" }));
      picture({ left: 520, top: 283, scaleX: 0.32, scaleY: 0.32, angle: 30 });
      let running = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      let phase = 0,
        last = 0;
      const play = btn(running ? t("暂停", "Pause") : t("播放", "Play"), () => {
        running = !running;
        play.textContent = running ? t("暂停", "Pause") : t("播放", "Play");
      });
      loop((seconds) => {
        if (running) phase += seconds - last;
        last = seconds;
        square.set("top", 68 + 158 * (1 - Math.cos(phase * Math.PI)));
      });
      break;
    }
    case "stickman": {
      const coords = [
        [360, 126],
        [360, 260],
        [252, 187],
        [190, 114],
        [454, 187],
        [532, 134],
        [301, 338],
        [247, 404],
        [430, 339],
        [487, 402],
      ];
      const links = [
        [0, 1],
        [0, 2],
        [2, 3],
        [0, 4],
        [4, 5],
        [1, 6],
        [6, 7],
        [1, 8],
        [8, 9],
      ];
      const lines = links.map(([a, b]) =>
        add(
          new F.Line([...coords[a], ...coords[b]], {
            stroke: "#162c4b",
            strokeWidth: 12,
            strokeLineCap: "round",
            ...fixed,
          }),
        ),
      );
      const head = dot(360, 80, 40, "white", { stroke: "#162c4b", strokeWidth: 9, ...fixed });
      const joints = coords.map(([x, y]) => dot(x, y, 12, "#2d9be2", { hasControls: false, hasBorders: false }));
      c.on("object:moving", () => {
        links.forEach(([a, b], i) =>
          lines[i].set({ x1: joints[a].left, y1: joints[a].top, x2: joints[b].left, y2: joints[b].top }),
        );
        head.set({ left: joints[0].left, top: joints[0].top - 46 });
      });
      break;
    }
    case "polaroid": {
      c.backgroundColor = "#dce8ed";
      const g = add(
        new F.Group(
          [
            new F.Rect({
              width: 380,
              height: 304,
              fill: "white",
              shadow: new F.Shadow({ color: "#182d4055", blur: 20, offsetY: 12 }),
            }),
            new F.FabricImage(src, { top: -21, scaleX: 0.48, scaleY: 0.48 }),
          ],
          { left: 360, top: 225, angle: -9, hasControls: false, hasBorders: false },
        ),
      );
      for (const [ev, angle] of [
        ["mousedown", 1],
        ["mouseup", -9],
      ])
        g.on(ev, () => g.animate({ angle }, { duration: 110, onChange: draw }));
      break;
    }
    case "opacity-mouse-move":
    case "hovering": {
      const a = Array.from({ length: 24 }, (_, i) => {
        const x = 80 + (i % 6) * 111,
          y = 65 + Math.floor(i / 6) * 104,
          h = id === "hovering",
          fill = h ? "#16a479" : colors[i % 5];
        return i % 3 ? dot(x, y, 31, fill) : box(x, y, 63, 59, fill);
      });
      if (id === "hovering") {
        for (const n of a) {
          n.on("mouseover", () => {
            n.set("fill", "#ec4357");
            draw();
          });
          n.on("mouseout", () => {
            n.set("fill", "#16a479");
            draw();
          });
        }
      } else
        c.on("mouse:move", ({ scenePoint: p }) => {
          a.forEach((n) => (n.opacity = Math.min(1, 62 / Math.hypot(p.x - n.left, p.y - n.top))));
          draw();
        });
      break;
    }
    case "animated-sprite":
    case "per-pixel-drag-drop":
    case "ladybug": {
      const animate = id === "animated-sprite",
        fall = id === "ladybug",
        sheet = tile(960, 80),
        g = sheet.getContext("2d");
      for (let i = 0; i < 12; i++) {
        g.save();
        g.translate(40 + i * 80, 40);
        g.fillStyle = "#203453";
        g.beginPath();
        g.arc(0, -22, 13, 0, 7);
        g.fill();
        g.fillStyle = "#e53a43";
        g.beginPath();
        g.ellipse(0, 4, 25, 29, 0, 0, 7);
        g.fill();
        g.fillStyle = "#172d4d";
        g.fillRect(-1, -23, 2, 55);
        for (const x of [-11, 11])
          for (const y of [-7, 13]) {
            g.beginPath();
            g.arc(x, y, 5, 0, 7);
            g.fill();
          }
        if (animate) {
          g.fillStyle = "#9dcbebbc";
          for (const dir of [-1, 1]) {
            g.beginPath();
            g.ellipse(dir * 18, 1, 12, 26, dir * (0.8 + 0.65 * Math.sin((i * Math.PI) / 6)), 0, 7);
            g.fill();
          }
        }
        g.restore();
      }
      const a = Array.from({ length: 15 }, (_, i) =>
        add(
          new F.FabricImage(sheet, {
            width: 80,
            height: 80,
            left: 86 + (i % 5) * 136,
            top: 85 + Math.floor(i / 5) * 142,
            angle: fall ? 180 : i * 31,
            perPixelTargetFind: true,
            objectCaching: false,
          }),
        ),
      );
      if (animate) loop((s) => a.forEach((n, i) => n.set("cropX", 80 * (Math.floor(s * (9 + (i % 6)) + i) % 12))));
      if (fall)
        loop((s) =>
          a.forEach((n, i) => {
            if (n === c.getActiveObject()) return;
            n.top = ((s * (62 + i * 4) + i * 87) % 540) - 45;
            n.left = 85 + (i % 5) * 136 + Math.sin(s + i) * 34;
            n.setCoords();
          }),
        );
      break;
    }
    default:
      throw Error("Unknown Fabric.js demo");
  }
c.renderAll();
