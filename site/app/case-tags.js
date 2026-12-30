export const tagLabels = {
  "design": ["视觉设计", "Visual design"],
  "layout": ["布局", "Layout"],
  "content": ["内容设计", "Content design"],
  "hierarchy": ["视觉层级", "Visual hierarchy"],
  "type": ["排版", "Typography"],
  "color": ["配色", "Color"],
  "depth": ["空间感", "Depth"],
  "image": ["图像", "Images"],
  "brand": ["品牌", "Branding"],
  "data": ["数据展示", "Data visualization"],
  "a11y": ["无障碍", "Accessibility"],
  "feedback": ["状态反馈", "Feedback"],
  "motion": ["动效", "Animation"],
  "component": ["组件", "Components"],
  "loading": ["加载", "Loading"],
  "path": ["路径", "Paths"],
  "shape": ["形状", "Shapes"],
  "timing": ["节奏", "Timing"],
  "input": ["表单", "Forms"],
  "nav": ["导航", "Navigation"],
  "pointer": ["指针", "Pointer"],
  "text": ["文字", "Text"],
  "overlay": ["浮层", "Overlays"],
  "scroll": ["滚动", "Scrolling"],
  "icon": ["图标", "Icons"],
  "edit": ["编辑", "Editing"],
  "file": ["文件", "Files"],
  "social": ["沟通", "Communication"],
  "security": ["安全", "Security"],
  "media": ["影音", "Media"],
  "time": ["时间", "Time"],
  "commerce": ["商业", "Commerce"],
  "dev": ["开发工具", "Developer tools"],
  "list": ["列表", "Lists"],
  "gesture": ["手势", "Gestures"],
  "story": ["叙事", "Storytelling"],
  "transition": ["转场", "Transitions"],
  "keyboard": ["键盘", "Keyboard"],
  "texture": ["材质", "Materials"],
  "audio": ["音频", "Audio"],
  "carousel": ["轮播", "Carousel"],
  "drag": ["拖动", "Drag"],
  "chart": ["图表", "Charts"],
  "three": ["三维", "3D"],
  "map": ["地图", "Maps"],
  "particle": ["粒子", "Particles"],
  "canvas": ["画布", "Canvas"],
  "button": ["按钮", "Buttons"],
  "search": ["搜索", "Search"],
  "nature": ["自然", "Nature"],
  "object": ["物件", "Objects"],
  "people": ["人物", "People"],
  "health": ["健康", "Health"],
  "game": ["游戏", "Games"],
  "travel": ["出行", "Travel"],
  "tools": ["工具", "Tools"],
  "science": ["科学", "Science"],
  "education": ["教育", "Education"],
  "responsive": ["响应式", "Responsive"],
  "ai": ["人工智能", "AI"],
  "spring": ["弹簧", "Spring"],
  "mask": ["遮罩", "Masks"],
  "physics": ["物理模拟", "Physics"]
};

const chapterTags = {
  "mg-styles-15": { "空间与材质": ["depth", "texture"], "线条与形态": ["shape", "motion"], "屏幕图形": ["media", "design"], "逐帧手绘": ["motion", "texture"] },
  "hyperframes": {
    "界面反馈": [
      "feedback",
      "motion"
    ],
    "运动与转场": [
      "motion",
      "transition"
    ],
    "字幕与文字": [
      "text",
      "motion"
    ],
    "视差转场": [
      "transition",
      "depth"
    ],
    "立体镜头": [
      "depth",
      "motion"
    ],
    "立体物件": [
      "depth",
      "shape"
    ],
    "图形与材质": [
      "texture",
      "color"
    ],
    "画面转场": [
      "transition",
      "motion"
    ],
    "运镜": [
      "depth",
      "motion"
    ],
    "动态字幕": [
      "text",
      "timing"
    ],
    "轮播轨迹": [
      "nav",
      "path"
    ],
    "代码动效": [
      "text",
      "edit"
    ],
    "代码展示": [
      "text",
      "layout"
    ],
    "光标与手势": [
      "pointer",
      "feedback"
    ],
    "图表与地图": [
      "data",
      "motion"
    ],
    "界面与画面效果": [
      "motion",
      "feedback"
    ],
    "界面材质与特效": [
      "texture",
      "depth"
    ],
    "姓名条与新闻字幕": [
      "text",
      "layout"
    ],
    "基础交互动效": [
      "motion",
      "timing"
    ],
    "动效片段": [
      "motion",
      "story"
    ],
    "产品操作演示": [
      "component",
      "feedback"
    ],
    "着色器转场": [
      "transition",
      "texture"
    ],
    "完整场景": [
      "story",
      "media"
    ],
    "社交界面叠层": [
      "component",
      "media"
    ],
    "纹理与噪声": [
      "texture",
      "design"
    ],
    "文字与标题": [
      "type",
      "motion"
    ],
    "完整工程样例": [
      "media",
      "story"
    ]
  },
  "huashu-motion": { "解释与论证": ["story", "data"], "产品与镜头": ["depth", "motion"], "节奏与剪辑": ["timing", "media"], "逐帧批注": ["edit", "media"] },
  "refactoring-ui": {
    "从零开始": ["design", "content"],
    "视觉层级至关重要": ["hierarchy", "design"],
    "布局与间距": ["layout", "design"],
    "文字排版": ["type", "text"],
    "色彩运用": ["color", "design"],
    "营造空间感": ["depth", "layout"],
    "图像运用": ["image", "design"],
    "最后的润色": ["design", "feedback"],
    "继续精进": ["design", "content"]
  },
  "non-designers-design-book": {
    "四大原则 · 书中示例": ["layout", "hierarchy"],
    "配色练习": ["color", "design"],
    "印刷品与品牌": ["brand", "design"],
    "字体与排版": ["type", "text"]
  },
  "design-for-hackers": {
    "设计目的与媒介": ["design", "content"],
    "字体与排印": ["type", "text"],
    "比例与构图": ["layout", "design"],
    "视觉层级": ["hierarchy", "design"],
    "色彩科学与数据": ["color", "data"],
    "配色与情境": ["color", "design"]
  },
  "ui-skills": {
    "布局与容器": ["layout", "responsive"],
    "排版与文案": ["type", "content"],
    "色彩、图标与层次": ["color", "hierarchy"],
    "可访问性与反馈": ["a11y", "feedback"],
    "动效与状态切换": ["motion", "feedback"]
  },
  "kill-ai-slop": {
    "配色": ["color", "design"],
    "字体": ["type", "text"],
    "文案": ["content", "text"],
    "组件": ["component", "design"],
    "动效": ["motion", "timing"],
    "布局": ["layout", "design"],
    "新型视觉套路": ["design", "texture"]
  },
  "loading-dev": {
    "环形与旋转": ["loading", "motion"],
    "圆点与错峰": ["loading", "timing"],
    "扫描与扩散": ["loading", "motion"],
    "格栅与波形": ["loading", "shape"],
    "形变与路径": ["loading", "path"],
    "网格光迹": ["loading", "timing"],
    "像素动效": ["loading", "shape"]
  },
  "transitions-dev": {
    "表单反馈": ["input", "feedback"],
    "内容状态": ["content", "feedback"],
    "操作回应": ["component", "feedback"],
    "文本与数字": ["text", "motion"],
    "展开与导航": ["nav", "transition"],
    "指针与空间": ["pointer", "depth"],
    "反馈与加载": ["feedback", "loading"]
  },
  "shadcn-ui": {
    "内容工具": ["content", "tools"],
    "数据与筛选": ["data", "search"],
    "输入与选择": ["input", "component"],
    "命令与流程": ["nav", "component"],
    "空间与布局": ["layout", "component"]
  },
  "motion-primitives": {
    "展开与浮层": ["overlay", "motion"],
    "切换与编排": ["transition", "timing"],
    "数字与文字": ["text", "motion"],
    "滚动与媒体": ["scroll", "media"],
    "指针与视觉反馈": ["pointer", "feedback"]
  },
  "lucide": {
    "无障碍与输入": ["icon", "a11y"],
    "设备与连接": ["icon", "component"],
    "绘图与构造": ["icon", "design"],
    "编排与变换": ["icon", "layout"],
    "图表与分析": ["icon", "chart"],
    "空间与方位": ["icon", "shape"],
    "线性图标设计": ["icon", "design"],
    "路径与像素网格": ["icon", "path"],
    "图标组合与评分": ["icon", "component"],
    "图标的使用与交付": ["icon", "dev"],
    "导航与布局": ["icon", "nav"],
    "编辑与排版": ["icon", "edit"],
    "文件与存储": ["icon", "file"],
    "沟通与社交": ["icon", "social"],
    "账户与安全": ["icon", "security"],
    "状态与反馈": ["icon", "feedback"],
    "影音与播放": ["icon", "media"],
    "时间与出行": ["icon", "travel"],
    "购物与支付": ["icon", "commerce"],
    "开发与数据": ["icon", "dev"]
  },
  "break-ui": {
    "极端数据测试": ["data", "feedback"],
    "人员资料": ["people", "content"],
    "数量与列表": ["data", "list"],
    "日期与进度": ["time", "data"],
    "文件与标签": ["file", "content"],
    "请求反馈": ["feedback", "loading"]
  },
  "make-interfaces-feel-better": {
    "排版与对齐": ["type", "layout"],
    "动效与层次": ["motion", "hierarchy"]
  },
  "stageshow": {
    "构图与叙事": ["layout", "story"],
    "数据与协作": ["data", "component"],
    "状态与反馈": ["feedback", "motion"],
    "手势与直接操作": ["gesture", "pointer"]
  },
  "utopia": {
    "响应式排版": ["responsive", "type"]
  },
  "cubic-bezier": {
    "动效节奏": ["motion", "timing"]
  },
  "radix-primitives": {
    "键盘导航": ["keyboard", "nav"],
    "浮层与反馈": ["overlay", "feedback"],
    "表单状态": ["input", "feedback"],
    "内容浏览": ["nav", "content"]
  },
  "libraries-dev": {
    "Border Beam": ["motion", "path"],
    "Thinking Orbs": ["motion", "shape"],
    "Voice Ring": ["audio", "motion"],
    "Distortion Waves": ["motion", "texture"],
    "Metal": ["texture", "design"],
    "Gooey": ["shape", "motion"],
    "Image": ["image", "texture"]
  },
  "react-bits-pro": {
    "文字动效": ["text", "motion"],
    "背景 · 玻璃与金属": ["texture", "layout"],
    "界面组件": ["component", "design"],
    "图像交互": ["image", "pointer"],
    "3D 与触感": ["three", "gesture"]
  },
  "embla-carousel": {
    "基础示例": ["carousel", "nav"],
    "插件示例": ["carousel", "component"],
    "补间动画示例": ["carousel", "motion"],
    "其他示例": ["carousel", "layout"]
  },
  "magic-ui": {
    "按钮反馈": ["button", "feedback"],
    "文字动效": ["text", "motion"],
    "背景图案": ["layout", "shape"]
  },
  "dnd-kit": {
    "拖动入口与约束": ["drag", "gesture"],
    "放置目标": ["drag", "feedback"],
    "排序方式": ["drag", "list"],
    "拖动反馈": ["drag", "feedback"],
    "滚动与定位": ["drag", "scroll"],
    "结构化内容与跨容器拖放": ["drag", "layout"]
  },
  "recharts": {
    "区间选择与联动": ["chart", "input"],
    "多指标比较": ["chart", "data"],
    "占比与层级": ["chart", "hierarchy"],
    "读数与布局": ["chart", "layout"]
  },
  "gsap": {
    "布局过渡": ["layout", "transition"],
    "指针、拖动与手势": ["pointer", "gesture"],
    "滚动与分屏": ["scroll", "layout"],
    "文字动画": ["text", "motion"],
    "遮罩转场与路径编辑": ["mask", "path"],
    "图像特效": ["image", "motion"]
  },
  "animejs": {
    "弹簧缓动": ["spring", "timing"],
    "布局变化": ["layout", "motion"],
    "指针与拖动": ["pointer", "drag"],
    "时间轴控制": ["motion", "time"],
    "滚动编排": ["scroll", "motion"],
    "动效节奏": ["motion", "timing"]
  },
  "motion": {
    "拖动与指针反馈": ["drag", "pointer"],
    "布局与进出场": ["layout", "transition"],
    "滚动进度": ["scroll", "feedback"]
  },
  "60fps": {
    "金额与行情": ["data", "commerce"],
    "搜索与导航": ["search", "nav"],
    "评分与操作确认": ["input", "feedback"],
    "输入与验证": ["input", "component"],
    "录音播放": ["audio", "media"]
  },
  manim: { "运动与镜头": ["motion", "media"], "图形联动": ["drag", "chart"], "集合与函数": ["chart", "input"] },
  "kubai-icons": {
    "图标反馈": ["icon", "feedback"],
    "文件与文档": ["icon", "file"],
    "文字与编辑": ["icon", "edit"],
    "界面控件": ["icon", "component"],
    "布局": ["icon", "layout"],
    "箭头与导航": ["icon", "nav"],
    "通信": ["icon", "social"],
    "人物与表情": ["icon", "people"],
    "安全": ["icon", "security"],
    "设备": ["icon", "object"],
    "媒体": ["icon", "media"],
    "图表": ["icon", "chart"],
    "商业与金融": ["icon", "commerce"],
    "时间": ["icon", "time"],
    "天气": ["icon", "nature"],
    "自然": ["icon", "nature"],
    "家居与生活": ["icon", "object"],
    "食物与饮品": ["icon", "commerce"],
    "旅行与地图": ["icon", "map"],
    "交通": ["icon", "travel"],
    "工具": ["icon", "tools"],
    "开发": ["icon", "dev"],
    "科学": ["icon", "science"],
    "教育": ["icon", "education"],
    "健康": ["icon", "health"],
    "运动与游戏": ["icon", "game"],
    "形状": ["icon", "shape"]
  },
  "phosphor-icons": {
    "手势与操作": ["icon", "gesture"],
    "几何与空间": ["icon", "shape"],
    "硬件与信号": ["icon", "component"],
    "运输与仓储": ["icon", "map"],
    "图标样式": ["icon", "design"],
    "方向箭头": ["icon", "nav"],
    "系统控件": ["icon", "component"],
    "沟通": ["icon", "social"],
    "设计工具": ["icon", "tools"],
    "内容编辑": ["icon", "edit"],
    "开发工具": ["icon", "dev"],
    "办公": ["icon", "tools"],
    "金融": ["icon", "commerce"],
    "购物与餐饮": ["icon", "commerce"],
    "地图与交通": ["icon", "map"],
    "影音媒体": ["icon", "media"],
    "人物与手势": ["icon", "people"],
    "健康与运动": ["icon", "health"],
    "游戏与休闲": ["icon", "game"],
    "日常物件": ["icon", "object"],
    "自然与生物": ["icon", "nature"],
    "天气": ["icon", "nature"],
    "品牌标志": ["icon", "brand"]
  },
  "onetake": {"连续运镜": ["media", "motion"]},
  "lemo-opuscar": {"影像风格": ["media", "motion"]},
  "theatre": {"相机关键帧": ["media", "motion"]},
  "motion-canvas": {"讲解动画": ["media", "motion"], "首页与界面动画": ["media", "motion"], "补间与回弹": ["media", "motion"], "代码与公式": ["media", "motion"], "官方作品": ["media", "motion"]},
  "effectcraft": {"视频转场": ["media", "transition"], "动态背景": ["motion", "texture"]},
  "remotion": {
    "遮罩转场": ["mask", "transition"],
    "画面切换": ["media", "transition"],
    "立体转场": ["three", "transition"],
    "文字动效": ["text", "motion"],
    "动态图案": ["shape", "motion"],
    "字幕": ["media", "text"],
    "叙事": ["media", "story"],
    "图表与数据": ["chart", "data"],
    "音频可视化": ["audio", "data"]
  },
  "three-js": {
    "空间布局": ["three", "layout"],
    "对象选择与编辑": ["three", "edit"],
    "视图与表现": ["three", "design"],
    "空间导航与定位": ["three", "nav"],
    "角色与动效": ["three", "motion"]
  },
  "p5-js": {
    "画布笔迹": ["canvas", "edit"],
    "指针响应": ["canvas", "pointer"],
    "色彩与图案": ["canvas", "color"],
    "模拟与游戏": ["canvas", "physics"]
  },
  "three-quarks": {
    "粒子轨迹": ["particle", "path"],
    "粒子编排": ["particle", "motion"],
    "爆发与消散": ["particle", "motion"],
    "形状与朝向对照": ["particle", "shape"]
  },
  "mapcn": {
    "地图上的信息密度": ["map", "data"],
    "地点与区域": ["map", "layout"],
    "路线与航线": ["map", "path"],
    "门店与社区": ["map", "nav"],
    "运营看板": ["map", "data"]
  },
  "microkit": {
    "按钮动效对照": ["button", "pointer"],
    "按钮与数值输入": ["button", "input"],
    "任务与导航": ["nav", "component"]
  },
  "3dicons": {
    "立体图标": ["three", "icon"]
  },
  "beautiful-ui": {
    "AI 界面": ["ai", "component"],
    "表格与编辑": ["data", "edit"]
  },
  "fabric-js": {"首页与入门": ["drag", "motion"], "图形与图像": ["drag", "motion"], "图案与画笔": ["drag", "motion"], "对象编辑": ["drag", "motion"], "矢量与视频": ["drag", "motion"], "经典交互": ["drag", "motion"], "绘制与变换": ["drag", "motion"], "经典场景": ["drag", "motion"], "Devpost 作品": ["drag"]},
  pixijs: {"GitHub 首页": ["motion"], "精灵与容器": ["motion"], "图形与路径": ["motion"], "文字与排版": ["motion"], "指针与事件": ["motion", "drag"], "资源与粒子": ["motion"], "网格与着色": ["motion"], "滤镜与渲染": ["motion"], "GSAP 动画": ["motion"], "画布与综合示例": ["motion"], "三维入门与混合视图": ["motion"], "场景与几何体": ["motion"], "三维材质": ["motion"], "着色器与光照": ["motion"], "相机与模型": ["motion"], "骨骼与实例": ["motion"], "粒子与三维交互": ["motion", "drag"], "后期处理": ["motion"], "调试与综合作品": ["motion"]},
  "lottie-web": { "首页动效": ["motion"], "官方演示": ["motion"], "社区作品": ["motion"] },
  zdog: { "首页演示": ["drag", "motion"], "作品展": ["motion"], "主仓库示例": ["drag"], "扩展示例": ["motion", "drag"] },
  konva: { "首页示例": ["drag"], "设计与制图": ["drag"], "编辑工具": ["drag"], "游戏与应用": ["motion"], "常见场景": ["drag"], "性能测试": ["motion"], "其他演示": ["drag"] },
  "two-js": { "官方示例": ["motion", "drag"], "社区示例": ["motion"], "首页入门": ["motion"] },
  "matter-js": { "物理演示": ["drag", "motion"], "作品画廊": ["motion"] },
  "kinetics": {
    "拖动与回弹": ["drag", "spring"],
    "按压与切换": ["gesture", "feedback"],
    "展开与输入": ["input", "motion"]
  },
  "animateicons": {
    "控件中的图标": ["icon", "component"],
    "动态图标": ["icon", "motion"]
  },
  "liquid-glass": {
    "材质与视图": ["component", "motion"],
    "面板与菜单": ["overlay", "nav"],
    "页面转场": ["drag", "motion"],
    "操作反馈": ["button", "feedback"],
    "搜索与输入": ["input", "motion"]
  },
  "x-picks": {
    "Fireworks Simulator · 手绘烟花": ["canvas", "particle"],
    "Cloud Lab · 云层光照": ["depth", "drag"],
    "KEPIGAME · 区间推断": ["data", "feedback"],
    "Sushisho · 连续手势": ["gesture", "drag"],
    "Bakusou Hamster · 轨迹回放": ["gesture", "motion"],
    "斬撃豆腐 · 扣减反馈": ["feedback", "gesture"],
    "分享与身份切换": ["feedback", "a11y"],
    "动画跟随惯性": ["motion", "timing"],
    "STELLA · 液态铬字效": ["type", "color", "shape"],
    "Trombone · 音画节奏": ["audio", "timing"],
    "今どこ？ · 分支问答": ["input", "feedback"]
  },
  "bencho": {
    "音频编辑": ["audio", "edit"],
    "输入与确认": ["input", "feedback"],
    "指针、形变与状态": ["pointer", "feedback"],
    "菜单、清单与数据": ["nav", "list"]
  }
};

// Add a more specific topic when the case title names an interaction or medium.
const titleTopics = [
  ["motion", /动画|动效/], ["icon", /图标/],
  ["keyboard", /键盘|快捷键/], ["a11y", /无障碍|焦点|对比度|减少动态/],
  ["spring", /弹簧|回弹/], ["drag", /拖动|拖拽|拖放/], ["scroll", /滚动/],
  ["search", /搜索|检索/], ["input", /输入框|表单|复选|单选/], ["button", /按钮/],
  ["overlay", /弹窗|浮层|弹层|对话框/], ["loading", /加载|骨架屏/],
  ["audio", /波形|音频|录音/], ["chart", /图表|折线图|柱状图/], ["map", /地图|地图标记/],
  ["type", /字体|字号|行高|字距/], ["color", /色彩|配色|饱和度|色相/],
  ["image", /图片|图像|照片/], ["nav", /导航|面包屑/], ["list", /列表|清单/],
  ["time", /日期|时钟|日历/], ["gesture", /手势|滑动/], ["mask", /遮罩/],
];

export function tagCollection(collection) {
  return {
    ...collection,
    categories: collection.categories.map(category => {
      const topics = chapterTags[collection.id]?.[category.title];
      if (!topics) throw new Error(`Missing case tags: ${collection.id} / ${category.title}`);
      return {
        ...category,
        items: category.items.map(item => {
          const tags = new Set(topics);
          for (const [key, pattern] of titleTopics) {
            if (pattern.test(item.title)) tags.add(key);
          }
          if (tags.has("transition") || tags.has("spring")) tags.add("motion");
          return { ...item, tags: [...tags] };
        }),
      };
    }),
  };
}
