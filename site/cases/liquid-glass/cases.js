import { scenarios } from "./scenarios.js";

const url = "https://liquidglass.onemorethink.dev/";

function example(id, title, tip, criterion, reference = new URL(`docs/${id}`, url).href) {
  return {
    id, title, tip, criterion,
    kind: "interactive",
    demo: "embedded-case",
    variant: `liquid-glass/${id}`,
    reference,
    outline: [],
  };
}

export const collection = {
  id: "liquid-glass",
  title: "Liquid Glass UI",
  type: "参考项目",
  author: "Bilal Abdullah Gürşen",
  url,
  artwork: { kind: "logo", src: "./assets/source-art/liquid-glass.svg" },
  description: "拖动玻璃把手切换页面，观察卡片折射，并操作分层搜索、日期滚轮和通知堆叠。",
  categories: [
    {
      title: "页面转场",
      items: [{
        ...example("slide-to-explore", "滑动玻璃把手进入介绍页",
          "向右拖动首页的玻璃把手，先在中途松手，再拖到尽头。也可以聚焦滑轨后按住空格。",
          "短拖后把手弹回。完成滑动后轨道收拢，彩色波纹从滑动终点向外展开，露出介绍页。减少动态效果时直接切换。", url),
        searchTerms: "Glass that bends the page. Slide to explore 首页 滑动探索",
      }],
    },
    {
      title: "操作反馈",
      items: [
        example("toast", "展开并清空玻璃通知堆叠",
          "连续发送两条通知，点击通知正文展开堆叠，再收起或清空列表。",
          "新通知出现在旧通知前方。展开后可逐条阅读，清空后可再次发送。"),
        example("action-button", "部署时融入按钮的箭头",
          "按下蓝色按钮，观察右侧的箭头与按钮合为一体，再按「重新开始」。",
          "等待时显示进度，成功后出现对勾。重新开始后箭头分离，可再次部署。"),
      ],
    },
    {
      title: "搜索与输入",
      items: [
        example("input", "用抖动和提示解释邮箱错误",
          "先留空提交，再输入 hollis 提交，最后填写完整邮箱并按回车。",
          "缺少地址和格式错误分别显示对应提示。有效地址使按钮变为「已订阅」，再次编辑可重新提交。"),
        example("search", "从搜索框展开四个搜索范围",
          "聚焦空搜索框并等待两秒，选择一个圆形入口限定范围，或直接输入 n 跨范围搜索。",
          "应用结果先出现，文件结果稍后加入。选择结果后输入框清空，并提示刚打开的项目。"),
        example("date-reel", "拨动日期滚轮设置发送时间",
          "轻甩分钟列，等它停稳，再按「周一 9:00」观察各列依次转动。",
          "分钟停在五分钟刻度上。快捷按钮会更新所有相关列，底部读数与选中的日期和时间相符。"),
      ],
    },
    {
      title: "材质与视图",
      items: [
        example("card", "观察移动色带穿过玻璃卡片",
          "沿着两行反向移动的色带看向天气卡片边缘，再缩窄演示区域。",
          "色带在玻璃边缘发生折射，文字保持静止。窄屏只显示天气卡，减少动态效果时色带停止。"),
        example("tabs", "移动玻璃选区切换里程周期",
          "从默认的「周」切换到「月」，观察选区经过标签时的折射和上方里程的变化。",
          "周视图显示 52.1 km，月视图显示 214 km。切换周期后选区、数字和周期说明同步更新。"),
      ],
    },
    {
      title: "面板与菜单",
      items: [
        example("popover", "从提醒按钮展开时间选项",
          "点击「提醒我」，在原位置展开的面板内选择「今晚八点」。",
          "面板收回原按钮，按钮显示选定时间。再次打开后可改选。"),
        example("menu", "从省略号菜单进入子菜单",
          "打开「更多」，聚焦「移至」后按右方向键查看目标文件夹。",
          "子菜单列出收藏夹、归档和新建文件夹。选择一项后菜单收起，可再次从省略号打开。"),
        example("accordion", "在展开的卡片间连续翻阅",
          "打开任意一项，再用上下箭头按钮切换到相邻条目，最后按 Esc 收起。",
          "打开的条目从胶囊展开为文字卡片，相邻条目让出空间；翻阅时正文随选中项更新。"),
        example("dialog", "在玻璃对话框中重命名看板",
          "点击看板名称，修改预选文字并回车保存，再次打开后修改并按 Esc 取消。",
          "保存会更新触发按钮上的名称，取消保留上一次保存的值。关闭后焦点回到触发按钮。"),
      ],
    },
  ],
};

// These standalone scenarios are linked to their source because the public
// component pages currently omit their Examples sections.
const sourceOnly = new Set(["button-pull", "action-reset", "layout-tabs", "widget-cards", "map-zoom"]);
const revision = "476bd84cf60d344ce76c76625bfde2ece43bfe4b";
for (const { id, category, page, samples, zh } of scenarios) {
  const reference = sourceOnly.has(id)
    ? `https://github.com/bilalgursen/liquid-glass/blob/${revision}/src/docs/demos/${samples[0][0]}.tsx`
    : new URL(`docs/${page}`, url).href;
  const item = example(id, ...zh, reference);
  item.searchTerms = samples.flat().filter(Boolean).join(" ");
  collection.categories.find(group => group.title === category).items.push(item);
}

export const sourceEn = ["Liquid Glass UI", "Slide into a page, watch glass refract moving colors, search across layers, spin date wheels and expand stacked notifications.", ["Page transitions", "Action feedback", "Search and input", "Materials and views", "Panels and menus"]];
export const copyEn = {
  ...Object.fromEntries(scenarios.map(({ id, en: [title, tip, criterion] }) => [id, { title, tip, criterion }])),
  tabs: {
    title: "Move a glass lens between distance ranges",
    tip: "Switch from Week to Month and watch the lens cross the labels as the distance rolls.",
    criterion: "Week shows 52.1 km and Month shows 214 km. The lens, number and caption follow the same range.",
  },
  card: {
    title: "Watch moving colors refract through glass cards",
    tip: "Follow the two rows moving in opposite directions behind the weather card, then narrow the preview.",
    criterion: "The rim bends the colors while the text stays still. Only the weather card remains on narrow screens. Reduced motion stops the rows.",
  },
  input: {
    title: "Distinguish an empty email from an invalid address",
    tip: "Submit the empty field, try hollis, then enter a full address and press Enter.",
    criterion: "Missing and malformed addresses have distinct messages. A valid address changes the button to Subscribed. Editing resets it.",
  },
  toast: {
    title: "Expand and clear a stack of glass notifications",
    tip: "Press Notify twice, click the body of a toast to expand the pile, then collapse or clear it.",
    criterion: "New notifications stack in front of earlier ones. Expand to read each message and send another after clearing the list.",
  },
  popover: {
    title: "Unfold a reminder button into time choices",
    tip: "Press Remind me and choose Tonight at 8 in the panel that unfolds in its place.",
    criterion: "The panel folds back into the button with the selected time as its label. Reopen it to choose another time.",
  },
  menu: {
    title: "Open a folder submenu from an ellipsis",
    tip: "Open More, focus Move to and press the right arrow key to see the destinations.",
    criterion: "The submenu offers Favourites, Archive and New folder. Choosing an entry closes the menu and the ellipsis opens it again.",
  },
  accordion: {
    title: "Step between expanded accordion cards",
    tip: "Open a pillar, use the previous and next buttons to move between entries, then press Escape.",
    criterion: "The selected pill expands into a text card as its neighbors make room. Stepping to another entry updates the content.",
  },
  dialog: {
    title: "Rename a board in a glass dialog",
    tip: "Open the board name, replace the selected text and press Enter. Reopen it, edit again and press Escape.",
    criterion: "Saving updates the trigger label. Canceling keeps the last saved name and closing returns focus to the trigger.",
  },
  "slide-to-explore": {
    title: "Slide to explore the introduction",
    tip: "Drag the glass thumb partway and release it, then drag to the end. You can also focus the track and hold Space.",
    criterion: "A short pull springs back. Completing the slide gathers the track and reveals the introduction behind a ring expanding from the thumb. Reduced motion skips the wave.",
  },
  "action-button": {
    title: "Merge the arrow into a deploy button",
    tip: "Press the blue button and watch the arrow join its body. Then press Start over.",
    criterion: "The pending indicator gives way to a check mark. Starting over separates the arrow for another run.",
  },
  search: {
    title: "Unfold four search scopes from a field",
    tip: "Focus the empty field for two seconds. Pick a droplet to narrow the scope or type n to search all layers.",
    criterion: "App matches appear first and file matches arrive later. Choosing a result clears the field and names the item that opened.",
  },
  "date-reel": {
    title: "Spin the wheels to schedule a send",
    tip: "Flick the minute wheel, let it settle, then press Monday, 9:00 to move the wheels in sequence.",
    criterion: "Minutes settle in five-minute increments. A preset moves the relevant wheels and the readout reflects their date and time.",
  },
};
