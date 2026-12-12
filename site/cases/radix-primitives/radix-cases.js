export const radixCategories = [
  {
    "title": "键盘导航",
    "items": [
      {
        "id": "toolbar",
        "title": "Toolbar · 键盘操作格式工具栏",
        "tip": "Tab 进入工具栏，用左右方向键移动焦点，空格切换粗体、斜体或对齐方式。",
        "criterion": "移动焦点保留原选择；粗体与斜体可并用，不同对齐方式互斥。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/toolbar",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "toolbar"
      },
      {
        "id": "context-menu",
        "title": "Context Menu · 从指针位置打开菜单",
        "tip": "在虚线区域不同位置右键打开菜单，勾选 Show Full URLs，再重新打开。",
        "criterion": "菜单跟随触发位置并避开边界，复选项保留状态。按 Esc 收起。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/context-menu",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "context-menu"
      },
      {
        "id": "dropdown-menu",
        "title": "Dropdown Menu · 在菜单里切换用户",
        "tip": "打开菜单，在 People 下选择 Colm Tuite，再打开并切换到 Pedro Duarte。",
        "criterion": "同一时刻只有一人带圆点。用键盘打开 More Tools 后可按左键返回上级。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/dropdown-menu",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "dropdown-menu"
      },
      {
        "id": "menubar",
        "title": "Menubar · 跨菜单导航",
        "tip": "打开 File，用方向键切换到 Edit，或在 File 的 Share 项进入子菜单。",
        "criterion": "左右键跨顶层菜单，进入 Share 后按左键回到父项，Esc 收起菜单。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/menubar",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "menubar"
      },
      {
        "id": "tabs",
        "title": "Tabs · 用方向键切换账户面板",
        "tip": "聚焦 Account，按右方向键切换至 Password，再按左方向键返回。",
        "criterion": "焦点与选中标签同步移动，下方只显示当前标签对应的表单。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/tabs",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "tabs"
      },
      {
        "id": "navigation-menu",
        "title": "Navigation Menu · 切换导航面板",
        "tip": "将指针从 Learn 移至 Overview，再按 Esc 收起。",
        "criterion": "同一视口按方向切换两组链接，指示器跟随当前入口。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/navigation-menu",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "navigation-menu"
      },
      {
        "id": "toggle-group",
        "title": "Toggle Group · 可取消的互斥对齐",
        "tip": "再次点击已选中的居中按钮，清空选择。用方向键移到另一项，再按空格选中。",
        "criterion": "组内可以没有选中项。方向键只移动焦点，激活另一个按钮时才改变选择。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/toggle-group",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "toggle-group"
      }
    ]
  },
  {
    "title": "浮层与反馈",
    "items": [
      {
        "id": "toast",
        "title": "Toast · 通知跟手滑动与回弹",
        "tip": "点击 Add to calendar，向右短拖通知后松手，再试一次长拖。",
        "criterion": "短拖后通知回到原位，超过阈值后沿拖动方向滑出。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/toast#animating-swipe-gesture",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "toast"
      },
      {
        "id": "popover",
        "title": "Popover · 边缘避碰与方向动画",
        "tip": "打开尺寸面板，关闭后在紫色区域向下滚动，再次打开同一按钮。",
        "criterion": "按钮靠近下边缘时浮层向上展开，靠近上边缘时向下展开，箭头始终指向按钮。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/popover#collision-aware-animations",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "popover"
      },
      {
        "id": "alert-dialog",
        "title": "Alert Dialog · 确认操作与焦点返回",
        "tip": "打开 Delete account，观察默认焦点，再用 Tab 切换操作，按 Esc 退出。",
        "criterion": "打开后 Cancel 获得焦点，Tab 在对话框内循环，关闭后焦点回到触发按钮。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/alert-dialog",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "alert-dialog"
      },
      {
        "id": "dialog",
        "title": "Dialog · 在弹窗中编辑资料",
        "tip": "打开 Edit profile，编辑姓名和用户名，按 Save changes 关闭。",
        "criterion": "打开时焦点进入姓名字段，关闭后回到入口。重新打开显示官方示例的初始资料。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/dialog",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "dialog"
      },
      {
        "id": "hover-card",
        "title": "Hover Card · 移入资料卡保持展开",
        "tip": "把指针停在头像上，等资料卡出现后移到卡片内，再移出两者。",
        "criterion": "短暂经过不会立刻弹出。移到卡片内可继续阅读，离开后自动收起。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/hover-card",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "hover-card"
      },
      {
        "id": "tooltip",
        "title": "Tooltip · 悬停与键盘提示",
        "tip": "将指针停在加号上等待提示，再移开；用 Tab 聚焦按钮，按 Esc 收起提示。",
        "criterion": "悬停和键盘聚焦都能显示 Add to library，按 Esc 收起时按钮保留焦点。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/tooltip",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "tooltip"
      },
      {
        "id": "progress",
        "title": "Progress · 从 13% 过渡到 66%",
        "tip": "打开或刷新页面，观察进度条从初始位置向前推进。",
        "criterion": "初始值为 13，半秒后更新为 66，白色填充平滑移动到对应位置。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/progress",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "progress"
      }
    ]
  },
  {
    "title": "表单状态",
    "items": [
      {
        "id": "checkbox",
        "title": "Checkbox · 选中与未选中",
        "tip": "点击复选框或条款文字切换状态，也可以聚焦复选框后按空格。",
        "criterion": "选中时显示居中的勾号，未选中时显示空框。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/checkbox",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "checkbox"
      },
      {
        "id": "form",
        "title": "Form · 区分必填与格式错误",
        "tip": "点击 Post question，再输入格式错误的邮箱并重新提交，最后修正邮箱。",
        "criterion": "空邮箱与无效邮箱分别显示对应提示，问题字段独立校验。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/form",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "form"
      },
      {
        "id": "radio-group",
        "title": "Radio Group · 用方向键选择显示密度",
        "tip": "聚焦 Default，按下方向键切换到 Comfortable，再点击 Compact 标签。",
        "criterion": "焦点移动时同步选中对应密度，三个选项始终只有一个被选中。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/radio-group",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "radio-group"
      },
      {
        "id": "select",
        "title": "Select · 分组选择与键入定位",
        "tip": "打开 Food 菜单，键入 br 定位 Broccoli，再按下方向键并回车选择。",
        "criterion": "方向键跳过禁用的 Carrot，确认后按钮显示 Courgette。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/select",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "select"
      },
      {
        "id": "password-toggle-field",
        "title": "Password Toggle Field · 显示与隐藏密码",
        "tip": "输入一段示例文字，点击眼睛图标查看，再用键盘隐藏。",
        "criterion": "明文和遮蔽显示之间切换时，输入值保持一致。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/password-toggle-field",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "password-toggle-field"
      },
      {
        "id": "switch",
        "title": "Switch · 切换飞行模式",
        "tip": "点击 Airplane mode 标签，再聚焦开关并按空格。",
        "criterion": "点击标签会开启开关，滑块移到另一端；按空格后状态与滑块位置一起复原。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/switch",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "switch"
      },
      {
        "id": "one-time-password-field",
        "title": "One-Time Password Field · 分格输入与整串粘贴",
        "tip": "在第一格输入数字，观察焦点前移。清空后，在第一格粘贴六位示例码。",
        "criterion": "数字分配到六个独立输入格，完整验证码同步到隐藏输入。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/one-time-password-field",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "one-time-password-field"
      }
    ]
  },
  {
    "title": "内容浏览",
    "items": [
      {
        "id": "scroll-area",
        "title": "Scroll Area · 拖动滚动条浏览版本标签",
        "tip": "在版本列表内滚动，或将指针移入列表，拖动右侧滑块到底部。",
        "criterion": "列表从 beta.50 滚至 beta.1，滑块位置随内容同步更新。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/scroll-area",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "scroll-area"
      },
      {
        "id": "accordion",
        "title": "Accordion · 单项展开与键盘导航",
        "tip": "用方向键移到第二个问题，再按回车展开；再次按回车收起。",
        "criterion": "切换问题时关闭上一项；当前问题也可以单独收起。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/accordion",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "accordion"
      },
      {
        "id": "collapsible",
        "title": "Collapsible · 保留首项，展开其余收藏",
        "tip": "点击右侧按钮展开收藏的仓库，再按空格收起。",
        "criterion": "第一条仓库记录始终可见，另外两条随按钮展开和收起。",
        "reference": "https://www.radix-ui.com/primitives/docs/components/collapsible",
        "outline": [],
        "kind": "interactive",
        "demo": "radix",
        "variant": "collapsible"
      }
    ]
  }
];
