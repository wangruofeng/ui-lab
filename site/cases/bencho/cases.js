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
    }
  ]
};

export const sourceEn = ["Bencho", "Explore gestures, inputs, data displays and audio editing.", ["Audio editing", "Input and confirmation", "Menus, tasks and data"]];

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
  "stacked-bars": {
    title: "Inspect daily and weekly visits",
    tip: "Move over the stacked bars, then switch from Day to Week.",
    criterion: "The tooltip follows the selected bar and switching periods regrows the chart."
  },
  "rolling-counter": {
    title: "Scrub a rolling counter",
    tip: "Click or hold the plus and minus buttons, or drag the number vertically.",
    criterion: "Digits roll across place values and reverse direction when the count decreases."
  }
};
