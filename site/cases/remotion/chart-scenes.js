function progress(frame, start, end) {
  return Math.max(0, Math.min(1, (frame - start) / (end - start)));
}

// Both the columns and the endpoint badge use the same damped spring.
// With mass .8, stiffness 100 and damping 14.5 it settles in 20 frames at 30 fps.
function spring(t) {
  if (t === 0 || t === 1) return t;
  const time = t * 20 / 30;
  const decay = 14.5 / (2 * 0.8);
  const frequency = Math.sqrt(100 / 0.8 - decay ** 2);
  return 1 - Math.exp(-decay * time) *
    (Math.cos(frequency * time) + decay / frequency * Math.sin(frequency * time));
}

function columns(stage) {
  const chart = stage.querySelector(".columns");
  const values = [["Jonny", 34], ["Igor", 89], ["Mehmet", 163]];
  const bars = values.map(([name, value], i) => {
    const column = document.createElement("div");
    column.className = "column";
    column.innerHTML = '<div class="column-track"><div class="bar"><div class="bar-number"><span></span></div></div></div><div class="bar-name"><span></span></div>';
    const bar = column.querySelector(".bar");
    const number = column.querySelector(".bar-number span");
    const label = column.querySelector(".bar-name span");
    number.textContent = value;
    label.textContent = name;
    chart.append(column);
    const ratio = value / 163;
    const start = 22 + i * 24;
    const end = start + 16 + Math.round(ratio * 8);
    return {bar, number, label, ratio, start, end};
  });
  return frame => {
    for (const {bar, number, label, ratio, start, end} of bars) {
      const growth = spring(progress(frame, start, end));
      const reveal = spring(progress(frame, end - 8, end + 2));
      bar.style.setProperty("--height", (90 * ratio * growth) + "%");
      label.style.translate = `0 ${(1 - growth) * 100}%`;
      number.style.translate = `0 ${(1 - reveal) * 100}%`;
      number.style.visibility = frame <= end - 8 ? "hidden" : "visible";
    }
  };
}

function lineChart(stage) {
  const plot = stage.querySelector(".plot");
  const svg = plot.querySelector("svg");
  const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
  const values = [24, 32, 29, 45, 51, 63, 74];
  const points = values.map((v, i) => [16 + i * 1568 / 6, (80 - v) * 640 / 60]);
  const grid = [0, 1, 2, 3].map(i => `M16 ${i * 640 / 3}h1568`).join(" ");
  svg.innerHTML = `
    <path d="${grid}" fill="none" stroke="#d1d5db" stroke-width="2"/>
    <path class="trend" d="M${points.join(" L")}" pathLength="1" fill="none" stroke="#2563eb"
      stroke-width="12" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1"/>
    <g fill="white" stroke="#2563eb" stroke-width="8">
      ${points.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="0"/>`).join("")}
    </g>`;
  points.forEach(([x], i) => {
    if (i % 2) return;
    const label = document.createElement("span");
    label.textContent = months[i];
    label.style.left = (x / 1600 * 100) + "%";
    plot.querySelector(".months").append(label);
  });

  // Keep the stroke and markers on paused timelines so seeking works in either direction.
  function cue(element, keys, start, duration, easing) {
    const animation = element.animate(keys, {delay: start, duration, easing, fill: "both"});
    animation.pause();
    return animation;
  }
  const cues = [cue(svg.querySelector(".trend"), [{strokeDashoffset: "1"}, {strokeDashoffset: "0"}], 14, 44, "ease-out")];
  svg.querySelectorAll("circle").forEach((dot, i) => {
    cues.push(cue(dot, [{r: "0px"}, {r: "11px"}], i === 0 ? 7 : 14 + i * 7, 8, "cubic-bezier(.34,1.56,.64,1)"));
  });
  const badge = plot.querySelector(".endpoint b");
  return frame => {
    cues.forEach(cue => { cue.currentTime = frame; });
    badge.style.scale = spring(progress(frame, 58, 70));
    badge.style.visibility = frame <= 58 ? "hidden" : "visible";
  };
}

function cubic(t) {
  return t < 0.5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3;
}

function pieChart(stage) {
  const slices = stage.querySelector(".slices");
  const legend = stage.querySelector(".legend");
  const parts = [
    ["Focused work", 42, "#2563eb", "white"],
    ["Meetings", 26, "#6b7280", "white"],
    ["Planning", 18, "#9ca3af", "#111827"],
    ["Admin", 14, "#d1d5db", "#111827"],
  ];
  let total = 0;
  const stops = parts.map(([name, share, color, ink]) => {
    const row = document.createElement("div");
    row.className = "legend-row";
    row.style.background = color;
    row.style.color = ink;
    row.innerHTML = `<span>${name}</span><b>${share}%</b>`;
    legend.append(row);
    const start = total;
    total += share;
    return `${color} ${start}% ${total}%`;
  });
  slices.style.setProperty("--segments", `conic-gradient(${stops.join(", ")})`);
  return frame => {
    slices.style.opacity = cubic(progress(frame, 0, 8));
    slices.style.scale = 0.96 ** (1 - cubic(progress(frame, 8, 40)));
    slices.style.setProperty("--sweep", (360 * cubic(progress(frame, 8, 60))) + "deg");
    legend.style.setProperty("--crop", (100 * (1 - cubic(progress(frame, 8, 52)))) + "%");
    legend.style.setProperty("--label", cubic(progress(frame, 40, 52)));
    legend.style.setProperty("--value", cubic(progress(frame, 14, 26)));
  };
}

function counter(stage, frames) {
  const number = stage.querySelector(".counter");
  const format = new Intl.NumberFormat("en-US");
  return frame => {
    // The official exponential curve plateaus just below its nominal target of 24,813.
    const fraction = 1 - 2 ** (-10 * progress(frame, 0, frames * 0.75));
    number.textContent = format.format(Math.round(24813 * fraction));
  };
}

export const chartScenes = {
  "vertical-bar-chart": columns,
  "line-chart": lineChart,
  "pie-chart": pieChart,
  "number-counter": counter,
};
