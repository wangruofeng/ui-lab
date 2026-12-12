# UI Lab 项目说明

UI Lab 是一个静态设计案例库，用于按书籍和参考项目浏览可交互的 UI 案例。

- 使用原生 HTML、CSS 和 JavaScript ES 模块。运行 `npm start` 启动本地预览，运行 `npm run build` 验证并生成站点。端口和部署方式见[维护文档](./docs/maintenance.md)。
- `site/app/library.js` 管理来源、路由解析和链接生成。`site/app/app.js` 渲染页面，`site/app/navigation.js` 管理导航和全站搜索，`site/cases/` 按来源维护章节和案例。
- 站内链接通过 `libraryHref()` 生成。新增来源或案例时遵循维护文档的链接格式，确保案例 ID 在所属来源内唯一。
- 案例提示词和 XML 站点地图通过 `libraryUrl()` 生成正式站点链接。提示词面板高亮显示 Markdown，复制时保留原文。
- 手机目录浮层的标题栏和关闭按钮固定在列表上方。仅列表区域滚动，并保留系统回弹。
- 日常构建复用仓库内的演示产物，仅在更新对应演示时重新打包。官方参考条目保留观察要点和原站链接。改动后核对构建产物及受影响的目录、搜索或案例链接。
- 站点界面和共享演示控件遵循[设计规范](./design.md)。变更共享 token 时，同步核对规范和 `site/app/styles.css`、`site/app/range-control.css`。详情页对齐按嵌入后实际可见的卡片或画布验收，覆盖普通、全屏和窄屏布局。调整页头图标时，一并核对悬停底色和键盘焦点环的位置。
- 全站下拉控件的箭头图标与边框内侧至少留出 10px，选项文字与箭头之间至少留出 8px。站点页面及独立嵌入的案例演示（含自定义面板）统一使用 `<span class="select-control"><select>…</select></span>`，脚本生成的控件也遵循相同结构。独立演示需加载全站样式，并复用所属案例组的共享控件样式，使高度、圆角和边框一致。保留原生键盘操作和可见焦点。
- 站点新增线性图标统一使用 `site/app/styles.css` 中的 `--icon-stroke-width`（1.5px）。CSS 图标通过 `var(--icon-stroke-width)` 设置笔画厚度，内联 SVG 通过 CSS 的 `stroke-width` 引用同一 token，并确保缩放后的可见线宽一致。
- 播放进度和参数调节等滑杆使用原生 `input[type="range"]`，复用 `site/app/range-control.css` 的 4px 轨道和 12px 圆形手柄。主站样式已引入该文件，独立演示可单独引入。多手柄等自定义滑杆复用同一组尺寸与颜色变量，直接在波形或评分上操作的透明输入层使用 `data-range-overlay`。
- 演示内容里的独立触发按钮复用 `.demo-trigger`。按钮位置、全屏标题和静态案例的播放控件按设计规范中的 Layout 与 Components 验收。
- 项目技能统一在 `.agents/skills/` 下维护并纳入 Git 版本控制。`.claude/skills` 和 `.codex/skills` 均通过相对软链接 `../.agents/skills` 引用整个目录，新增或改名技能会自动反映在两个入口。根目录 `.gitignore` 保留 `/.claude/skills` 和 `/.codex/skills` 两条忽略规则。
- 全库查漏、自主补录或定期更新已有来源时，使用 [UI Lab 自主更新技能](./.agents/skills/ui-lab-sync/SKILL.md)。
- 筛选外部来源、查漏补录、迁移官方示例或按指定预设核对还原度时，使用 [UI Lab 案例收录技能](./.agents/skills/ui-lab-add/SKILL.md)。
- 决定界面布局、控件形态和交互方式，或查找已有案例指导设计时，使用 [UI Lab 界面打磨技能](./.agents/skills/ui-lab-polish/SKILL.md)。
- 检查演示可运行性、定位实际行为偏离预期的故障，或验证演示新增、迁移和故障修复后的运行结果时，使用 [UI Lab 案例健康度自检技能](./.agents/skills/ui-lab-case-health/SKILL.md)。
