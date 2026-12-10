import { tagLabels } from "./case-tags.js";

// Search aliases share the existing tag IDs across both locales.
const aliases = {
  design: "平面设计", layout: "布局设计|版式|页面布局", content: "文案|copywriting",
  hierarchy: "信息层级|层次结构", type: "字体|字型|字体排印|font|fonts",
  color: "颜色|色彩|调色|colour|palette", depth: "纵深|景深", image: "图片|照片|image|photo",
  brand: "品牌设计|brand identity", data: "数据可视化|可视化|dataviz", a11y: "可访问性|无障碍设计|accessible",
  feedback: "反馈|交互反馈", motion: "动画|动画效果|运动图形|animations|animated|motion graphics",
  component: "控件|组件库|widget", loading: "载入|加载指示器|loader|spinner",
  path: "轨迹|运动路径", shape: "图形|几何形状", timing: "时序|缓动|easing",
  input: "输入框|输入控件|form|input field", nav: "导航栏|菜单导航|navbar",
  pointer: "鼠标|光标|cursor", text: "文本|字效", overlay: "弹窗|弹层|对话框|dialog|modal|popup",
  scroll: "滚动效果|scrolling", icon: "图标库|iconography", edit: "编辑器|editor",
  file: "文件管理|file management", social: "通讯|聊天|chat", security: "安全性",
  media: "视频|多媒体|video", time: "日期|日历|calendar", commerce: "电商|购物|ecommerce",
  dev: "开发者工具|devtools", list: "清单", gesture: "触控|touch gesture", story: "故事|讲故事",
  transition: "过渡|场景切换|transitions", keyboard: "快捷键|键盘操作|shortcut",
  texture: "纹理|质感|material", audio: "声音|声频|sound", carousel: "轮播图|走马灯",
  drag: "拖拽|拖放|dragging|drag and drop", chart: "统计图|曲线图|charting",
  three: "立体|3Ｄ|3d graphics", map: "地理地图|地理可视化|mapping", particle: "粒子效果|粒子系统",
  canvas: "画板|绘图画布", button: "按键|操作按钮", search: "查找|检索|lookup",
  nature: "自然环境", object: "物品", people: "人像|用户人物", health: "医疗|healthcare",
  game: "游戏设计|gaming", travel: "旅行|交通", tools: "工具集|toolkit", science: "科学演示",
  education: "教学|学习|learning", responsive: "自适应|响应式布局", ai: "生成式人工智能|artificial intelligence",
  spring: "回弹|弹性|spring physics", mask: "蒙版|遮罩层|masking", physics: "物理|物理仿真",
};

export const normalizeSearch = value => value.normalize("NFKC").toLowerCase().trim();
export const tagWords = Object.fromEntries(Object.entries(tagLabels).map(([id, labels]) =>
  [id, [...new Set([id, ...labels, ...(aliases[id] ?? "").split("|").filter(Boolean)].map(normalizeSearch))]]));
const concepts = new Map();
for (const [tag, words] of Object.entries(tagWords)) {
  for (const word of words) {
    if (!concepts.has(word)) concepts.set(word, []);
    concepts.get(word).push(tag);
  }
}
const chineseWords = [...concepts.keys()].filter(word => /^\p{Script=Han}+$/u.test(word)).sort((a,b) => b.length - a.length);

function splitConcepts(word) {
  if (concepts.has(word)) return [word];
  const parts = [];
  let rest = word;
  while (rest) {
    const prefix = chineseWords.find(key => rest.startsWith(key));
    if (!prefix) return [word];
    parts.push(prefix);
    rest = rest.slice(prefix.length);
  }
  return parts;
}

export function searchTerms(query) {
  const text = normalizeSearch(query).replace(/#/g, "").trim();
  if (!text) return [];
  const words = concepts.has(text) ? [text] : text.split(/\s+/).flatMap(splitConcepts);
  return words.map(word => {
    // Short Latin terms such as AI must not match inside words like email.
    const boundary = /^[a-z0-9]{1,3}$/.test(word) ? new RegExp(`\\b${word}\\b`) : null;
    return { tags: concepts.get(word) ?? [], matches: value => boundary ? boundary.test(value) : value.includes(word) };
  });
}

export function relevance(terms, title, tags, context) {
  let score = 0;
  for (const term of terms) {
    if (term.matches(title)) score += 6;
    else if (term.tags.some(tag => tags.includes(tag))) score += 4;
    else if (term.matches(context)) score += 1;
    else return -1;
  }
  return score;
}
