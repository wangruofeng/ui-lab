import { beamCases } from "../beam/cases.js";
import { orbsCases } from "../orbs/cases.js";

export const librariesDevCollection = {
  id: "libraries-dev",
  artwork: { kind: "logo", src: "./assets/source-art/libraries-dev.png", width: 128, height: 128 },
  type: "参考项目",
  title: "Libraries.dev",
  author: "Jakub Antalik、Alexandr Brinza",
  description: "体验 Border Beam 的边框光效、Thinking Orbs 的思考球动效、Distortion Waves 的波纹转场和 Voice Ring 的语音光环。",
  url: "https://libraries.dev/",
  categories: [
    { title: "Border Beam", items: beamCases },
    { title: "Thinking Orbs", items: orbsCases },
    {
      title: "Voice Ring",
      items: [{
        id: "voice-ring",
        title: "语音光环 · 彩色光环与单色球环",
        kind: "interactive",
        demo: "embedded-case",
        variant: "voice-ring",
        reference: "https://libraries.dev/voice-ring#playground",
        tip: "用模拟语音比较彩色光环和单色球环，再切换待机、聆听、说话和处理状态。也可授权麦克风，用自己的声音驱动动效。",
        criterion: "播放后切换两种外观，比较音量变化时彩色带的形变与单色双环的展开。切换到处理状态，观察动效脱离语音节拍。授权麦克风后说话，再切回模拟语音，确认设备已释放。",
        outline: [],
      }],
    },
    {
      title: "Distortion Waves",
      items: [{
        id: "distortion-waves",
        title: "波纹转场 · 纵向波与中心波",
        kind: "interactive",
        demo: "embedded-case",
        variant: "waves",
        reference: "https://libraries.dev/waves#playground",
        tip: "确认转账时，观察波纹从底部按钮向上掠过。切换到中心波，购买额度后观察波纹从图标向外扩散。",
        criterion: "先点确认，观察纵向波将转账预览切换为回执。再用键盘或鼠标切换到中心波，点击购买，观察处理状态、图标周围的环形波和更新后的余额。开启减少动态效果时，两种转场都改用淡入淡出。",
        outline: [],
      }],
    },
  ],
};
