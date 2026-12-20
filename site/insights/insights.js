const $ = selector => document.querySelector(selector);

function element(tag, text, className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

function show({ originalCollections, collectionCases, libraryHref }, first) {
  const clock = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Shanghai", dateStyle: "short", timeStyle: "medium",
  });
  const sources = originalCollections.map(source => {
    const items = collectionCases(source);
    const ids = new Set();
    const duplicates = new Set();
    for (const { id } of items) {
      if (ids.has(id)) duplicates.add(id);
      ids.add(id);
    }
    const records = items.map(item => {
      const issues = [];
      if (!item.id?.trim()) issues.push("缺少 ID");
      else if (duplicates.has(item.id)) issues.push("ID 重复");
      if (!item.title?.trim()) issues.push("缺少标题");
      if (!item.tip?.trim()) issues.push("缺少提示");
      const entry = first[source.id + "/" + item.id];
      const timestamp = entry ? Date.parse(entry.time) : null;
      const date = entry ? clock.format(timestamp) : "暂无记录";
      return { source, item, issue: issues.join("、"), date, timestamp, commit: entry?.commit };
    });
    return { source, records };
  });
  const all = sources.flatMap(group => group.records);
  const total = all.length;
  if (!total) {
    $("#status").textContent = "案例库暂无记录";
    return;
  }
  const errors = all.filter(record => record.issue).length;
  const percent = n => (100 * n / total).toFixed(2) + "%";
  for (const [label, value] of [["案例", total], ["来源", sources.length], ["异常案例", errors], ["检查通过率", percent(total - errors)]]) {
    const stat = element("div", label);
    stat.append(element("strong", value));
    $("#stats").append(stat);
  }
  for (const type of ["参考项目", "参考网站", "书籍"]) {
    const groups = sources.filter(group => group.source.type === type);
    const size = groups.reduce((sum, group) => sum + group.records.length, 0);
    $("#types").append(element("span", type + " · " + groups.length + " 个来源 / " + size + " 个案例"));
  }

  const counts = new Map();
  for (const { date } of all) {
    const day = date.slice(0, 10);
    counts.set(day, (counts.get(day) ?? 0) + 1);
  }
  const dates = [...counts.keys()].filter(day => day !== "暂无记录").sort();
  let selected = dates.at(-1) ?? "暂无记录";
  let month = dates.at(-1)?.slice(0, 7);


  function selectDay(day) {
    selected = day;
    $("input[type=search]").value = "";
    $("input[type=checkbox]").checked = false;
    for (const button of document.querySelectorAll("#days button, #unknown")) {
      button.setAttribute("aria-pressed", String(button.dataset.day === day));
    }
    render();
  }

  function calendar() {
    const grid = $("#days");
    grid.replaceChildren();
    if (!month) {
      $(".pager").hidden = $(".week").hidden = true;
      return;
    }
    const [year, number] = month.split("-").map(Number);
    const offset = (new Date(year, number - 1, 1).getDay() + 6) % 7;
    const length = new Date(year, number, 0).getDate();
    let total = 0;
    for (let n = 1; n <= length; n++) {
      const day = month + "-" + String(n).padStart(2, "0");
      const count = counts.get(day) ?? 0;
      total += count;
      const button = element("button", n, count ? "active" : "");
      if (n === 1) button.style.gridColumnStart = offset + 1;
      button.dataset.day = day;
      button.setAttribute("aria-label", day + " 新增 " + count + " 个案例");
      button.append(element("small", count ? "+" + count : ""));
      button.onclick = () => selectDay(day);
      grid.append(button);
    }
    $("#month").textContent = year + "年" + number + "月 · " + total + " 例";
    $("#prev").disabled = month === dates[0].slice(0, 7);
    $("#next").disabled = month === dates.at(-1).slice(0, 7);
  }

  function changeMonth(step) {
    const [year, number] = month.split("-").map(Number);
    month = new Date(Date.UTC(year, number - 1 + step, 1)).toISOString().slice(0, 7);
    calendar();
    selectDay(dates.findLast(day => day.startsWith(month)) ?? month + "-01");
  }
  $("#prev").onclick = () => changeMonth(-1);
  $("#next").onclick = () => changeMonth(1);
  if (counts.has("暂无记录")) {
    const unknown = $("#unknown");
    unknown.hidden = false;
    unknown.dataset.day = "暂无记录";
    unknown.textContent = "日期未知 · " + counts.get("暂无记录") + " 例";
    unknown.onclick = () => selectDay("暂无记录");
  }

  function groupTable(source, records) {
    const table = $("#group-table").content.firstElementChild.cloneNode(true);
    table.setAttribute("aria-label", source.title + " 案例明细");
    const body = table.querySelector("tbody");
    const sort = table.querySelector(".sort");
    let newest = true;
    function update() {
      records.sort((a, b) => newest ? b.timestamp - a.timestamp : a.timestamp - b.timestamp);
      body.replaceChildren();
      for (const { item, issue, date, commit } of records) {
        const row = document.createElement("tr");
        const name = row.insertCell();
        const link = element("a", item.title || "未命名");
        link.href = libraryHref(source, item.id ? item : undefined);
        name.append(link, element("small", item.id || "缺少 ID"));
        if (issue) name.append(element("small", issue, "issue"));
        row.insertCell(0).textContent = date;
        row.insertCell().textContent = item.category;
        row.insertCell().textContent = commit || "—";
        body.append(row);
      }
      table.scrollTop = 0;
    }
    sort.onclick = () => {
      newest = !newest;
      sort.textContent = newest ? "添加时间 ↓" : "添加时间 ↑";
      sort.parentElement.setAttribute("aria-sort", newest ? "descending" : "ascending");
      update();
    };
    update();
    return table;
  }

  function render() {
    const term = $("input[type=search]").value.trim().toLowerCase();
    const onlyErrors = $("input[type=checkbox]").checked;
    const groups = sources.map(({ source, records }) => ({
      source,
      records: records.filter(({ item, issue, date, commit }) =>
        date.startsWith(selected) && (!onlyErrors || issue) && [source.title, source.id, item.title, item.id, item.category, date, commit]
          .some(value => value?.toLowerCase().includes(term)))
    })).filter(group => group.records.length).sort((a, b) => b.records.length - a.records.length);
    const count = groups.reduce((sum, group) => sum + group.records.length, 0);
    $("#selected").textContent = selected + " · " + groups.length + " 个来源 · " + count + " 个案例";
    $("#count").textContent = count
      ? "按案例数从多到少排列，百分比为各来源在当前结果中的占比。展开来源查看案例。"
      : !counts.has(selected) ? "当天没有新增案例" : onlyErrors && !term ? "当天未发现异常案例" : "没有匹配的案例";
    $("#rows").replaceChildren();
    for (const { source, records } of groups) {
      const row = element("details", "");
      const summary = element("summary", "");
      const name = element("span", source.title);
      const errors = records.filter(record => record.issue).length;
      name.append(element("small", source.type + (errors ? " · " + errors + " 条异常" : ""), errors ? "issue" : ""));
      const track = element("div", "", "track");
      const bar = element("div", "", "bar");
      bar.style.width = 100 * records.length / groups[0].records.length + "%";
      track.append(bar);
      summary.append(name, track, element("b", records.length), element("small", (100 * records.length / count).toFixed(1) + "%"));
      row.append(summary);
      row.append(groupTable(source, records));
      row.open = groups.length === 1 || Boolean(term) || onlyErrors;
      $("#rows").append(row);
    }
  }
  $("#panel").addEventListener("input", render);
  calendar();
  selectDay(selected);
  $("#status").hidden = true;
  $("#panel").hidden = false;
}

if (["127.0.0.1", "localhost", "[::1]"].includes(location.hostname)) {
  document.documentElement.hidden = false;
  const history = fetch("./history.json", { cache: "no-store" })
    .then(response => response.json())
    .then(data => data.first)
    .catch(() => {
      $("#history").textContent = "无法读取 Git 历史，请运行 npm run prestart 后刷新。";
      return {};
    });
  Promise.all([import("/app/library.js"), history]).then(args => show(...args)).catch(error => {
    console.error(error);
    $("#status").textContent = "案例库读取失败，请刷新重试。";
  });
} else {
  location.replace("/");
}
