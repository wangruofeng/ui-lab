function demo(id, slug, title, tip, criterion) {
  return {
    id, title, tip, criterion,
    reference: `https://60fps.design/snippets/${slug}`,
    outline: [],
    kind: "interactive",
    demo: "embedded-case",
    variant: `60fps/${id}`,
  };
}

export const sixtyFpsCollection = {
  id: "60fps",
  artwork: { kind: "logo", src: "./cases/60fps/wordmark.svg" },
  type: "参考项目",
  title: "60fps",
  author: "60fps",
  description: "观察价格、卡片和菜单怎样随手势变化，体验输入验证、操作确认和录音播放的反馈。",
  url: "https://60fps.design/snippets",
  categories: [{
    title: "金额与行情",
    items: [
      demo("balance-privacy", "hide-sensitive-number-interaction", "点击隐藏余额",
        "点击余额，观察金额与五个星号交替显示，以及下方美元变动额的收合。",
        "隐藏时仅保留五个星号和百分比，再次点击时还原余额与美元变动额。"),
      demo("comma-jump", "comma-jump-number-input-interaction", "输入金额时的千分位跳动",
        "逐位输入金额，观察新数字上移、逗号重新分组，以及 ETH 换算值随输入更新。",
        "输入 1234 后出现千分位逗号。继续输入至 12345678 后显示 ETH 不足，删除末位恢复换算值。"),
      demo("graph-scrub", "graph-scrub-highlight-glow-interaction", "拖动查看价格与轨迹光晕",
        "按住 BTC 曲线左右拖动，观察价格如何随游标更新，光晕又如何沿曲线追上来。",
        "反向拖动时游标立即转向，光晕随后赶上。松手恢复时段摘要，还可切换时段和图表样式。"),
      demo("trial-switch", "free-trial-switch-amount-change-interaction", "切换试用与订阅价格",
        "打开免费试用，观察划线原价消失、月价移到中央，以及升级按钮的文字逐字替换。",
        "关闭时显示划线的 ₹999 和折扣价 ₹499。开启后月价变为 ₹999，按钮显示三天免费试用。"),
      demo("card-color-picker", "card-3d-turn-color-picker-interaction", "翻转卡片与切换卡面颜色",
        "横向拖动卡片，在五种卡型间切换。点选色样，观察卡面和标题怎样更新。",
        "Premium 有三种颜色，Metal 有四种。选中的色样移到中央，切回同一卡型时保留选择。"),
    ],
  }, {
    title: "搜索与导航",
    items: [
      demo("search-suggestions", "search-suggestion-scroll-into-field-interaction", "把搜索建议滑入输入框",
        "向上拖动建议列表，让下一条搜索词接替输入框中的文字，再往回拖。",
        "松手后输入框停在一条完整建议上。向下拖回先前的建议，也可以输入新的地名。"),
      demo("swipe-tabs", "icon-tabs-label-morph-swipe-interaction", "滑动展开标签名称",
        "慢慢横拖标签栏，观察两个标签名称一收一放，以及底部指示线的伸缩。",
        "松手后只有选中的图标显示名称，指示线停在其下方。点击其他图标可直接切换。"),
      demo("topic-menu", "dropdown-menu-expand-morph-interaction", "把话题标签展开为菜单",
        "点击 Career 或 Wellness，或横滑找到 Dating。观察标签展开后，在线人数出现，四个话题依次落下。",
        "选择话题后，人物卡显示所选话题。点击面板外或按 Esc，选项先淡出，菜单再收回原标签。"),
      demo("see-all-menu", "see-all-menu-expand-interaction", "原位展开快捷菜单",
        "点击查看全部，让 AI Echo 和相机升到上一行，观察三项新工具出现的位置。",
        "从两项工具展开至五项，再收回两项。两次切换中，箭头都留在右下角的同一位置。"),
      demo("detail-sheet", "bottom-sheet-detail-expansion-interaction", "从钱包选项展开详情",
        "选择私钥或恢复短语，观察底部面板向上展开。点击取消可回到原来的选项。",
        "两个入口显示各自的标题和三条提示。点击取消或关闭，焦点回到刚才选择的入口。"),
    ],
  }, {
    title: "评分与操作确认",
    items: [
      demo("star-rating", "star-rating-gradient-feedback-interaction", "滑动星级并填写反馈",
        "滑过五颗星，观察渐变跟随指尖，再选择反馈主题或输入评论。",
        "四至五星时询问最喜欢什么，降至三星或更低时改问可以如何改进。已选主题和评论保留。"),
      demo("hold-to-commit", "hold-to-commit-fill-glow-interaction", "长按确认并点亮进度",
        "按住绿色按钮，观察填充从左向右推进，后方的一周记录逐渐模糊。",
        "提前松手时进度退回。持续按住两秒，按钮填满，一周记录随之淡出。"),
      demo("cancel-confirm", "cancel-button-expand-to-confirm-interaction", "展开取消录音按钮",
        "点一下取消，观察红色按钮怎样从左侧展开，覆盖保存与重试的位置。",
        "展开时只显示取消录音。点击舞台空白处或按 Esc，按钮收回，保存和重试重新可用。"),
    ],
  }, {
    title: "输入与验证",
    items: [
      demo("otp-pulse", "otp-input-pulse-fill-success-interaction", "验证码自动填充与成功反馈",
        "观察六个空位依次脉动，等待验证码自动填入，再看它怎样切换到成功状态。",
        "941709 填入六格后，蓝框收成圆点，再展开为带白色对勾的徽章。重播可重新观察整个过程。"),
      demo("keyboard-morph", "keyboard-to-input-morph-interaction", "从键盘按钮展开输入框",
        "点击键盘图标，观察底部工具栏展开为输入区。输入一段文字，再收起键盘。",
        "收起再打开时草稿保留。发送后文字清空，输入区收回底栏。"),
    ],
  }, {
    title: "录音播放",
    items: [
      demo("mini-player", "mini-player-play-and-scrub-interaction", "迷你播放器的播放与拖动定位",
        "播放六秒录音时间线，再左右拖动波形，观察固定播放头与弹出的时间标签。",
        "左拖快进，右拖后退。松手后时间标签收起，播放至结尾后可以从头重播。"),
    ],
  }],
};

export const sourceEn = [
  "60fps",
  "Explore how prices, cards and menus respond to gestures, then try verification, confirmation and playback.",
  ["Amounts and prices", "Search and navigation", "Ratings and confirmation", "Input and verification", "Audio playback"],
];

export const copyEn = {
  "balance-privacy": {
    title: "Hide the wallet balance",
    tip: "Tap the balance to replace it with five stars and collapse the dollar change.",
    criterion: "The percentage stays visible while the amounts are hidden. Tap again to restore both amounts.",
  },
  "comma-jump": {
    title: "Group digits as you type",
    tip: "Type an amount and watch new digits rise, commas move and the ETH equivalent update.",
    criterion: "Enter 1234 to show the thousands separator. At 12345678 the ETH warning replaces the conversion. Delete the final digit to restore it.",
  },
  "graph-scrub": {
    title: "Scrub a price chart with a trailing glow",
    tip: "Drag across the BTC curve to compare the cursor, trailing glow and changing quote.",
    criterion: "Reverse direction to see the glow catch up. Releasing restores the period summary. Both the period and chart style can be changed.",
  },
  "search-suggestions": {
    title: "Scroll a suggestion into the search field",
    tip: "Drag the list up to replace the current query with the next suggestion. Drag back to reverse the change.",
    criterion: "Release to settle on a whole phrase. Scroll back to an earlier suggestion or type a new place.",
  },
  "swipe-tabs": {
    title: "Swipe to reveal tab labels",
    tip: "Drag slowly across the tab bar and watch one name fold as the next opens and the underline stretches.",
    criterion: "After release only the selected name stays visible, with the underline beneath it. Tap an icon to jump to its tab.",
  },
  "star-rating": {
    title: "Slide to rate an experience",
    tip: "Slide across the stars, then select topics or write a comment.",
    criterion: "Four or five stars ask what you liked. Drop to three or fewer to ask what could improve without losing topics or comments.",
  },
  "hold-to-commit": {
    title: "Hold to commit",
    tip: "Hold the green button to advance the fill and soften the weekly check marks.",
    criterion: "Release early to drain the progress. Hold for two seconds to fill the button and fade the week out.",
  },
  "cancel-confirm": {
    title: "Expand to cancel a recording",
    tip: "Tap Cancel and watch it expand across Save and Retry.",
    criterion: "The red Cancel Recording button fills the row. Click outside it or press Escape to restore the original controls.",
  },
  "trial-switch": {
    title: "Switch the trial and subscription price",
    tip: "Toggle the free trial to see the crossed-out price disappear, the monthly rate move and the action label change letter by letter.",
    criterion: "The offer starts at ₹499 with ₹999 struck through. Turn on the trial to show ₹999 and the three-day trial action.",
  },
  "card-color-picker": {
    title: "Turn a card and choose its finish",
    tip: "Swipe between five card types, then tap a swatch to update the finish and caption.",
    criterion: "Premium has three finishes and Metal has four. The selected swatch moves to the center and persists when you return.",
  },
  "topic-menu": {
    title: "Expand a topic chip into a menu",
    tip: "Open Career or Wellness, or scroll across to Dating. The chip expands, the online count appears and four topic options drop into place.",
    criterion: "Picking a topic updates the resident cards. Click outside or press Escape to fade the options and return the menu to its chip.",
  },
  "see-all-menu": {
    title: "Expand the shortcuts menu in place",
    tip: "Select See all to move AI Echo and Camera up and reveal three more tools.",
    criterion: "The toggle stays in the bottom-right cell while the tool count changes from two to five and back.",
  },
  "detail-sheet": {
    title: "Expand wallet options into details",
    tip: "Choose the private key or recovery phrase and watch the sheet expand upward. Cancel to return.",
    criterion: "Each option shows its own title and three warnings. Cancel or close to return focus to the same option.",
  },
  "otp-pulse": {
    title: "Autofill a verification code",
    tip: "Watch six empty slots pulse in sequence, fill with digits and change into a success message.",
    criterion: "941709 fills the six slots. The blue outline contracts to a dot, then expands into a badge with a white check. Replay to restart.",
  },
  "keyboard-morph": {
    title: "Morph the keyboard control into a composer",
    tip: "Tap the keyboard icon to expand the bottom toolbar into a composer. Type a message, then dismiss the keyboard.",
    criterion: "Dismissing the composer preserves the draft. Sending clears the text and restores the bottom toolbar.",
  },
  "mini-player": {
    title: "Play and scrub a mini player",
    tip: "Play the six-second timeline, then drag the waveform beneath its fixed playhead to reveal the time badge.",
    criterion: "Drag left to advance and right to rewind. Release to dismiss the time badge. At the end, play again from the start.",
  },
};
