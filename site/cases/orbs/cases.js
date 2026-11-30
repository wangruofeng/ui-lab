const reference = "https://libraries.dev/orbs#playground";

export const orbsCases = [
  {
    id: "solving",
    title: "求解中 · 分层转动",
    tip: "观察球面条带分层转动，随后重新对齐。",
    criterion: "播放后等待条带错开再对齐，暂停确认当前画面停住。",
  },
  {
    id: "composing",
    title: "组织内容 · 波纹条带",
    tip: "观察球面上的多层条带如何错峰起伏。",
    criterion: "播放后跟住一条亮带，观察它起伏时相邻条带的变化。暂停后确认波形停住。",
  },
  {
    id: "listening",
    title: "聆听中 · 波形传递",
    tip: "观察波形如何穿过纬线组成的小球。",
    criterion: "播放并观察波峰沿纬线传递，暂停后确认波形停在当前位置。",
  },
  {
    id: "working",
    title: "处理中 · 倾斜轨道",
    tip: "观察粒子沿几条倾斜轨道运行，形成不同方向的环。",
    criterion: "播放后跟随一颗亮粒子，查看它经过球体正面和背面时的差别。",
  },
  {
    id: "searching",
    title: "搜索中 · 球面扫描",
    tip: "观察明亮的扫描带如何扫过点阵球面。",
    criterion: "播放一个扫描周期，再暂停观察扫描带与周围点阵的明暗差。",
  },
  {
    id: "connecting",
    title: "连接中 · 节点与连线",
    tip: "观察分散的节点如何连成网络，以及信号如何沿连线移动。",
    criterion: "播放并跟随一次沿边移动的亮信号，暂停查看它连接的两个节点。",
  },
  {
    id: "weaving",
    title: "规划中 · 交织轨迹",
    tip: "观察三条粒子轨迹如何在小球表面交织。",
    criterion: "播放并跟随一条轨迹，观察与其余轨迹相交的位置如何变化。",
  },
  {
    id: "breathing",
    title: "思考中 · 呼吸环",
    tip: "观察正面点环缓慢改变形状，形成呼吸节奏。",
    criterion: "播放一轮后暂停，查看点环在变形时是否保持连续。",
  },
  {
    id: "shaping",
    title: "塑形中 · 几何轮廓",
    tip: "观察点阵轮廓依次变成圆形、三角形和方形。",
    criterion: "播放至三种轮廓都出现，再暂停观察其中一个过渡形状。",
  },
  {
    id: "playground",
    title: "思考球试验台 · 状态、尺寸与指针引力",
    tip: "在七种可选状态和两个尺寸间切换，比较同一状态在头像和行内文字中的表现。macOS 上可开启指针引力。",
    criterion: "切换状态及 64px、20px 尺寸，确认动效和代码同步更新。验证播放、暂停和复制。在 macOS 上开启引力，将鼠标靠近球体，观察指针弯曲而尖端位置保持不变。",
  },
].map(item => ({
  ...item,
  id: item.id === "playground" ? "orbs-playground" : item.id,
  kind: "interactive",
  demo: "embedded-case",
  variant: `orbs/${item.id}`,
  reference,
  outline: [],
}));
