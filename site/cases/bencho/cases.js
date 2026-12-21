export const collection = {
  id: "bencho",
  title: "Bencho",
  type: "参考项目",
  author: "Bencho",
  url: "https://bencho.dev/",
  artwork: {
    kind: "logo",
    src: "./assets/source-art/bencho.png"
  },
  description: "用公开示例体验手势、输入、数据读数与音频编辑。",
  categories: [
    {
      title: "音频编辑",
      items: [
        {
          id: "audio-trim",
          title: "裁剪并导出语音选段",
          tip: "拖动波形两侧的橙色把手，点击播放试听框内语音。",
          criterion: "松手靠近停顿时边界吸附。Save 将当前选段导出为 WAV，可再次调整和保存。",
          reference: "https://bencho.dev/blocks/wave-trim",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/audio-trim",
          outline: []
        },
        {
          id: "voice-note",
          title: "按住记录语音波形",
          tip: "按住语音按钮一秒再松手，或按住后向左滑动取消。",
          criterion: "保留的模拟波形可重放、拖动进度或丢弃，无需麦克风。",
          reference: "https://bencho.dev/blocks/voice-note",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/voice-note",
          outline: []
        }
      ]
    },
    {
      title: "输入与确认",
      items: [
        {
          id: "signature",
          title: "签名笔迹与倒放清除",
          tip: "在签名框内快慢交替地书写，再点击 Clear。",
          criterion: "快速笔画变细，清除从最后一笔倒退，结束后可重新落笔。",
          reference: "https://bencho.dev/blocks/signature",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/signature",
          outline: []
        },
        {
          id: "time-scrubber",
          title: "用惯性刻度尺选择时间",
          tip: "拖动时间尺，快速甩动后观察停止的位置。",
          criterion: "松手后读数落在设定的分钟刻度，切换 12h 与 24h 可比较相同时间。",
          reference: "https://bencho.dev/blocks/time-scrubber",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/time-scrubber",
          outline: []
        },
        {
          id: "one-time-code",
          title: "四格验证码的接受与拒绝",
          tip: "在分格输入框内输入数字，也可以粘贴完整验证码。",
          criterion: "填满后显示验证结果。切换 Answer 可比较成功和拒绝反馈。",
          reference: "https://bencho.dev/blocks/one-time-code",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/one-time-code",
          outline: []
        },
        {
          id: "slide-confirm",
          title: "滑过阈值确认操作",
          tip: "拖动把手，分别在轨道前段和接近末端处松开。",
          criterion: "短拖恢复起点，越过阈值后把手完成剩余行程并显示确认。",
          reference: "https://bencho.dev/blocks/slide-confirm",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/slide-confirm",
          outline: []
        }
      ]
    },
    {
      title: "菜单、清单与数据",
      items: [
        {
          id: "liq-create",
          title: "从胶囊展开创建菜单",
          tip: "按下创建按钮，让图标和选项从原按钮展开。",
          criterion: "选择一种项目后菜单收起，再次按下可重新展开。",
          reference: "https://bencho.dev/blocks/liq-create",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/liq-create",
          outline: []
        },
        {
          id: "checklist",
          title: "带划线反馈的任务清单",
          tip: "点击清单中的任务，再点一次取消勾选。",
          criterion: "勾选框填色、出现对勾，文字随后出现删除线，撤销时恢复。",
          reference: "https://bencho.dev/blocks/checklist",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/checklist",
          outline: []
        },
        {
          id: "budget-donut",
          title: "在立体和俯视预算环图间切换",
          tip: "点选 Housing，切换 Flat 和 3D，再点击圆心查看总额。",
          criterion: "总额从 $359 滚动到 $144，选中扇区抬起，其余变灰。切换视角时保留选择。再次点选或点击圆心恢复总额。",
          reference: "https://bencho.dev/blocks/budget-donut",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/budget-donut",
          outline: []
        },
        {
          id: "stacked-bars",
          title: "按日或周查看堆叠访问量",
          tip: "在堆叠柱之间移动，再切换 Day 和 Week。",
          criterion: "指针所在柱显示分项提示，切换周期后柱形重新生长。",
          reference: "https://bencho.dev/blocks/stacked-bars",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/stacked-bars",
          outline: []
        },
        {
          id: "rolling-counter",
          title: "拖动或长按滚动计数器",
          tip: "点击加减号、按住连续调整，或在数字上纵向拖动。",
          criterion: "数值进位时各位依次滚动，反向操作时滚动方向也反转。",
          reference: "https://bencho.dev/blocks/rolling-counter",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/rolling-counter",
          outline: []
        }
      ]
    },
    {
      title: "指针、形变与状态",
      items: [
        {
          id: "action-node",
          title: "节点卡片的扇形工具栏",
          tip: "移入节点卡片，再移到卡片外。",
          criterion: "四个操作从角落依次展开，离开后收回。按钮只演示位置。",
          reference: "https://bencho.dev/blocks/action-node",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/action-node",
          outline: []
        },
        {
          id: "ascii-wake",
          title: "字符立方体的尾迹",
          tip: "快速划过点阵，再将字形换成 Binary。",
          criterion: "指针经过的区域短暂显出字符，停下后重新聚成点阵。",
          reference: "https://bencho.dev/blocks/ascii-wake",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/ascii-wake",
          outline: []
        },
        {
          id: "aspect",
          title: "画幅比例过渡",
          tip: "在横向和纵向比例之间切换。",
          criterion: "选中项随点击改变，外框宽高平滑过渡到新比例。",
          reference: "https://bencho.dev/blocks/aspect",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/aspect",
          outline: []
        },
        {
          id: "context-meter",
          title: "压缩对话上下文",
          tip: "点击 Compact，再用 Undo 撤销。切换到点阵观察同一组数据。",
          criterion: "对话用量减少，总数和剩余空间一起更新，撤销后还原。",
          reference: "https://bencho.dev/blocks/context-meter",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/context-meter",
          outline: []
        },
        {
          id: "dock",
          title: "停靠栏的邻近放大",
          tip: "沿停靠栏缓慢移动，再点选另一个图标。",
          criterion: "当前图标抬起，相邻项随距离缩放。离开后选中标记保留。",
          reference: "https://bencho.dev/blocks/dock",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/dock",
          outline: []
        },
        {
          id: "emoji-reactions",
          title: "添加与撤销表情反应",
          tip: "打开笑脸面板，选择表情，再点击对应计数。",
          criterion: "表情从面板进入反应列表，再点时撤销自己的反应。",
          reference: "https://bencho.dev/blocks/emoji-reactions",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/emoji-reactions",
          outline: []
        },
        {
          id: "eye-tracker",
          title: "跟随视线的立体表情",
          tip: "沿表情外围绕一圈，再把指针移回中央。",
          criterion: "双眼与外形向指针偏转，回到中心后正视前方。",
          reference: "https://bencho.dev/blocks/eye-tracker",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/eye-tracker",
          outline: []
        },
        {
          id: "heat-word",
          title: "指尖热力图",
          tip: "在灰色图形上移动，点击切换轮廓。",
          criterion: "局部升温显色，离开后逐渐冷却，新轮廓仍能响应移动。",
          reference: "https://bencho.dev/blocks/heat-word",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/heat-word",
          outline: []
        },
        {
          id: "label-input",
          title: "浮动标签与密码显隐",
          tip: "输入文字后移开焦点，再切换 Password，输入示例字符并切换显隐。",
          criterion: "有内容时标签留在上方，显隐操作保留已输入的字符。",
          reference: "https://bencho.dev/blocks/label-input",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/label-input",
          outline: []
        },
        {
          id: "like",
          title: "点赞粒子与滚动计数",
          tip: "点亮爱心再取消，切换 Firework 后重复。",
          criterion: "点赞时粒子散开，计数增加一次，取消后回到原值。",
          reference: "https://bencho.dev/blocks/like",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/like",
          outline: []
        },
        {
          id: "liq-toggle",
          title: "拉伸的液态开关",
          tip: "拖动圆形手柄跨过轨道，再点击开关。",
          criterion: "拖动时圆形拉伸，松开后收回到端点，点击切回另一侧。",
          reference: "https://bencho.dev/blocks/liq-toggle",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/liq-toggle",
          outline: []
        },
        {
          id: "magnet-select",
          title: "磁吸形状单选",
          tip: "在相邻图形间移动并选择新的形状。",
          criterion: "指示器受邻近图形吸引，离开后落在唯一选中项上。",
          reference: "https://bencho.dev/blocks/magnet-select",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/magnet-select",
          outline: []
        },
        {
          id: "palette",
          title: "弹性换色板",
          tip: "生成新配色，再调整色块数。",
          criterion: "色块在形变中换色并回弹，数量在三到五块之间变化。",
          reference: "https://bencho.dev/blocks/palette",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/palette",
          outline: []
        },
        {
          id: "particles",
          title: "扰动与重组点阵",
          tip: "划过圆形点阵，停下后点击。",
          criterion: "附近的粒子让开并弹回，点击后重组成另一种轮廓。",
          reference: "https://bencho.dev/blocks/particles",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/particles",
          outline: []
        },
        {
          id: "picker",
          title: "负责人多选胶囊",
          tip: "展开负责人列表，增选一人，再取消勾选。",
          criterion: "列表的勾选状态与收起后显示的人员同步变化。",
          reference: "https://bencho.dev/blocks/picker",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/picker",
          outline: []
        },
        {
          id: "pull",
          title: "下拉刷新资产曲线",
          tip: "在卡片上向下短拖后放开，再长拖过阈值。",
          criterion: "短拖回弹，长拖松手后显示刷新状态，完成后折线更新。数据为本地模拟。",
          reference: "https://bencho.dev/blocks/pull",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/pull",
          outline: []
        },
        {
          id: "step-player",
          title: "分步播放指示器",
          tip: "点击播放，跳到另一段，再暂停。",
          criterion: "当前圆点变成长条显示进度，切段后长条跟随，暂停时填充停止。",
          reference: "https://bencho.dev/blocks/step-player",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/step-player",
          outline: []
        },
        {
          id: "toast-stack",
          title: "通知堆叠与移除",
          tip: "将指针移入通知堆，关闭其中一条后移出。",
          criterion: "通知展开露出各自的关闭按钮，移除后其余通知补位并重新堆叠。",
          reference: "https://bencho.dev/blocks/toast-stack",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/toast-stack",
          outline: []
        },
        {
          id: "todo-tower",
          title: "抽走待办积木",
          tip: "完成堆叠中间的一项，观察上方几张卡片。",
          criterion: "选中的任务离开，失去支撑的卡片落下，碰撞后重新稳定。",
          reference: "https://bencho.dev/blocks/todo-tower",
          kind: "interactive",
          demo: "embedded-case",
          variant: "bencho/todo-tower",
          outline: []
        }
      ]
    }
  ]
};

export const sourceEn = ["Bencho", "Explore gestures, inputs, data displays and audio editing.", ["Audio editing", "Input and confirmation", "Menus, tasks and data", "Pointer, shape and state"]];

export const copyEn = {
  "audio-trim": {
    title: "Trim and export a voice memo",
    tip: "Drag the amber handles and play the selected speech.",
    criterion: "Release near a pause to snap. Save exports just the selection as a WAV file."
  },
  "voice-note": {
    title: "Hold to capture a simulated voice note",
    tip: "Hold for a second and release, or slide left while holding to cancel.",
    criterion: "Replay, scrub or discard the simulated waveform without microphone access."
  },
  signature: {
    title: "Rewind a handwritten signature",
    tip: "Draw at different speeds and press Clear.",
    criterion: "Fast strokes thin out. Clear unwinds the ink in reverse order before the next signature."
  },
  "time-scrubber": {
    title: "Fling a time ruler",
    tip: "Drag or fling the ruler and watch it settle.",
    criterion: "The time snaps to the configured step. Switch formats to compare the same time."
  },
  "one-time-code": {
    title: "Verify a segmented passcode",
    tip: "Type digits or paste a complete code into the boxes.",
    criterion: "A full code triggers the selected acceptance or rejection response."
  },
  "slide-confirm": {
    title: "Slide past a confirmation threshold",
    tip: "Release the handle early and then near the end of the track.",
    criterion: "An incomplete gesture returns home. Crossing the threshold completes the slide."
  },
  "liq-create": {
    title: "Expand a create menu from a pill",
    tip: "Press the create button to reveal its choices.",
    criterion: "Choose an item to collapse the menu, then open it again."
  },
  checklist: {
    title: "Check off a task in sequence",
    tip: "Toggle individual tasks in the list.",
    criterion: "The box fills, the tick appears and the label is struck through. Toggle again to restore it."
  },
  "budget-donut": {
    title: "Switch a budget donut between 3D and flat views",
    tip: "Select Housing, switch to Flat and back to 3D, then click the center.",
    criterion: "The figure rolls from $359 to $144 as the selected slice rises and its neighbors fade. Keep the selection when switching views. Click it again or click the center to restore the total."
  },
  "stacked-bars": {
    title: "Inspect daily and weekly visits",
    tip: "Move over the stacked bars, then switch from Day to Week.",
    criterion: "The tooltip follows the selected bar and switching periods regrows the chart."
  },
  "rolling-counter": {
    title: "Scrub a rolling counter",
    tip: "Click or hold the plus and minus buttons, or drag the number vertically.",
    criterion: "Digits roll across place values and reverse direction when the count decreases."
  },
  "action-node": {
    title: "Fan out node actions",
    tip: "Enter the card and move back out.",
    criterion: "Four tools unfold from the corner in sequence and retract on leave. Actions are visual only."
  },
  "ascii-wake": {
    title: "Leave an ASCII wake",
    tip: "Sweep across the dots, then select Binary.",
    criterion: "Characters briefly fill the wake and fade back into a field of dots."
  },
  "aspect": {
    title: "Morph an aspect ratio",
    tip: "Switch between portrait and landscape ratios.",
    criterion: "The selected tab changes as the frame eases into the new dimensions."
  },
  "context-meter": {
    title: "Compact a context window",
    tip: "Press Compact, then Undo. Inspect the same data as dots.",
    criterion: "Chat usage shrinks, freeing space and updating the total. Undo restores the allocation."
  },
  "dock": {
    title: "Magnify neighboring dock icons",
    tip: "Cross the dock slowly and select a different icon.",
    criterion: "The nearest icon rises and its neighbors scale with distance. The active dot remains on exit."
  },
  "emoji-reactions": {
    title: "Add and revoke a reaction",
    tip: "Open the smile menu, pick an emoji and tap its count.",
    criterion: "The reaction joins the row. Tap again to remove your vote."
  },
  "eye-tracker": {
    title: "Steer a face with the pointer",
    tip: "Circle the face and return to its center.",
    criterion: "The eyes and body turn toward the pointer, then face forward again."
  },
  "heat-word": {
    title: "Paint with heat",
    tip: "Move over the gray figure and click to change its outline.",
    criterion: "Color builds near the pointer and cools after it leaves. The new shape responds too."
  },
  "label-input": {
    title: "Float a field label",
    tip: "Type and blur, then choose Password and reveal a sample value.",
    criterion: "The label stays raised for filled fields. Revealing the password keeps its value."
  },
  "like": {
    title: "Burst and roll a like count",
    tip: "Like, undo and repeat with Firework.",
    criterion: "Particles burst and the count increments once. Undo restores the count."
  },
  "liq-toggle": {
    title: "Stretch a liquid switch",
    tip: "Drag the thumb across the track and click again.",
    criterion: "The thumb stretches in motion and settles at an end. Clicking switches sides."
  },
  "magnet-select": {
    title: "Snap to a shape",
    tip: "Move between adjacent shapes and select another one.",
    criterion: "The indicator is pulled toward nearby shapes and settles on one selected item."
  },
  "palette": {
    title: "Roll a fresh palette",
    tip: "Generate a new palette and adjust its size.",
    criterion: "The swatches change color mid-stretch and rebound. Choose three to five colors."
  },
  "particles": {
    title: "Disturb and regroup particles",
    tip: "Sweep over the circle, pause, then click.",
    criterion: "Nearby dots move aside and spring back. A click reforms the swarm into another shape."
  },
  "picker": {
    title: "Pick several assignees",
    tip: "Open the list, add a person and deselect them.",
    criterion: "List selections stay in sync with the people shown on the closed pill."
  },
  "pull": {
    title: "Pull to refresh a chart",
    tip: "Release a short pull, then pull past the threshold.",
    criterion: "A short drag springs back. A longer one triggers a refresh and redraws the simulated chart."
  },
  "step-player": {
    title: "Track playback in steps",
    tip: "Start playback, jump to another step and pause.",
    criterion: "The active dot stretches into a progress bar. It follows the selection and stops filling on pause."
  },
  "toast-stack": {
    title: "Expand stacked notifications",
    tip: "Hover over the stack, dismiss one notification and leave.",
    criterion: "The stack opens to reveal dismiss controls. Remaining messages close the gap and fold back."
  },
  "todo-tower": {
    title: "Remove a task from a tower",
    tip: "Complete a task in the middle and watch the cards above.",
    criterion: "The task leaves and unsupported cards drop, collide and settle."
  }
};
