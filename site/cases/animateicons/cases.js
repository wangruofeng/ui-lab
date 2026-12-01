export const collection = {
  id: "animateicons",
  title: "AnimateIcons",
  type: "参考项目",
  author: "Avijit Dey",
  url: "https://animateicons.in/",
  artwork: {
    kind: "logo",
    src: "./assets/source-art/animateicons.png"
  },
  description: "逐个观察通知、状态及操作图标的关键动作。",
  categories: [
    {
      title: "控件中的图标",
      items: [
        {
          id: "buttons-tooltips",
          title: "整颗按钮触发图标反馈",
          tip: "将指针移到 Download 的文字上，再移到删除按钮。比较下载箭头和垃圾桶盖的动作。",
          criterion: "移入按钮的文字区域也会触发图标；删除提示随悬停或键盘焦点出现。移开后图标回到原位。",
          reference: "https://animateicons.in/icons/docs/examples/buttons",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/buttons-tooltips",
          outline: []
        }
      ]
    },
    {
      title: "动态图标",
      items: [
        {
          id: "bell-ring",
          title: "铃铛与铃舌的错位摆动",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "铃身摆幅递减，铃舌与两侧声波跟随。",
          reference: "https://animateicons.in/icons/lucide/bell-ring",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/bell-ring",
          outline: []
        },
        {
          id: "battery-charging",
          title: "充电闪电的弹跳反馈",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "电池外壳与触点位移，内部闪电伸缩。",
          reference: "https://animateicons.in/icons/lucide/battery-charging",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/battery-charging",
          outline: []
        },
        {
          id: "camera",
          title: "模拟快门收缩的镜头",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "镜头先缩小再回弹，机身随快门轻动。",
          reference: "https://animateicons.in/icons/lucide/camera",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/camera",
          outline: []
        },
        {
          id: "hourglass",
          title: "沙漏翻转半圈",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "沙漏绕中心转过 180 度。",
          reference: "https://animateicons.in/icons/lucide/hourglass",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/hourglass",
          outline: []
        },
        {
          id: "folder-open",
          title: "文件夹开启反馈",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "文件夹轻抬后落回，观察夹盖与底部的相对动作。",
          reference: "https://animateicons.in/icons/lucide/folder-open",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/folder-open",
          outline: []
        },
        {
          id: "scan-line",
          title: "扫描框内往返的横线",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "横线向上再向下扫描，最后回到中心。",
          reference: "https://animateicons.in/icons/lucide/scan-line",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/scan-line",
          outline: []
        },
        {
          id: "heart-pulse",
          title: "心跳线与心形的同步脉动",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "心形先放大后收回，心电线跟随脉冲。",
          reference: "https://animateicons.in/icons/lucide/heart-pulse",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/heart-pulse",
          outline: []
        },
        {
          id: "send",
          title: "纸飞机飞离并重新入场",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "飞机向右上飞出并渐隐，再从左下进入。",
          reference: "https://animateicons.in/icons/lucide/send",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/send",
          outline: []
        },
        {
          id: "refresh-cw",
          title: "刷新箭头的半圈旋转",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "两个箭头一起旋转 180 度，中途略微收缩。",
          reference: "https://animateicons.in/icons/lucide/refresh-cw",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/refresh-cw",
          outline: []
        }
      ]
    }
  ]
};

export const sourceEn = ["AnimateIcons", "Inspect the motion of individual notification, status and action icons.", ["Icons inside controls", "Animated icons"]];

export const copyEn = {
  "buttons-tooltips": {
    title: "Trigger the icon from the whole button",
    tip: "Hover the Download text, then the delete button. Compare the arrow movement with the lifting bin lid.",
    criterion: "Entering the text area also animates the icon. Hover or focus the delete button to see its label. Leaving returns the icon to rest."
  },
  "bell-ring": {
    title: "Ring a bell",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The bell rocks with decreasing amplitude while its clapper and sound waves respond."
  },
  "battery-charging": {
    title: "Pulse a charging battery",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The casing and terminal recoil while the inner bolt stretches."
  },
  camera: {
    title: "Trigger a camera shutter",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The lens contracts and overshoots as the body reacts."
  },
  hourglass: {
    title: "Turn over an hourglass",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The glass rotates half a turn around its center."
  },
  "folder-open": {
    title: "Lift an open folder",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The folder lifts and settles as its layers move."
  },
  "scan-line": {
    title: "Sweep a scan line",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The horizontal line sweeps up, down and back to center."
  },
  "heart-pulse": {
    title: "Pulse a heart monitor",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The outline expands and settles while the trace pulses."
  },
  send: {
    title: "Send a paper plane",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The plane fades out toward the upper right and returns from the lower left."
  },
  "refresh-cw": {
    title: "Rotate the refresh arrows",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "Both arrows rotate half a turn while briefly scaling down."
  }
};
