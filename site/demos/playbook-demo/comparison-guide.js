const hints = {
  "reserve-space-with-aspect-ratio": ["图片加载时，留意下面的文字有没有被往下推。", "Watch the text below the image as the image loads."],
  "use-concentric-border-radius": ["看内外两道圆角之间的空隙，尤其是四个角。", "Compare the gap between the inner and outer curves at each corner."],
  "group-with-space-not-lines": ["看「通知」和「账单」之间的距离，再和同组条目的间距比较。", "Compare the gap before Billing with the spacing inside each group."],
  "peek-the-next-scroll-item": ["切换布局，看看下一张卡片露出了多少。", "Switch layouts and see how much of the next card peeks into view."],
  "give-targets-breathing-room": ["看「编辑」和「分享」之间还留了多少可点按的空间。", "Compare the space between Edit and Share."],
  "inset-primary-actions": ["沿着标题左缘往下看，按钮是否和正文对齐？", "Follow the left edge of the heading down to the action button."],
  "fade-scroll-edges": ["上下滚动列表，看第一行和最后一行怎样进出边缘。", "Scroll the list and watch the items enter and leave at its edges."],
  "use-text-balance": ["对比标题两行的长度，特别留意最后一行。", "Compare the lengths of the heading lines, especially the last one."],
  "use-tabular-nums-for-data": ["盯住数值的右边缘，观察换数字时各位是否左右移动。", "Watch the digits as the value changes. Do their columns shift?"],
  "clamp-overflowing-titles": ["看长标题占了几行，以及更新时间被推到了哪里。", "Count the title lines and watch the position of the timestamp below."],
  "cap-line-length": ["读完第一行再换行，比较视线需要横移多远。", "Read the first line and compare how far your eyes travel before wrapping."],
  "use-sentence-case-labels": ["切换后看字段标签的字形；英文版可直接比较大小写。", "Compare the capitalization of the field labels."],
  "tighten-heading-line-height": ["看多行标题两条基线之间的距离。", "Compare the space between the lines of the heading."],
  "tune-tracking-by-size": ["看大标题中相邻字符之间的空隙。", "Look at the spacing between adjacent letters in the large heading."],
  "fade-truncated-text": ["看附件名的最右端，比较省略号和文字淡出的边界。", "Watch the right end of the filename change from an ellipsis to a fade."],
  "outline-images-neutrally": ["沿画作边缘看一圈，比较外框颜色和画面的关系。", "Look around the painting and compare the frame color with the image."],
  "limit-accent-color-usage": ["扫一眼三个按钮，看哪个操作最先吸引视线。", "Glance at the three actions and notice which one draws your eye first."],
  "use-shadow-for-elevation": ["看摘要卡片的下缘，比较边框和阴影呈现的高度。", "Look beneath the summary card and compare the sense of depth."],
  "align-icons-optically": ["看「返回」旁的箭头，它和文字的视觉中心是否齐平？", "Compare the visual centers of the arrow and the Back label."],
  "match-icon-stroke-weight": ["看「首页」图标的线条，再和旁边文字的笔画比较。", "Compare the weight of the Home icon with the lettering beside it."],
  "use-outline-icons-by-default": ["看两个导航图标，比较当前项和其他项的填充方式。", "Compare the fill of the active navigation icon with the other icon."],
  "avoid-glow-primary-actions": ["看升级按钮外缘，比较辉光和实色各自怎样突出按钮。", "Watch the edge of the upgrade button as the glow changes to a solid fill."],
  "reserve-brand-color-for-links": ["比较「账单」标题和「查看发票」，看颜色指向哪里。", "Compare the Billing heading with the View invoice link."],
  "use-solid-modal-scrims": ["切换后打开删除弹窗，看弹窗后面的设置页还能辨认多少。", "Open the delete dialog in each mode and compare the settings visible behind it."],
  "use-large-touch-targets": ["试着点击图标边缘外侧，比较多远还能触发。", "Click just outside the icon and compare how far the hit area extends."],
  "keep-secondary-text-readable": ["看「通知」和「隐私」下方的小字，比较阅读难度。", "Compare the descriptions under Notifications and Privacy."],
  "show-visible-focus-rings": ["用 Tab 移到「继续」，看焦点是否清楚地圈住按钮。", "Tab to Continue and look for the focus outline around the button."],
  "show-errors-beside-fields": ["找到错误提示，再看它离对应输入框有多远。", "Find the error message and compare its distance from the affected field."],
  "label-every-form-field": ["在输入框里打几个字，看字段名称是否仍留在画面上。", "Type in the field and check whether its name stays visible."],
  "give-empty-states-one-action": ["看「暂无消息」下面，比较两种状态能否直接开始下一步。", "Look below the empty-state message for a way to get started."],
  "pair-status-with-labels": ["对比两张发票的状态，看除了颜色还有什么能区分它们。", "Compare the two invoices and look for a status cue beyond color."],
  "confirm-destructive-actions": ["点击示例里的「删除项目」，观察删除前有没有确认机会。", "Click Delete project in the demo and watch what happens before deletion."],
  "add-scale-on-press": ["按住「继续」再松开，看按钮大小怎样变化。", "Hold Continue, then release it and watch the size of the button."],
  "avoid-entering-from-scale-zero": ["点击「保存」，对比反馈出现的第一瞬间有多大。", "Click Save and compare the initial size of the feedback."],
  "use-structural-skeletons": ["看加载占位和最终内容的边缘，比较它们是否落在同一位置。", "Compare the edges of the loading placeholder and the finished content."],
  "use-ease-out-on-enter": ["选慢动作，比较元素刚出现和快停下时的速度。", "Choose slow motion and compare the speed at the start and end of the entrance."],
  "animate-icon-state-changes": ["触发图标切换，看新旧轮廓在交接的一瞬间怎样变化。", "Toggle the icon and watch how the two shapes hand off."],
  "stagger-infrequent-entrances": ["看标题、说明和按钮是同时出现，还是依次出现。", "Watch the order in which the heading, description and button appear."],
  "keep-exits-subtle": ["点击「保存」，等反馈消失时看它移动了多远。", "Click Save and watch how far the feedback travels as it disappears."],
  "warm-toolbar-tooltips": ["悬停等第一个提示出现，再横移到相邻工具，比较等待时间。", "Wait for the first tooltip, then move to a neighboring tool and compare the delay."],
  "use-interruptible-transitions": ["快速开合菜单，在运动中途反向，观察面板从哪里折返。", "Reverse the menu mid-motion and watch where the panel starts its return."],
  "restrain-high-frequency-motion": ["连续切换「概览」「文件」「团队」，看内容多久能读清。", "Switch rapidly between Overview, Files and Team and watch when the content settles."],
  "use-ease-not-spring-for-feedback": ["切换通知开关，盯住滑钮到达端点时有没有回弹。", "Toggle notifications and watch the thumb as it reaches its endpoint."],
  "fade-menus-out": ["打开再关闭菜单，留意菜单消失前的最后一瞬间。", "Open and close the menu, then watch its final moment on screen."],
  "enter-and-exit-on-the-same-path": ["显示再收起提示，比较它进入和离开时经过的位置。", "Show and hide the hint and compare its entrance and exit paths."],
  "blur-imperfect-label-morphs": ["点击「复制」，看两段按钮文字交替时的边缘。", "Click Copy and watch the letter edges as the button label changes."],
};

const demo = document.querySelector("#demo");
const hint = hints[demo.dataset.case];
if (hint) {
  const caption = document.createElement("p");
  caption.id = "comparison-hint";
  caption.textContent = hint[document.documentElement.lang === "en" ? 1 : 0];
  function attachHint() {
    const controls = demo.querySelector(":scope > div > .top-4.right-4");
    if (controls) {
      controls.append(caption);
      controls.querySelector("#playbook-tip-switch")?.setAttribute("aria-describedby", caption.id);
    }
  }
  new MutationObserver(attachHint).observe(demo, { childList: true });
  attachHint();
}

const frame = window.frameElement;
if (frame?.classList.contains("playbook-frame")) {
  new ResizeObserver(() => {
    const height = Math.ceil(demo.getBoundingClientRect().height);
    if (height > 0) frame.style.height = height + "px";
  }).observe(demo);
}
