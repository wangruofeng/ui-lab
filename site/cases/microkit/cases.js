export const collection = {
  id: "microkit",
  title: "MicroKit UI",
  type: "参考项目",
  author: "Henrique Barone",
  url: "https://microkit.co/",
  artwork: {
    kind: "logo",
    src: "./assets/source-art/microkit.png"
  },
  description: "观察操作确认、任务状态、数值输入与菜单切换的细节。",
  categories: [
    {
      title: "按钮与数值输入",
      items: [
        {
          id: "fuse-undo-button",
          title: "沿按钮边缘倒计时撤销归档",
          tip: "点击 Archive，沿按钮边缘观察剩余时间。悬停会暂停计时，离开后继续。",
          criterion: "点击 Undo 或等五秒让倒计时结束，按钮均恢复 Archive。用 Tab 聚焦 Undo 时倒计时也会暂停。",
          reference: "https://microkit.co/components/fuse-undo-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/fuse-undo-button",
          outline: []
        },
        {
          id: "scrub-number-field",
          title: "拖动或键入精确数值",
          tip: "从 48 开始横拖修改数值。按住 Shift 加大步长，按住 Alt 微调，单击则切到键入。",
          criterion: "拖动不能越过 0 和 100。键入后按 Enter 提交，按 Escape 放弃修改，方向键可微调。",
          reference: "https://microkit.co/components/scrub-number-field",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/scrub-number-field",
          outline: []
        },
        {
          id: "rolling-number-stepper",
          title: "按数量方向滚动票数",
          tip: "用加减按钮调整 Tickets，按住可连续改变数量。",
          criterion: "增加和减少时数字沿相反方向切换，到达边界后对应按钮失效。",
          reference: "https://microkit.co/components/rolling-number-stepper",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/rolling-number-stepper",
          outline: []
        },
        {
          id: "hold-to-delete-button",
          title: "长按删除与提前取消",
          tip: "按住删除按钮，先提前松开，再完整按住一次。",
          criterion: "提前松手清空进度，持续 1.6 秒才显示删除完成。",
          reference: "https://microkit.co/components/hold-to-delete-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/hold-to-delete-button",
          outline: []
        },
        {
          id: "secure-purchase-button",
          title: "购买按钮的处理与完成状态",
          tip: "点击购买按钮，等待像素波纹播放完毕。",
          criterion: "处理中显示加载动效，成功后显示盾牌，最后恢复可点击状态。",
          reference: "https://microkit.co/components/secure-purchase-button",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/secure-purchase-button",
          outline: []
        },
        {
          id: "autosave-status",
          title: "输入停顿后的自动保存",
          tip: "编辑标题，停顿一秒，在保存途中再次输入。",
          criterion: "停笔 700 毫秒后显示保存中，再过 900 毫秒显示成功。再次输入会打断计时。仅模拟保存。",
          reference: "https://microkit.co/components/autosave-status",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/autosave-status",
          outline: []
        },
        {
          id: "shake-error-field",
          title: "就地纠正邮箱格式",
          tip: "提交 abc，再改为 a@example.com 并重新提交。",
          criterion: "错误时输入框摇动，继续编辑会清除提示。有效格式触发短暂的成功状态，随后可重试。仅作本地演示。",
          reference: "https://microkit.co/components/shake-error-field",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/shake-error-field",
          outline: []
        },
        {
          id: "password-strength-field",
          title: "逐项点亮输入条件",
          tip: "用示例文字 Test1234 试填，再添加感叹号，切换可见性。请勿输入真实密码。",
          criterion: "长度、数字、大写字母和符号四项分别反馈。显隐切换保留输入和已满足的条件。",
          reference: "https://microkit.co/components/password-strength-field",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/password-strength-field",
          outline: []
        },
        {
          id: "focus-input",
          title: "项目名输入框的焦点反馈",
          tip: "点击 Project name 并输入文字，然后移出焦点。",
          criterion: "外框在聚焦时强调，失焦后文字保留，再按 Tab 可返回。",
          reference: "https://github.com/henriquegpb/microkit/blob/0afe639b2d9bb2c16220964e8a9f865f1a81111b/components/interactions/focus-input/component.tsx",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/focus-input",
          outline: []
        }
      ]
    },
    {
      title: "任务与导航",
      items: [
        {
          id: "upload-dropzone",
          title: "拖放文件与模拟上传",
          tip: "拖入或点选一个测试文件，在进度结束前移除，再选一次。",
          criterion: "拖入时提示改变，选中后显示文件名和进度。移除可重选，完成时显示对勾。文件留在浏览器中。",
          reference: "https://microkit.co/components/upload-dropzone",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/upload-dropzone",
          outline: []
        },
        {
          id: "stacking-toasts",
          title: "堆叠通知与单条移除",
          tip: "连续触发三次，移入通知堆，再单独关闭其中一条。",
          criterion: "通知展开后可以逐条查看，移除一条时其余通知补位。移开后恢复计时。",
          reference: "https://microkit.co/components/stacking-toasts",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/stacking-toasts",
          outline: []
        },
        {
          id: "drag-reorder-list",
          title: "键盘排序与取消落位",
          tip: "聚焦任务手柄，按空格提起，用方向键移动。先按 Esc 取消，再试一次并用空格确认。",
          criterion: "取消恢复原顺序，确认后焦点跟随移动的任务，也可拖动手柄排序。",
          reference: "https://microkit.co/components/drag-reorder-list",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/drag-reorder-list",
          outline: []
        },
        {
          id: "skeleton-reveal",
          title: "卡片骨架过渡到真实内容",
          tip: "点击 Reload，观察头像、姓名和三组数据怎样从占位块中出现。",
          criterion: "加载约 1.4 秒后显示资料，卡片外框保持原位，再次点击可以重播。",
          reference: "https://microkit.co/components/skeleton-reveal",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/skeleton-reveal",
          outline: []
        },
        {
          id: "notification-badge-bell",
          title: "未读角标递增与清零",
          tip: "等待下一条通知，点击铃铛清空，再观察下一次提醒。",
          criterion: "每隔三秒模拟一条通知。清空时角标收起，下一条从 1 重新出现。",
          reference: "https://microkit.co/components/notification-badge-bell",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/notification-badge-bell",
          outline: []
        },
        {
          id: "squish-toggle-switch",
          title: "按住开关预览切换",
          tip: "按住滑钮暂不松开，再释放。聚焦后也可长按空格。",
          criterion: "按住时滑钮变宽但状态不变，释放时切换状态并恢复宽度。",
          reference: "https://microkit.co/components/squish-toggle-switch",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/squish-toggle-switch",
          outline: []
        },
        {
          id: "expanding-icon-tabs",
          title: "选中图标展开文字",
          tip: "点击不同图标，用左右键移动焦点，按回车选择，再按 Esc 收起。",
          criterion: "只有选中的图标展开文字，焦点移动不会自动改变选择。再次点击同一项也能收起。",
          reference: "https://microkit.co/components/expanding-icon-tabs",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/expanding-icon-tabs",
          outline: []
        },
        {
          id: "hover-glide-cards",
          title: "卡片之间滑动的高亮",
          tip: "把指针从日历移到邮件，再斜向移到文件卡片。",
          criterion: "高亮在卡片间移动，经过间隙时被卡片轮廓裁切。移出后高亮消失。",
          reference: "https://microkit.co/components/hover-glide-cards",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/hover-glide-cards",
          outline: []
        },
        {
          id: "bounce-checkbox",
          title: "复选框与文字划线联动",
          tip: "点击发布清单中的复选框，再取消勾选。",
          criterion: "方框填色、对勾和文字划线依次出现，第二项可独立操作。",
          reference: "https://microkit.co/components/bounce-checkbox",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/bounce-checkbox",
          outline: []
        },
        {
          id: "progress-ring-check",
          title: "用进度环区分任务状态",
          tip: "点击三行任务中的一行，观察环形图标如何切换。",
          criterion: "各行状态独立，虚线、进度弧及完成标记随该行变化。",
          reference: "https://microkit.co/components/progress-ring-check",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/progress-ring-check",
          outline: []
        },
        {
          id: "sliding-content-tabs",
          title: "切换带内容的活动标签",
          tip: "在 Audience、Reactions 和 Saved 间切换。",
          criterion: "选中背景和正文一同过渡，再次返回可读到原标签对应的数据。",
          reference: "https://microkit.co/components/sliding-content-tabs",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/sliding-content-tabs",
          outline: []
        },
        {
          id: "blur-glide-menu",
          title: "带搜索的多级滑动菜单",
          tip: "进入一个带箭头的子菜单，使用搜索再返回上一层。",
          criterion: "切换层级时面板调整高度并滑动，Escape 可以返回或关闭。",
          reference: "https://microkit.co/components/blur-glide-menu",
          kind: "interactive",
          demo: "embedded-case",
          variant: "microkit/blur-glide-menu",
          outline: []
        }
      ]
    }
  ]
};

export const sourceEn = ["MicroKit UI", "Explore action feedback, task states, inputs and navigating menus.", ["Actions and numeric inputs", "Tasks and navigation"]];

export const copyEn = {
  "drag-reorder-list": {
    title: "Reorder tasks or cancel a move",
    tip: "Focus a handle, press Space and move with the arrow keys. Cancel with Escape, then repeat and drop with Space.",
    criterion: "Cancel restores the order. Focus follows the task after a drop. Handles also support dragging."
  },
  "stacking-toasts": {
    title: "Expand and dismiss stacked notifications",
    tip: "Trigger three notifications, hover over the stack and dismiss one.",
    criterion: "The stack expands and remaining notices close the gap. Leaving resumes the timer."
  },
  "upload-dropzone": {
    title: "Drop a file and preview upload progress",
    tip: "Drop or choose a sample file, remove it mid-progress and choose it again.",
    criterion: "The drop hint changes, the file name appears and progress ends in a check. Files stay in the browser."
  },
  "password-strength-field": {
    title: "Check input requirements as you type",
    tip: "Use sample text Test1234, append an exclamation mark and toggle visibility. Avoid real passwords.",
    criterion: "Length, digits, uppercase letters and symbols update independently. Visibility preserves the input and its indicators."
  },
  "shake-error-field": {
    title: "Recover from an invalid email",
    tip: "Submit abc, then try a@example.com.",
    criterion: "An invalid address shakes the field. Editing clears the warning. A valid address shows a temporary local confirmation."
  },
  "autosave-status": {
    title: "Debounce an autosave indicator",
    tip: "Edit the title, pause for a second and type again while saving.",
    criterion: "Saving starts after 700 ms of inactivity and finishes 900 ms later. Typing interrupts this simulated save."
  },
  "fuse-undo-button": {
    title: "Undo an archive before the fuse runs out",
    tip: "Click Archive and watch the remaining time along the edge. Hover to pause the fuse and move away to resume.",
    criterion: "Undo or let the five-second fuse expire to return to Archive. Tabbing to Undo also pauses the timer."
  },
  "scrub-number-field": {
    title: "Drag or type an exact number",
    tip: "Drag horizontally from 48. Hold Shift for coarse steps or Alt for fine steps, or click to type.",
    criterion: "Dragging stays between 0 and 100. Enter commits typed input, Escape discards it and the arrow keys nudge the value."
  },
  "rolling-number-stepper": {
    title: "Roll ticket digits in the direction of change",
    tip: "Click or hold either ticket button.",
    criterion: "Digits move in opposite directions for increments and decrements, with limits at either end."
  },
  "hold-to-delete-button": {
    title: "Hold to delete or release to cancel",
    tip: "Release early on one attempt, then hold through the fill.",
    criterion: "An early release cancels. A 1.6-second hold reaches the completion mark."
  },
  "secure-purchase-button": {
    title: "Follow a purchase through processing",
    tip: "Press the purchase button and wait for the pixel wave.",
    criterion: "Processing gives way to a shield before the action resets."
  },
  "focus-input": {
    title: "Focus a project name field",
    tip: "Click Project name, type a value, then move focus away.",
    criterion: "The focus treatment clears on blur while preserving the typed name."
  },
  "skeleton-reveal": {
    title: "Reveal a profile from a skeleton",
    tip: "Click Reload and follow the avatar, name and statistics.",
    criterion: "The profile replaces its placeholders after about 1.4 seconds without shifting the card. Reload repeats the transition."
  },
  "notification-badge-bell": {
    title: "Clear and restore a notification badge",
    tip: "Wait for an alert, click the bell and wait again.",
    criterion: "Simulated alerts arrive every three seconds. Clearing hides the badge and the next alert brings it back at one."
  },
  "squish-toggle-switch": {
    title: "Compress a switch before toggling",
    tip: "Hold the switch before releasing it. Try holding Space with focus on the switch.",
    criterion: "The thumb widens during the press. The state changes only on release as the thumb returns to its normal width."
  },
  "expanding-icon-tabs": {
    title: "Expand the selected icon label",
    tip: "Select an icon, move focus with arrow keys, press Enter and then Escape.",
    criterion: "Only the selected label expands. Moving focus preserves the selection. Clicking the same item collapses it."
  },
  "hover-glide-cards": {
    title: "Slide a highlight between cards",
    tip: "Move from Calendar to Mail and then diagonally to Files.",
    criterion: "The highlight travels through a mask shaped like the cards, skipping their gaps. Leaving the group hides it."
  },
  "bounce-checkbox": {
    title: "Coordinate a checkbox with its strike-through",
    tip: "Toggle either release task.",
    criterion: "The fill, check mark and strike-through animate together and each task remains independent."
  },
  "progress-ring-check": {
    title: "Cycle a task through ring states",
    tip: "Click any of the three tasks.",
    criterion: "Only that row changes between its dashed ring, progress arc and terminal state."
  },
  "sliding-content-tabs": {
    title: "Slide between activity panels",
    tip: "Switch between Audience, Reactions and Saved.",
    criterion: "The active indicator and panel text follow the selected activity."
  },
  "blur-glide-menu": {
    title: "Navigate a searchable nested menu",
    tip: "Open a submenu, filter its choices and go back.",
    criterion: "The panel slides and adjusts its height. Escape backs out or dismisses it."
  }
};
