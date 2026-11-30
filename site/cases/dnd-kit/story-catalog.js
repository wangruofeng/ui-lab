// Variant IDs match the pinned upstream Storybook index.
export const storyGroups = [
  {
    title: "拖动入口与约束", english: "Drag activation and constraints",
    items: [
      {
        id: "dual-activators",
        zh: ["从手柄或主体拿起", "分别抓住六点手柄和按钮文字，向右拖动。", "从任一位置起拖，整个按钮都跟随指针。"],
        en: ["Two drag activators", "Drag once from the six-dot handle and once from the button text.", "Both starting points move the entire button."],
        variants: [
          ["react-draggable-drag-handles--dual-activators", "双触发区", "Dual activators"],
        ],
      },
      {
        id: "drag-overlay",
        zh: ["自定义拖动浮层", "按住按钮并拖动，观察原位置与指针下的文字。", "原按钮留在起点，标为 overlay 的浮层跟随指针，释放后消失。"],
        en: ["Custom drag overlay", "Drag the button and compare the label under the pointer with the original.", "The original stays in place while a separate overlay follows the pointer until release."],
        variants: [
          ["react-draggable-drag-overlay--drag-overlay", "自定义浮层", "Example"],
        ],
      },
      {
        id: "popup",
        zh: ["弹窗中的拖动与外部点击", "打开 Toggle popup，拖动里面的按钮，再点击 Outside button。", "完成拖动后计数增加，点击弹窗外会关闭弹窗。"],
        en: ["Dragging inside a popup", "Open the popup, drag its button and then click Outside button.", "A completed drag increments the counter. Clicking outside dismisses the popup."],
        variants: [
          ["react-draggable-popup--example", "弹窗", "Example"],
        ],
      },
      {
        id: "axis-lock",
        zh: ["沿单轴拖动", "沿对角线拖动，切换横轴与纵轴。再试试列表里的轴向限制。", "元素只沿选定轴移动，排序时相邻条目可以换位。"],
        en: ["Locking movement to one axis", "Drag diagonally, switch axes, then try the restriction in a sortable list.", "Movement stays on the selected axis while sortable neighbors can change places."],
        variants: [
          ["react-draggable-modifiers--vertical-axis", "纵轴", "Vertical axis"],
          ["react-draggable-modifiers--horizontal-axis", "横轴", "Horizontal axis"],
          ["react-sortable-vertical-list--restrict-axis", "纵向排序", "Vertical list"],
          ["react-sortable-horizontal-list--horizontal-axis", "横向排序", "Horizontal list"],
        ],
      },
      {
        id: "drag-bounds",
        zh: ["限制在窗口或容器内", "向边缘外拖动按钮，切换窗口与容器两种边界。", "按钮在当前边界停下，指针可以继续向外移动。"],
        en: ["Window and container boundaries", "Drag beyond the edge, then switch between the window and container examples.", "The button stops at its boundary even as the pointer continues outward."],
        variants: [
          ["react-draggable-modifiers--container-modifier", "容器边界", "Restrict to container"],
          ["react-draggable-modifiers--window-modifier", "窗口边界", "Restrict to window"],
        ],
      },
      {
        id: "snap-to-grid",
        zh: ["按网格吸附", "斜向拖动按钮后松手，调整 Grid size，再试一次。", "按钮按网格步长移动，松手后停在新的格点。"],
        en: ["Snap to grid", "Drag diagonally, release, change Grid size and try again.", "Movement advances in grid increments and the button stays at its snapped position after release."],
        variants: [
          ["react-draggable-modifiers--snap-modifier-example", "网格吸附", "Snap to grid"],
        ],
      },
    ],
  },
  {
    title: "排序方式", english: "Sorting behaviors",
    items: [
      {
        id: "sortable-handles",
        zh: ["用手柄调整条目顺序", "抓住条目右侧的手柄换位，再切换横排或网格布局。", "拖动手柄移动整项，松手后编号保留新顺序。"],
        en: ["Sorting with handles", "Reorder items by the handle, then try the horizontal and grid layouts.", "Moving a handle moves its item and dropping commits the new order."],
        variants: [
          ["react-sortable-vertical-list--with-drag-handle", "纵向列表", "Vertical list"],
          ["react-sortable-horizontal-list--drag-handle", "横向列表", "Horizontal list"],
          ["react-sortable-grid--drag-handle", "网格", "Grid"],
        ],
      },
      {
        id: "sortable-links",
        zh: ["拖动链接调整顺序", "从链接标题或地址开始拖动，将它放到另一条链接的位置。", "拖动结束后链接顺序改变，标题和地址一起移动。"],
        en: ["Sorting links", "Drag from the title or address of a link onto another link.", "Releasing reorders the links with each title and address kept together."],
        variants: [
          ["react-sortable-vertical-list--anchor-elements", "链接", "Anchor elements"],
        ],
      },
      {
        id: "variable-size",
        zh: ["不等尺寸与动态尺寸排序", "拖动不同高度或宽度的条目，再尝试网格里的跨格卡片。比较高度随条目或随位置变化的结果。", "不同尺寸的条目都能换位，按位置设定高度的条目会在换位时改变高度。"],
        en: ["Variable and dynamic item sizes", "Reorder uneven rows, unequal-width cards and spanning grid tiles. Compare item-based and position-based heights.", "Items of different sizes reorder, and position-based heights change as items switch slots."],
        variants: [
          ["react-sortable-vertical-list--variable-heights", "按条目设定高度", "Variable heights"],
          ["react-sortable-vertical-list--dynamic-heights", "按位置设定高度", "Dynamic heights"],
          ["react-sortable-horizontal-list--variable-widths", "不同宽度", "Variable widths"],
          ["react-sortable-grid--variable-sizes", "跨格卡片", "Variable sizes"],
        ],
      },
      {
        id: "disabled-items",
        zh: ["列表中的禁用项", "尝试拖动编号 2，再拖动编号 1。", "禁用项无法拿起，可用项仍能发起排序。"],
        en: ["Disabled sortable items", "Try dragging item 2, then drag item 1.", "A disabled item cannot initiate a drag while enabled items can still be reordered."],
        variants: [
          ["react-sortable-vertical-list--disabled-items", "禁用项", "Disabled items"],
        ],
      },
      {
        id: "rtl",
        zh: ["从右向左排序", "在从右向左排列的卡片或分栏中，沿水平方向拖动一个条目。", "编号从右侧开始排列，松手后按新位置显示。"],
        en: ["Right-to-left sorting", "Move an item horizontally in the right-to-left list or board.", "Items start at the right and their order updates at the drop position."],
        variants: [
          ["react-sortable-horizontal-list--right-to-left", "横向列表", "Horizontal list"],
          ["react-sortable-multiple-lists--right-to-left", "多列", "Multiple lists"],
        ],
      },
    ],
  },
  {
    title: "拖动反馈", english: "Drag feedback",
    items: [
      {
        id: "clone-feedback",
        zh: ["克隆反馈与输入方式", "切换布局并拿起条目；在动态反馈示例中，分别用指针和空格键拿起同一项。", "克隆模式保留源位置的反馈，动态模式按键盘或指针选择反馈方式。"],
        en: ["Clone and input-dependent feedback", "Pick up an item in each layout. In dynamic mode, compare pointer pickup with the Space key.", "Clone mode retains feedback at the source position. Dynamic mode chooses feedback based on the input device."],
        variants: [
          ["react-sortable-vertical-list--dynamic-feedback", "按输入方式切换", "Dynamic feedback"],
          ["react-sortable-vertical-list--clone", "纵向克隆", "Vertical list"],
          ["react-sortable-horizontal-list--clone", "横向克隆", "Horizontal list"],
          ["react-sortable-grid--clone", "网格克隆", "Grid"],
        ],
      },
      {
        id: "sort-transition",
        zh: ["排序时的让位动画", "拖动同一项越过相邻项，对比弹性缓动与关闭过渡。", "两种模式都能换位，相邻项到达新位置的过程不同。"],
        en: ["Reordering transitions", "Drag past a neighbor with the spring-like easing and again with transitions disabled.", "Both modes reorder items, but neighboring items reach their new positions differently."],
        variants: [
          ["react-sortable-vertical-list--custom-transition", "弹性缓动", "Custom transition"],
          ["react-sortable-vertical-list--disabled-transition", "关闭过渡", "Disabled transition"],
        ],
      },
      {
        id: "drag-state",
        zh: ["在拖动时显示条目状态", "勾选 Show drag state，拿起其中一项，再放下。", "拿起的项从 Idle 变为 Dragging，放下后恢复。"],
        en: ["Conditional drag state", "Enable Show drag state, pick up an item, then release it.", "Its status changes from Idle to Dragging and returns on release."],
        variants: [
          ["react-sortable--conditional-state", "状态文字", "Conditional state"],
        ],
      },
      {
        id: "css-layers",
        zh: ["层叠样式下的拖动反馈", "按住蓝边条目，观察抓取时的底色和透明度，再拖到相邻位置。", "拖动状态的样式叠加在基础边框之上，放下后恢复。"],
        en: ["Drag feedback with CSS layers", "Pick up a blue-bordered item, inspect its appearance and drop it by a neighbor.", "The dragging style layers over the base border and clears after release."],
        variants: [
          ["react-sortable-css-layers--basic-setup", "层叠样式", "Basic setup"],
        ],
      },
      {
        id: "collision-debug",
        zh: ["观察拖动碰撞检测", "拿起条目，慢慢跨过相邻目标。切换列表、网格和多列表观察调试标记。", "拖动时出现调试图形，随指针及候选目标变化。"],
        en: ["Inspecting collision detection", "Move an item slowly across neighboring targets. Switch between lists, grid and board.", "Debug geometry appears during the drag and tracks the operation and its targets."],
        variants: [
          ["react-sortable-vertical-list--debug", "纵向列表", "Vertical list"],
          ["react-sortable-horizontal-list--debug", "横向列表", "Horizontal list"],
          ["react-sortable-grid--debug", "网格", "Grid"],
          ["react-sortable-multiple-lists--debug", "多列", "Multiple lists"],
        ],
      },
    ],
  },
  {
    title: "滚动与定位", english: "Scrolling and positioning",
    items: [
      {
        id: "nested-scroll",
        zh: ["嵌套滚动区内排序", "在内层列表滚动后拖动条目，再切换横向滚动示例。", "内层容器有独立滚动位置，滚动后仍能在可见条目间排序。"],
        en: ["Sorting inside nested scroll areas", "Scroll the inner list before reordering, then try the horizontal example.", "The inner container has its own scroll position and visible items remain sortable after scrolling."],
        variants: [
          ["react-sortable-vertical-list--nested-scroll", "纵向滚动", "Vertical list"],
          ["react-sortable-horizontal-list--nested-scroll", "横向滚动", "Horizontal list"],
        ],
      },
      {
        id: "auto-scroll",
        zh: ["拖到边缘触发自动滚动", "抓住条目停在视口下边缘，比较加速滚动与关闭自动滚动。", "加速模式继续露出后续条目，关闭后停留在当前滚动位置。"],
        en: ["Edge-triggered auto-scroll", "Hold an item near the lower edge and compare accelerated scrolling with auto-scroll disabled.", "The accelerated mode reveals later items while the disabled mode holds the current scroll position."],
        variants: [
          ["react-sortable-vertical-list--auto-scroll-custom-speed", "加速滚动", "Auto-scroll custom speed"],
          ["react-sortable-vertical-list--auto-scroll-disabled", "关闭自动滚动", "Auto-scroll disabled"],
        ],
      },
      {
        id: "virtual-list",
        zh: ["千项虚拟列表排序", "滚动到更靠后的编号，抓住可见项的手柄换位，再滚回检查。", "列表按需渲染可见区域，滚动后仍能调整条目顺序。"],
        en: ["Sorting a virtualized list", "Scroll to later numbers, reorder visible items by their handles and scroll back.", "Only a window of the thousand items is mounted, and items remain sortable after scrolling."],
        variants: [
          ["react-sortable-virtualized--react-window", "react-window", "react-window"],
          ["react-sortable-virtualized--react-virtual", "TanStack Virtual", "react-virtual"],
          ["react-sortable-virtualized--react-tiny-virtual-list", "react-tiny-virtual-list", "react-tiny-virtual-list"],
        ],
      },
      {
        id: "transformed-list",
        zh: ["变换定位的列表排序", "将绝对定位的条目拖过相邻项，切换是否使用拖动浮层。", "已有的纵向位移与拖动位移能叠加，放下后编号落在新行。"],
        en: ["Sorting transformed items", "Reorder absolutely positioned rows with and without a drag overlay.", "Drag movement accounts for the original translation and the item lands on its new row."],
        variants: [
          ["react-sortable-transformed--without-overlay", "原元素", "Without overlay"],
          ["react-sortable-transformed--with-overlay", "使用浮层", "With overlay"],
        ],
      },
    ],
  },
  {
    title: "结构化内容与跨容器拖放", english: "Structured content and cross-container sorting",
    items: [
      {
        id: "multiple-lists",
        zh: ["跨列表移动与整列换位", "把一项拖到另一列或空列，再用列标题的手柄移动整列。切换布局体验可滚动列与网格。", "跨列放下后，原列减少一项，目标列增加同一项；整列移动时保留列内顺序。"],
        en: ["Moving items and entire columns", "Move an item to another or empty column, then move a whole column by its header handle. Try the grid and scrollable layouts.", "The item changes columns exactly once, and moving a column preserves its contents and order."],
        variants: [
          ["react-sortable-multiple-lists--example", "横排分栏", "Horizontal board"],
          ["react-sortable-multiple-lists--hero", "三列与空列", "Three columns"],
          ["react-sortable-multiple-lists--scrollable", "列内滚动", "Scrollable containers"],
          ["react-sortable-multiple-lists--grid", "网格", "Grid"],
          ["react-sortable-multiple-lists--vertical-setup", "纵向分栏", "Vertical"],
          ["react-sortable-multiple-lists--vertical-scrollable", "纵向分栏与滚动", "Vertical & scrollable"],
        ],
      },
      {
        id: "iframe-lists",
        zh: ["跨 iframe 移动条目", "把 Host 列表里的一项拖到 Iframe 列表，再试缩放后的子窗口。", "条目可跨文档放置，缩放时指针位置仍能命中目标。"],
        en: ["Moving items across an iframe", "Drag a Host item into the Iframe list and repeat with the scaled frame.", "The item moves across documents and the target remains reachable in the scaled frame."],
        variants: [
          ["react-sortable-iframe--iframe", "原始尺寸", "Iframe"],
          ["react-sortable-iframe--iframe-transformed", "缩放窗口", "Transformed Iframe"],
        ],
      },
      {
        id: "sortable-table",
        zh: ["分别调整表格行与列", "拖动行首手柄换行，再拖动表头交换两列。", "行换位时该行数据一起移动，列换位时整列单元格跟随表头。"],
        en: ["Reordering table rows and columns", "Move a row by its leading handle, then drag a header across another column.", "Row values move together and every cell follows its column header."],
        variants: [
          ["react-sortable-table--example", "原生表格", "HTML table"],
          ["react-sortable-table--tanstack-table", "TanStack Table", "Tanstack Table"],
        ],
      },
      {
        id: "sortable-tree",
        zh: ["树形目录的顺序与缩进", "用手柄上下移动节点，并横向拖过一个缩进层级。拿起带子项的节点观察子树。", "上下移动改变顺序，水平位移改变可放置的层级，父节点移动时保留子树。"],
        en: ["Reordering and reparenting a tree", "Drag a node vertically by its handle, then sideways by one indentation level. Try a parent with children.", "Vertical movement changes order, horizontal movement projects a new depth, and a parent keeps its descendants."],
        variants: [
          ["react-sortable-tree--example", "树形目录", "Example"],
        ],
      },
    ],
  },
];

export const officialStorybook = "https://5fc05e08a4a65d0021ae0bf2-gwtovjhkuz.chromatic.com/";
export const storyCases = new Map(storyGroups.flatMap(group => group.items.map(item => [item.id, item])));
export const englishStoryCopy = Object.fromEntries(Array.from(storyCases, ([id, item]) => {
  const [title, tip, criterion] = item.en;
  return [id, {title, tip, criterion}];
}));
