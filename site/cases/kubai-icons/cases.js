import { iconGroups } from "./catalog.js";

export const collection = {
  id: "kubai-icons",
  title: "Kubai Icons",
  type: "参考项目",
  author: "Kubai087",
  artwork: { kind: "logo", src: "./cases/kubai-icons/wordmark.svg" },
  url: "https://icons.kubai.design/icons/",
  description: "从邮件开封、日历翻页到剪刀合拢，逐个体验分层图标的动作，并对照不同尺寸下的细节。",
  categories: [{
    title: "图标反馈",
    items: [
      {
        id: "open-folder",
        thumbnail: "./cases/kubai-icons/thumbnails/folder.svg",
        title: "悬停打开文件夹",
        tip: "将指针移到「打开」按钮的文字上，观察前盖和白色文件的相对位置。",
        criterion: "悬停或用 Tab 聚焦整个按钮时，前盖翻开并显出文件。移出并失焦后图标回到原位。",
        outline: [],
        reference: "https://github.com/kubai087/kubai-icons/blob/40e3339a54ca8649a1251a2e0e4ea35b9222fecf/README.md#L139-L143",
        kind: "interactive",
        demo: "embedded-case",
        variant: "kubai-icons/open-folder",
      },
      {
        id: "download-trigger-area",
        thumbnail: "./cases/kubai-icons/thumbnails/download.svg",
        title: "让整个下载按钮触发图标动效",
        tip: "在两侧分别悬停下载图标和文字，再按 Tab 聚焦按钮，比较箭头何时播放。",
        criterion: "悬停或轻点图标时两侧均播放。指向或轻点文字时，仅右侧播放。按 Tab 时，两侧按钮都显示焦点环，仅右侧播放图标动效。",
        outline: [],
        reference: "https://icons.kubai.design/docs/guides/button-hover/",
        kind: "interactive",
        demo: "embedded-case",
        variant: "kubai-icons/download-trigger-area",
      },
      {
        id: "save-bookmark",
        thumbnail: "./cases/kubai-icons/thumbnails/bookmark.svg",
        title: "用书签动效区分悬停和收藏",
        tip: "先悬停观察白色丝带，再点按书签并移开指针。",
        criterion: "悬停使丝带下垂，收藏后色带和星形在指针移出后保留，再次点按恢复未收藏状态。",
        outline: [],
        reference: "https://icons.kubai.design/icons/bookmark/",
        kind: "interactive",
        demo: "embedded-case",
        variant: "kubai-icons/save-bookmark",
      },
    ],
  }, ...iconGroups.map(({ title, icons }) => ({
    title,
    items: icons.map(([id, title, tip]) => ({
      id,
      title,
      tip: `悬停或轻点图标。${tip}`,
      criterion: `${tip} 桌面端点击可保持动效结束时的姿态。用 Tab 聚焦也可触发动效，各尺寸样本保持静止。`,
      thumbnail: `./cases/kubai-icons/thumbnails/${id}.svg`,
      reference: `https://icons.kubai.design/icons/${id}/`,
      kind: "interactive",
      demo: "kubai-icons",
      variant: id,
      outline: [],
    })),
  }))],
};

export const sourceEn = [
  "Kubai Icons",
  "Open an envelope, turn a calendar page or close a pair of scissors. Explore the motion of layered icons and compare their details at different sizes.",
  ["Icon feedback", ...iconGroups.map(group => group.titleEn)],
];

const englishNames = { wifi: "Wi-Fi", "git-branch": "Git branch" };
export const copyEn = {
  ...Object.fromEntries(iconGroups.flatMap(({ icons }) => icons.map(([id, , , tip]) => [
    id,
    {
      title: englishNames[id] ?? (id[0].toUpperCase() + id.slice(1)).replaceAll("-", " "),
      tip: `Hover or tap the icon. ${tip}`,
      criterion: `${tip} Clicking on desktop holds the final pose. Keyboard focus also plays the motion, and the size samples stay still.`,
    },
  ]))),
  "open-folder": {
    title: "Open a folder on hover",
    tip: "Move the pointer over the Open label and watch the front flap uncover the white file.",
    criterion: "Hovering or tabbing to the button opens the folder. Moving away and clearing focus restores its resting pose.",
  },
  "download-trigger-area": {
    title: "Play icon motion from the whole download button",
    tip: "Hover over the icon and the Download label on both sides, then press Tab to compare when the arrow moves.",
    criterion: "Hovering or tapping the icon plays the motion on both sides. Hovering or tapping the label plays it on the right. Both buttons show a focus ring when tabbed to, and only the right icon animates.",
  },
  "save-bookmark": {
    title: "Distinguish hovering from saving a bookmark",
    tip: "Hover over the ribbon, then activate the bookmark and move the pointer away.",
    criterion: "The ribbon dips on hover. Its colored fill and star remain after saving and moving away. Activating it again clears the saved state.",
  },
};
