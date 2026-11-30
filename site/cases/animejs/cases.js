const examples = "https://github.com/juliangarnier/anime/tree/01b81be1df6843ccfe0a71c0699a746bf740dd77/examples/";

function officialExample(path, title, tip, criterion) {
  const id = path.split("/").pop();
  return {
    id, title, tip, criterion,
    reference: examples + path,
    outline: [],
    kind: "interactive",
    demo: "animejs",
    variant: id,
  };
}

export const animeCollection = {
  id: "animejs",
  title: "Anime.js",
  type: "参考项目",
  author: "Julian Garnier",
  artwork: { kind: "logo", src: "./assets/source-art/animejs.png" },
  url: "https://github.com/juliangarnier/anime",
  description: "调节弹簧曲线，观察任务和卡片如何换位，用指针、滚轮和时间轴控制动画。",
  categories: [{
    title: "弹簧缓动",
    items: [{
      id: "spring-bouncy",
      title: "Spring Bouncy · 弹簧缓动编辑器",
      tip: "向上拖动曲线图中的横向手柄，观察方块越过终点后怎样回落。点选旋转或缩放预览，查看对应的代码。",
      criterion: "Bouncy 初始回弹系数为 0.4，感知时长为 500 毫秒，稳定时长为 1240 毫秒。调整参数后曲线和四种动作同步更新，重置可恢复预设。",
      reference: "https://animejs.com/easing-editor/spring/bouncy",
      outline: [],
      kind: "interactive",
      demo: "embedded-case",
      variant: "animejs/spring-bouncy",
    }],
  }, {
    title: "布局变化",
    items: [
      officialExample("auto-layout/todo-list", "让待办在两个列表之间移动",
        "输入两项待办，勾选其中一项，再取消勾选。跟随同一行文字，看两个列表怎样让出位置。",
        "新增条目排在待完成列表顶部。勾选后它移到已完成列表顶部，取消勾选后回到待完成列表顶部。删除最后一项时，该组标题也收起。"),
      officialExample("auto-layout/grid-columns", "切换网格列数与卡片详情",
        "从四列切到三列，再切到五列。跟随同一张色卡，观察它怎样换行，以及说明文字何时出现。",
        "16 张色卡始终保持原有顺序。三列时显示说明，四列和五列时仅保留色名。增减列数时，卡片依次开始移动的顺序相反。"),
    ],
  }, {
    title: "指针与拖动",
    items: [
      officialExample("animatable-follow-cursor", "让粒子方阵错峰跟随指针",
        "在演示区内快速移向一侧，再折返并停住。观察中心和边缘的粒子何时追上指针。",
        "21 × 21 颗粒子跟向同一目标。中心比边缘更快到达，停下后粒子重新组成方阵。"),
      officialExample("draggable-mouse-scroll-snap-carousel", "拖动或滚动后吸附卡片",
        "把编号卡片拖到两个位置之间再松开，也可以在演示区滚动滚轮。比较轻拖和快速甩动的落点。",
        "拖动只改变横向位置。松开后轮播按卡片间距吸附，滚轮也能横向浏览 8 张卡片。"),
    ],
  }, {
    title: "时间轴控制",
    items: [
      officialExample("clock-playback-controls", "用同一条时间轴控制数字时钟",
        "点播放再暂停，把时间滑块拖过整分钟，然后反向播放。观察秒位和分钟位怎样一起进位、回退。",
        "暂停时数字停住，拖动时间滑块仍可定位所有数位。反播时数位回退，恢复常速后按正常节奏翻动。"),
    ],
  }],
};
