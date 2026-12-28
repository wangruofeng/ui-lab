export function mountRichText({ bar, view, layer, button, control, t }) {
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "./rich-text.css";
  document.head.append(css);
  bar.className = "rich-editor";
  const toolbar = control("div");
  toolbar.className = "rich-toolbar";
  const caption = control("span", t("编辑区", "Editor"), toolbar);
  const field = control("div");
  field.className = "rich-field";
  field.contentEditable = "true";
  field.spellcheck = false;
  field.setAttribute("role", "textbox");
  field.setAttribute("aria-multiline", "true");
  field.setAttribute("aria-label", caption.textContent);
  field.innerHTML = t(
    "选中<b>这段文字</b>，试试<i>斜体</i>或<u>下划线</u>。<div>也可以换行，输入自己的内容。</div>",
    "Select <b>these words</b> and try <i>italics</i> or <u>underlining</u>.<div>Start a new line or enter your own text.</div>",
  );
  const previewLabel = control("div", t("画布预览 · 可拖动", "Canvas preview · Drag to move"), document.body);
  previewLabel.className = "rich-caption";
  view.before(previewLabel);

  const commands = [
    ["bold", "B", t("加粗", "Bold")],
    ["italic", "I", t("斜体", "Italic")],
    ["underline", "U", t("下划线", "Underline")],
    ["formatBlock", "H1", t("一级标题", "Heading 1"), "h1"],
    ["formatBlock", "H2", t("二级标题", "Heading 2"), "h2"],
    ["foreColor", "A", t("红色文字", "Red text"), "#cf304a"],
    ["removeFormat", "Tx", t("清除格式", "Clear formatting")],
  ];
  let selection;
  const buttons = commands.map(([cmd, glyph, name, value]) => {
    const b = button(glyph, () => {
      field.focus();
      if (selection && field.contains(selection.commonAncestorContainer)) {
        const current = getSelection();
        current.removeAllRanges();
        current.addRange(selection);
      }
      document.execCommand(
        cmd,
        false,
        b.getAttribute("aria-pressed") === "true" && cmd === "formatBlock" ? "div" : value,
      );
      if (cmd === "removeFormat") document.execCommand("formatBlock", false, "div");
      refresh();
      schedule();
    });
    b.title = name;
    b.setAttribute("aria-label", name);
    b.dataset.command = cmd;
    b.onmousedown = (e) => e.preventDefault();
    toolbar.append(b);
    return b;
  });
  function refresh() {
    const current = getSelection();
    if (!current.rangeCount || !field.contains(current.getRangeAt(0).commonAncestorContainer)) return;
    selection = current.getRangeAt(0).cloneRange();
    commands.forEach(([cmd, , , value], i) => {
      if (cmd === "removeFormat" || cmd === "foreColor") return;
      const active =
        cmd === "formatBlock" ? document.queryCommandValue(cmd) === value : document.queryCommandState(cmd);
      buttons[i].setAttribute("aria-pressed", String(active));
    });
  }
  document.addEventListener("selectionchange", refresh);
  field.onpaste = (e) => {
    e.preventDefault();
    document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
  };
  field.ondrop = (e) => e.preventDefault();

  // Use CSS pixels on the layer so the editor and preview wrap at the same width.
  const preview = new Konva.Image({ draggable: true });
  layer.add(preview);
  let offset = { x: 0, y: 0 };
  function constrain({ x, y }) {
    const clamp = (v, size, limit) =>
      Math.max(Math.min(0, limit - size), Math.min(Math.max(0, limit - size), v));
    return {
      x: clamp(x, preview.width(), view.clientWidth),
      y: clamp(y, preview.height(), view.clientHeight),
    };
  }
  preview.dragBoundFunc(constrain);
  preview.on("dragend", () => {
    offset = { x: preview.x() - (view.clientWidth - preview.width()) / 2, y: preview.y() };
  });
  preview.on("mouseenter dragend", () => {
    view.style.cursor = "grab";
  });
  preview.on("dragstart", () => {
    view.style.cursor = "grabbing";
  });
  preview.on("mouseleave", () => {
    view.style.cursor = "";
  });

  // Reuse the browser's layout for mixed styles, grapheme clusters and line breaks.
  let frame,
    revision = 0;
  function schedule() {
    const version = ++revision;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const copy = field.cloneNode(true);
      const originals = [field, ...field.querySelectorAll("*")];
      const nodes = [copy, ...copy.querySelectorAll("*")];
      nodes.forEach((node, i) => {
        const style = getComputedStyle(originals[i]);
        node.removeAttribute("contenteditable");
        node.style.cssText = "";
        for (const prop of [
          "font",
          "color",
          "line-height",
          "letter-spacing",
          "white-space",
          "overflow-wrap",
          "text-decoration",
          "text-align",
          "margin",
          "padding",
          "display",
          "direction",
        ]) {
          node.style.setProperty(prop, style.getPropertyValue(prop));
        }
      });
      const w = field.clientWidth,
        h = field.scrollHeight;
      if (!w || !h) return;
      copy.style.margin = "0";
      copy.style.boxSizing = "border-box";
      copy.style.width = w + "px";
      const html = new XMLSerializer().serializeToString(copy);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="0 0 ${w} ${h}"><foreignObject width="100%" height="100%">${html}</foreignObject></svg>`;
      const image = new Image();
      image.onload = () => {
        if (version !== revision) return;
        preview.setAttrs({ image, width: w, height: h });
        preview.position(constrain({ x: (view.clientWidth - w) / 2 + offset.x, y: offset.y }));
        layer.batchDraw();
      };
      image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
  }
  field.addEventListener("input", schedule);
  const observer = new ResizeObserver(schedule);
  observer.observe(field);
  observer.observe(view);
  css.onload = schedule;
  schedule();
}
