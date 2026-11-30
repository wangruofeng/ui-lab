import {officialStorybook, storyGroups} from "./story-catalog.js";

const upstream = "https://github.com/clauderic/dnd-kit/blob/ccaf3d583903a5d0b68616310a24aec891ee0d69/apps/stories-vanilla/stories/";

function example(id, title, tip, criterion, source) {
  return { id, title, tip, criterion, reference: upstream + source + ".ts", outline: [],
    kind: "interactive", demo: "dnd-kit", variant: id };
}

const storyCategories = storyGroups.map(group => ({
  title: group.title,
  items: group.items.map(({id, zh: [title, tip, criterion], variants}) => ({
    id, title, tip, criterion, reference: officialStorybook + "?path=/story/" + variants[0][0],
    outline: [], kind: "interactive", demo: "dnd-kit-story", variant: id,
  })),
}));

export const dndKitCollection = {
  id: "dnd-kit",
  title: "dnd kit",
  type: "参考项目",
  artwork: { kind: "logo", src: "./assets/source-art/dnd-kit.svg" },
  author: "Clauderic Demers",
  description: "用指针或键盘给列表、表格和树形目录排序，也可以把条目拖进另一个 iframe。",
  url: "https://github.com/clauderic/dnd-kit",
  categories: [
    { title: storyCategories[0].title, items: [
      example("free-drag", "自由拖动与归位", "按住按钮并移动，再松开。也可以聚焦按钮，按空格拿起，用方向键移动。",
        "按钮跟随指针或方向键移动，释放后回到起点。", "Draggable/DraggableApp"),
      example("drag-handle", "用手柄拖动整块内容", "先拖动文字，再抓住右侧六点手柄拖动。",
        "从文字处拖动时卡片留在原位，从手柄拖动时整张卡片跟随移动。", "Draggable/DragHandle/DragHandleApp"),
      ...storyCategories[0].items,
    ] },
    { title: "放置目标", items: [
      example("drop-zone", "拖入和移出放置区", "把按钮拖入方框，等边框亮起后松开，再把按钮拖出方框。",
        "进入目标时边框高亮，松开后按钮留在框内。拖出并释放，按钮回到起始位置。", "Droppable/DroppableApp"),
      example("multiple-targets", "在三个放置区之间移动", "把按钮依次拖到两个不同的方框，观察哪个目标高亮。",
        "仅当前目标高亮。松开后按钮进入该目标，前一个目标恢复为空。", "Droppable/MultipleDroppable/MultipleDroppableApp"),
    ] },
    { title: storyCategories[1].title, items: [
      example("vertical-list", "纵向列表排序", "把第 1 项拖到第 2 项下方，或聚焦第 1 项后用空格、下方向键和空格完成换位。",
        "相邻条目让出位置，放下后前两项顺序变为 2、1，向下滚动可继续操作全部 100 项。", "Sortable/SortableApp"),
      example("horizontal-list", "横向列表排序", "沿水平方向把第 1 张卡片拖过第 2 张，再松开。横向滚动可查看后面的卡片。",
        "相邻卡片横向让位，放下后保留新顺序，10 张卡片仍在同一行。", "Sortable/Horizontal/HorizontalSortableApp"),
      example("sortable-grid", "跨行调整网格顺序", "将编号 1 拖到下一行的卡片位置，观察两行中的其他编号如何移动。",
        "跨行拖动时相邻卡片依次补位，释放后 20 个编号仍各出现一次。", "Sortable/Grid/GridSortableApp"),
      ...storyCategories[1].items,
    ] },
    ...storyCategories.slice(2),
  ],
};
